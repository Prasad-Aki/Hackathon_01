import type { Metadata } from "next";
import { SpeakBoothClient } from "@/components/speak-booth/SpeakBoothClient";

export const metadata: Metadata = {
  title: "30-Second Speak Booth",
  description:
    "Conquer stage fear with InteractUp's interactive 30-second impromptu speaking arena featuring live waveforms, Text Sprint fallback, and pacing diagnostics.",
};

export default function SpeakBoothPage() {
  return <SpeakBoothClient />;
}
