import { headers } from "next/headers";
import { BoardText } from "@/components/board-text";
import { Countdown } from "@/components/countdown";
import { formatDay, resolveLocale, untilLabel } from "@/lib/format";
import { activeStop, lastStop, loadState, nextStop, TIME_ZONE_LABEL, today } from "@/lib/state";
import { platform } from "@/platform";

export const dynamic = "force-dynamic";

const label = "font-mono text-xs uppercase tracking-[0.18em]";

export default async function Page() {
  const reading = await loadState(platform.env().stateUrl, platform.snapshot);
  const locale = resolveLocale((await headers()).get("accept-language"));
  const day = today();

  const state = reading?.state ?? null;
  const current = activeStop(state?.stops);
  const past = current ? null : lastStop(state?.stops);
  const stop = current ?? past;
  const next = nextStop(state?.stops);
  const upcoming = next && next.city !== stop?.city ? next : null;
  const withYear = stop ? stop.to.slice(0, 4) !== day.slice(0, 4) : false;
  const nextWithYear = upcoming ? upcoming.from.slice(0, 4) !== day.slice(0, 4) : false;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-6 py-8">
      <header className="font-mono text-xs text-text-tertiary">
        <span>where is sami?</span>
      </header>

      {!state ? (
        <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
          <p className={`${label} text-text-tertiary`}>Status</p>
          <h1 className="mt-3 font-mono text-2xl text-text-secondary">location unavailable</h1>
        </div>
      ) : (
        <div className="flex flex-1 items-center py-16">
          <div className="grid w-full gap-12 sm:grid-cols-2 sm:gap-16">
            <div>
              {stop ? (
                <>
                  <p className={`${label} ${current ? "text-primary" : "text-text-tertiary"}`}>
                    {current ? "Now" : "Last seen"}
                  </p>
                  <h1
                    className={`mt-3 font-mono text-4xl font-medium tracking-tight sm:text-5xl ${
                      current ? "text-foreground" : "text-text-secondary"
                    }`}
                  >
                    <BoardText text={stop.city} />
                  </h1>
                  <p className={`mt-2 font-mono text-sm ${current ? "text-text-secondary" : "text-text-tertiary"}`}>
                    {stop.country}
                  </p>
                  <p className="mt-8 flex gap-2 font-mono text-sm text-text-tertiary">
                    <span>{current ? "until" : "through"}</span>
                    <time className={current ? "text-text-secondary" : "text-text-tertiary"} dateTime={stop.to}>
                      {formatDay(stop.to, locale, withYear)}
                    </time>
                  </p>
                </>
              ) : (
                <>
                  <p className={`${label} text-text-tertiary`}>Schedule</p>
                  <h1 className="mt-3 font-mono text-2xl text-text-secondary">no current stop</h1>
                </>
              )}
            </div>

            <div className="sm:text-right">
              <p className="font-mono text-xs tracking-[0.18em] text-text-tertiary">next up</p>
              {upcoming ? (
                <>
                  <h2 className="mt-3 font-mono text-2xl font-medium text-text-secondary">{upcoming.city}</h2>
                  <p className="mt-2 flex flex-wrap gap-x-2 font-mono text-sm text-text-tertiary sm:justify-end">
                    <time dateTime={upcoming.from}>{formatDay(upcoming.from, locale, nextWithYear)}</time>
                    <span aria-hidden="true">·</span>
                    <span>
                      <Countdown date={upcoming.from} initial={untilLabel(upcoming.from)} />
                    </span>
                  </p>
                </>
              ) : (
                <p className="mt-3 font-mono text-2xl text-text-tertiary">nothing scheduled</p>
              )}
            </div>
          </div>
        </div>
      )}

      <footer className="font-mono text-xs text-text-tertiary">{TIME_ZONE_LABEL}</footer>
    </main>
  );
}
