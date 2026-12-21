import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { front, jogarLink, SOON } from "./front";

const html = readFileSync("dist/index.html", "utf8");

describe("home", () => {
  it("declara pt-BR", () => {
    expect(html).toContain('<html lang="pt-BR"');
  });

  it("primeiro h1 tem a frase da marca", () => {
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    expect(h1?.[1]).toContain("Jogos fáceis de começar e difíceis de largar.");
  });

  it("tem a linha de apoio", () => {
    expect(html).toContain("Um estúdio de jogos simples e guiados.");
  });

  it("lista de jogos com FF15 antes de 13 a 0", () => {
    const i = html.indexOf('id="jogos"');
    expect(i).toBeGreaterThan(-1);
    const rest = html.slice(i);
    const a = rest.indexOf("FF15");
    const b = rest.indexOf("13 a 0");
    expect(a).toBeGreaterThan(-1);
    expect(b).toBeGreaterThan(a);
  });

  it("links internos com prefixo da base", () => {
    expect(html).toContain('href="/website/jogos/ff15"');
    expect(html).toContain('href="/website/#jogos"');
    expect(html).toContain('href="/website/sobre"');
  });

  it("Jogar do FF15 conforme playUrl; 13 a 0 sem Jogar; em breve visível", () => {
    const ff = front("ff15");
    if (ff.playUrl) {
      expect(html).toContain(`href="${ff.playUrl}"`);
      expect(html).toMatch(jogarLink);
      expect(html).not.toContain(SOON);
    } else {
      expect(html).not.toMatch(jogarLink);
      expect(html).toContain(SOON);
    }
    expect(html).toContain("em breve");
  });

  it("Open Graph, canonical e imagem absoluta existente", () => {
    const img = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    expect(img).toBe("https://endeavor-games.github.io/website/logo-512.png");
    expect(existsSync("dist/logo-512.png")).toBe(true);
    expect(html).toContain('<meta property="og:title"');
    expect(html).toContain('<meta property="og:description"');
    expect(html).toContain('<meta property="og:type" content="website"');
    expect(html).toContain('<meta property="og:locale" content="pt_BR"');
    expect(html).toContain('<meta property="og:url" content="https://endeavor-games.github.io/website/"');
    expect(html).toContain('<meta property="og:image:alt" content="Endeavor Games"');
    expect(html).toContain('<meta name="twitter:card" content="summary"');
    expect(html).toContain('<link rel="canonical" href="https://endeavor-games.github.io/website/"');
  });

  it("toggle some sem JavaScript", () => {
    expect(html).toMatch(/<noscript><style>[^<]*#theme-toggle\s*\{\s*display:\s*none/);
  });

  it("link para o repo do FF15", () => {
    expect(html).toContain('href="https://github.com/endeavor-games/ff15"');
  });

  it("sem img vazia nem Google Fonts", () => {
    expect(html).not.toMatch(/<img[^>]*src=""/);
    expect(html).not.toMatch(/<img(?![^>]*\ssrc=)/);
    expect(html).not.toContain("fonts.googleapis.com");
  });

  it("script de tema inline no head, antes de qualquer stylesheet", () => {
    const head = html.slice(html.indexOf("<head"), html.indexOf("</head>"));
    const m = head.match(/<script[^>]*>([\s\S]*?)<\/script>/);
    expect(m).not.toBeNull();
    const code = m![1];
    expect(code).toContain("localStorage");
    expect(code).toContain("try");
    expect(code).toContain("prefers-color-scheme");
    expect(code).toContain("data-theme");
    const scriptPos = head.indexOf("<script");
    const sheetPos = head.search(/<link[^>]*rel="stylesheet"/);
    const styleTag = head.indexOf("<style");
    expect(scriptPos).toBeLessThan(sheetPos === -1 ? Infinity : sheetPos);
    expect(scriptPos).toBeLessThan(styleTag === -1 ? Infinity : styleTag);
  });

  it("toggle é button com aria-label", () => {
    expect(html).toMatch(/<button[^>]*type="button"[^>]*aria-label="Alternar tema"|<button[^>]*aria-label="Alternar tema"[^>]*type="button"/);
  });

  it("favicon usa o logo com base", () => {
    expect(html).toContain('href="/website/logo.svg"');
  });
});
