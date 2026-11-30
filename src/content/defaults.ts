import { services, type Service } from "@/content/services";

export type Pair = [string, string];
const P = (a: string, b: string): Pair => [a, b];

export type ReceptionistPage = {
  eyebrow: string;
  title: string;
  intro: string;
  metaTitle: string;
  description: string;
  does: { t: string; d: string }[];
  steps: Pair[];
  limits: string[];
  faqs: Pair[];
};

export type AboutPage = {
  title: string;
  intro: string;
  principles: { t: string; d: string }[];
  now: string[];
};

// Everything below is the built-in text of the public site. The admin "Site content" page can override
// any group; the site falls back to these defaults when nothing has been saved.
export const defaults = {
  "home.hero": {
    eyebrow: "Small tech studio",
    line1: "Chatbots that answer.",
    line2: "Websites that load.",
    line3: "Apps that work.",
    intro:
      "Zelvan Labs is a small tech studio. We design, build and look after the digital side of your business, from the first sketch to launch and after.",
    cta: "Start a project",
    demoLink: "Talk to our demo bot",
  },
  "home.services": {
    items: [
      { name: "Chatbots", desc: "Answer repeat questions from your own documents, day and night.", items: "support bots, lead qualification, document Q&A, WhatsApp and Slack bots" },
      { name: "Websites", desc: "Fast, clear sites that turn visitors into enquiries.", items: "marketing sites, landing pages, content editing, SEO setup, analytics" },
      { name: "Apps", desc: "Custom tools that take manual work off your team.", items: "dashboards, client portals, booking systems, internal tools, MVPs" },
    ],
    note: "Something else? Automations, integrations and APIs are part of the job too.",
    noteLink: "Tell us what you need.",
  },
  "home.receptionist": {
    eyebrow: "Our first product",
    title: "An AI receptionist for clinics and local businesses.",
    text: "It answers common questions, books appointments into your calendar and hands anything tricky to a person. Open about being a bot, and honest about what it cannot do.",
    cta: "See how it works",
  },
  "home.process": {
    title: "How we work",
    steps: [
      P("Scope call", "A free 30-minute conversation about what you need, who it's for and what success looks like."),
      P("Fixed quote", "A written scope, timeline and price you can sign. No hourly surprises."),
      P("Build in the open", "You see a working demo every week, and can steer while it's still cheap to change."),
      P("Launch and support", "We deploy it, hand over everything, and stay on for changes."),
    ],
  },
  "home.faq": {
    title: "Questions",
    items: [
      P("How much does a project cost?", "It depends on scope. Small websites and chatbots usually need a short call first so we understand what you need. Every project gets a fixed-price written quote before any work starts."),
      P("How long does it take?", "Typical small projects take 2 to 6 weeks depending on scope. Larger web apps take longer, and the timeline is written into your quote."),
      P("Who owns the code?", "You do. Once the project is paid for, the code, designs and everything we build for it belong to you."),
      P("Do you work with clients outside Pakistan?", "Yes. We are remote-first and work with clients worldwide. Payment is by international bank transfer."),
      P("What happens after launch?", "We hand everything over. If you want, we offer optional monthly support for fixes, updates and improvements."),
    ],
  },
  "site.contact": {
    title: "Tell us what you are building",
    text: "A few lines is enough. We read every message and reply within one business day, usually to set up a free scope call.",
    bullets: ["Reply within one business day", "Free 30-minute scope call", "Fixed written quote before any work"],
    email: "zelvanlabs@gmail.com",
  },
  "site.footer": {
    blurb: "A small tech studio building chatbots, websites and web apps. Based in Karachi, working worldwide.",
    promises: ["Free scope call.", "Fixed quote.", "Weekly demos."],
  },
  "page.chatbots": services.chatbots,
  "page.websites": services.websites,
  "page.apps": services.apps,
  "page.receptionist": {
    eyebrow: "Our first product",
    title: "An AI receptionist that never misses a message.",
    intro:
      "Customers message at night, at lunch and when your desk is busy. The AI receptionist answers common questions, books appointments into your calendar and passes anything tricky to a person.",
    metaTitle: "AI receptionist for clinics and local businesses",
    description:
      "An AI receptionist that answers common questions, books appointments into your calendar and hands over to a person, on your website and messaging apps.",
    does: [
      { t: "Answers common questions", d: "Opening hours, services, location, preparation, policies. It answers from the information you give it and nothing else." },
      { t: "Books appointments", d: "Checks your calendar for free times, books the slot and confirms it to the customer, only after the calendar confirms it." },
      { t: "Collects the details", d: "Takes a name, contact details and the reason for the visit, so your staff start with the full picture." },
      { t: "Hands over to a person", d: "When a question is outside what it knows, or someone asks for a human, it passes the conversation to you with a short summary." },
    ],
    steps: [
      P("Tell us how your front desk works", "A short call about the questions you get, your opening times, services and booking rules."),
      P("We set it up with your information", "We load your answers, connect your calendar and set the limits on what the receptionist may and may not say."),
      P("You try it before anyone else does", "You test with real and awkward questions in a working demo and we adjust until you are happy with it."),
      P("It goes live on your channels", "Your website chat first, and messaging apps where they suit your business. We watch the first conversations and tune it."),
    ],
    limits: [
      "It does not give medical, legal or financial advice. For a clinic, it never diagnoses and tells people to call or visit for anything urgent.",
      "It says it is an automated assistant, so nobody is misled.",
      "If it does not know, it says so and passes the question to a person instead of guessing.",
      "It only confirms a booking after your calendar confirms it.",
    ],
    faqs: [
      P("Which businesses is it for?", "Anywhere that answers the same questions and takes appointments all day: clinics, dentists, salons, physio, tutors, repair shops and similar local services."),
      P("Which calendar does it work with?", "Google Calendar is our usual choice. If you use something else, tell us on the call and we will say honestly whether it can be connected."),
      P("Is it a voice agent?", "No. It is a text receptionist for website chat and messaging apps. A phone voice agent is a different product and not something we offer right now."),
      P("What does it cost?", "It depends on the channels, the calendar setup and how much information it needs to know. We give you a fixed written quote after a free scope call."),
      P("What about patient or customer privacy?", "We agree up front what the receptionist collects and where it is stored, and keep it to what is needed to book and answer. We explain this in plain words in your quote."),
    ],
  } satisfies ReceptionistPage,
  "page.about": {
    title: "A small studio, on purpose.",
    intro:
      "Zelvan Labs is a small tech studio based in Karachi, Pakistan. We design, build and look after chatbots, websites and web apps for businesses, working remotely with clients anywhere.",
    principles: [
      { t: "Plain language", d: "No jargon and no buzzwords. We explain what we are building and why, in words anyone on your team can follow." },
      { t: "Fixed quotes", d: "A written scope, timeline and price before work starts, so there are no hourly surprises." },
      { t: "Weekly demos", d: "You see working progress every week and can steer while changes are still cheap." },
      { t: "You own it", d: "Once a project is paid for, the code and everything we build for it is yours." },
      { t: "Honest about limits", d: "If something will not work well, or you do not need it, we say so, even when it means a smaller project." },
      { t: "Small on purpose", d: "You deal with the people doing the work, and every project gets real attention." },
    ],
    now: [
      "We are early, and we would rather say so than pretend otherwise. Right now we are building our own products and demos in the open, starting with an AI receptionist for clinics and local businesses.",
      "That means new clients get close attention from the people building their project, and a studio that is still sharpening how it works, fast.",
      "Clients pay by international bank transfer, and we work in your time zone where we can.",
    ],
  } satisfies AboutPage,
} satisfies Record<string, unknown>;

export type Defaults = typeof defaults;
export type ContentKey = keyof Defaults;
export type { Service };
