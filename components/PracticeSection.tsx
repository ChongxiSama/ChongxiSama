import { blogAboutUrl } from "@/lib/config";
import type { Dictionary } from "@/lib/i18n";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export default function PracticeSection({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="practice"
      tabIndex={-1}
      aria-labelledby="practice-heading"
      className="scroll-mt-8 border-b border-rule p-6 focus:outline-none sm:p-10 lg:p-16"
    >
      <div className="mb-10 flex items-baseline justify-between gap-4">
        <h2
          id="practice-heading"
          className="text-2xl font-bold tracking-tight text-carbon sm:text-3xl"
        >
          {dict.practice.title}
        </h2>
        <span className="font-mono text-xs tabular-nums text-accent">01</span>
      </div>

      <AnimateOnScroll>
        <p className="max-w-2xl text-xl leading-snug font-medium tracking-tight text-carbon sm:text-2xl">
          {dict.practice.lead}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-rule pt-8 sm:grid-cols-2">
          <div className="space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              {dict.practice.cepatoTitle}
            </h3>
            <p className="text-sm leading-relaxed text-carbon/80">
              {dict.practice.cepatoBodyPrefix}
              <span className="font-mono text-carbon">CE-</span>
              {dict.practice.cepatoBodyMiddle}
              <span className="font-mono text-carbon">CEPATECH</span>
              {dict.practice.cepatoBodySuffix}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              {dict.practice.writingTitle}
            </h3>
            <p className="text-sm leading-relaxed text-carbon/80">
              {dict.practice.writingPrefix}{" "}
              <a
                href="https://xice.cx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-carbon underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                xice.cx
              </a>
              .
            </p>
            <div className="pt-1">
              <a
                href={blogAboutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted transition-colors hover:text-accent"
              >
                {dict.practice.writingCta}
              </a>
            </div>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
