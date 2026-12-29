import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { getCard, normalizeCardId } from "../data/cards";

export const Route = createFileRoute("/q/$id")({
  loader: ({ params }) => {
    const id = normalizeCardId(params.id);
    if (!id) throw notFound();
    // /q/1 → /q/01, damit jede Karte genau eine feste Adresse hat.
    if (id !== params.id) throw redirect({ to: "/q/$id", params: { id }, replace: true });
    const card = getCard(id);
    if (!card) throw notFound();
    return card;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Karte nicht gefunden – Bierpong After Dark" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `Karte ${loaderData.id} · ${loaderData.category} – Bierpong After Dark`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.text },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.text },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: CardPage,
  notFoundComponent: CardNotFound,
  errorComponent: CardError,
});

function BackLink() {
  return (
    <Link
      to="/"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-secondary px-6 text-base font-semibold text-secondary-foreground transition outline-hidden hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.97]"
    >
      <span aria-hidden="true">←</span> Zurück zur Übersicht
    </Link>
  );
}

function CardPage() {
  const card = Route.useLoaderData();
  const isTask = card.category === "AUFGABE";

  return (
    <div className="party-bg flex min-h-dvh flex-col">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-8 sm:px-6">
        <p className="text-center font-display text-xs font-extrabold tracking-[0.2em] text-muted-foreground uppercase">
          Bierpong <span className="text-party">After Dark</span>
        </p>

        <article
          key={card.id}
          className={`animate-card-in relative mt-6 overflow-hidden rounded-[2rem] border bg-card px-6 pt-8 pb-10 sm:px-10 sm:pt-10 sm:pb-12 ${
            isTask ? "glow-orange border-orange/40" : "glow-pink border-pink/40"
          }`}
        >
          <div aria-hidden="true" className="bg-party absolute inset-x-0 top-0 h-1.5" />

          <div className="flex items-center justify-between gap-4">
            <p
              className={`rounded-full px-4 py-1.5 text-sm font-bold tracking-[0.16em] ${
                isTask ? "bg-orange text-accent-foreground" : "bg-pink text-primary-foreground"
              }`}
            >
              {card.category}
            </p>
            <p
              aria-label={`Karte Nummer ${card.number}`}
              className="text-party font-display text-[clamp(3.25rem,18vw,5.5rem)] leading-none font-black"
            >
              {card.id}
            </p>
          </div>

          <h1 className="mt-8 text-[clamp(1.75rem,7.2vw,2.75rem)] leading-[1.15] font-bold text-balance text-foreground">
            {card.text}
          </h1>
        </article>

        <div className="mt-8 flex justify-center">
          <BackLink />
        </div>
      </main>
    </div>
  );
}

function CardNotFound() {
  const { id } = Route.useParams();
  return (
    <div className="party-bg flex min-h-dvh items-center justify-center px-5">
      <div className="max-w-md text-center">
        <p className="text-party font-display text-6xl font-black">?!</p>
        <h1 className="mt-4 font-display text-xl font-extrabold text-foreground">
          Karte „{id}“ gibt es nicht
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Es gibt nur die Karten 01 bis 30.
        </p>
        <div className="mt-8">
          <BackLink />
        </div>
      </div>
    </div>
  );
}

function CardError() {
  return (
    <div className="party-bg flex min-h-dvh items-center justify-center px-5">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-extrabold text-foreground">
          Die Karte konnte nicht geladen werden
        </h1>
        <p className="mt-3 text-base text-muted-foreground">Lade die Seite bitte noch einmal.</p>
        <div className="mt-8">
          <BackLink />
        </div>
      </div>
    </div>
  );
}
