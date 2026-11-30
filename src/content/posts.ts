export type Block = { type: "h2" | "p"; text: string } | { type: "ul"; items: string[] };
export type Post = { slug: string; title: string; description: string; date: string; blocks: Block[] };

export const posts: Post[] = [
  {
    slug: "what-an-ai-receptionist-can-and-cant-do-for-a-clinic",
    title: "What an AI receptionist can and can't do for a clinic",
    description: "A plain look at what a text-based AI receptionist handles well for a clinic, where it should stop, and how to set one up safely.",
    date: "2026-11-30",
    blocks: [
      { type: "p", text: "Front desks at small clinics answer the same questions all day: what are your hours, do you take walk-ins, how do I book, where do I park. An AI receptionist is a good fit for that repetitive layer. It is a poor fit for almost everything else, and a good setup is mostly about drawing that line clearly." },
      { type: "h2", text: "What it does well" },
      { type: "ul", items: [
        "Answers factual questions from information you provide: hours, services, location, preparation instructions.",
        "Checks your calendar and books appointments, then confirms them by message.",
        "Collects a name, contact details and the reason for the visit, so staff start with the full picture.",
        "Works at night and at lunch, when nobody is at the desk.",
      ] },
      { type: "h2", text: "Where it should stop" },
      { type: "p", text: "A clinic assistant should never diagnose, recommend treatment or comment on symptoms. If someone describes something urgent, it should tell them to call the clinic or emergency services straight away. Anything it does not know should go to a person, with a short summary so the patient does not have to repeat themselves." },
      { type: "h2", text: "Rules worth insisting on" },
      { type: "ul", items: [
        "It says it is an automated assistant.",
        "It only says an appointment is booked after the calendar has confirmed it.",
        "It answers only from your information and says so when it does not know.",
        "It collects only what it needs, and you know where that data is stored.",
      ] },
      { type: "h2", text: "How to start" },
      { type: "p", text: "Write down the twenty questions your desk answers most. If most of your enquiries are in that list, a receptionist will help. If most of your messages are individual and complex, start with a simple contact form and a clear phone number instead." },
    ],
  },
  {
    slug: "website-chatbot-or-app-where-to-start",
    title: "Website, chatbot or app: where should a small business start?",
    description: "How to choose between a website, a chatbot and a custom web app, based on the problem you are actually trying to solve.",
    date: "2026-11-30",
    blocks: [
      { type: "p", text: "Businesses often arrive asking for a specific thing, such as an app or a chatbot, when the real problem is something simpler. A useful starting point is to ask what is going wrong today, rather than what to build." },
      { type: "h2", text: "If people cannot find or trust you: a website" },
      { type: "p", text: "A clear, fast site that says what you do, who it is for and how to get in touch is the foundation for everything else. Without it, a chatbot or an app has nowhere to live and nobody to serve." },
      { type: "h2", text: "If you answer the same questions all day: a chatbot" },
      { type: "p", text: "When your inbox and messages are full of repeat questions, a chatbot that answers from your own information gives time back to your team. It works best when the questions are repetitive and the answers are written down somewhere." },
      { type: "h2", text: "If your team repeats manual work: a web app" },
      { type: "p", text: "Copying data between spreadsheets, chasing client updates, tracking jobs in a chat thread: these are signs a small purpose-built tool would pay off. Start with the one workflow that costs the most time, not the whole business." },
      { type: "h2", text: "A simple rule" },
      { type: "ul", items: [
        "Visitors not turning into enquiries: improve the website.",
        "Staff answering the same questions: add a chatbot.",
        "Staff repeating the same task by hand: build a small app.",
      ] },
      { type: "p", text: "Most businesses need only one of these first. A free scope call is a good way to work out which, before spending anything." },
    ],
  },
  {
    slug: "how-a-fixed-quote-project-runs",
    title: "How a fixed-quote project runs, step by step",
    description: "What actually happens between your first call and launch when a studio works to a fixed written quote with weekly demos.",
    date: "2026-11-30",
    blocks: [
      { type: "p", text: "Hiring a studio can feel like a leap of faith. A fixed quote and weekly demos are two simple habits that make it much less of one. Here is how a project runs when we work that way." },
      { type: "h2", text: "1. The scope call" },
      { type: "p", text: "A free 30-minute conversation about what you need, who it is for and what success looks like. We ask more questions than we answer. If we are not the right fit, we say so." },
      { type: "h2", text: "2. The written quote" },
      { type: "p", text: "You receive a document with what is included, what is not, the timeline and the price. The price is fixed for that scope. If you later want more, we agree the change in writing first." },
      { type: "h2", text: "3. Weekly demos" },
      { type: "p", text: "Every week you see something working, not slides. You can try it, say what is wrong and change direction while it is still cheap to do so. This is where most surprises get caught." },
      { type: "h2", text: "4. Launch and handover" },
      { type: "p", text: "We put it live, hand over the code and accounts, and walk you through how it works. Once the project is paid for, everything we built for it is yours." },
      { type: "h2", text: "5. After launch" },
      { type: "p", text: "Things always need small changes once real people use them. We offer optional ongoing support for fixes and improvements, but you are never locked in." },
    ],
  },
];
