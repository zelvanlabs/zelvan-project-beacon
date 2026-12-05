import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => ({ ...pageHead("Terms of use", "The basic terms for using the Zelvan Labs website.") }),
  component: Page,
});

function Page() {
  const contact = useContent("site.contact");
  return (
    <LegalPage title="Terms of use" updated="1 December 2026">
      <p>These terms cover the Zelvan Labs website. Paid project work is covered by the written quote and agreement we send you for it.</p>
      <h2>Enquiries and quotes</h2>
      <p>Emailing us is not an order or a contract. We reply with scope and a written quote. Work starts after you accept it and, where we ask, pay by bank transfer against our invoice.</p>
      <h2>The demo chat</h2>
      <p>The chat on the home page is a scripted demo. It does not give prices, delivery dates or promises. Only a written quote from our team does.</p>
      <h2>Your content</h2>
      <p>You keep ownership of what you share with us. You give us permission to use it only to respond to you and deliver the work you ask for.</p>
      <h2>Availability and liability</h2>
      <p>We work to keep the site running, but we do not guarantee uninterrupted service. To the extent the law allows, we are not liable for indirect losses from using the website.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
    </LegalPage>
  );
}
