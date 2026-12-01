import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({ ...pageHead("Privacy policy", "What Zelvan Labs collects, why, who processes it, and how you can delete it.") }),
  component: Page,
});

function Page() {
  const contact = useContent("site.contact");
  return (
    <LegalPage title="Privacy policy" updated="1 December 2026">
      <p>Zelvan Labs is a small studio based in Karachi, Pakistan. This page explains what we collect when you use our website and app, and what you can do about it.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Contact details you give us in forms: name, email, phone, company and your message.</li>
        <li>Account details when you register: name, email and a sign-in method (password or Google). We never see your Google password.</li>
        <li>Your conversations with Zel, the project plans built from them, and any files or links you share in chat.</li>
        <li>Service requests you make in the app and our replies about them.</li>
        <li>A hashed (not readable) version of your network address, used only to limit abuse.</li>
      </ul>
      <h2>Why we use it</h2>
      <p>To answer you, scope and deliver the work you ask for, keep your account secure and prevent abuse. We do not sell your data and we do not run advertising trackers.</p>
      <h2>Who processes it</h2>
      <ul>
        <li>Supabase hosts our database, sign-in and file storage.</li>
        <li>Cloudflare serves the website.</li>
        <li>Google (Gemini) or Groq generate Zel's replies. Your chat messages and attached files are sent to them for that purpose. Please do not share passwords, payment card numbers or anything confidential in chat.</li>
        <li>Email providers deliver our messages to you and to our team.</li>
      </ul>
      <h2>How long we keep it</h2>
      <p>Chats and requests are kept while your account is open so you can come back to them. Contact form messages are kept while we are working with you and for a reasonable period after.</p>
      <h2>Your choices</h2>
      <ul>
        <li>Delete all your saved chats yourself from Account in the app.</li>
        <li>Ask us to delete your account and data, or send you a copy, by emailing <a href={`mailto:${contact.email}`}>{contact.email}</a>.</li>
      </ul>
      <h2>Changes</h2>
      <p>If we change this policy we will update the date above. Questions are welcome at the email address above.</p>
    </LegalPage>
  );
}
