import { Link } from "@tanstack/react-router";

/** 404-Seite für Adressen, die es nicht gibt. */
export function NotFound() {
  return (
    <div className="arena-bg flex min-h-dvh items-center justify-center px-5">
      <div className="max-w-md text-center">
        <p className="font-display text-8xl leading-none font-black text-primary">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-foreground uppercase">
          Dieser Becher ist leer
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Diese Seite gibt es nicht. Es gibt nur die Regeln 01 bis 50.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-base font-bold text-primary-foreground"
          >
            Zur Übersicht
          </Link>
        </div>
      </div>
    </div>
  );
}
