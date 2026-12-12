/* The free lifecycle audit landing pages, one per outreach niche. Each niche gets its own
   URL so an outreach message links to the page written for that reader, and each page can
   be measured and ranked on its own. One template (AppAudit) renders both from this data. */

export type AuditSlug = "braze" | "events" | "saas";

export type SampleIcon = "user" | "eye" | "cart" | "bag" | "bell" | "ticket" | "music" | "zap" | "card" | "clock";

/** The hero card: the journey with its leak, and the fix the audit hands back. */
export type AuditSample = {
  domain: string;
  leaks: number;
  steps: { icon: SampleIcon; name: string; status: string; state: "ok" | "leak" | "lost" }[];
  leak: { label: string; headline: string };
  fix:
    | {
        kind: "push";
        brand: string;
        title: string;
        body: string;
        /** Thumbnail shown on the right of the notification, as iOS does for rich pushes. */
        image?: string;
      }
    | {
        kind: "email";
        brand: string;
        /** Who the email is addressed to, as the mail client header shows it. Defaults to "you". */
        to?: string;
        /** Subject line as it shows in the mail client header. */
        subject: string;
        title: string;
        /** A live countdown, for held seats and carts. */
        countdown?: { label: string; seconds: number };
        /** Photo header of the email, for brands that sell an experience. */
        hero?: { image: string; alt: string; kicker: string; name: string };
        /** What this user did during the trial, for products that sell a habit. */
        recap?: TrialRecap;
        /** The thing being bought, as a ticket stub. */
        stub?: { icon: SampleIcon; item: string; sub: string; price: string };
        cta: string;
        /** Small print under the button. */
        note?: string;
      };
};

/** The body of a trial-ending email built from the user's own activity. */
export type TrialRecap = {
  kicker: string;
  total: { value: string; label: string };
  /** Tasks closed on each day of the trial; null for the days still to come. */
  days: (number | null)[];
  stats: { value: string; label: string }[];
  /** Teammates still active, named in the email. */
  team: { initials: string; name: string; color: string }[];
  teamNote: string;
  /** What stops working when the trial ends. */
  deadline: string;
};

export type Audit = {
  slug: AuditSlug;
  /** <title> and the label Brevo stores with the lead. */
  title: string;
  description: string;
  /** Accent colour for this niche: eyebrow, italic headline, numbers. */
  accent: string;
  eyebrow: string;
  headline: string;
  headlineEm: string;
  lede: string;
  sample: AuditSample;
  get: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  sprint: {
    name: string;
    duration: string;
    items: string[];
    after: string;
  };
  /** Case studies that prove this niche, by project slug. */
  proof: string[];
  stack: string;
  faq: { q: string; a: string }[];
  form: { siteLabel: string; question: string; options: string[] };
};

const FREE_FAQ = {
  q: "Is it really free?",
  a: "Yes. I take on a few each month. If it's useful, the sprint is the next step; if not, the audit is yours to keep.",
};

const PRICE_FAQ = {
  q: "How much is the sprint?",
  a: "A fixed price for a fixed scope, agreed after the audit once we both know what needs doing. No hourly billing, no surprises.",
};

