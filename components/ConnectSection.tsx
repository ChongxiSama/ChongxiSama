import { allLinks, profile, support } from "@/lib/config";
import { archive } from "@/lib/data";
import type { Dictionary } from "@/lib/i18n";

export default function ConnectSection({ dict }: { dict: Dictionary }) {
  const nodes = allLinks.filter((link) => !link.current);
  const year = new Date().getFullYear();

  return (
    <section
      id="connect"
      tabIndex={-1}
      aria-labelledby="connect-heading"
      className="scroll-mt-8 p-6 focus:outline-none sm:p-10 lg:p-16"
    >
      <div className="mb-10 flex items-baseline justify-between gap-4">
        <h2
          id="connect-heading"
          className="text-2xl font-bold tracking-tight text-carbon sm:text-3xl"
        >
          {dict.connect.title}
        </h2>
        <span className="font-mono text-xs tabular-nums text-accent">03</span>
      </div>

      <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
        {nodes.map((link) => (
          <li key={link.name} className="border-b border-rule">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline justify-between gap-4 py-4"
            >
              <span className="text-base font-bold text-carbon transition-colors group-hover:text-accent">
                {dict.connect.linkNames[link.name] ?? link.name}
              </span>
              <span className="flex items-baseline gap-2 font-mono text-xs text-muted">
                <span className="truncate">{link.handle}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                >
                  ↗
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-rule pt-8 font-mono text-xs text-muted sm:flex-row sm:items-center">
        <span>
          © {year} {profile.name} · {profile.domain}
        </span>
        <div className="flex items-center gap-6">
          <a
            href={support.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-carbon transition-colors hover:text-accent"
          >
            {dict.connect.sponsor}
          </a>
          <a
            href={archive.statusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-carbon"
          >
            {dict.connect.status}
          </a>
        </div>
      </footer>
    </section>
  );
}
