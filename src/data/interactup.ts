import type {
  AudienceId,
  AudienceLensConfig,
  CommitteeMember,
  GalleryHighlight,
  InitiativeItem,
  ItineraryDay,
  MindGameItem,
  NetworkNode,
} from "@/types/interactup";

export const SITE_META = {
  brandName: "InteractUp",
  tagline: "Accelerating Potential",
  motto: "You don't have to be great to start, but you have to start to be great.",
  ngoSummary:
    "InteractUp is a registered national-level NGO empowering young people across India and international youth communities through leadership, innovation, entrepreneurship, competitions, and authentic peer support.",
  whatsappOfficialUrl: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  whatsappPartnershipUrl: "https://wa.me/918383848516",
  partnershipPhoneDisplay: "+91 83838 48516",
};

export const VERIFIED_IMPACT_METRICS = [
  {
    value: "5,000+",
    label: "Students & Members Empowered",
    detail: "Active online and campus community across India",
  },
  {
    value: "45+",
    label: "Premier Colleges Reached",
    detail: "Across management, engineering, law, and liberal arts",
  },
  {
    value: "120+",
    label: "Speaking & Debate Showcases",
    detail: "Impromptu battles, mock press, and JAM arenas",
  },
  {
    value: "14+",
    label: "Active Ecosystem Initiatives",
    detail: "100% free student circles alongside specialized tracks",
  },
] as const;

export const GROWTH_PILLARS = [
  {
    title: "Supportive Peer Network",
    description:
      "Zero-ego collaboration where students, MBAs, CAs, engineers, and creatives connect as genuine, supportive peers.",
  },
  {
    title: "Fearless Impromptu Expression",
    description:
      "Crush stage anxiety and public speaking fear through weekly battles, Speaker Booth practice, and certified fluency batches.",
  },
  {
    title: "Wellness & Authentic Bonds",
    description:
      "Curated 10–12 peer Connect Circles designed for emotional support, shared reflection, and lasting friendships.",
  },
] as const;

