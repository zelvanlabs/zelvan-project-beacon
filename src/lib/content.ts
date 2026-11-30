import { queryOptions, useSuspenseQuery, type QueryClient } from "@tanstack/react-query";
import { defaults, type ContentKey, type Defaults } from "@/content/defaults";
import { supabase } from "@/lib/supabase";

export const siteContentQuery = queryOptions({
  queryKey: ["site_content"],
  queryFn: async (): Promise<Record<string, unknown>> => {
    const { data, error } = await supabase.from("site_content").select("key,value");
    if (error) {
      console.error("site content load failed", error.message);
      return {};
    }
    return Object.fromEntries((data ?? []).map((r) => [r.key as string, r.value as unknown]));
  },
  staleTime: 30_000,
});

const sameKind = (a: unknown, b: unknown) =>
  Array.isArray(a) === Array.isArray(b) && typeof a === typeof b;

// Saved values override the defaults field by field. A saved field with the wrong shape is ignored,
// so a bad edit can never break a page.
export function mergeContent<K extends ContentKey>(key: K, rows: Record<string, unknown>): Defaults[K] {
  const base = defaults[key] as Record<string, unknown>;
  const saved = rows[key];
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base as Defaults[K];
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
    if (k in base && sameKind(base[k], v)) out[k] = v;
  }
  return out as Defaults[K];
}

export function useContent<K extends ContentKey>(key: K): Defaults[K] {
  const { data } = useSuspenseQuery(siteContentQuery);
  return mergeContent(key, data);
}

export async function loadContent<K extends ContentKey>(qc: QueryClient, key: K): Promise<Defaults[K]> {
  return mergeContent(key, await qc.ensureQueryData(siteContentQuery));
}
