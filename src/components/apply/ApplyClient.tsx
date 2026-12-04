"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Flame,
  GraduationCap,
  Loader2,
  Send,
  Users,
} from "lucide-react";
import { SITE_META } from "@/data/interactup";
import {
  circleApplicationSchema,
  corporatePartnershipSchema,
  eventApplicationSchema,
  immersionProposalSchema,
} from "@/lib/validation";
import type { SubmissionType } from "@/types/interactup";
import { cn } from "@/lib/cn";

const TRACKS: {
  id: SubmissionType;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "circle",
    label: "Circle Application",
    subtitle: "Wellness, fluency coaching, Mind Nutrients, Theatre & City Groups",
    icon: Users,
  },
  {
    id: "event",
    label: "Event & Startup Track",
    subtitle: "Debates, Casing Challenges, Nexus Hackathon & Blueprint Syndicate",
    icon: Flame,
  },
  {
    id: "immersion",
    label: "College Immersion Proposal",
    subtitle: "Institutional 2–7 day New Delhi cohorts for Deans & Placement Cells",
    icon: GraduationCap,
  },
  {
    id: "corporate",
    label: "Corporate Partnership",
    subtitle: "Co-hosted challenges, Executive Talks, Talent & Sponsorships",
    icon: Building2,
  },
];

interface SubmissionReceipt {
  referenceId: string;
  mode: "demo" | "live";
  summary: string;
  receivedAt: string;
  deliveryStatus: string;
  estimatedImmersionBudget?: number | null;
}