export const AUDIENCE_LENSES: Record<AudienceId, AudienceLensConfig> = {
  students: {
    id: "students",
    label: "Students & Young Professionals",
    shortLabel: "Students",
    badge: "100% FREE STUDENT CIRCLES",
    headline: "Turn stage fear into unmistakable presence.",
    subheadline:
      "Join impromptu speaking battles, curated 10–12 peer wellness circles, weekly skill-sharing cohorts, and national competitions without networking ego.",
    valuePoints: [
      {
        title: "Practice Without Judgment",
        description:
          "Test your thinking in the 30-Second Speak Booth or join weekend Impromptu Debates and Turncoat rounds.",
      },
      {
        title: "Real Peer Circles",
        description:
          "Get matched into Connect Circles or city-level MBA, CA, and corporate networking meetups.",
      },
      {
        title: "Industry Leader Exposure",
        description:
          "Learn directly from recorded and live sessions with leaders from Bain & Company, Paytm, and Volvo India.",
      },
    ],
    recommendedPaths: [
      {
        title: "Try the 30s Speak Booth",
        subtitle: "Instant impromptu prompt + live confidence diagnostics",
        href: "/speak-booth",
        tag: "Interactive Tool",
      },
      {
        title: "Apply to Connect Circle",
        subtitle: "Curated 10–12 peer emotional & growth cohort",
        href: "/apply?track=circle",
        tag: "Free Onboarding",
      },
      {
        title: "Explore Active Initiatives",
        subtitle: "Debates, Casing Challenges, Mind Nutrients & Theatre",
        href: "/discover",
        tag: "Discovery Hub",
      },
    ],
    primaryCta: { label: "Enter Speak Booth", href: "/speak-booth" },
    secondaryCta: { label: "Apply for a Circle", href: "/apply?track=circle" },
    globeFocusNodeId: "pan-india-campus",
  },
  colleges: {
    id: "colleges",
    label: "Colleges & Educational Institutions",
    shortLabel: "Colleges",
    badge: "DEANS • IQAC • PLACEMENT CELLS",
    headline: "Where academic theory meets real-world execution.",
    subheadline:
      "Partner with InteractUp for customizable 2–7 day University Immersion Programmes in New Delhi—combining live market sprints, mind games, and 360° behavioural observation.",
    valuePoints: [
      {
        title: "4-Stage Experiential Pedagogy",
        description:
          "Applied Simulation, Facilitated Debrief, 360° Observation, and qualitative Faculty Insights per cohort.",
      },
      {
        title: "InteractUp Credits & Tracking",
        description:
          "Students earn performance credits across negotiation, composure, leadership, and crisis decisions—not just grades.",
      },
      {
        title: "All-Inclusive Cohort Delivery",
        description:
          "Accommodation, meals, external trainers, Delhi heritage exposure, and post-immersion summit pathways from ₹3,000/student/day.",
      },
    ],
    recommendedPaths: [
      {
        title: "Configure Cohort Budget",
        subtitle: "Interactive estimator for 15–120 students & 2–7 days",
        href: "/immersion#estimator",
        tag: "Live Calculator",
      },
      {
        title: "Explore 10 Mind Games",
        subtitle: "The Sealed Brief, Crisis Room, Market Pulse & more",
        href: "/immersion#simulations",
        tag: "Curriculum",
      },
      {
        title: "Request Institutional Proposal",
        subtitle: "Receive a structured syllabus & quote for your department",
        href: "/apply?track=immersion",
        tag: "For Institutions",
      },
    ],
    primaryCta: { label: "Explore Immersion Program", href: "/immersion" },
    secondaryCta: { label: "Request Proposal", href: "/apply?track=immersion" },
    globeFocusNodeId: "delhi-immersion",
  },
  companies: {
    id: "companies",
    label: "Companies, Brands & Partners",
    shortLabel: "Companies",
    badge: "TALENT • CASE CHALLENGES • SOCIAL IMPACT",
    headline: "Engage India's most articulate, action-tested youth.",
    subheadline:
      "Co-host national strategy challenges, sponsor high-accountability youth arenas, or share executive insights alongside leaders from Bain & Company, Paytm, and Volvo India.",
    valuePoints: [
      {
        title: "Proof-of-Work Talent Discovery",
        description:
          "Observe students solving real business briefs, live negotiations, and time-boxed sprints—beyond static resumes.",
      },
      {
        title: "Co-Branded National Competitions",
        description:
          "Run brand-case challenges, AdMack creative campaigns, or domain masterclasses reaching 45+ premier campuses.",
      },
      {
        title: "Credible NGO Youth Impact",
        description:
          "Align CSR and employer branding with a registered national NGO focused on employability, communication, and mental wellness.",
      },
    ],
    recommendedPaths: [
      {
        title: "Start a Partnership Inquiry",
        subtitle: "Co-hosted challenges, speaker series, or sponsorships",
        href: "/apply?track=corporate",
        tag: "Partner Intake",
      },
      {
        title: "Past Leader & Speaker Archive",
        subtitle: "See sessions with Bain & Company, Paytm & Volvo India",
        href: "/discover?category=Leader%20Talks",
        tag: "Track Record",
      },
      {
        title: "Ecosystem & Governance",
        subtitle: "Review NGO mission, committee, and impact footprint",
        href: "/ecosystem",
        tag: "Credibility",
      },
    ],
    primaryCta: { label: "Partner With InteractUp", href: "/apply?track=corporate" },
    secondaryCta: { label: "View Impact & Speakers", href: "/ecosystem" },
    globeFocusNodeId: "bangalore-meetup",
  },
  founders: {
    id: "founders",
    label: "Founders & Aspiring Entrepreneurs",
    shortLabel: "Founders",
    badge: "VENTURE SYNDICATE • MARKET SPRINTS",
    headline: "Co-create ideas, test markets, and find co-builders.",
    subheadline:
      "Move from raw concept to defensible pitch through Blueprint Syndicate Partners, live market discovery challenges, Mind Nutrients skill swaps, and the International Youth Summit.",
    valuePoints: [
      {
        title: "Blueprint Syndicate Partners",
        description:
          "Apply to co-create business concepts, validate MVPs, and co-lead early-stage student startup projects.",
      },
      {
        title: "Real Market Execution",
        description:
          "Practice unit economics, customer discovery, and pitching under pressure in formats like Business Pitch & StartUp to ScaleUp.",
      },
      {
        title: "Cross-Disciplinary Peer Network",
        description:
          "Connect with engineers, MBA/CA strategists, and communicators across Bangalore meetups and invite-only skill circles.",
      },
    ],
    recommendedPaths: [
      {
        title: "Apply to Blueprint Syndicate",
        subtitle: "Co-build startup ideas with ambitious student founders",
        href: "/apply?track=event",
        tag: "Startup Track",
      },
      {
        title: "Join Mind Nutrients Network",
        subtitle: "Weekly hard-skills micro-sharing for builders",
        href: "/discover",
        tag: "Peer Exchange",
      },
      {
        title: "International Youth Summit",
        subtitle: "December edition pathways for standout builders",
        href: "/immersion#pathways",
        tag: "Global Stage",
      },
    ],
    primaryCta: { label: "Explore Builder Tracks", href: "/discover" },
    secondaryCta: { label: "Join Blueprint Syndicate", href: "/apply?track=event" },
    globeFocusNodeId: "global-summit",
  },
};

