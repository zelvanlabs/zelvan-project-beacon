import { site } from "@/config/site";

// Per-page head tags. Titles end with the studio name; no og:image so pages never inherit a stray preview.
export function pageHead(title: string, description: string) {
  const full = `${title} | ${site.name}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { name: "theme-color", content: "#06222A" },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
    ],
  };
}
