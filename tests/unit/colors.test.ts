import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contrastRatio } from "../../src/lib/contrast";

describe("cores das seções", () => {
  it("topo e rodapé têm texto legível nos dois temas", () => {
    const css = readFileSync("src/styles/global.css", "utf8");
    const all = (name: string) => [...css.matchAll(new RegExp(`--${name}: (#\\w+)`, "g"))].map((m) => m[1]);
    expect(all("hero")).toHaveLength(2);
    all("hero").forEach((bg, i) => expect(contrastRatio(bg, all("on-hero")[i])).toBeGreaterThanOrEqual(4.5));
    for (const bg of all("foot")) expect(contrastRatio("#FFFFFF", bg)).toBeGreaterThanOrEqual(4.5);
  });
  it("cada jogo tem texto legível na sua cor", () => {
    for (const f of readdirSync("src/content/games")) {
      const s = readFileSync(`src/content/games/${f}`, "utf8");
      const pairs = [...s.matchAll(/bg: "(#\w+)"\s+fg: "(#\w+)"/g)];
      expect(pairs.length, f).toBeGreaterThan(0);
      for (const [, bg, fg] of pairs) expect(contrastRatio(bg, fg), f).toBeGreaterThanOrEqual(4.5);
    }
  });
});