export const INITIATIVES: InitiativeItem[] = [
  {
    id: "impromptu-debates",
    title: "Impromptu Debates & Stage Presence",
    category: "Competitions",
    audiences: ["students", "founders"],
    summary:
      "Quick, supportive impromptu speaking challenges: get a surprise topic, share your ideas in 2 minutes, and earn a winner badge.",
    format: "Live Weekend Arena • 2-min rounds",
    costLabel: "100% Free",
    highlight: "Flagship Weekly",
    externalUrl: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
    externalLabel: "Official WhatsApp Entry",
    applicationTrack: "event",
    isVerifiedFromSite: true,
  },
  {
    id: "connect-circle",
    title: "Connect Circle Wellness Mixer",
    category: "Speaking & Wellness",
    audiences: ["students"],
    summary:
      "Curated emotional wellness circles of 10–12 peers designed for authentic friendship, storytelling, and mental health support.",
    format: "Curated Cohort • 10–12 peers",
    costLabel: "100% Free",
    highlight: "Community Core",
    externalUrl: "https://forms.gle/EJ5njy2RpcLyCZdo7",
    externalLabel: "External Form",
    applicationTrack: "circle",
    isVerifiedFromSite: true,
  },
  {
    id: "soft-skills-casing",
    title: "Collaborative Soft Skills Casing Challenge",
    category: "Competitions",
    audiences: ["students", "founders"],
    summary:
      "Solve practical business and social problems in friendly teams of 3—building active communication, team leadership, and structured logic.",
    format: "Teams of 3 • Case Sprint",
    costLabel: "100% Free",
    externalUrl: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
    externalLabel: "Official WhatsApp Entry",
    applicationTrack: "event",
    isVerifiedFromSite: true,
  },
  {
    id: "university-immersion",
    title: "University Immersion Program (New Delhi)",
    category: "Institutional",
    audiences: ["colleges", "students"],
    summary:
      "Customizable 2–7 day experiential learning immersion in New Delhi featuring live market sprints, 10 mind games, external trainers, and 360° behavioural observation.",
    format: "2–7 Days • 20+ Student Cohort",
    costLabel: "From ₹3,000 / student / day",
    highlight: "Institutional Flagship",
    applicationTrack: "immersion",
    isVerifiedFromSite: true,
  },
  {
    id: "certified-fluency",
    title: "Certified Fluency Coaching",
    category: "Leadership & Coaching",
    audiences: ["students"],
    summary:
      "Focused weekly 4-person public speaking and fluency coaching led by Mrs. Shweta Shukla to eliminate stage anxiety.",
    format: "Weekly 4-Person Batch",
    costLabel: "Student Program",
    externalUrl: "https://forms.gle/SZy3e6jAoV2F4b1NA",
    externalLabel: "External Form",
    applicationTrack: "circle",
    isVerifiedFromSite: true,
  },
  {
    id: "mind-nutrients",
    title: "Mind Nutrients Peer Network",
    category: "Leadership & Coaching",
    audiences: ["students", "founders"],
    summary:
      "Invite-only weekly hard-skills micro-sharing network where builders teach and exchange practical operational frameworks.",
    format: "Invite-Only Weekly Micro-Sharing",
    costLabel: "Peer Network",
    externalUrl: "https://forms.gle/HPDf9FKAobU9k91t7",
    externalLabel: "External Form",
    applicationTrack: "circle",
    isVerifiedFromSite: true,
  },
  {
    id: "blueprint-syndicate",
    title: "Blueprint Syndicate Partners",
    category: "Entrepreneurship",
    audiences: ["founders", "students"],
    summary:
      "Apply to co-create business ideas, validate minimum viable concepts, and co-lead startup projects alongside peer builders.",
    format: "Co-Builder Syndicate",
    costLabel: "Founder Track",
    highlight: "Venture Creation",
    externalUrl: "https://forms.gle/HYiU5XBBmQqhFTzx6",
    externalLabel: "External Form",
    applicationTrack: "event",
    isVerifiedFromSite: true,
  },
  {
    id: "weirdo-theatre",
    title: "Weirdo Theatre Collective",
    category: "Speaking & Wellness",
    audiences: ["students"],
    summary:
      "Creative expression collective for script-reading, writing, stage spontaneity, and live acting meetups.",
    format: "Live Creative Meetups",
    costLabel: "Open Volunteer Track",
    externalUrl: "https://forms.gle/PW6s6u4vn4RMKpxs8",
    externalLabel: "External Form",
    applicationTrack: "circle",
    isVerifiedFromSite: true,
  },
  {
    id: "linkedin-branding",
    title: "LinkedIn Personal Branding",
    category: "Leadership & Coaching",
    audiences: ["students", "founders"],
    summary:
      "Structured program designed to accelerate reach, build authentic proof-of-work presence, and network selflessly.",
    format: "Paid Lifetime Access",
    costLabel: "Paid Track",
    externalUrl: "https://lnkd.in/dD9iUi76",
    externalLabel: "LinkedIn Program Link",
    applicationTrack: "event",
    isVerifiedFromSite: true,
  },
  {
    id: "professionals-mba",
    title: "Professionals Group (MBA / CA)",
    category: "Professional Networks",
    audiences: ["students", "companies"],
    summary:
      "City-level MBA and CA networking meetups for zero-ego career alliances, casing exchange, and peer mentorship.",
    format: "City Chapters (e.g. Bangalore)",
    costLabel: "Community Access",
    externalUrl: "https://forms.gle/VrsZXdP883nYTSEh6",
    externalLabel: "External Form",
    applicationTrack: "circle",
    isVerifiedFromSite: true,
  },
  {
    id: "professionals-non-mba",
    title: "Professionals Group (Non-MBA)",
    category: "Professional Networks",
    audiences: ["students", "companies"],
    summary:
      "Local corporate chapters unlocking referrals, operations skills exchange, and cross-industry peer support.",
    format: "City Corporate Chapters",
    costLabel: "Community Access",
    externalUrl: "https://forms.gle/LbWEk6DzjZNLBHP2A",
    externalLabel: "External Form",
    applicationTrack: "circle",
    isVerifiedFromSite: true,
  },
  {
    id: "nexus-hackathon",
    title: "InteractUp Nexus National Hackathon",
    category: "Competitions",
    audiences: ["students", "founders", "companies"],
    summary:
      "Multi-round, project-based national competition challenging builders to reimagine digital experiences across UI/UX, engineering, and product thinking.",
    format: "3-Round National Competition",
    costLabel: "National Hackathon",
    highlight: "Active Flagship",
    applicationTrack: "event",
    isVerifiedFromSite: true,
  },
];

