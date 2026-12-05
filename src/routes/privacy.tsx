import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({ ...pageHead("Privacy policy", "What Zelvan Labs collects, why, who processes it, and how you can ask us to delete it.") }),
  component: Page,
});

function Page() {
  const contact = useContent("site.contact");
  return (
    <LegalPage title="Privacy policy" updated="1 December 2026">
      <p>Zelvan Labs is a small studio based in Karachi, Pakistan. This site is a static information site. It has no accounts, no sign-in and no chat that stores your messages.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Nothing on this site is stored by us when you browse it. We do not run advertising trackers.</li>
        <li>If you email us, we receive what you send: your name, email address and message.</li>
      </ul>
      <h2>Why we use it</h2>
      <p>Only to reply to you and to scope and deliver work you ask for. We do not sell your data.</p>
      <h2>Who processes it</h2>
      <ul>
        <li>Cloudflare serves the website and may log basic technical data such as IP address to keep it running and secure.</li>
        <li>Your email provider and ours handle the emails you send us.</li>
      </ul>
      <h2>How long we keep it</h2>
      <p>Emails are kept while we are talking or working with you and for a reasonable period after.</p>
      <h2>Your choices</h2>
      <p>Ask us to delete your emails or send you a copy by writing to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
      <h2>Changes</h2>
      <p>If we change this policy we will update the date above.</p>
    </LegalPage>
  );
}
