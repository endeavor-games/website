import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const home = readFileSync("dist/index.html", "utf8");
const ff15 = readFileSync("dist/jogos/ff15/index.html", "utf8");
const treze = readFileSync("dist/jogos/13-a-0/index.html", "utf8");
const imgs = (html: string) => (html.match(/<img[^>]*>/g) ?? []).filter((t) => !t.includes("logo.svg"));

describe("imagens dos jogos", () => {
  it("a home mostra as cartas e as telas do FF15 e o painel tipográfico do 13 a 0", () => {
    expect(imgs(home)).toHaveLength(9);
    expect(home).toMatch(/data-plate[^>]*>\s*<h3[^>]*>13 a 0/);
  });
  it("a página do FF15 mostra a capa e três telas com título", () => {
    expect(imgs(ff15)).toHaveLength(4);
    for (const t of ["Feche o elenco", "Dispute o Mundial", "Leia a partida"]) expect(ff15).toContain(t);
  });
  it("o 13 a 0 não tem imagem", () => {
    expect(imgs(treze)).toHaveLength(0);
  });
  it("toda imagem tem alt e existe em dist", () => {
    for (const t of [...imgs(home), ...imgs(ff15)]) {
      expect(t).toMatch(/alt="[^"]{10,}"/);
      const src = t.match(/ src="\/website\/([^"]+)"/)![1];
      expect(existsSync(`dist/${src}`)).toBe(true);
    }
  });
});
