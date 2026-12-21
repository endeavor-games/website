import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(p, "utf8");

function allHtml(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return allHtml(p);
    return p.endsWith(".html") ? [p] : [];
  });
}

describe("página do FF15", () => {
  const f = "dist/jogos/ff15/index.html";
  it("existe", () => expect(existsSync(f)).toBe(true));
  const html = existsSync(f) ? read(f) : "";
  it("h1 FF15 e título", () => {
    expect(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]).toContain("FF15");
    expect(html).toContain("<title>FF15 · Endeavor Games</title>");
  });
  it("tagline, repo, sobre e outros jogos", () => {
    expect(html).toContain("Monte seu time e dispute o Mundial.");
    expect(html).toContain('href="https://github.com/endeavor-games/ff15"');
    expect(html).toContain('href="/website/sobre"');
    expect(html).toContain("Outros jogos");
    expect(html).toContain('href="/website/jogos/13-a-0"');
  });
  it("não lista a si mesmo em Outros jogos", () => {
    const rest = html.slice(html.indexOf("Outros jogos"));
    expect(rest).not.toContain('href="/website/jogos/ff15"');
  });
  it("sem img vazia", () => {
    expect(html).not.toMatch(/<img[^>]*src=""/);
  });
});

describe("página do 13 a 0", () => {
  const f = "dist/jogos/13-a-0/index.html";
  it("existe", () => expect(existsSync(f)).toBe(true));
  const html = existsSync(f) ? read(f) : "";
  it("em breve, sem Jogar", () => {
    expect(html).toContain("em breve");
    expect(html).not.toContain("Jogar");
  });
  it("Outros jogos linka o FF15 e não a si mesmo", () => {
    const rest = html.slice(html.indexOf("Outros jogos"));
    expect(rest).toContain('href="/website/jogos/ff15"');
    expect(rest).not.toContain('href="/website/jogos/13-a-0"');
  });
  it("copy sem data", () => {
    expect(html).toContain("13 a 0 é o equivalente do FF15 para CS e Valorant. Ainda está em desenvolvimento.");
  });
});

describe("sobre", () => {
  const f = "dist/sobre/index.html";
  it("existe", () => expect(existsSync(f)).toBe(true));
  const html = existsSync(f) ? read(f) : "";
  it("título, frase da marca, links", () => {
    expect(html).toMatch(/<title>[^<]*Sobre[^<]*<\/title>/);
    expect(html).toContain("Jogos fáceis de começar e difíceis de largar.");
    expect(html).toContain('href="/website/#jogos"');
    expect(html).toContain('href="/website/jogos/ff15"');
    expect(html).toContain('href="/website/jogos/13-a-0"');
    expect(html).toContain('href="https://github.com/endeavor-games"');
  });
});

describe("todas as páginas", () => {
  it("nenhum href igual a #jogos", () => {
    for (const p of allHtml("dist")) expect(read(p), p).not.toContain('href="#jogos"');
  });
});

describe("home: nomes acessíveis", () => {
  const html = read("dist/index.html");
  it("Conhecer e Código com nome do jogo para leitor de tela", () => {
    expect(html).toMatch(/Conhecer<span class="sr-only"> FF15<\/span>/);
    expect(html).toMatch(/Código<span class="sr-only"> FF15<\/span>/);
    expect(html).toMatch(/Conhecer<span class="sr-only"> 13 a 0<\/span>/);
  });
});
