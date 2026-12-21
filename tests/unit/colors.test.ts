import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contrastRatio } from "../../src/lib/contrast";

describe("cores das seções", () => {
  it("branco sobre o roxo da marca", () => {
    expect(contrastRatio("#FFFFFF", "#5B0090")).toBeGreaterThanOrEqual(4.5);
  });
  it("cada jogo tem texto legível na sua cor", () => {
    for (const f of readdirSync("src/content/games")) {
      const s = readFileSync(`src/content/games/${f}`, "utf8");
      const bg = s.match(/bg: "(#\w+)"/)?.[1];
      const fg = s.match(/fg: "(#\w+)"/)?.[1];
      if (bg && fg) expect(contrastRatio(bg, fg), f).toBeGreaterThanOrEqual(4.5);
    }
  });
});
