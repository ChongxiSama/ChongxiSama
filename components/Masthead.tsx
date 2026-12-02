"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { blogUrl, profile } from "@/lib/config";
import { getHtmlLang, LOCALE_COOKIE, type Dictionary } from "@/lib/i18n";
import { setTheme, useTheme } from "@/lib/theme";

export default function Masthead({ dict }: { dict: Dictionary }) {
  const mode = useTheme();
  const [activeId, setActiveId] = useState<string>("practice");

  const sections = [
    { id: "practice", label: dict.nav.practice, num: "01" },
    { id: "signals", label: dict.nav.signals, num: "02" },
    { id: "connect", label: dict.nav.connect, num: "03" },
  ];

  useEffect(() => {
    const els = ["practice", "signals", "connect"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const nextMode = mode === "dark" ? "light" : "dark";

  const persistLocale = () => {
    document.cookie = `${LOCALE_COOKIE}=${dict.langSwitch.targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
  };

  return (
    <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-between lg:border-r lg:border-rule">
      <div className="p-10">
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="group flex items-center gap-3">
            <span
              className="h-3.5 w-3.5 shrink-0 bg-accent transition-transform group-hover:scale-90"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-bold tracking-wider text-carbon uppercase">
              {profile.domain}
            </span>
          </a>

          <div className="flex items-center gap-4 font-mono text-xs">
            <Link
              href={`/${dict.langSwitch.targetLocale}`}
              hrefLang={getHtmlLang(dict.langSwitch.targetLocale)}
              onClick={persistLocale}
              aria-label={dict.langSwitch.ariaLabel}
              className="text-muted transition-colors hover:text-accent"
            >
              {dict.langSwitch.label}
            </Link>
            <button
              type="button"
              onClick={() => setTheme(nextMode)}
              aria-label={mode === "dark" ? dict.theme.lightLabel : dict.theme.darkLabel}
              className="text-muted transition-colors hover:text-carbon"
            >
              {mode === "dark" ? dict.theme.toLight : dict.theme.toDark}
            </button>
          </div>
        </div>

        <nav aria-label="Index" className="mt-14">
          <ul className="space-y-1">
            {sections.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`group flex items-baseline justify-between py-2 text-sm transition-colors ${
                      isActive ? "font-bold text-carbon" : "text-muted hover:text-carbon"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? "text-accent" : "text-muted"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-px transition-all ${
                        isActive ? "w-6 bg-accent" : "w-0 bg-carbon group-hover:w-4"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="border-t border-rule p-10 font-mono text-[11px] leading-relaxed text-muted">
        <div className="flex items-center justify-between text-carbon">
          <span>CEPATO / FSC</span>
          <span>UTC-9</span>
        </div>
        <div className="mt-1">ORCID {profile.orcid.id}</div>
        <div className="mt-4 flex items-center gap-5">
          <a
            href={blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-carbon transition-colors hover:text-accent"
          >
            {dict.nav.blog} ↗
          </a>
          <a
            href="https://github.com/ChongxiSama"
            target="_blank"
            rel="noopener noreferrer"
            className="text-carbon transition-colors hover:text-accent"
          >
            {dict.nav.github} ↗
          </a>
        </div>
      </div>
    </aside>
  );
}
