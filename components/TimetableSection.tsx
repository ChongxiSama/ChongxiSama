"use client";

import AnimateOnScroll from "@/components/AnimateOnScroll";
import { steamProfileUrl } from "@/lib/config";
import { techGroups } from "@/lib/data";
import type { Dictionary } from "@/lib/i18n";
import { useLiveStatus } from "@/lib/liveStatus";

export default function TimetableSection({ dict }: { dict: Dictionary }) {
  const { spotify, steam, topTracks } = useLiveStatus();
  const steamOnline = (steam.personastate ?? 0) > 0;
  const steamText = steam.gameextrainfo
    ? `${dict.signals.playing} ${steam.gameextrainfo}`
    : steamOnline
      ? dict.signals.online
      : dict.signals.offline;

  return (
    <section
      id="signals"
      tabIndex={-1}
      aria-labelledby="signals-heading"
      className="scroll-mt-8 border-b border-rule p-6 focus:outline-none sm:p-10 lg:p-16"
    >
      <div className="mb-10 flex items-baseline justify-between gap-4">
        <h2
          id="signals-heading"
          className="text-2xl font-bold tracking-tight text-carbon sm:text-3xl"
        >
          {dict.signals.title}
        </h2>
        <span className="font-mono text-xs tabular-nums text-accent">02</span>
      </div>

      <AnimateOnScroll>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              {dict.signals.liveTitle}
            </h3>
            <dl className="mt-4 divide-y divide-rule border-t border-rule text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-xs text-muted">Spotify</dt>
                <dd className="truncate text-right text-carbon">
                  {spotify.isPlaying
                    ? `${spotify.title} — ${spotify.artist}`
                    : dict.signals.idle}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-xs text-muted">Steam</dt>
                <dd className="truncate text-right">
                  <a
                    href={steamProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-carbon transition-colors hover:text-accent"
                  >
                    {steamText} ↗
                  </a>
                </dd>
              </div>
              {topTracks.slice(0, 3).map((track, i) => (
                <div
                  key={`${track.name}-${i}`}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <dt className="font-mono text-xs text-muted">
                    {dict.signals.track} {String(i + 1).padStart(2, "0")}
                  </dt>
                  <dd className="truncate text-right text-carbon">
                    {track.name} <span className="text-muted">— {track.artist}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              {dict.signals.stackTitle}
            </h3>
            <dl className="mt-4 divide-y divide-rule border-t border-rule">
              {techGroups.map((group) => (
                <div key={group.title} className="flex items-baseline justify-between gap-6 py-3">
                  <dt className="shrink-0 font-mono text-xs text-muted">
                    {dict.signals.stackGroups[group.title] ?? group.title}
                  </dt>
                  <dd className="text-right text-sm text-carbon">
                    {group.items.map((item) => item.name).join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