export const GALLERY_HIGHLIGHTS: GalleryHighlight[] = [
  {
    id: "bain-talk",
    title: "Leader Talk: VP, Bain & Company",
    category: "Leader Talks",
    speakerOrHost: "VP",
    organization: "Bain & Company",
    summary:
      "Case interview frameworks, casing essentials, and operations mastery from a top-tier consulting leader.",
    mediaType: "talk",
  },
  {
    id: "paytm-talk",
    title: "Leader Talk: VP, Paytm",
    category: "Leader Talks",
    speakerOrHost: "VP",
    organization: "Paytm",
    summary:
      "Tech operations, scaling customer products, and starting up as early-stage Gen-Z builders.",
    mediaType: "talk",
  },
  {
    id: "volvo-talk",
    title: "Leader Talk: HR Lead, Volvo India",
    category: "Leader Talks",
    speakerOrHost: "HR Lead",
    organization: "Volvo India",
    summary:
      "Deep dive into recruitment psychology, resume casing reviews, and building corporate communication value.",
    mediaType: "talk",
  },
  {
    id: "inspire-agam",
    title: "Inspire Talk: Agam Agarwal",
    category: "Leader Talks",
    speakerOrHost: "Agam Agarwal",
    organization: "Tech Lead",
    summary:
      "Keys to scaling operations and cracking software mastermind frameworks.",
    mediaType: "talk",
  },
  {
    id: "inspire-rajeev",
    title: "Inspire Talk: Rajeev Tiwari",
    category: "Leader Talks",
    speakerOrHost: "Rajeev Tiwari",
    organization: "VP-level Strategist",
    summary:
      "Strategic insights on leading teams, driving execution, and launching soft-skill growth hubs.",
    mediaType: "talk",
  },
  {
    id: "darpan-talk",
    title: "Leader Talk: Darpan Vashishtha",
    category: "Leader Talks",
    speakerOrHost: "Darpan Vashishtha",
    summary:
      "Corporate career blueprints, imposter syndrome elimination, and structured personal branding strategies.",
    mediaType: "talk",
  },
  {
    id: "cfa-talk",
    title: "Leader Talk: CA & CFA Elite",
    category: "Leader Talks",
    summary:
      "Dedicated masterclass for CA and CFA aspirants on breaking operational and corporate casework bottlenecks.",
    mediaType: "talk",
  },
  {
    id: "startup-scaleup",
    title: "StartUp to ScaleUp: Satya Mehta",
    category: "Workshops & Meetups",
    speakerOrHost: "Satya Mehta",
    summary:
      "Founding operations checklists, minimum viable products, and pitch frameworks for early-stage builders.",
    mediaType: "meetup",
  },
  {
    id: "weekly-battle",
    title: "Weekly Speaking Battle",
    category: "Debates & Battles",
    speakerOrHost: "Mrs. Shweta Shukla",
    summary:
      "Weekend active showcases where builders practice impromptu debates under live coaching.",
    mediaType: "debate",
  },
  {
    id: "orators-arena",
    title: "The Orator's Arena Tournament",
    category: "Debates & Battles",
    summary:
      "Public speaking battles structured with dynamic topics and peer-evaluated scoring feedback.",
    mediaType: "debate",
  },
  {
    id: "turncoat",
    title: "Turncoat Debate Challenge",
    category: "Debates & Battles",
    summary:
      "Impromptu turncoat round practice to boost mental agility and conquer stage fear.",
    mediaType: "debate",
  },
  {
    id: "bangalore-meetup",
    title: "Professional Meetup Bangalore",
    category: "Workshops & Meetups",
    summary:
      "Offline city networking mixer bringing CA, MBA, and tech builders together in Bangalore.",
    mediaType: "meetup",
  },
  {
    id: "cv-review",
    title: "CV Review & Mock Interviews",
    category: "Workshops & Meetups",
    summary:
      "One-on-one resume feedback directories and casing prep for competitive roles.",
    mediaType: "meetup",
  },
  {
    id: "mock-press-samay",
    title: "Mock Press & JAM 2.0 Reels",
    category: "Reels & Mock Press",
    summary:
      "High-energy mock press simulations and 60-second JAM clashes testing spontaneity, humor, and poise under cross-examination.",
    mediaType: "reel",
    externalPreviewNote: "Original video hosted on interactup.in gallery archive.",
  },
];

