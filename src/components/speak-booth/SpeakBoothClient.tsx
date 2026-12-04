"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Keyboard,
  Mic,
  RefreshCw,
  Square,
  Timer,
} from "lucide-react";
import { SPEAK_BOOTH_PROMPTS } from "@/data/interactup";
import { cn } from "@/lib/cn";

type BoothMode = "mic" | "text";
type BoothStatus = "idle" | "running" | "finished";

interface DiagnosticResult {
  durationSeconds: number;
  wordCount: number;
  wpm: number;
  fillerCount: number;
  clarityNote: string;
  modeUsed: BoothMode;
}

const FILLER_REGEX = /\b(um|uh|like|basically|actually|literally|sort of|kind of)\b/gi;

interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionResultEventLike {
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
}

function analyzeSession(
  transcript: string,
  elapsedSeconds: number,
  modeUsed: BoothMode
): DiagnosticResult {
  const cleaned = transcript.trim();
  const words = cleaned ? cleaned.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const safeSeconds = Math.max(elapsedSeconds, 1);
  const wpm = Math.round((wordCount / safeSeconds) * 60);
  const fillerMatches = cleaned.match(FILLER_REGEX);
  const fillerCount = fillerMatches ? fillerMatches.length : 0;

  let clarityNote =
    "Keep going—aim for 110–150 words per minute with clear opening and closing points.";
  if (modeUsed === "mic" && wordCount === 0) {
    clarityNote =
      "Audio level captured, though live speech-to-text transcription was unavailable in this browser. Try Text Sprint mode for full word-pace diagnostics.";
  } else if (wordCount >= 45 && wpm >= 100 && wpm <= 165 && fillerCount <= 2) {
    clarityNote =
      "Strong, poised pacing with minimal filler words—ready for InteractUp's Weekly Speaking Battle.";
  } else if (wpm > 165) {
    clarityNote =
      "High energy! Slowing slightly between key points will boost audience retention.";
  } else if (fillerCount > 3) {
    clarityNote =
      "Noticeable filler words detected—try pausing silently for half a beat instead of saying 'um' or 'like'.";
  }

  return {
    durationSeconds: safeSeconds,
    wordCount,
    wpm,
    fillerCount,
    clarityNote,
    modeUsed,
  };
}

