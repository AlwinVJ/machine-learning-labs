import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it } from "vitest";

import { LabGrid } from "@/components/LabGrid";
import { labs } from "@/data/labs";

describe("LabGrid and LabCard rendering", () => {
  let container: HTMLDivElement | null = null;

  beforeAll(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    container?.remove();
    container = null;
  });

  it("renders all laboratory cards with consistent link behavior", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(<LabGrid labs={labs} />);
    });

    const headings = Array.from(container.querySelectorAll("h2")).map((el) => el.textContent);
    expect(headings).toContain("PCA Laboratory");
    expect(headings).toContain("t-SNE & SVD Laboratory");
    expect(headings).toHaveLength(labs.length);

    const pcaLink = container.querySelector(
      'a[aria-label="Learn more about PCA Laboratory (opens in a new tab)"]',
    );
    expect(pcaLink).not.toBeNull();
    expect(pcaLink).toHaveAttribute("href", "https://alwinvj.github.io/PCA/");
    expect(pcaLink).toHaveAttribute("target", "_blank");
    expect(pcaLink).toHaveAttribute("rel", "noopener noreferrer");

    const tsneSvdLink = container.querySelector(
      'a[aria-label="Learn more about t-SNE & SVD Laboratory (opens in a new tab)"]',
    );
    expect(tsneSvdLink).not.toBeNull();
    expect(tsneSvdLink).toHaveAttribute("href", "https://alwinvj.github.io/tsne-svd-laboratory/");
    expect(tsneSvdLink).toHaveAttribute("target", "_blank");
    expect(tsneSvdLink).toHaveAttribute("rel", "noopener noreferrer");

    const allLinks = container.querySelectorAll("a");
    expect(allLinks).toHaveLength(labs.filter((l) => l.url).length);
    expect(container.textContent).toContain("Coming Soon");

    act(() => {
      root.unmount();
    });
  });
});