export const NETWORK_NODES: NetworkNode[] = [
  {
    id: "delhi-immersion",
    name: "New Delhi — Immersion & National Hub",
    region: "India • NCR",
    lat: 28.6139,
    lng: 77.209,
    kind: "verified-hub",
    verifiedLabel: "Flagship Immersion Hub",
    summary:
      "Host city for InteractUp's 2–7 day University Immersion Program—combining the Real Delhi Market Challenge, 10 mind games, and cultural circuit exposure.",
    audiences: ["colleges", "students"],
    highlights: [
      "University Immersion Program (2–7 Days)",
      "Real Delhi Market Challenge",
      "Deans, IQAC & Placement Cell Cohorts",
    ],
  },
  {
    id: "bangalore-meetup",
    name: "Bengaluru — Professionals & Builders Chapter",
    region: "India • Karnataka",
    lat: 12.9716,
    lng: 77.5946,
    kind: "verified-hub",
    verifiedLabel: "Offline City Chapter",
    summary:
      "Site of offline city networking mixers bringing CA, MBA, startup founders, and tech builders together without networking ego.",
    audiences: ["students", "companies", "founders"],
    highlights: [
      "Offline City Networking Mixers",
      "MBA/CA & Corporate Peer Alliances",
      "Startup & Tech Builder Community",
    ],
  },
  {
    id: "pan-india-campus",
    name: "Pan-India Campus Ecosystem (45+ Colleges)",
    region: "India • Multi-Region",
    lat: 21.1458,
    lng: 79.0882,
    kind: "conceptual-cluster",
    verifiedLabel: "Pan-India Campus Network",
    summary:
      "Connects 5,000+ student members across 45+ premier colleges participating in online debates, Connect Circles, and national competitions.",
    audiences: ["students", "colleges"],
    highlights: [
      "5,000+ Active Online Members",
      "120+ Speaking & Debate Showcases",
      "National Core Committee & Student Leaders",
    ],
  },
  {
    id: "global-summit",
    name: "International Youth Summit Pathway",
    region: "Global • Dec Edition",
    lat: 25.2048,
    lng: 55.2708,
    kind: "global-summit",
    verifiedLabel: "Global Summit Pathway",
    summary:
      "Cross-university international youth engagement and December summit pathway connecting standout student leaders, competition winners, and global peers.",
    audiences: ["founders", "students", "companies"],
    highlights: [
      "International Youth Summit (Dec Edition)",
      "Special Winners' Arena",
      "Global Youth Collaboration",
    ],
  },
  {
    id: "west-cluster",
    name: "Western Student & Startup Corridor",
    region: "India • West",
    lat: 19.076,
    lng: 72.8777,
    kind: "conceptual-cluster",
    verifiedLabel: "Regional Network",
    summary:
      "Connects student builders and startup teams across western India in STRAT-X, Casing Challenges, and Blueprint Syndicate cohorts.",
    audiences: ["students", "founders", "companies"],
    highlights: [
      "Remote National Competitions",
      "Blueprint Syndicate Co-Creation",
      "Founder's Office Internships",
    ],
  },
  {
    id: "east-cluster",
    name: "Eastern & Central Academic Corridor",
    region: "India • East",
    lat: 22.5726,
    lng: 88.3639,
    kind: "conceptual-cluster",
    verifiedLabel: "Regional Network",
    summary:
      "Connects student participants across eastern and central India in weekly fluency coaching, Connect Circles, and national hackathons.",
    audiences: ["students", "colleges"],
    highlights: [
      "Connect Circle Wellness Mixers",
      "Certified Fluency Coaching",
      "InteractUp Nexus National Hackathon",
    ],
  },
];

