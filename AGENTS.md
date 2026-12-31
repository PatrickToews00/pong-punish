<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Hosting

- GitHub Pages build is opt-in via `GITHUB_PAGES=true` (+ `PAGES_BASE_PATH`) in `vite.config.ts`; without it the Lovable build is unchanged. Why: Pages needs static HTML per route and a subfolder base, Lovable hosting does not.
- Never hard-code a leading `/` for assets or plain `<a href>`: use `import.meta.env.BASE_URL` or `<Link>`. Why: on GitHub Pages the site lives under `/<repo-name>/`.
- A new page route must be added to `pages` in `vite.config.ts` and to the check step in `.github/workflows/github-pages.yml`. Why: only listed routes become static files.
- Unknown addresses are handled by the catch-all route `src/routes/$.tsx`, not by the root's `notFoundComponent` alone. Why: the root turning into the 404 page does not match the prerendered shell (`404.html`) and fails hydration (React error 418).