export function SpeakBoothClient() {
  const [mode, setMode] = useState<BoothMode>("mic");
  const [status, setStatus] = useState<BoothStatus>("idle");
  const [promptIndex, setPromptIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [transcript, setTranscript] = useState("");
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const transcriptRef = useRef("");
  const secondsLeftRef = useRef(30);

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  useEffect(() => {
    secondsLeftRef.current = secondsLeft;
  }, [secondsLeft]);

  const currentPrompt = useMemo(
    () => SPEAK_BOOTH_PROMPTS[promptIndex % SPEAK_BOOTH_PROMPTS.length]!,
    [promptIndex]
  );

  const cleanupMedia = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // already stopped
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => cleanupMedia();
  }, [cleanupMedia]);

  useEffect(() => {
    if (status !== "idle" || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#8b5cf6";
    ctx.lineWidth = 2;
    ctx.beginPath();
    const mid = canvas.height / 2;
    for (let x = 0; x < canvas.width; x++) {
      const y = mid + Math.sin(x * 0.03) * 6;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }, [status]);

  const finishSession = useCallback(
    (activeMode: BoothMode) => {
      cleanupMedia();
      const elapsed = 30 - secondsLeftRef.current;
      const computed = analyzeSession(
        transcriptRef.current,
        elapsed > 0 ? elapsed : 30,
        activeMode
      );
      setResult(computed);
      setStatus("finished");
    },
    [cleanupMedia]
  );

  const startWaveform = (analyser: AnalyserNode) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      rafRef.current = window.requestAnimationFrame(draw);
      analyser.getByteTimeDomainData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#f59e0b";
      ctx.beginPath();

      const sliceWidth = canvas.width / bufferLength;
      let x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const v = (dataArray[i] ?? 128) / 128.0;
        const y = (v * canvas.height) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();
    };

    draw();
  };

  const handleStart = async () => {
    cleanupMedia();
    setMicNotice(null);
    setResult(null);
    setTranscript("");
    setSecondsLeft(30);
    secondsLeftRef.current = 30;

    let effectiveMode: BoothMode = mode;

    if (mode === "mic") {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Microphone API unavailable in this browser.");
        }
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;

        const AudioContextCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (AudioContextCtor) {
          const audioCtx = new AudioContextCtor();
          audioCtxRef.current = audioCtx;
          const source = audioCtx.createMediaStreamSource(stream);
          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 1024;
          source.connect(analyser);
          startWaveform(analyser);
        }

        const SpeechRecognitionCtor = (
          window as unknown as {
            SpeechRecognition?: new () => BrowserSpeechRecognition;
            webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
          }
        ).SpeechRecognition ||
          (
            window as unknown as {
              webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
            }
          ).webkitSpeechRecognition;

        if (SpeechRecognitionCtor) {
          const recognition = new SpeechRecognitionCtor();
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = "en-IN";
          recognition.onresult = (event) => {
            let combined = "";
            for (let i = 0; i < event.results.length; i++) {
              const r = event.results[i];
              if (r && r[0]) {
                combined += r[0].transcript + " ";
              }
            }
            setTranscript(combined.trim());
          };
          recognition.onerror = () => {
            try {
              recognition.stop();
            } catch {
              // ignore
            }
          };
          try {
            recognition.start();
            recognitionRef.current = recognition;
          } catch {
            // audio waveform remains active
          }
        }
      } catch {
        effectiveMode = "text";
        setMode("text");
        setMicNotice(
          "Microphone permission was blocked or unavailable. Switched automatically to 30-Second Text Sprint Mode so you can still complete the timed challenge and get diagnostics."
        );
      }
    }

    setStatus("running");
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          finishSession(effectiveMode);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cyclePrompt = () => {
    setPromptIndex((prev) => (prev + 1) % SPEAK_BOOTH_PROMPTS.length);
    setResult(null);
    setSecondsLeft(30);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 space-y-5">
          <span className="font-mono-code inline-block rounded-full bg-[var(--accent-violet-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-violet)] uppercase">
            Stage Anxiety Annihilator
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            The 30-Second Speak Booth
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            Get a spontaneous topic, speak (or sprint-write) for 30 seconds, and
            receive instant pacing, filler-word, and clarity diagnostics.
          </p>

          <div className="space-y-3 pt-2">
            <div className="surface-elevated rounded-2xl p-4">
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                Real-Time Waveform &amp; Safe Fallback
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                Supports live browser microphone waveforms and speech-to-text,
                plus an automatic Text Sprint fallback if microphone access is
                unavailable.
              </p>
            </div>
            <div className="surface-elevated rounded-2xl p-4">
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                Diagnostic Metrics
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                Measures words per minute, filler habits (um, uh, like,
                actually), and structure—then connects you directly to weekly
                coaching.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/apply?track=circle"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-violet)] hover:underline"
            >
              <span>Ready for live peers? Join Certified Fluency Coaching</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Practice mode"
              className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "mic"}
                disabled={status === "running"}
                onClick={() => setMode("mic")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                  mode === "mic"
                    ? "bg-[var(--accent-violet)] text-white"
                    : "text-[var(--text-secondary)]"
                )}
              >
                <Mic className="h-3.5 w-3.5" />
                Live Microphone
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "text"}
                disabled={status === "running"}
                onClick={() => setMode("text")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                  mode === "text"
                    ? "bg-[var(--accent-violet)] text-white"
                    : "text-[var(--text-secondary)]"
                )}
              >
                <Keyboard className="h-3.5 w-3.5" />
                Text Sprint Mode
              </button>
            </div>

            <div className="font-mono-code inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-elevated)] px-3 py-1 text-xs font-bold text-[var(--accent-amber)]">
              <Timer className="h-3.5 w-3.5" />
              <span>{secondsLeft}s</span>
            </div>
          </div>

          {micNotice && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-2xl border border-[var(--accent-amber)]/30 bg-[var(--accent-amber-soft)] p-3.5 text-xs text-[var(--text-primary)]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-amber)]" />
              <span>{micNotice}</span>
            </div>
          )}

          <div className="surface-elevated rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-code text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Your Impromptu Topic
              </span>
              <button
                type="button"
                onClick={cyclePrompt}
                disabled={status === "running"}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-violet)] hover:underline disabled:opacity-40"
              >
                <RefreshCw className="h-3 w-3" />
                New Topic
              </button>
            </div>
            <p className="mt-2.5 text-lg font-bold text-[var(--text-primary)]">
              &ldquo;{currentPrompt}&rdquo;
            </p>
          </div>

          {mode === "mic" ? (
            <div className="space-y-3">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#07090F] p-3">
                <canvas
                  ref={canvasRef}
                  width={560}
                  height={96}
                  className="h-24 w-full"
                  aria-label="Audio waveform visualizer"
                />
              </div>
              {transcript && (
                <div className="surface-elevated rounded-2xl p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                  <div className="font-mono-code mb-1 text-[10px] uppercase text-[var(--text-muted)]">
                    Live Transcript
                  </div>
                  {transcript}
                </div>
              )}
            </div>
          ) : (
            <div>
              <label
                htmlFor="text-sprint-input"
                className="font-mono-code mb-1.5 block text-[11px] text-[var(--text-muted)] uppercase"
              >
                Type your spontaneous 30-second response
              </label>
              <textarea
                id="text-sprint-input"
                rows={4}
                disabled={status !== "running"}
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder={
                  status === "running"
                    ? "Start typing your opening point now..."
                    : "Click Start 30s Challenge to begin typing against the clock."
                }
                className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-violet)] focus:outline-none disabled:opacity-60"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {status !== "running" ? (
              <button
                type="button"
                onClick={handleStart}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[var(--accent-violet)] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                {mode === "mic" ? (
                  <Mic className="h-4 w-4" />
                ) : (
                  <Keyboard className="h-4 w-4" />
                )}
                <span>
                  {status === "finished"
                    ? "Run Another 30s Challenge"
                    : "Start 30s Challenge"}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => finishSession(mode)}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[var(--accent-amber)] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                <Square className="h-4 w-4" />
                <span>Stop &amp; View Real Score</span>
              </button>
            )}
          </div>

          {result && (
            <div className="surface-elevated rounded-2xl border border-[var(--accent-emerald)]/30 p-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-emerald)] uppercase">
                <CheckCircle2 className="h-4 w-4" />
                <span>Session Diagnostic Complete ({result.durationSeconds}s)</span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[var(--bg-surface)] p-3 text-center">
                  <div className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {result.wordCount}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    Words Captured
                  </div>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface)] p-3 text-center">
                  <div className="font-display text-2xl font-bold text-[var(--accent-violet)]">
                    {result.wpm}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    Words / Min
                  </div>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface)] p-3 text-center">
                  <div className="font-display text-2xl font-bold text-[var(--accent-amber)]">
                    {result.fillerCount}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    Filler Words
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {result.clarityNote}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
