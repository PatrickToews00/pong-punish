import { createFileRoute, Link } from "@tanstack/react-router";
import { BrandMark } from "../components/BrandMark";
import { CARDS } from "../data/cards";

const DESCRIPTION =
  "30 freche Fragen und Aufgaben für eure Bierpong-Runde. Becher treffen, QR-Code scannen, antworten.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bierpong After Dark – 30 Karten für eure Runde" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Bierpong After Dark" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="party-bg min-h-dvh">
      <main className="mx-auto w-full max-w-5xl px-4 pt-10 pb-16 sm:px-6 sm:pt-16">
        <header className="text-center">
          <BrandMark className="mx-auto size-14 sm:size-16" />
          <h1 className="mt-5 font-display text-[clamp(2.1rem,9vw,4.5rem)] leading-[1.02] font-black tracking-tight text-foreground uppercase">
            Bierpong
            <span className="text-party block">After Dark</span>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground">
            Becher getroffen? Code scannen, Karte lesen, ehrlich sein.
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
            <li className="rounded-full border border-pink/50 bg-pink/10 px-4 py-1.5 text-pink">
              20 Fragen
            </li>
            <li className="rounded-full border border-orange/50 bg-orange/10 px-4 py-1.5 text-orange">
              10 Aufgaben
            </li>
          </ul>
        </header>

        <nav aria-label="Alle Karten" className="mt-10 sm:mt-14">
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {CARDS.map((card) => {
              const isTask = card.category === "AUFGABE";
              return (
                <li key={card.id}>
                  <Link
                    to="/q/$id"
                    params={{ id: card.id }}
                    aria-label={`Karte ${card.id} – ${card.category}`}
                    className={`group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl border bg-card p-4 transition duration-200 outline-hidden focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.97] ${
                      isTask
                        ? "border-orange/30 hover:glow-orange"
                        : "border-pink/30 hover:glow-pink"
                    }`}
                  >
                    <span
                      className={`self-start rounded-full px-2.5 py-1 text-[0.7rem] font-bold tracking-[0.14em] ${
                        isTask ? "bg-orange/15 text-orange" : "bg-pink/15 text-pink"
                      }`}
                    >
                      {card.category}
                    </span>
                    <span
                      className={`font-display text-[clamp(2.75rem,14vw,4rem)] leading-none font-black ${
                        isTask ? "text-orange" : "text-pink"
                      }`}
                    >
                      {card.id}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground transition group-hover:text-foreground">
                      Karte öffnen →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        <footer className="mt-12 text-center text-sm text-muted-foreground">
          Nur für Erwachsene. Passen ist immer erlaubt. Trinkt verantwortungsvoll.
        </footer>
      </main>
    </div>
  );
}