export const IMMERSION_PEDAGOGY = [
  {
    step: "01",
    title: "Applied Simulation",
    description:
      "Students navigate ambiguous briefs, live markets, and constrained resources.",
  },
  {
    step: "02",
    title: "Facilitated Debrief",
    description:
      "External trainers dissect decision-making, biases, and team dynamics after each round.",
  },
  {
    step: "03",
    title: "360° Observation",
    description:
      "Continuous tracking of leadership, composure, and analytical clarity beyond grades.",
  },
  {
    step: "04",
    title: "Faculty Insights",
    description:
      "Partner institutions receive a qualitative cohort summary of strengths and growth areas.",
  },
] as const;

export const IMMERSION_COMPETENCIES = [
  "Leadership & Decision-Making",
  "Teamwork & Collaboration",
  "Critical Thinking & Logic",
  "Communication & Negotiation",
  "Creativity & Innovation",
  "Adaptability & Composure",
  "Entrepreneurial Initiative",
  "Analytical & Data Reasoning",
  "Digital & Technical Fluency",
  "Ethical Judgement",
  "Executive Stage Presence",
  "Crisis & Resource Management",
] as const;

export const IMMERSION_MIND_GAMES: MindGameItem[] = [
  {
    id: "sealed-brief",
    number: "01",
    title: "The Sealed Brief",
    focus: "Information-Based Strategy",
    category: "Strategy & Logic",
    fit: "All Disciplines",
    description:
      "Teams decode incomplete briefs under shifting constraints to formulate a coherent, defensible strategy.",
  },
  {
    id: "blind-commander",
    number: "02",
    title: "Blind Commander",
    focus: "Communication & Coordination",
    category: "Leadership & Ethics",
    fit: "All Disciplines",
    description:
      "Tests precision of instruction, active listening, and trust when leaders and executors operate under asymmetry.",
  },
  {
    id: "survival-simulation",
    number: "03",
    title: "Survival Simulation",
    focus: "Resource Management",
    category: "Strategy & Logic",
    fit: "Management & Engineering",
    description:
      "High-pressure trade-offs forcing cohorts to allocate scarce assets and negotiate consensus.",
  },
  {
    id: "build-under-pressure",
    number: "04",
    title: "Build Under Pressure",
    focus: "Creative & Technical Execution",
    category: "Technical & Market",
    fit: "Engineering, Design & Product",
    description:
      "Rapid prototyping and problem execution against strict clocks and unexpected scope pivots.",
  },
  {
    id: "great-negotiation",
    number: "05",
    title: "The Great Negotiation",
    focus: "Strategic Decision-Making",
    category: "Strategy & Logic",
    fit: "Management & Law",
    description:
      "Multi-party deal-making where teams balance leverage, ethics, and long-term alliance value.",
  },
  {
    id: "final-code",
    number: "06",
    title: "The Final Code",
    focus: "Observation & Logic",
    category: "Strategy & Logic",
    fit: "All Disciplines",
    description:
      "Pattern recognition and deductive synthesis across multi-clue rounds.",
  },
  {
    id: "market-pulse",
    number: "07",
    title: "The Market Pulse",
    focus: "Quantitative & Pricing",
    category: "Technical & Market",
    fit: "Commerce, MBA & Tech",
    description:
      "Real-time pricing, margin calculation, and demand estimation under shifting market signals.",
  },
  {
    id: "digital-tech-sprint",
    number: "08",
    title: "Digital & Tech Sprint",
    focus: "Applied Technical Thinking",
    category: "Technical & Market",
    fit: "Engineering & Product",
    description:
      "Translating technical constraints into user-ready solutions with measurable outcomes.",
  },
  {
    id: "crisis-room",
    number: "09",
    title: "Crisis Room Simulation",
    focus: "Crisis Leadership",
    category: "Leadership & Ethics",
    fit: "All Disciplines",
    description:
      "Composure, stakeholder triage, and decisive public accountability during simulated organizational shocks.",
  },
  {
    id: "boardroom-ethics",
    number: "10",
    title: "Boardroom Ethics Dilemma",
    focus: "Ethical Judgement",
    category: "Leadership & Ethics",
    fit: "Management, Law & Liberal Arts",
    description:
      "Evaluating competing incentives where financial upside clashes with institutional responsibility.",
  },
];

