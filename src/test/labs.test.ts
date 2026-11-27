import { describe, expect, it } from "vitest";

import { labs } from "@/data/labs";

describe("Learning lab directory", () => {
  it("links the Random Forest Lab to its hosted documentation site", () => {
    const lab = labs.find((l) => l.id === "random-forest");

    expect(lab?.title).toBe("Random Forest Lab");
    expect(lab?.url).toBe("https://alwinvj.github.io/Random_Forest/");
  });

  it("keeps the placeholder card non-clickable", () => {
    const comingSoon = labs.find((l) => l.id === "coming-soon");

    expect(comingSoon?.url).toBeUndefined();
  });
});
