import type { ReactNode } from "react";

// A small, safe Markdown renderer (no raw HTML). Supports headings, paragraphs, lists, quotes,
// code blocks, images, links, bold, italic and inline code. Used for blog posts and project details.

const safeUrl = (u: string, allowMail = true) => {
  const url = u.trim();
  if (/^https?:\/\//i.test(url) || url.startsWith("/") || url.startsWith("#")) return url;
  if (allowMail && /^mailto:/i.test(url)) return url;
  return null;
};

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(!\[([^\]]*)\]\(([^)\s]+)\)|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*\n]+)\*|`([^`]+)`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if ((m[1] ?? "").startsWith("![")) {
      const src = safeUrl(m[3] ?? "", false);
      out.push(src ? <img key={key} src={src} alt={m[2] ?? ""} loading="lazy" className="my-6 w-full rounded-card border border-border" /> : m[0]);
    } else if (m[4] !== undefined) {
      const href = safeUrl(m[5] ?? "");
      out.push(
        href ? (
          <a key={key} href={href} className="text-amber underline underline-offset-4" {...(/^https?:/i.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {m[4]}
          </a>
        ) : (
          m[4]
        ),
      );
    } else if (m[6] !== undefined) {
      out.push(<strong key={key} className="font-semibold text-foreground">{m[6]}</strong>);
    } else if (m[7] !== undefined) {
      out.push(<em key={key}>{m[7]}</em>);
    } else if (m[8] !== undefined) {
      out.push(<code key={key} className="rounded bg-muted px-1.5 py-0.5 text-[0.9em] text-foreground">{m[8]}</code>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source, className = "" }: { source: string; className?: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let k = 0;
  while (i < lines.length) {
    const line = lines[i] ?? "";
    if (!line.trim()) { i++; continue; }
    if (line.startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !(lines[i] ?? "").startsWith("```")) buf.push(lines[i++] ?? "");
      i++;
      blocks.push(<pre key={k++} className="my-6 overflow-x-auto rounded-lg border border-border bg-muted p-4 text-sm text-foreground"><code>{buf.join("\n")}</code></pre>);
      continue;
    }
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      const level = (h[1] ?? "").length;
      const cls = level <= 2 ? "!mt-12 text-2xl text-foreground md:text-3xl" : "!mt-8 text-xl text-foreground md:text-2xl";
      const Tag = (level <= 2 ? "h2" : "h3") as "h2" | "h3";
      blocks.push(<Tag key={k++} className={cls}>{inline(h[2] ?? "", `h${k}`)}</Tag>);
      i++;
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i] ?? "")) items.push((lines[i++] ?? "").replace(/^\s*[-*]\s+/, ""));
      blocks.push(
        <ul key={k++} className="space-y-3">
          {items.map((t, j) => (
            <li key={j} className="flex gap-4">
              <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-amber" />
              <span>{inline(t, `u${k}-${j}`)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i] ?? "")) items.push((lines[i++] ?? "").replace(/^\s*\d+\.\s+/, ""));
      blocks.push(
        <ol key={k++} className="list-decimal space-y-3 pl-6 marker:text-amber">
          {items.map((t, j) => <li key={j}>{inline(t, `o${k}-${j}`)}</li>)}
        </ol>,
      );
      continue;
    }
    if (line.startsWith(">")) {
      const buf: string[] = [];
      while (i < lines.length && (lines[i] ?? "").startsWith(">")) buf.push((lines[i++] ?? "").replace(/^>\s?/, ""));
      blocks.push(<blockquote key={k++} className="border-l-2 border-amber pl-5 italic text-foreground">{inline(buf.join(" "), `q${k}`)}</blockquote>);
      continue;
    }
    const buf: string[] = [];
    while (i < lines.length && (lines[i] ?? "").trim() && !/^(#{1,4}\s|```|>|\s*[-*]\s+|\s*\d+\.\s+)/.test(lines[i] ?? "")) buf.push(lines[i++] ?? "");
    blocks.push(<p key={k++}>{inline(buf.join(" "), `p${k}`)}</p>);
  }
  return <div className={"space-y-6 text-[1.125rem] leading-relaxed text-muted-foreground " + className}>{blocks}</div>;
}

export function readingMinutes(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
