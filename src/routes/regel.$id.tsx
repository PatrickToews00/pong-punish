import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { getNeighbours, getRule, normalizeRuleId } from "../data/rules";

export const Route = createFileRoute("/regel/$id")({
  loader: ({ params }) => {
    const id = normalizeRuleId(params.id);
    if (!id) throw notFound();
    // /regel/1 → /regel/01, damit jede Regel genau eine feste Adresse hat.
    if (id !== params.id) throw redirect({ to: "/regel/$id", params: { id }, replace: true });
    const rule = getRule(id);
    if (!rule) throw notFound();
    return rule;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Regel nicht gefunden – Pong & Punish" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `Regel ${loaderData.id}: ${loaderData.title} – Pong & Punish`;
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
  component: RulePage,
  notFoundComponent: RuleNotFound,
  errorComponent: RuleError,
});

const STEP_CLASS =
  "flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-border bg-secondary px-4 font-display text-xl font-bold tracking-wide text-secondary-foreground uppercase outline-hidden transition focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.97]";

function BackLink() {
  return (
    <Link
      to="/"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-base font-semibold text-muted-foreground underline-offset-4 outline-hidden transition hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring"
    >
      <span aria-hidden="true">←</span> Zurück zur Übersicht
    </Link>
  );
}

function StepLink({ id, direction }: { id: string | null; direction: "prev" | "next" }) {
  const label = direction === "prev" ? "Zurück" : "Weiter";
  const content =
    direction === "prev" ? (
      <>
        <span aria-hidden="true">←</span> {id ?? "–"}
      </>
    ) : (
      <>
        {id ?? "–"} <span aria-hidden="true">→</span>
      </>
    );

  if (!id) {
    return (
      <span aria-hidden="true" className={`${STEP_CLASS} opacity-30`}>
        {content}
      </span>
    );
  }
  return (
    <Link
      to="/regel/$id"
      params={{ id }}
      aria-label={`${label} zu Regel ${id}`}
      className={`${STEP_CLASS} hover:border-primary hover:bg-muted`}
    >
      {content}
    </Link>
  );
}

function RulePage() {
  const rule = Route.useLoaderData();
  const { prev, next } = getNeighbours(rule.id);

  return (
    <div className="arena-bg flex min-h-dvh flex-col">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-8 sm:px-6">
        <p className="text-center font-display text-xl font-extrabold tracking-[0.14em] text-foreground uppercase">
          Pong <span className="text-primary">&amp;</span> Punish
        </p>

        <article
          key={rule.id}
          className="animate-card-in glow-red relative mt-5 overflow-hidden rounded-[2rem] border border-primary/50 bg-card px-6 pt-8 pb-10 sm:px-10 sm:pt-10 sm:pb-12"
        >
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-primary" />

          <div className="flex items-end justify-between gap-4">
            <p className="rounded-full bg-primary px-4 py-1.5 text-sm font-bold tracking-[0.16em] text-primary-foreground uppercase">
              Regel
            </p>
            <p
              aria-label={`Regel Nummer ${rule.number}`}
              className="font-display text-[clamp(5rem,28vw,8.5rem)] leading-[0.8] font-black text-primary"
            >
              {rule.id}
            </p>
          </div>

          <h1 className="mt-8 font-display text-[clamp(1.75rem,8vw,2.5rem)] leading-none font-extrabold tracking-wide text-muted-foreground uppercase">
            {rule.title}
          </h1>
          <p className="mt-4 text-[clamp(1.7rem,7vw,2.6rem)] leading-[1.18] font-bold text-balance text-foreground">
            {rule.text}
          </p>
        </article>

        <nav aria-label="Regel wechseln" className="mt-6 grid grid-cols-2 gap-3">
          <StepLink id={prev} direction="prev" />
          <StepLink id={next} direction="next" />
        </nav>

        <div className="mt-4 flex justify-center">
          <BackLink />
        </div>
      </main>
    </div>
  );
}

function RuleNotFound() {
  const { id } = Route.useParams();
  return (
    <div className="arena-bg flex min-h-dvh items-center justify-center px-5">
      <div className="max-w-md text-center">
        <p className="font-display text-8xl leading-none font-black text-primary">?!</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-foreground uppercase">
          Regel „{id}“ gibt es nicht
        </h1>
        <p className="mt-3 text-base text-muted-foreground">Es gibt nur die Regeln 01 bis 50.</p>
        <div className="mt-6">
          <BackLink />
        </div>
      </div>
    </div>
  );
}

function RuleError() {
  return (
    <div className="arena-bg flex min-h-dvh items-center justify-center px-5">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl font-extrabold text-foreground uppercase">
          Die Regel konnte nicht geladen werden
        </h1>
        <p className="mt-3 text-base text-muted-foreground">Lade die Seite bitte noch einmal.</p>
        <div className="mt-6">
          <BackLink />
        </div>
      </div>
    </div>
  );
}
