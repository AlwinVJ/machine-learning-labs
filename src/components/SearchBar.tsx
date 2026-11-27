import { Search } from "lucide-react";

export function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div role="search" className="relative min-w-0 flex-1">
      <Search
        aria-hidden
        className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground"
      />
      <label htmlFor="lab-search" className="sr-only">
        Search learning labs
      </label>
      <input
        id="lab-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search learning labs..."
        className="h-14 w-full rounded-2xl border border-input bg-card pl-14 pr-5 text-base text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-foreground focus:ring-2 focus:ring-ring/30"
      />
    </div>
  );
}
