import { QueryClient, dehydrate, hydrate, type DehydratedState } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
    // Hand the data fetched on the server to the browser, so the first client render matches the
    // server HTML instead of refetching during hydration (which caused hydration mismatches).
    dehydrate: () => ({ queryClientState: dehydrate(queryClient) as never }),
    hydrate: (data) => hydrate(queryClient, (data as { queryClientState: DehydratedState }).queryClientState),
  });

  return router;
};