export const audits: Audit[] = [
  {
    slug: "braze",
    title: "Free Braze lifecycle audit",
    description:
      "A free audit of your Braze lifecycle, done as a real user: every email, push and in-app message from sign-up to day 7, the three biggest leaks, and one of them rebuilt.",
    accent: "#8fa0ff",
    eyebrow: "Free Braze audit",
    headline: "See your Braze lifecycle",
    headlineEm: "the way your users do.",
    lede:
      "For a week I sign up, browse and drop off like a real user, and log every email, push and in-app message you send. You get a private page with the three things costing you the most, and one of them rebuilt.",
    sample: {
      domain: "yourapp.com",
      leaks: 3,
      steps: [
        { icon: "user", name: "Sign up", status: "Welcome sent", state: "ok" },
        { icon: "eye", name: "Browse", status: "Push day 1", state: "ok" },
        { icon: "cart", name: "Cart", status: "Nothing sent", state: "leak" },
        { icon: "bag", name: "Purchase", status: "Lost", state: "lost" },
      ],
      leak: { label: "Leak 01 · Abandoned cart", headline: "0 messages in 72 hours" },
      fix: {
        kind: "push",
        brand: "yourapp",
        title: "Your cart is still here",
        body: "2 items saved for you. Finish checkout before they're gone.",
        image: "/audit/sneakers.webp",
      },
    },
    get: [
      {
        title: "Your lifecycle, mapped",
        body: "Every email, push and in-app message from sign-up to day 7, with timing and channel.",
      },
      {
        title: "The three biggest leaks",
        body: "Where new users stall, where channels clash or go quiet, with screenshots of what they actually get.",
      },
      {
        title: "One fix, built",
        body: "One message or Canvas step rewritten and designed in your brand, ready to brief into Braze.",
      },
    ],
    steps: [
      {
        title: "Send your app or site",
        body: "Two minutes: the link, the channels you run and anything I should know.",
      },
      {
        title: "I use it as a new user",
        body: "Seven days of sign-up, browsing and dropping off, logging every message that arrives.",
      },
      {
        title: "You get a private page",
        body: "The map, the three leaks and the rebuilt message. A 20-minute walkthrough if you want one.",
      },
    ],
    sprint: {
      name: "Braze Health Check + Sprint",
      duration: "3–4 weeks",
      items: [
        "Canvas and segment review, with what to merge, fix or retire",
        "Liquid and Connected Content templates your team can reuse",
        "Frequency capping, quiet hours and deliverability checked",
        "Your weakest journey rebuilt (onboarding, activation or winback) with its measurement",
      ],
      after: "After the sprint, if you want it: a part-time lifecycle lead, monthly.",
    },
    proof: ["content-cards", "bark", "transactional-comms-redesign"],
    stack: "Braze · SFMC · SQL · Liquid · AMPscript",
    faq: [
      {
        q: "Do you need access to our Braze?",
        a: "No. The audit only uses what a real user receives. Access comes later, and only if you go ahead with the sprint.",
      },
      FREE_FAQ,
      PRICE_FAQ,
      {
        q: "Who's behind this?",
        a: "Mario Calvo, CRM and lifecycle consultant. Lifecycle at Fever and Magnific, now at The Knot Worldwide.",
      },
    ],
    form: {
      siteLabel: "Your app or website",
      question: "Which channels do you run in Braze?",
      options: ["Email", "Push", "In-app", "SMS", "Content Cards"],
    },
  },
  {
    slug: "events",
    title: "Free event lifecycle audit",
    description:
      "A free audit of your event emails, done as a real fan: waitlist, presale, on-sale, abandoned checkout and post-event, the three gaps costing you tickets, and one email rebuilt.",
    accent: "#f2b45a",
    eyebrow: "Free event lifecycle audit",
    headline: "Every email from “notify me”",
    headlineEm: "to the show, audited.",
    lede:
      "I join your waitlist, start a checkout and leave it, the way a real fan would. You get a private page with what you send, what's missing, and one email rebuilt in your brand.",
    sample: {
      domain: "yourvenue.com",
      leaks: 3,
      steps: [
        { icon: "bell", name: "Waitlist", status: "Confirmed", state: "ok" },
        { icon: "ticket", name: "On-sale", status: "Email sent", state: "ok" },
        { icon: "cart", name: "Checkout", status: "Nothing sent", state: "leak" },
        { icon: "music", name: "The show", status: "Seat lost", state: "lost" },
      ],
      leak: { label: "Leak 01 · Abandoned checkout", headline: "0 emails in 72 hours" },
      fix: {
        kind: "email",
        brand: "yourvenue",
        subject: "Your 2 seats for Jazz Night are still held",
        title: "Your seats are still held",
        countdown: { label: "Held for", seconds: 14 * 60 + 59 },
        hero: {
          image: "/audit/jazz-night.webp",
          alt: "A saxophonist playing on a small jazz club stage",
          kicker: "Sat 21:00 · Main room",
          name: "Jazz Night",
        },
        stub: { icon: "ticket", item: "Jazz Night · Sat 21:00", sub: "2 tickets · Row F", price: "€58" },
        cta: "Complete booking",
      },
    },
    get: [
      {
        title: "Your fan journey, mapped",
        body: "Waitlist, presale, on-sale, abandoned checkout, confirmation, reminder and review: what you send at each step.",
      },
      {
        title: "The three gaps costing you tickets",
        body: "With proof from your own site and from the inbox of a fan who signed up.",
      },
      {
        title: "One email, rebuilt",
        body: "Redesigned in your brand and ready for Klaviyo, Mailchimp, Braze, SFMC or Brevo.",
      },
    ],
    steps: [
      {
        title: "Send your site",
        body: "And an upcoming event, if you have one on sale. Two minutes.",
      },
      {
        title: "I go through it as a fan",
        body: "Five days of waitlist, presale and a checkout left halfway, logging every email.",
      },
      {
        title: "You get a private page",
        body: "The journey, the three gaps and the rebuilt email. A 20-minute walkthrough if you want one.",
      },
    ],
    sprint: {
      name: "Event Lifecycle Sprint",
      duration: "2 weeks",
      items: [
        "Launch cycle: waitlist, presale, on-sale and last tickets, built once and reused for every date",
        "Or post-purchase: confirmation, reminder with the ticket, review and the next show",
        "Templates in your tool, with the segments and timing set up",
        "A results check two weeks after the first send",
      ],
      after: "After the sprint, if you want it: monthly support for every new date.",
    },
    proof: ["event-lifecycle-automation", "transactional-comms-redesign", "tourism-lifecycle"],
    stack: "Klaviyo · Mailchimp · Braze · SFMC · Brevo",
    faq: [
      {
        q: "Is this for a small venue too?",
        a: "If you sell tickets online and send at least one email per event, yes.",
      },
      FREE_FAQ,
      PRICE_FAQ,
      {
        q: "Who's behind this?",
        a: "Mario Calvo, CRM and lifecycle consultant. Built the event lifecycle at Fever, including Candlelight, now at The Knot Worldwide.",
      },
    ],
    form: {
      siteLabel: "Your website",
      question: "What do you send emails with?",
      options: ["Klaviyo", "Mailchimp", "Braze", "SFMC", "Brevo", "Other"],
    },
  },
  {
    slug: "saas",
    title: "Free lifecycle audit for apps & SaaS",
    description:
      "A free lifecycle audit for apps and SaaS, done as a real new user: every email, push and in-app message from sign-up to the end of the trial, the three leaks between sign-up and paid, and one of them rebuilt.",
    accent: "#5fd4b8",
    eyebrow: "Free lifecycle audit · Apps & SaaS",
    headline: "Find where your new users",
    headlineEm: "go quiet.",
    lede:
      "I sign up for your product and use it like a real new user for a week: set up, drop off, let the trial run out. I log every email, push and in-app message you send, and every one you don't. You get a private page with the three leaks between sign-up and paid, and one of them rebuilt.",
    sample: {
      domain: "yourproduct.com",
      leaks: 3,
      steps: [
        { icon: "user", name: "Sign up", status: "Welcome sent", state: "ok" },
        { icon: "zap", name: "Set up", status: "Tips day 1", state: "ok" },
        { icon: "clock", name: "Trial ends", status: "Nothing sent", state: "leak" },
        { icon: "card", name: "Upgrade", status: "Churned", state: "lost" },
      ],
      leak: { label: "Leak 01 · Trial ending", headline: "0 messages before day 14" },
      fix: {
        kind: "email",
        brand: "yourproduct",
        to: "Alex",
        subject: "Alex, your workspace goes read-only on Friday",
        title: "Alex, here's what you built in 11 days",
        recap: {
          kicker: "Your trial · Day 11 of 14",
          total: { value: "38", label: "tasks closed" },
          days: [2, 4, 1, 5, 3, 0, 1, 4, 6, 5, 7, null, null, null],
          stats: [
            { value: "4", label: "projects" },
            { value: "6", label: "automations" },
            { value: "2", label: "teammates" },
          ],
          team: [
            { initials: "P", name: "Priya", color: "#8fa0ff" },
            { initials: "S", name: "Sam", color: "#f2b45a" },
          ],
          teamNote: "are still working in Q3 launch",
          deadline: "On Friday, projects and automations go read-only.",
        },
        cta: "Keep my workspace",
        note: "Pro · €12 per seat a month · Cancel anytime",
      },
    },
    get: [
      {
        title: "Your onboarding, mapped",
        body: "Every email, push and in-app message from sign-up to the end of the trial, with timing, channel and what triggers it.",
      },
      {
        title: "The three biggest leaks",
        body: "Where new users stall before they activate, where the trial ends in silence, where the upgrade never gets asked for.",
      },
      {
        title: "One fix, built",
        body: "One message or step rewritten and designed in your brand, with the event that should trigger it.",
      },
    ],
    steps: [
      {
        title: "Send your product",
        body: "Two minutes: the link, the plan or trial I should sign up for, and the tool you send with.",
      },
      {
        title: "I use it as a new user",
        body: "A week of sign-up, set-up and dropping off, logging every message that arrives and every gap.",
      },
      {
        title: "You get a private page",
        body: "The map, the three leaks and the rebuilt message. A 20-minute walkthrough if you want one.",
      },
    ],
    sprint: {
      name: "Activation Sprint",
      duration: "2–3 weeks",
      items: [
        "Onboarding across email, in-app and push, tied to your activation event",
        "Trial-to-paid sequence: value recap, last days, and the ask",
        "The event map with your product team: which action triggers which message",
        "Activation and conversion measured, so you know what moved",
      ],
      after: "After the sprint, if you want it: monthly lifecycle support.",
    },
    proof: ["content-cards", "bark", "transactional-comms-redesign"],
    stack: "Braze · Iterable · SFMC · SQL · Liquid",
    faq: [
      {
        q: "Do you need access to our product or data?",
        a: "No. The audit only uses what a real new user sees and receives. Access comes later, and only if you go ahead with the sprint.",
      },
      FREE_FAQ,
      PRICE_FAQ,
      {
        q: "Who's behind this?",
        a: "Mario Calvo, CRM and lifecycle consultant. In-product and lifecycle at Magnific (Freepik) and Fever, now at The Knot Worldwide.",
      },
    ],
    form: {
      siteLabel: "Your product's website",
      question: "What do you send lifecycle messages with?",
      options: ["Customer.io", "Braze", "Intercom", "HubSpot", "Iterable", "Other"],
    },
  },
];

export const auditBySlug = (slug: string) => audits.find((a) => a.slug === slug);
