import { ArrowRight } from "lucide-react";
import type { Lab } from "@/data/labs";

export function LabCard({ lab }: { lab: Lab }) {
  const Icon = lab.icon;
  return (
    <article className="group relative flex h-full gap-6 rounded-xl border border-border bg-card p-8 transition-colors hover:border-foreground/40 focus-within:border-foreground/40 has-[a]:cursor-pointer">
      <Icon aria-hidden strokeWidth={1.75} className="h-16 w-16 shrink-0 text-foreground" />
      <div className="flex min-w-0 flex-1 flex-col">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">{lab.title}</h2>
        <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{lab.description}</p>
        <div className="mt-6">
          {lab.url ? (
            <a
              href={lab.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Learn more about ${lab.title} (opens in a new tab)`}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity after:absolute after:inset-0 after:rounded-xl hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Learn More{" "}
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </a>
          ) : (
            <span className="inline-flex items-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted-foreground">
              Coming Soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
