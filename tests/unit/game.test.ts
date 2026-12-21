import { describe, expect, it } from "vitest";
import { nextSpot, resultText, windowFor } from "../../src/lib/game";

describe("joguinho do topo", () => {
  it("acelera a cada acerto, até um limite jogável", () => {
    expect(windowFor(0)).toBe(2400);
    expect(windowFor(5)).toBeLessThan(windowFor(4));
    expect(windowFor(500)).toBe(700);
  });
  it("o próximo play fica dentro da área e muda de lugar", () => {
    const seq = [0.5, 0.5, 0.9, 0.1];
    let i = 0;
    const p = nextSpot({ x: 0.5, y: 0.5 }, () => seq[i++ % seq.length]);
    expect(p).toEqual({ x: 0.9, y: 0.1 });
  });
  it("conta o resultado em português", () => {
    expect(resultText(1, 1)).toBe("Você acertou 1 play. É o seu recorde.");
    expect(resultText(3, 9)).toBe("Você acertou 3 plays. Seu recorde é 9.");
  });
});
