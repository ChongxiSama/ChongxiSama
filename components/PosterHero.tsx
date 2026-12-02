"use client";

import Link from "next/link";
import { profile } from "@/lib/config";
import { getHtmlLang, LOCALE_COOKIE, type Dictionary } from "@/lib/i18n";
import { setTheme, useTheme } from "@/lib/theme";

export default function PosterHero({ dict }: { dict: Dictionary }) {
  const mode = useTheme();
  const nextMode = mode === "dark" ? "light" : "dark";

  const persistLocale = () => {
    document.cookie = `${LOCALE_COOKIE}=${dict.langSwitch.targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
  };

  return (
    <section
      aria-label="Introduction"
      className="border-b border-rule px-6 pt-10 pb-12 sm:px-10 sm:pt-14 sm:pb-14 lg:px-16 lg:pt-16 lg:pb-16"
    >
      <div className="focus-in flex items-start justify-between gap-6">
        <h1 className="text-[clamp(3.75rem,9vw,7.5rem)] font-bold leading-[0.86] tracking-[-0.04em] text-carbon">
          {profile.name}
        </h1>

        <div className="mt-2 flex shrink-0 items-center gap-4 font-mono text-xs lg:hidden">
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

      <p className="focus-in mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        {dict.slogan}
      </p>
    </section>
  );
}
