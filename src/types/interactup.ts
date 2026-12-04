export type AudienceId = "students" | "colleges" | "companies" | "founders";

export interface AudienceLensConfig {
  id: AudienceId;
  label: string;
  shortLabel: string;
  badge: string;
  headline: string;
  subheadline: string;
  valuePoints: {
    title: string;
    description: string;
  }[];
  recommendedPaths: {
    title: string;
    subtitle: string;
    href: string;
    tag: string;
  }[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  globeFocusNodeId: string;
}

export type OpportunityCategory =
  | "Competitions"
  | "Speaking & Wellness"
  | "Leadership & Coaching"
  | "Entrepreneurship"
  | "Professional Networks"
  | "Institutional";

export interface InitiativeItem {
  id: string;
  title: string;
  category: OpportunityCategory;
  audiences: AudienceId[];
  summary: string;
  format: string;
  costLabel: string;
  highlight?: string;
  externalUrl?: string;
  externalLabel?: string;
  applicationTrack: "circle" | "event" | "immersion" | "partnership";
  isVerifiedFromSite: boolean;
}

export type GalleryCategory =
  | "Leader Talks"
  | "Debates & Battles"
  | "Workshops & Meetups"
  | "Reels & Mock Press";

export interface GalleryHighlight {
  id: string;
  title: string;
  category: GalleryCategory;
  speakerOrHost?: string;
  organization?: string;
  summary: string;
  mediaType: "talk" | "debate" | "meetup" | "reel";
  externalPreviewNote?: string;
}

export interface NetworkNode {
  id: string;
  name: string;
  region: string;
  lat: number;
  lng: number;
  kind: "verified-hub" | "global-summit" | "conceptual-cluster";
  verifiedLabel: string;
  summary: string;
  audiences: AudienceId[];
  highlights: string[];
}

export interface MindGameItem {
  id: string;
  number: string;
  title: string;
  focus: string;
  category: "Strategy & Logic" | "Technical & Market" | "Leadership & Ethics";
  fit: string;
  description: string;
}

export interface ItineraryDay {
  id: string;
  tabLabel: string;
  title: string;
  items: string[];
}

export interface CommitteeMember {
  id: string;
  firstName: string;
  displayRole: string;
  isPlaceholderRole: boolean;
  focusArea: string;
}

export type SubmissionType = "circle" | "event" | "immersion" | "corporate";
