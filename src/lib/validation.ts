import { z } from "zod";

const baseFields = {
  honeypot: z.string().max(0, "Invalid submission").optional().default(""),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(20, "Phone number is too long."),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city.")
    .max(80),
};

export const circleApplicationSchema = z.object({
  type: z.literal("circle"),
  ...baseFields,
  circleTrack: z.enum([
    "Connect Circle Wellness Mixer",
    "Certified Fluency Coaching",
    "Mind Nutrients Peer Network",
    "Weirdo Theatre Collective",
    "Professionals Group (MBA/CA)",
    "Professionals Group (Non-MBA)",
  ]),
  currentRole: z
    .string()
    .trim()
    .min(2, "Tell us your college, course, or current role.")
    .max(120),
  motivation: z
    .string()
    .trim()
    .min(15, "Share at least 15 characters on what you hope to build or overcome.")
    .max(800),
});

export const eventApplicationSchema = z.object({
  type: z.literal("event"),
  ...baseFields,
  eventTrack: z.enum([
    "Impromptu Debates & Stage Presence",
    "Collaborative Soft Skills Casing Challenge",
    "Blueprint Syndicate Partners",
    "InteractUp Nexus National Hackathon",
    "LinkedIn Personal Branding",
  ]),
  institutionOrTeam: z
    .string()
    .trim()
    .min(2, "Enter your college, organization, or team name.")
    .max(120),
  experienceLevel: z.enum(["First-Time Explorer", "Intermediate Builder", "Experienced Competitor"]),
  pitchNote: z
    .string()
    .trim()
    .min(10, "Briefly describe your interest or idea (at least 10 characters).")
    .max(800),
});

export const immersionProposalSchema = z.object({
  type: z.literal("immersion"),
  ...baseFields,
  institutionName: z
    .string()
    .trim()
    .min(3, "Please enter the college or university name.")
    .max(160),
  designation: z
    .string()
    .trim()
    .min(2, "Enter your role (e.g. Dean, Faculty Coordinator, Placement Cell).")
    .max(100),
  department: z
    .string()
    .trim()
    .min(2, "Specify department/stream (e.g. Management, Engineering, Law).")
    .max(100),
  cohortSize: z.coerce
    .number()
    .int()
    .min(15, "Minimum cohort size is 15 students.")
    .max(250, "Maximum online quote cohort is 250 students."),
  durationDays: z.coerce
    .number()
    .int()
    .min(2, "Minimum immersion duration is 2 days.")
    .max(7, "Maximum standard immersion duration is 7 days."),
  preferredMonth: z
    .string()
    .trim()
    .min(3, "Indicate a target month or semester window.")
    .max(60),
  objectives: z
    .string()
    .trim()
    .min(15, "Share key learning goals for your students.")
    .max(1000),
});

export const corporatePartnershipSchema = z.object({
  type: z.literal("corporate"),
  ...baseFields,
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company or brand name.")
    .max(140),
  roleTitle: z
    .string()
    .trim()
    .min(2, "Please enter your designation.")
    .max(100),
  partnershipMode: z.enum([
    "Co-Hosted Case / Strategy Competition",
    "Executive Speaker / Leader Talk",
    "Campus Talent & Proof-of-Work Pipeline",
    "Event / Youth Summit Sponsorship",
    "CSR & Youth Skill Impact Collaboration",
  ]),
  goals: z
    .string()
    .trim()
    .min(15, "Briefly outline how you would like to collaborate with InteractUp.")
    .max(1000),
});

export const submissionSchema = z.discriminatedUnion("type", [
  circleApplicationSchema,
  eventApplicationSchema,
  immersionProposalSchema,
  corporatePartnershipSchema,
]);

export type SubmissionPayload = z.infer<typeof submissionSchema>;
