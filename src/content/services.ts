export type Service = {
  slug: "chatbots" | "automation";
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
  automation: {
    slug: "automation",
    name: "Agents and automation",
    metaTitle: "Workflow automation and AI agents for business",
    description:
      "Automations and AI agents that connect your tools, handle routine steps like lead routing and follow-ups, and ask a person before anything important happens.",
    eyebrow: "Agents and automation",
    title: "Automations that take repeat work off your team.",
    intro:
      "Most small businesses lose hours every week copying details between inboxes, sheets and calendars. We connect your tools and add AI agents where judgement is needed, so routine work runs itself and a person stays in charge of the exceptions.",
    offers: [
      { t: "Lead capture and routing", d: "New enquiries from your site, email or messages land in one place, get tagged and reach the right person quickly." },
      { t: "Follow-ups and reminders", d: "Confirmations, reminders and check-in messages go out on time, without someone remembering to send them." },
      { t: "Documents and data", d: "Pull details from forms, invoices and emails into your sheet or system, with anything unclear flagged for a person." },
      { t: "AI agents with approval", d: "An agent that reads a request, drafts the reply or the update, and waits for your yes before it sends or changes anything." },
    ],
    forWho: ["Clinics and salons", "Agencies", "Online shops", "Consultants and law firms"],
    steps: [
      ["Map the routine", "We walk through the work your team repeats each week, who does it, which tools it touches and where it goes wrong."],
      ["Design it with approvals", "We decide what runs on its own, what needs a person's yes, and what the system should never do."],
      ["Test on real examples", "We run it on your own past cases first, show you the results, and fix what it gets wrong before it touches anything live."],
      ["Launch and watch", "It goes live on a small slice of work first. We watch it, tune it and hand over a plain-language guide."],
    ],
    faqs: [
      ["Which tools can you connect?", "Most common ones, such as email, Google Workspace, spreadsheets, calendars and popular CRMs and messaging apps. If your tool has no way to connect, we tell you honestly on the scope call."],
      ["Is it safe to let an AI act for us?", "We keep an agent's permissions narrow, log what it does, and put a person's approval in front of anything important, such as sending money, deleting data or messaging a customer for the first time."],
      ["What if it gets something wrong?", "We test on your real past cases, start with a small slice of live work, and give it a clear way to stop and hand over to a person. Mistakes are caught early because you can see every action."],
      ["Do we have to change our tools?", "Usually not. We work with what you already use and add the connections between them."],
      ["What does it cost?", "It depends on how many tools and steps are involved. We give you a fixed written quote after a free scope call."],
    ],
  },
};