export function ApplyClient() {
  const searchParams = useSearchParams();
  const initialTrack = searchParams.get("track");
  const initialCohort = Number(searchParams.get("cohort"));
  const initialDays = Number(searchParams.get("days"));

  const [track, setTrack] = useState<SubmissionType>("circle");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const [honeypot, setHoneypot] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const [circleTrack, setCircleTrack] = useState("Connect Circle Wellness Mixer");
  const [currentRole, setCurrentRole] = useState("");
  const [motivation, setMotivation] = useState("");

  const [eventTrack, setEventTrack] = useState("Impromptu Debates & Stage Presence");
  const [institutionOrTeam, setInstitutionOrTeam] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("First-Time Explorer");
  const [pitchNote, setPitchNote] = useState("");

  const [institutionName, setInstitutionName] = useState("");
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] = useState("");
  const [cohortSize, setCohortSize] = useState(
    !Number.isNaN(initialCohort) && initialCohort >= 15 && initialCohort <= 250
      ? initialCohort
      : 30
  );
  const [durationDays, setDurationDays] = useState(
    !Number.isNaN(initialDays) && initialDays >= 2 && initialDays <= 7
      ? initialDays
      : 3
  );
  const [preferredMonth, setPreferredMonth] = useState("");
  const [objectives, setObjectives] = useState("");

  const [companyName, setCompanyName] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [partnershipMode, setPartnershipMode] = useState(
    "Co-Hosted Case / Strategy Competition"
  );
  const [goals, setGoals] = useState("");

  useEffect(() => {
    if (
      initialTrack === "circle" ||
      initialTrack === "event" ||
      initialTrack === "immersion" ||
      initialTrack === "corporate"
    ) {
      setTrack(initialTrack);
    }
  }, [initialTrack]);

  const switchTrack = (next: SubmissionType) => {
    setTrack(next);
    setFieldErrors({});
    setFormError(null);
    setReceipt(null);
  };

  const buildPayload = () => {
    const common = { honeypot, fullName, email, phone, city };
    switch (track) {
      case "circle":
        return {
          type: "circle" as const,
          ...common,
          circleTrack,
          currentRole,
          motivation,
        };
      case "event":
        return {
          type: "event" as const,
          ...common,
          eventTrack,
          institutionOrTeam,
          experienceLevel,
          pitchNote,
        };
      case "immersion":
        return {
          type: "immersion" as const,
          ...common,
          institutionName,
          designation,
          department,
          cohortSize,
          durationDays,
          preferredMonth,
          objectives,
        };
      case "corporate":
        return {
          type: "corporate" as const,
          ...common,
          companyName,
          roleTitle,
          partnershipMode,
          goals,
        };
    }
  };

  const validateClient = (payload: ReturnType<typeof buildPayload>) => {
    switch (payload.type) {
      case "circle":
        return circleApplicationSchema.safeParse(payload);
      case "event":
        return eventApplicationSchema.safeParse(payload);
      case "immersion":
        return immersionProposalSchema.safeParse(payload);
      case "corporate":
        return corporatePartnershipSchema.safeParse(payload);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const payload = buildPayload();
    const clientCheck = validateClient(payload);

    if (!clientCheck.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of clientCheck.error.issues) {
        const key = issue.path[0] ? String(issue.path[0]) : "form";
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setFormError("Please correct the highlighted fields below.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: Record<string, string>;
        referenceId?: string;
        mode?: "demo" | "live";
        summary?: string;
        receivedAt?: string;
        deliveryStatus?: string;
        estimatedImmersionBudget?: number | null;
      };

      if (!res.ok || !json.ok) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        setFormError(
          json.message ?? "Unable to process your submission. Please try again."
        );
        return;
      }

      setReceipt({
        referenceId: json.referenceId ?? "IU-SESSION",
        mode: json.mode ?? "demo",
        summary: json.summary ?? "",
        receivedAt: json.receivedAt ?? new Date().toISOString(),
        deliveryStatus: json.deliveryStatus ?? "",
        estimatedImmersionBudget: json.estimatedImmersionBudget,
      });
    } catch {
      setFormError(
        "Unable to reach the server right now. Please try again in a moment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const renderError = (field: string) =>
    fieldErrors[field] ? (
      <p role="alert" className="mt-1 text-xs font-medium text-rose-500">
        {fieldErrors[field]}
      </p>
    ) : null;

  const inputClass = (field: string) =>
    cn(
      "mt-1.5 w-full rounded-xl border bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none",
      fieldErrors[field]
        ? "border-rose-500 focus:border-rose-500"
        : "border-[var(--border-hairline)] focus:border-[var(--accent-violet)]"
    );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono-code text-xs font-semibold tracking-[0.18em] text-[var(--accent-violet)] uppercase">
          Unified Onboarding &amp; Partnerships
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Apply or Partner With InteractUp
        </h1>
        <p className="mt-3 text-base text-[var(--text-secondary)]">
          Apply for student circles, competitions, university immersions, and
          corporate partnerships directly from one unified portal.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Application track"
        className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {TRACKS.map((item) => {
          const Icon = item.icon;
          const active = item.id === track;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => switchTrack(item.id)}
              className={cn(
                "relative flex flex-col items-start rounded-2xl border p-4 text-left transition",
                active
                  ? "border-[var(--accent-violet)] bg-[var(--accent-violet-soft)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5",
                  active ? "text-[var(--accent-violet)]" : "text-[var(--text-muted)]"
                )}
              />
              <div className="mt-2.5 text-sm font-bold text-[var(--text-primary)]">
                {item.label}
              </div>
              <div className="mt-1 text-xs text-[var(--text-secondary)]">
                {item.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-8">
          {receipt ? (
              <motion.div
                key="receipt"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.14 }}
                className="space-y-5"
              >
                <div className="flex items-center gap-2.5 text-[var(--accent-emerald)]">
                  <CheckCircle2 className="h-6 w-6" />
                  <h2 className="text-xl font-bold text-[var(--text-primary)]">
                    Request Received
                  </h2>
                </div>

                <div className="surface-elevated rounded-2xl p-5 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-muted)]">Reference ID</span>
                    <span className="font-mono-code font-bold text-[var(--accent-violet)]">
                      {receipt.referenceId}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[var(--text-muted)]">Summary</span>
                    <span className="text-right font-medium text-[var(--text-primary)]">
                      {receipt.summary}
                    </span>
                  </div>
                  {receipt.estimatedImmersionBudget ? (
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--text-muted)]">
                        Starting Cohort Estimate
                      </span>
                      <span className="font-bold text-[var(--accent-amber)]">
                        ₹{receipt.estimatedImmersionBudget.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ) : null}
                </div>

                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {receipt.deliveryStatus}
                </p>

                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="rounded-xl bg-[var(--accent-violet)] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  Submit Another Request
                </button>
              </motion.div>
            ) : (
              <motion.form
                key={track}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.12 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Leave blank</label>
                  <input
                    id="website-field"
                    name="honeypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs font-medium text-rose-400"
                  >
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="text-xs font-semibold text-[var(--text-primary)]">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className={inputClass("fullName")}
                    />
                    {renderError("fullName")}
                  </div>

                  <div>
                    <label htmlFor="email" className="text-xs font-semibold text-[var(--text-primary)]">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputClass("email")}
                    />
                    {renderError("email")}
                  </div>

                  <div>
                    <label htmlFor="phone" className="text-xs font-semibold text-[var(--text-primary)]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className={inputClass("phone")}
                    />
                    {renderError("phone")}
                  </div>

                  <div>
                    <label htmlFor="city" className="text-xs font-semibold text-[var(--text-primary)]">
                      City *
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. New Delhi, Bengaluru, Pune"
                      className={inputClass("city")}
                    />
                    {renderError("city")}
                  </div>
                </div>

                {track === "circle" && (
                  <div className="space-y-4 border-t border-[var(--border-hairline)] pt-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="circleTrack" className="text-xs font-semibold text-[var(--text-primary)]">
                          Select Circle or Program *
                        </label>
                        <select
                          id="circleTrack"
                          name="circleTrack"
                          value={circleTrack}
                          onChange={(e) => setCircleTrack(e.target.value)}
                          className={inputClass("circleTrack")}
                        >
                          <option>Connect Circle Wellness Mixer</option>
                          <option>Certified Fluency Coaching</option>
                          <option>Mind Nutrients Peer Network</option>
                          <option>Weirdo Theatre Collective</option>
                          <option>Professionals Group (MBA/CA)</option>
                          <option>Professionals Group (Non-MBA)</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="currentRole" className="text-xs font-semibold text-[var(--text-primary)]">
                          College / Current Role *
                        </label>
                        <input
                          id="currentRole"
                          name="currentRole"
                          type="text"
                          value={currentRole}
                          onChange={(e) => setCurrentRole(e.target.value)}
                          placeholder="e.g. B.Tech CSE, MBA Student, Analyst"
                          className={inputClass("currentRole")}
                        />
                        {renderError("currentRole")}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="motivation" className="text-xs font-semibold text-[var(--text-primary)]">
                        What do you hope to gain or contribute? *
                      </label>
                      <textarea
                        id="motivation"
                        name="motivation"
                        rows={3}
                        value={motivation}
                        onChange={(e) => setMotivation(e.target.value)}
                        placeholder="Share what skills, confidence goals, or peer support you are looking for..."
                        className={inputClass("motivation")}
                      />
                      {renderError("motivation")}
                    </div>
                  </div>
                )}

                {track === "event" && (
                  <div className="space-y-4 border-t border-[var(--border-hairline)] pt-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="eventTrack" className="text-xs font-semibold text-[var(--text-primary)]">
                          Select Competition / Track *
                        </label>
                        <select
                          id="eventTrack"
                          name="eventTrack"
                          value={eventTrack}
                          onChange={(e) => setEventTrack(e.target.value)}
                          className={inputClass("eventTrack")}
                        >
                          <option>Impromptu Debates &amp; Stage Presence</option>
                          <option>Collaborative Soft Skills Casing Challenge</option>
                          <option>Blueprint Syndicate Partners</option>
                          <option>InteractUp Nexus National Hackathon</option>
                          <option>LinkedIn Personal Branding</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="experienceLevel" className="text-xs font-semibold text-[var(--text-primary)]">
                          Experience Level *
                        </label>
                        <select
                          id="experienceLevel"
                          name="experienceLevel"
                          value={experienceLevel}
                          onChange={(e) => setExperienceLevel(e.target.value)}
                          className={inputClass("experienceLevel")}
                        >
                          <option>First-Time Explorer</option>
                          <option>Intermediate Builder</option>
                          <option>Experienced Competitor</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="institutionOrTeam" className="text-xs font-semibold text-[var(--text-primary)]">
                        Institution or Team Name *
                      </label>
                      <input
                        id="institutionOrTeam"
                        name="institutionOrTeam"
                        type="text"
                        value={institutionOrTeam}
                        onChange={(e) => setInstitutionOrTeam(e.target.value)}
                        placeholder="College name or startup/team name"
                        className={inputClass("institutionOrTeam")}
                      />
                      {renderError("institutionOrTeam")}
                    </div>

                    <div>
                      <label htmlFor="pitchNote" className="text-xs font-semibold text-[var(--text-primary)]">
                        Interest or Project Note *
                      </label>
                      <textarea
                        id="pitchNote"
                        name="pitchNote"
                        rows={3}
                        value={pitchNote}
                        onChange={(e) => setPitchNote(e.target.value)}
                        placeholder="Tell us about the challenge or startup project you want to participate in..."
                        className={inputClass("pitchNote")}
                      />
                      {renderError("pitchNote")}
                    </div>
                  </div>
                )}

                {track === "immersion" && (
                  <div className="space-y-4 border-t border-[var(--border-hairline)] pt-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="institutionName" className="text-xs font-semibold text-[var(--text-primary)]">
                          University / College Name *
                        </label>
                        <input
                          id="institutionName"
                          name="institutionName"
                          type="text"
                          value={institutionName}
                          onChange={(e) => setInstitutionName(e.target.value)}
                          placeholder="Full institution name"
                          className={inputClass("institutionName")}
                        />
                        {renderError("institutionName")}
                      </div>

                      <div>
                        <label htmlFor="designation" className="text-xs font-semibold text-[var(--text-primary)]">
                          Your Designation *
                        </label>
                        <input
                          id="designation"
                          name="designation"
                          type="text"
                          value={designation}
                          onChange={(e) => setDesignation(e.target.value)}
                          placeholder="e.g. Dean, IQAC Head, Placement Officer"
                          className={inputClass("designation")}
                        />
                        {renderError("designation")}
                      </div>

                      <div>
                        <label htmlFor="department" className="text-xs font-semibold text-[var(--text-primary)]">
                          Department / Discipline *
                        </label>
                        <input
                          id="department"
                          name="department"
                          type="text"
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          placeholder="e.g. MBA, Engineering, Law, Liberal Arts"
                          className={inputClass("department")}
                        />
                        {renderError("department")}
                      </div>

                      <div>
                        <label htmlFor="preferredMonth" className="text-xs font-semibold text-[var(--text-primary)]">
                          Preferred Window *
                        </label>
                        <input
                          id="preferredMonth"
                          name="preferredMonth"
                          type="text"
                          value={preferredMonth}
                          onChange={(e) => setPreferredMonth(e.target.value)}
                          placeholder="e.g. February 2027"
                          className={inputClass("preferredMonth")}
                        />
                        {renderError("preferredMonth")}
                      </div>

                      <div>
                        <label htmlFor="cohortSize" className="text-xs font-semibold text-[var(--text-primary)]">
                          Cohort Size (15–250) *
                        </label>
                        <input
                          id="cohortSize"
                          name="cohortSize"
                          type="number"
                          min={15}
                          max={250}
                          value={cohortSize}
                          onChange={(e) => setCohortSize(Number(e.target.value))}
                          className={inputClass("cohortSize")}
                        />
                        {renderError("cohortSize")}
                      </div>

                      <div>
                        <label htmlFor="durationDays" className="text-xs font-semibold text-[var(--text-primary)]">
                          Duration in Days (2–7) *
                        </label>
                        <input
                          id="durationDays"
                          name="durationDays"
                          type="number"
                          min={2}
                          max={7}
                          value={durationDays}
                          onChange={(e) => setDurationDays(Number(e.target.value))}
                          className={inputClass("durationDays")}
                        />
                        {renderError("durationDays")}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="objectives" className="text-xs font-semibold text-[var(--text-primary)]">
                        Learning &amp; Industry Exposure Objectives *
                      </label>
                      <textarea
                        id="objectives"
                        name="objectives"
                        rows={3}
                        value={objectives}
                        onChange={(e) => setObjectives(e.target.value)}
                        placeholder="Describe desired focus areas (market simulation, placement readiness, leadership tracking)..."
                        className={inputClass("objectives")}
                      />
                      {renderError("objectives")}
                    </div>
                  </div>
                )}

                {track === "corporate" && (
                  <div className="space-y-4 border-t border-[var(--border-hairline)] pt-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="companyName" className="text-xs font-semibold text-[var(--text-primary)]">
                          Company / Brand Name *
                        </label>
                        <input
                          id="companyName"
                          name="companyName"
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Organization name"
                          className={inputClass("companyName")}
                        />
                        {renderError("companyName")}
                      </div>

                      <div>
                        <label htmlFor="roleTitle" className="text-xs font-semibold text-[var(--text-primary)]">
                          Your Role / Title *
                        </label>
                        <input
                          id="roleTitle"
                          name="roleTitle"
                          type="text"
                          value={roleTitle}
                          onChange={(e) => setRoleTitle(e.target.value)}
                          placeholder="e.g. Campus Lead, VP, CSR Manager"
                          className={inputClass("roleTitle")}
                        />
                        {renderError("roleTitle")}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="partnershipMode" className="text-xs font-semibold text-[var(--text-primary)]">
                        Collaboration Model *
                      </label>
                      <select
                        id="partnershipMode"
                        name="partnershipMode"
                        value={partnershipMode}
                        onChange={(e) => setPartnershipMode(e.target.value)}
                        className={inputClass("partnershipMode")}
                      >
                        <option>Co-Hosted Case / Strategy Competition</option>
                        <option>Executive Speaker / Leader Talk</option>
                        <option>Campus Talent &amp; Proof-of-Work Pipeline</option>
                        <option>Event / Youth Summit Sponsorship</option>
                        <option>CSR &amp; Youth Skill Impact Collaboration</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="goals" className="text-xs font-semibold text-[var(--text-primary)]">
                        Partnership Brief &amp; Goals *
                      </label>
                      <textarea
                        id="goals"
                        name="goals"
                        rows={3}
                        value={goals}
                        onChange={(e) => setGoals(e.target.value)}
                        placeholder="Share what kind of student engagement, speaker session, or brand challenge you envision..."
                        className={inputClass("goals")}
                      />
                      {renderError("goals")}
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent-violet)] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Validating &amp; Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Submit Request</span>
                    </>
                  )}
                </button>
              </motion.form>
            )}
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="surface-elevated rounded-3xl p-6 space-y-3">
            <div className="font-mono-code text-xs font-semibold text-[var(--accent-emerald)] uppercase">
              Direct Verified Channels
            </div>
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Prefer instant community access?
            </h2>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              All student circle matching on InteractUp is free. You can also
              reach InteractUp directly via their verified WhatsApp channels:
            </p>
            <div className="space-y-2 pt-2">
              <a
                href={SITE_META.whatsappOfficialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-violet)]"
              >
                <span>Join Official Community WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_META.whatsappPartnershipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-amber)]"
              >
                <span>Partnerships Direct ({SITE_META.partnershipPhoneDisplay})</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
