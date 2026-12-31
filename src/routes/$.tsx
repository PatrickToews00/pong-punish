import { createFileRoute, notFound } from "@tanstack/react-router";
import { NotFound } from "../components/NotFound";

// Catch-all for unknown addresses. Without it the root itself turns into the 404 page, which
// does not match the prerendered shell (404.html on GitHub Pages) and fails hydration (React 418).
export const Route = createFileRoute("/$")({
  loader: () => {
    throw notFound();
  },
  head: () => ({
    meta: [
      { title: "Seite nicht gefunden – Pong & Punish" },
      { name: "robots", content: "noindex" },
    ],
  }),
  notFoundComponent: NotFound,
  errorComponent: NotFound,
});