export const IMMERSION_ITINERARY: ItineraryDay[] = [
  {
    id: "day-1",
    tabLabel: "Day 1",
    title: "Day 1 — Arrival, Workshops & Market Kickoff",
    items: [
      "Early-morning arrival in New Delhi & accommodation check-in",
      "Orientation, icebreakers, and introductory team-building challenges",
      "Expert-led interactive workshop & personality-based activities",
      "Strategic competitions and initial Real Delhi Market Challenge",
      "Evening live singer performance with interactive jamming session",
    ],
  },
  {
    id: "day-2",
    tabLabel: "Day 2",
    title: "Day 2 — High-Accountability Stages & Delhi Circuit",
    items: [
      "AdMack & Business Pitch rounds judged on composure and persuasion",
      "Curated Mind Games (The Sealed Brief, Crisis Room, Market Pulse)",
      "Guided Delhi heritage & civic landmark exposure",
      "360° behavioural debrief and InteractUp Credits tally",
      "Grand Finale, open-stage showcase & honours recognition",
    ],
  },
  {
    id: "day-3",
    tabLabel: "Day 3 (Standard)",
    title: "Day 3 — Synthesis, Faculty Insights & Check-Out",
    items: [
      "Closing reflection & peer feedback circle",
      "Qualitative cohort summary preparation for Deans / Faculty",
      "Post-immersion pathway briefing (International Youth Summit & Winners' Arena)",
      "Departure & check-out",
    ],
  },
  {
    id: "day-4-7",
    tabLabel: "Extendable (Day 3–7+)",
    title: "Extended Tracks — Industry Visits & Custom Departmental Sprints",
    items: [
      "Custom industry visits across New Delhi / NCR",
      "Deep-dive technical or management sprints calibrated to department syllabus",
      "Expanded heritage & governance circuit (+7 Delhi landmarks)",
      "Extended live market mentorship and final capstone pitch",
    ],
  },
];

