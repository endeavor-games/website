import { describe, expect, it } from "vitest";
import { contrastRatio, mix } from "../../src/lib/contrast";
import { tokens } from "../../src/lib/tokens";

describe("contrastRatio", () => {
  it("branco sobre preto é 21", () => {
    expect(contrastRatio("#FFFFFF", "#000000")).toBeCloseTo(21, 1);
  });
});

describe.each(["dark", "light"] as const)("tema %s", (name) => {
  const t = tokens[name];
  it("texto sobre fundo >= 4.5", () => {
    expect(contrastRatio(t.text, t.bg)).toBeGreaterThanOrEqual(4.5);
  });
  it("link sobre fundo >= 4.5", () => {
    expect(contrastRatio(t.link, t.bg)).toBeGreaterThanOrEqual(4.5);
  });
  it("link sobre superfície >= 4.5", () => {
    expect(contrastRatio(t.link, t.surface)).toBeGreaterThanOrEqual(4.5);
  });
  it("texto do botão sobre acento >= 4.5", () => {
    expect(contrastRatio(t.accentText, t.accent)).toBeGreaterThanOrEqual(4.5);
  });
  it("texto secundário (70%) sobre fundo >= 4.5", () => {
    expect(contrastRatio(mix(t.text, t.bg, 0.7), t.bg)).toBeGreaterThanOrEqual(4.5);
  });
});
