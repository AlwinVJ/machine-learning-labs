import { Github } from "lucide-react";

export function GitHubLink() {
  return (
    <a
      href="https://github.com/AlwinVJ"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit my GitHub profile"
      title="Visit my GitHub"
      className="flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-input bg-card text-foreground transition-colors duration-300 hover:border-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Github aria-hidden className="h-5 w-5" />
    </a>
  );
}
