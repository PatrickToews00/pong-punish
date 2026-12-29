import { createFileRoute, Link } from "@tanstack/react-router";
import { BrandMark } from "../components/BrandMark";
import { RULES } from "../data/rules";

const DESCRIPTION =
  "50 Regeln für unser Bierpong-Spiel. Becher treffen, QR-Code scannen, Regel befolgen.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pong & Punish – 50 Regeln für unsere Bierpong-Runde" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Pong & Punish" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="arena-bg min-h-dvh">
      <main className="mx-auto w-full max-w-3xl px-4 pt-10 pb-16 sm:px-6 sm:pt-16">
        <header className="text-center">
          <BrandMark className="mx-auto size-16 sm:size-20" />
          <h1 className="mt-4 font-display text-[clamp(3.25rem,17vw,7rem)] leading-[0.9] font-black tracking-tight text-foreground uppercase">
            Pong <span className="text-primary">&amp;</span> Punish
          </h1>
          <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground">
            Jeder Becher hat eine Nummer. Becher getroffen? Code scannen oder Nummer antippen – die
            Regel gilt sofort.
          </p>
        </header>

        <nav aria-label="Alle Regeln" className="mt-10 sm:mt-14">
          <h2 className="flex items-center gap-3 font-display text-xl font-bold tracking-[0.12em] text-muted-foreground uppercase">
            <span>Regeln 01–50</span>
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
          </h2>
          <ol className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-10 sm:gap-2.5">
            {RULES.map((rule) => (
              <li key={rule.id}>
                <Link
                  to="/regel/$id"
                  params={{ id: rule.id }}
                  aria-label={`Regel ${rule.id}: ${rule.title}`}
                  className="tile flex aspect-square items-center justify-center rounded-2xl font-display text-[clamp(1.6rem,7.5vw,2rem)] leading-none font-extrabold text-foreground outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                >
                  {rule.id}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <footer className="mt-12 text-center text-sm text-muted-foreground">
          Private Runde. Trinkt verantwortungsvoll.
        </footer>
      </main>
    </div>
  );
}
