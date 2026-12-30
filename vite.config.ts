// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

import { RULES } from "./src/data/rules";

// GitHub Pages: only when the workflow sets GITHUB_PAGES=true does the build write every page
// as a static HTML file. Without it (Lovable preview and publish) nothing changes.
const forGitHubPages = process.env["GITHUB_PAGES"] === "true";
// "/repo-name" for a project site, "" for a user site or a custom domain.
const pagesBasePath = (process.env["PAGES_BASE_PATH"] ?? "").replace(/\/+$/, "");

export default defineConfig({
  ...(forGitHubPages ? { vite: { base: `${pagesBasePath}/` } } : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(forGitHubPages
      ? {
          pages: [{ path: "/" }, ...RULES.map((rule) => ({ path: `/regel/${rule.id}` }))],
          // regel/01.html instead of regel/01/index.html: GitHub Pages serves it at /regel/01
          // directly, without redirecting to a trailing slash.
          prerender: {
            enabled: true,
            autoStaticPathsDiscovery: false,
            autoSubfolderIndex: false,
            failOnError: true,
          },
          // The app shell becomes 404.html, so unknown addresses still show the app's own 404 page.
          // The query only keeps this entry apart from the real "/" page listed above.
          spa: { enabled: true, maskPath: "/?shell", prerender: { outputPath: "/404" } },
        }
      : {}),
  },
});
