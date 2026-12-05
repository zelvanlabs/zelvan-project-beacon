# Zelvan Labs (static site)

Static marketing site for Zelvan Labs: chatbots, AI agents, automation and the AI receptionist.
No backend, no accounts, no database. All text lives in `src/content`.

- `bun install`, `bun run dev`, `bun run build`
- Deployed as a Cloudflare Worker (static assets + SSR) on every push to `main`.
- The previous full version (Zel agent, accounts, admin, Supabase) is kept on the `full-site-backup` branch.
