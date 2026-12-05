import { defaults, type ContentKey, type Defaults } from "@/content/defaults";

// The site is fully static: all text lives in src/content and is bundled with the build.
export function useContent<K extends ContentKey>(key: K): Defaults[K] {
  return defaults[key];
}

export async function loadContent<K extends ContentKey>(_queryClient: unknown, key: K): Promise<Defaults[K]> {
  return defaults[key];
}
