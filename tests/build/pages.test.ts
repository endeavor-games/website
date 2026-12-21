import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { front, jogarLink, SOON } from "./front";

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
    const i = html.indexOf("Outros jogos");
    expect(i).toBeGreaterThan(-1);
    expect(html.slice(i, html.indexOf("</section>", i))).not.toContain('href="/website/jogos/ff15"');
  });
  it("Jogar conforme playUrl, senão aviso de versão online em breve", () => {
    const ff = front("ff15");
    if (ff.playUrl) {
      expect(html).toContain(`href="${ff.playUrl}"`);
      expect(html).toMatch(jogarLink);
    } else {
      expect(html).not.toMatch(jogarLink);
      expect(html).toContain(SOON);
    }
  });
  it("aviso de marca e não endosso", () => {
    expect(html).toContain("FF15 não é endossado pela Riot Games");
    expect(html).toContain("marcas registradas da Riot Games, Inc.");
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
    expect(html).not.toMatch(jogarLink);
    expect(html).not.toContain(SOON);
  });
  it("Outros jogos linka o FF15 e não a si mesmo", () => {
    const i = html.indexOf("Outros jogos");
    expect(i).toBeGreaterThan(-1);
    const rest = html.slice(i, html.indexOf("</section>", i));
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
    expect(html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ")).toContain("O código do FF15 está público no GitHub.");
    expect(html).toContain("A gente gosta de jogos");
    expect(html).toContain('href="/website/#jogos"');
    expect(html).toContain('href="/website/jogos/ff15"');
    expect(html).toContain('href="/website/jogos/13-a-0"');
    expect(html).toContain('href="https://github.com/endeavor-games"');
  });
});

describe("404", () => {
  const html = read("dist/404.html");
  it("título, link para a home", () => {
    expect(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]).toContain("Página não encontrada");
    expect(html).toMatch(/<a href="\/website\/"[^>]*>[^<]*Voltar/);
  });
});

describe("todas as páginas", () => {
  it("nenhum href só com #, que a rolagem suave não anima", () => {
    for (const p of allHtml("dist")) expect(read(p), p).not.toContain('href="#"');
  });

  it("nenhum href igual a #jogos", () => {
    for (const p of allHtml("dist")) expect(read(p), p).not.toContain('href="#jogos"');
  });
});

describe("home: nomes acessíveis", () => {
  const html = read("dist/index.html");
  it("Conhecer e Código com nome do jogo para leitor de tela", () => {
    expect(html).toMatch(/Conhecer<span class="sr-only"[^>]*> FF15<\/span>/);
    expect(html).toMatch(/Código<span class="sr-only"[^>]*> FF15<\/span>/);
    expect(html).toMatch(/Conhecer<span class="sr-only"[^>]*> 13 a 0<\/span>/);
  });
});
