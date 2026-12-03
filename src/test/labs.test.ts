import { describe, expect, it } from "vitest";

import { labs } from "@/data/labs";

describe("Learning lab directory", () => {
  it("links the Random Forest Lab to its hosted documentation site", () => {
    const lab = labs.find((l) => l.id === "random-forest");

    expect(lab?.title).toBe("Random Forest Lab");
    expect(lab?.url).toBe("https://alwinvj.github.io/Random_Forest/");
  });

  it("links the PCA Laboratory to its hosted documentation site", () => {
    const lab = labs.find((l) => l.id === "pca");

    expect(lab?.title).toBe("PCA Laboratory");
    expect(lab?.description).toContain("dimensionality reduction");
    expect(lab?.url).toBe("https://alwinvj.github.io/PCA/");
  });

  it("links the t-SNE & SVD Laboratory to its hosted documentation site", () => {
    const lab = labs.find((l) => l.id === "tsne-svd");

    expect(lab?.title).toBe("t-SNE & SVD Laboratory");
    expect(lab?.description).toContain("dimensionality reduction");
    expect(lab?.url).toBe("https://alwinvj.github.io/tsne-svd-laboratory/");
  });

  it("keeps the placeholder card non-clickable", () => {
    const comingSoon = labs.find((l) => l.id === "coming-soon");

    expect(comingSoon?.url).toBeUndefined();
  });
});
