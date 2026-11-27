import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GitHubLink } from "@/components/GitHubLink";
import { SearchBar } from "@/components/SearchBar";
import { LabGrid } from "@/components/LabGrid";
import { labs } from "@/data/labs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Machine Learning Learning Labs" },
      {
        name: "description",
        content:
          "Explore comprehensive, beginner-friendly documentation on key Machine Learning algorithms.",
      },
      { property: "og:title", content: "Machine Learning Learning Labs" },
      {
        property: "og:description",
        content: "A directory of beginner-friendly Machine Learning algorithm documentation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return labs;
    return labs.filter(
      (l) => l.title.toLowerCase().includes(q) || l.description.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 pb-28 pt-16 sm:px-8 sm:pb-32 sm:pt-24">
      <div className="mx-auto flex w-full max-w-3xl items-center gap-2 sm:gap-3">
        <SearchBar value={query} onChange={setQuery} />
        <ThemeToggle />
        <GitHubLink />
      </div>
      <header className="mt-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Machine Learning Learning Labs
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground sm:text-xl">
          Explore comprehensive, beginner-friendly documentation on key Machine Learning algorithms.
        </p>
      </header>
      <section aria-label="Learning labs" className="mt-14">
        <LabGrid labs={filtered} />
      </section>
      <p
        aria-label="Created by Alwin V J"
        className="pointer-events-none fixed bottom-[18px] right-[60px] z-10 -rotate-[8deg] select-none font-signature text-3xl leading-none text-foreground sm:text-4xl"
      >
        Alwin V J
      </p>
    </main>
  );
}
