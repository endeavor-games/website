import { describe, expect, it } from "vitest";
import { withBase } from "../../src/lib/paths";

describe("withBase", () => {
  it("prefixa caminho simples", () => {
    expect(withBase("/sobre")).toBe("/website/sobre");
  });
  it("preserva âncora", () => {
    expect(withBase("/#jogos")).toBe("/website/#jogos");
  });
  it("raiz vira a base com barra", () => {
    expect(withBase("/")).toBe("/website/");
  });
});