export const DELHI_LANDMARKS = [
  {
    name: "India Gate",
    tag: "National Landmark",
    note: "Iconic civic monument along Kartavya Path offering historical context and evening reflection.",
  },
  {
    name: "Qutub Minar",
    tag: "UNESCO World Heritage",
    note: "12th-century sandstone tower and archaeological complex showcasing Delhi's architectural evolution.",
  },
  {
    name: "Humayun's Tomb",
    tag: "UNESCO World Heritage",
    note: "Celebrated Mughal garden-tomb architecture providing rich historical and design perspective.",
  },
  {
    name: "Lotus Temple",
    tag: "Architectural Icon",
    note: "Expressionist white marble landmark surrounded by reflecting pools and quiet landscaped grounds.",
  },
  {
    name: "Red Fort (Lal Qila)",
    tag: "UNESCO World Heritage",
    note: "Historic Mughal citadel and national symbol of India's heritage (subject to itinerary timing).",
  },
];

// First names verified from interactup.in assets; individual titles omitted until confirmed
export const CORE_COMMITTEE_MEMBERS: CommitteeMember[] = [
  { id: "megha", firstName: "Megha", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
  { id: "farahan", firstName: "Farahan", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
  { id: "nishita", firstName: "Nishita", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
  { id: "indhuja", firstName: "Indhuja", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
  { id: "deven", firstName: "Deven", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
  { id: "sai", firstName: "Sai", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
  { id: "ananya", firstName: "Ananya", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
  { id: "somyaditya", firstName: "Somyaditya", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
  { id: "vedika", firstName: "Vedika", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
  { id: "nayna", firstName: "Nayna", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
  { id: "nikhil", firstName: "Nikhil", displayRole: "National Core Committee", isPlaceholderRole: true, focusArea: "Core Leadership Team" },
];

export const SPEAK_BOOTH_PROMPTS = [
  "Should college degrees focus 50% on live market projects instead of exams?",
  "AI can write code and decks in seconds—what makes a young leader irreplaceable?",
  "Convince a sceptical investor in 30 seconds why campus communities build better founders.",
  "You have zero budget and 48 hours to launch a student initiative at your college. What's your first move?",
  "Why does stage fear hold back more careers than lack of technical skill?",
  "Pitch an innovation that bridges urban tech talent with Tier-2 and Tier-3 college builders.",
] as const;
