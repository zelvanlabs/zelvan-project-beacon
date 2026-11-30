export type Service = {
  slug: "chatbots" | "websites" | "apps";
  name: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  intro: string;
  offers: { t: string; d: string }[];
  forWho: string[];
  steps: [string, string][];
  faqs: [string, string][];
};

export const services: Record<Service["slug"], Service> = {
  chatbots: {
    slug: "chatbots",
    name: "Chatbots",
    metaTitle: "Chatbots and AI assistants for business",
    description:
      "Chatbots for your website, WhatsApp and Instagram that answer from your own information, book appointments and hand over to a person when needed.",
    eyebrow: "Chatbots",
    title: "Chatbots that answer your customers, day and night.",
    intro:
      "A chatbot is only useful if it answers from your real information and knows when to hand over to a person. We build bots that do both, for your website and your messaging channels.",
    offers: [
      { t: "Support bots", d: "Answer the questions you get every day, such as opening hours, services, delivery and policies, using your own documents." },
      { t: "Booking assistants", d: "Check availability, book into your calendar and confirm by message, with a clear handover when someone needs a person." },
      { t: "Lead qualification", d: "Ask the right questions, collect contact details and send you a tidy summary instead of a cold inbox." },
      { t: "Document Q&A", d: "Let customers or staff search manuals, catalogues and policies in plain language and get an answer with its source." },
    ],
    forWho: ["Clinics and salons", "Local service businesses", "Online shops", "Agencies with repeat enquiries"],
    steps: [
      ["List the questions", "We collect the questions people really ask, from your inbox, calls and messages, and the documents that hold the answers."],
      ["Build the knowledge", "We set up the bot to answer only from your information, to say so when it does not know, and to pass those questions to a person."],
      ["Test in the open", "Every week you try a working version with real and tricky questions, and we fix what it gets wrong."],
      ["Launch and tune", "We put it live on your site or channel, watch the first conversations, and improve it from what people actually ask."],
    ],
    faqs: [
      ["Will it make things up?", "We limit the bot to your information, tell it to say when it does not know, and test it with tricky questions before launch. No bot is perfect, so we also give it a clear way to pass a conversation to a person."],
      ["Which channels can it run on?", "Your website chat for certain, and messaging apps such as WhatsApp or Instagram depending on the setup and each platform's rules. We tell you honestly what is possible for your case during the scope call."],
      ["Will it replace my staff?", "No. It takes the repeat questions off their plate so they can spend time on the conversations that need a person."],
      ["Does it tell people it is a bot?", "Yes. We build bots that are open about being automated. It builds trust and keeps you on the right side of platform rules."],
      ["What do you need from me?", "Access to the documents and answers you already use, an hour or two at the start, and a few minutes each week to try the latest demo."],
    ],
  },
  websites: {
    slug: "websites",
    name: "Websites",
    metaTitle: "Fast, clear websites for small businesses",
    description:
      "Fast, clear websites and landing pages that turn visitors into enquiries, with content you can edit and a solid search and analytics setup.",
    eyebrow: "Websites",
    title: "Websites that load fast and make it easy to get in touch.",
    intro:
      "Most business sites lose people in the first few seconds: slow, cluttered, unclear what to do next. We build sites that are quick, easy to read and easy to act on.",
    offers: [
      { t: "Marketing sites", d: "A clear story about what you do, who it is for and how to start, on every screen size." },
      { t: "Landing pages", d: "Focused pages for a campaign or a single service, built to turn visits into enquiries." },
      { t: "Booking sites", d: "Let customers pick a time and book, with the details sent straight to you." },
      { t: "Content you can edit", d: "Change text, images and pages yourself without calling a developer." },
      { t: "Search foundations", d: "Sensible titles, page speed, structure and a sitemap, so search engines can understand your site." },
      { t: "Analytics", d: "Simple, privacy-respecting tracking so you can see what is working." },
    ],
    forWho: ["New businesses", "Local services", "Consultants and agencies", "Anyone with a site that feels slow or dated"],
    steps: [
      ["Scope and sitemap", "We agree the pages, the goal of each page and what a visitor should do next."],
      ["Design in the open", "You see real pages early, not just pictures, and give feedback while changes are cheap."],
      ["Build and fill", "We build the site and place your content, and we flag anything that is missing before launch."],
      ["Launch and hand over", "Domain, hosting, analytics and a short walkthrough. The accounts are in your name and the site is yours."],
    ],
    faqs: [
      ["Can I edit the site myself?", "Yes. We set it up so you can change text, images and pages without code, and we show you how."],
      ["Do you handle the domain and hosting?", "We can set both up for you. The accounts are created in your name, so you stay in control."],
      ["Can you redo my existing site?", "Yes. We can improve what you have or rebuild it if that makes more sense, and we will tell you honestly which."],
      ["Will it rank on Google?", "We build the technical foundations properly, but nobody can honestly promise a ranking. Good content over time is what moves it, and we can advise on that."],
      ["How long does it take?", "Small sites usually take a few weeks. The timeline is written into your quote before we start."],
    ],
  },
  apps: {
    slug: "apps",
    name: "Web apps",
    metaTitle: "Custom web apps and internal tools",
    description:
      "Custom web apps, dashboards, client portals and internal tools that take manual work off your team, built in weekly slices you can see and steer.",
    eyebrow: "Web apps",
    title: "Custom web apps that take manual work off your team.",
    intro:
      "If your team keeps copying data between spreadsheets, chasing updates by message or doing the same task by hand every week, a small purpose-built app often pays for itself quickly.",
    offers: [
      { t: "Dashboards", d: "One place to see the numbers that matter, updated from your real data." },
      { t: "Client portals", d: "Let clients sign in to see progress, files and invoices instead of emailing you for updates." },
      { t: "Booking and scheduling", d: "Systems that handle availability, reminders and changes without back-and-forth." },
      { t: "Internal tools", d: "Replace the spreadsheet and chat thread that run a process with something built for it." },
      { t: "MVPs", d: "A focused first version of a product idea, built quickly so you can learn from real users." },
      { t: "Integrations", d: "Connect the tools you already use so data flows between them without retyping." },
    ],
    forWho: ["Teams that run on spreadsheets", "Service businesses with client updates", "Founders testing an idea", "Anyone repeating the same task by hand"],
    steps: [
      ["Map the workflow", "We follow how the work happens today, find where time is lost and agree what the first version must do."],
      ["Prototype", "You click through a working prototype early, so we agree on how it should behave before the heavy building starts."],
      ["Build in weekly slices", "Each week adds a usable piece. You see it, use it and steer the next one."],
      ["Launch and support", "We deploy it, move your data across, hand over the code and stay on for changes."],
    ],
    faqs: [
      ["What is an MVP?", "The smallest version of a product that is useful to real users. It lets you test the idea before paying to build everything."],
      ["Can you extend a system I already have?", "Often, yes. We look at what you have during the scope call and tell you honestly whether to extend it or replace it."],
      ["Where does my data live?", "On infrastructure we agree on in the quote, in accounts under your name wherever possible, so you are never locked in."],
      ["Do you build mobile apps?", "We build web apps that work well on phones and tablets. We do not build native iOS or Android apps at the moment."],
      ["Who owns the code?", "You do. Once the project is paid for, the code and everything we build for it is yours."],
    ],
  },
};
