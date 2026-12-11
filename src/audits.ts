/* The free lifecycle audit landing pages, one per outreach niche. Each niche gets its own
   URL so an outreach message links to the page written for that reader, and each page can
   be measured and ranked on its own. One template (AppAudit) renders both from this data. */

export type AuditSlug = "braze" | "events";

export type SampleIcon = "user" | "eye" | "cart" | "bag" | "bell" | "ticket" | "music";

/** The hero card: the journey with its leak, and the fix the audit hands back. */
export type AuditSample = {
  domain: string;
  leaks: number;
  steps: { icon: SampleIcon; name: string; status: string; state: "ok" | "leak" | "lost" }[];
  leak: { label: string; headline: string };
  fix:
    | { kind: "push"; brand: string; title: string; body: string }
    | {
        kind: "email";
        brand: string;
        title: string;
        timer: string;
        item: string;
        itemSub: string;
        price: string;
        cta: string;
      };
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
  facts: string[];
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
    facts: ["Free", "No Braze access needed", "Ready in 7 days"],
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
    facts: ["Free", "Ready in 5 days", "From someone who ran event lifecycle at Fever"],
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
        title: "Your seats are still held",
        timer: "Held for 14:59",
        item: "Jazz Night · Sat 21:00",
        itemSub: "2 tickets · Row F",
        price: "€58",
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
];

export const auditBySlug = (slug: string) => audits.find((a) => a.slug === slug);
