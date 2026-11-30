import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Band, CardGrid, CtaBand, FaqList, PageHero, StartButton, Timeline } from "@/components/site/Blocks";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ai-receptionist")({
  head: () =>
    pageHead(
      "AI receptionist for clinics and local businesses",
      "An AI receptionist that answers common questions, books appointments into your calendar and hands over to a person, on your website and messaging apps.",
    ),
  component: Page,
});

const does = [
  { t: "Answers common questions", d: "Opening hours, services, location, preparation, policies. It answers from the information you give it and nothing else." },
  { t: "Books appointments", d: "Checks your calendar for free times, books the slot and confirms it to the customer, only after the calendar confirms it." },
  { t: "Collects the details", d: "Takes a name, contact details and the reason for the visit, so your staff start with the full picture." },
  { t: "Hands over to a person", d: "When a question is outside what it knows, or someone asks for a human, it passes the conversation to you with a short summary." },
];

const steps: [string, string][] = [
  ["Tell us how your front desk works", "A short call about the questions you get, your opening times, services and booking rules."],
  ["We set it up with your information", "We load your answers, connect your calendar and set the limits on what the receptionist may and may not say."],
  ["You try it before anyone else does", "You test with real and awkward questions in a working demo and we adjust until you are happy with it."],
  ["It goes live on your channels", "Your website chat first, and messaging apps where they suit your business. We watch the first conversations and tune it."],
];

const limits = [
  "It does not give medical, legal or financial advice. For a clinic, it never diagnoses and tells people to call or visit for anything urgent.",
  "It says it is an automated assistant, so nobody is misled.",
  "If it does not know, it says so and passes the question to a person instead of guessing.",
  "It only confirms a booking after your calendar confirms it.",
];

const faqs: [string, string][] = [
  ["Which businesses is it for?", "Anywhere that answers the same questions and takes appointments all day: clinics, dentists, salons, physio, tutors, repair shops and similar local services."],
  ["Which calendar does it work with?", "Google Calendar is our usual choice. If you use something else, tell us on the call and we will say honestly whether it can be connected."],
  ["Is it a voice agent?", "No. It is a text receptionist for website chat and messaging apps. A phone voice agent is a different product and not something we offer right now."],
  ["What does it cost?", "It depends on the channels, the calendar setup and how much information it needs to know. We give you a fixed written quote after a free scope call."],
  ["What about patient or customer privacy?", "We agree up front what the receptionist collects and where it is stored, and keep it to what is needed to book and answer. We explain this in plain words in your quote."],
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our first product"
        title="An AI receptionist that never misses a message."
        intro="Customers message at night, at lunch and when your desk is busy. The AI receptionist answers common questions, books appointments into your calendar and passes anything tricky to a person."
      >
        <StartButton label="Book a free scope call" />
        <Link to="/chatbots" className="text-foreground underline underline-offset-4 hover:text-amber">Looking for a custom chatbot?</Link>
      </PageHero>
      <Band id="does-h" n="01" label="What it does" title="What it does">
        <CardGrid items={does} />
      </Band>
      <Band id="how-h" n="02" label="Setup" title="How we set it up">
        <div className="max-w-3xl"><Timeline steps={steps} /></div>
      </Band>
      <Band id="limits-h" n="03" label="Honest limits" title="What it will not do">
        <ul className="grid gap-4 md:grid-cols-2">
          {limits.map((l) => (
            <li key={l} className="reveal flex gap-4 rounded-card border border-border bg-card p-6 backdrop-blur-md">
              <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-amber" />
              <span className="text-foreground">{l}</span>
            </li>
          ))}
        </ul>
      </Band>
      <Band id="faq-h" n="04" label="FAQ" title="Questions">
        <div className="max-w-3xl"><FaqList items={faqs} /></div>
      </Band>
      <CtaBand title="See it with your own details" text="Book a free 30-minute call. We will walk through how it would work for your business and give you a fixed written quote." />
    </PageShell>
  );
}
