import { queryOptions } from "@tanstack/react-query";
import { supabase, type Post } from "./supabase";

export const publishedPostsQuery = queryOptions({
  queryKey: ["posts", "published"],
  queryFn: async (): Promise<Post[]> => {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false });
    if (error) {
      console.error("posts load failed", error.message);
      return [];
    }
    return (data ?? []) as Post[];
  },
  staleTime: 60_000,
});

export const adminPostsQuery = queryOptions({
  queryKey: ["posts", "admin"],
  queryFn: async (): Promise<Post[]> => {
    const { data, error } = await supabase.from("posts").select("*").order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as Post[];
  },
});

export const fmtDate = (d: string | null) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
