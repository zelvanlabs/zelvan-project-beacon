// Describes the admin editor for each group of site text (keys match src/content/defaults.ts).
export type Field =
  | { k: "text"; name: string; label: string; hint?: string }
  | { k: "area"; name: string; label: string; hint?: string }
  | { k: "strings"; name: string; label: string; hint?: string; area?: boolean }
  | { k: "items"; name: string; label: string; of: Field[]; noun: string }
  | { k: "pairs"; name: string; label: string; a: string; b: string; noun: string };

export type Group = { key: string; section: string; title: string; description: string; fields: Field[] };

const offers = (noun = "card"): Field => ({
  k: "items", name: "offers", label: "What this covers", noun,
  of: [{ k: "text", name: "t", label: "Title" }, { k: "area", name: "d", label: "Description" }],
});

const servicePage = (key: string, title: string): Group => ({
  key, section: "Service pages", title, description: "Text of this service page.",
  fields: [
    { k: "text", name: "eyebrow", label: "Small label above the headline" },
    { k: "text", name: "title", label: "Headline" },
    { k: "area", name: "intro", label: "Intro paragraph" },
    offers(),
    { k: "strings", name: "forWho", label: "Good fit for (short tags)" },
    { k: "pairs", name: "steps", label: "How it works", a: "Step title", b: "Step text", noun: "step" },
    { k: "pairs", name: "faqs", label: "Questions", a: "Question", b: "Answer", noun: "question" },
    { k: "text", name: "metaTitle", label: "Browser and search title", hint: "Shown in the browser tab and on Google." },
    { k: "area", name: "description", label: "Search description", hint: "About 150 characters." },
  ],
});

export const groups: Group[] = [
  {
    key: "home.hero", section: "Home page", title: "Hero (top of the home page)", description: "The big headline area.",
    fields: [
      { k: "text", name: "eyebrow", label: "Small label" },
      { k: "text", name: "line1", label: "Headline line 1" },
      { k: "text", name: "line2", label: "Headline line 2" },
      { k: "text", name: "line3", label: "Headline line 3 (shown in amber)" },
      { k: "area", name: "intro", label: "Intro paragraph" },
      { k: "text", name: "cta", label: "Main button text" },
      { k: "text", name: "demoLink", label: "Link text under the button" },
    ],
  },
  {
    key: "home.services", section: "Home page", title: "Services cards", description: "The three cards under the hero.",
    fields: [
      {
        k: "items", name: "items", label: "Cards (keep three, in order: chatbots, websites, apps)", noun: "card",
        of: [
          { k: "text", name: "name", label: "Name" },
          { k: "area", name: "desc", label: "Short description" },
          { k: "text", name: "items", label: "Typical deliverables (comma separated)" },
        ],
      },
      { k: "text", name: "note", label: "Line under the cards" },
      { k: "text", name: "noteLink", label: "Link text in that line" },
    ],
  },
  {
    key: "home.receptionist", section: "Home page", title: "AI receptionist banner", description: "The banner between services and process.",
    fields: [
      { k: "text", name: "eyebrow", label: "Small label" },
      { k: "text", name: "title", label: "Headline" },
      { k: "area", name: "text", label: "Text" },
      { k: "text", name: "cta", label: "Link text" },
    ],
  },
  {
    key: "home.process", section: "Home page", title: "How we work", description: "The timeline on the home page.",
    fields: [
      { k: "text", name: "title", label: "Section title" },
      { k: "pairs", name: "steps", label: "Steps", a: "Step title", b: "Step text", noun: "step" },
    ],
  },
  {
    key: "home.faq", section: "Home page", title: "Questions (FAQ)", description: "The FAQ on the home page.",
    fields: [
      { k: "text", name: "title", label: "Section title" },
      { k: "pairs", name: "items", label: "Questions", a: "Question", b: "Answer", noun: "question" },
    ],
  },
  servicePage("page.chatbots", "Chatbots page"),
  servicePage("page.websites", "Websites page"),
  servicePage("page.apps", "Web apps page"),
  {
    key: "page.receptionist", section: "Other pages", title: "AI receptionist page", description: "Text of the AI receptionist page.",
    fields: [
      { k: "text", name: "eyebrow", label: "Small label" },
      { k: "text", name: "title", label: "Headline" },
      { k: "area", name: "intro", label: "Intro paragraph" },
      { k: "items", name: "does", label: "What it does", noun: "card", of: [{ k: "text", name: "t", label: "Title" }, { k: "area", name: "d", label: "Description" }] },
      { k: "pairs", name: "steps", label: "How we set it up", a: "Step title", b: "Step text", noun: "step" },
      { k: "strings", name: "limits", label: "What it will not do", area: true },
      { k: "pairs", name: "faqs", label: "Questions", a: "Question", b: "Answer", noun: "question" },
      { k: "text", name: "metaTitle", label: "Browser and search title" },
      { k: "area", name: "description", label: "Search description" },
    ],
  },
  {
    key: "page.about", section: "Other pages", title: "About page", description: "Text of the About page.",
    fields: [
      { k: "text", name: "title", label: "Headline" },
      { k: "area", name: "intro", label: "Intro paragraph" },
      { k: "items", name: "principles", label: "Principles", noun: "card", of: [{ k: "text", name: "t", label: "Title" }, { k: "area", name: "d", label: "Description" }] },
      { k: "strings", name: "now", label: "What we are building (paragraphs)", area: true },
    ],
  },
  {
    key: "site.contact", section: "Site-wide", title: "Contact details and text", description: "Contact section, contact page and the email shown across the site.",
    fields: [
      { k: "text", name: "title", label: "Heading" },
      { k: "area", name: "text", label: "Text" },
      { k: "strings", name: "bullets", label: "Check points" },
      { k: "text", name: "email", label: "Public email address", hint: "Shown on the site. Lead notification emails are set separately." },
    ],
  },
  {
    key: "site.footer", section: "Site-wide", title: "Footer", description: "Text at the bottom of every page.",
    fields: [
      { k: "area", name: "blurb", label: "About line" },
      { k: "strings", name: "promises", label: "Promises (shown with dots between)" },
    ],
  },
];
