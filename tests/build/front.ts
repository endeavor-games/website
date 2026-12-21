import { readFileSync } from "node:fs";

/** Lê o front matter de um jogo (só chaves simples "chave: valor"). */
export function front(slug: string): Record<string, string> {
  const m = readFileSync(`src/content/games/${slug}.md`, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const out: Record<string, string> = {};
  for (const line of m![1].split(/\r?\n/)) {
    const k = line.match(/^(\w+):\s*"?(.*?)"?\s*(#.*)?$/);
    if (k) out[k[1]] = k[2];
  }
  return out;
}

export const jogarLink = /<a [^>]*>\s*Jogar\b/;
export const SOON = "Versão online em breve.";
