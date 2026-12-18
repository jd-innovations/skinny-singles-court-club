import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import heroImage from "@/assets/hero.asset.json";
import { EVENTS } from "@/lib/tour-data";

export function Hero() {
  const next = EVENTS[0];

  return (
    <section id="top" className="relative isolate overflow-hidden bg-hero text-hero-foreground">
      <img
        src={heroImage.url}
        alt="A player lunges for a low ball on a floodlit pickleball court at night"
        width={1792}
        height={1008}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover object-[72%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-hero via-hero/70 to-hero/10 md:bg-linear-to-r md:from-hero md:via-hero/75 md:to-transparent" />

      <div className="mx-auto flex min-h-[34rem] max-w-6xl flex-col justify-end px-4 pb-8 pt-40 md:min-h-[38rem] md:justify-center md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-ball">2027 season</p>
        <h1 className="mt-2 max-w-xl text-6xl font-black sm:text-7xl md:text-8xl">
          Half the court.
          <br />
          <span className="text-ball">All the pressure.</span>
        </h1>
        <p className="mt-4 max-w-md text-base text-hero-muted">
          The home of skinny singles: results, rankings, the player feed and sign-ups for every
          tour stop.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/"
            hash="events"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-ball px-6 text-base font-bold text-ball-foreground transition-opacity hover:opacity-90"
          >
            Find an event
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            to="/"
            hash="rankings"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-hero-foreground/40 px-6 text-base font-bold transition-colors hover:bg-hero-foreground/10"
          >
            See the rankings
          </Link>
        </div>

        {next ? (
          <a
            href={next.registerUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 grid max-w-xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-hero-foreground/20 bg-hero/70 p-3 backdrop-blur-sm transition-colors hover:border-ball"
          >
            <span className="rounded-sm bg-ball px-2 py-1 text-[0.6875rem] font-bold uppercase tracking-wider text-ball-foreground">
              Next up
            </span>
            <span className="min-w-0">
              <span className="block truncate font-semibold">{next.name}</span>
              <span className="flex items-center gap-1 text-sm text-hero-muted">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {next.month} {next.days} · {next.location}
                </span>
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-ball" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </section>
  );
}
