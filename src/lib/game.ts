/** Regras do joguinho do topo, sem DOM. */

/** Tempo (ms) para acertar o próximo play depois de `hits` acertos. */
export function windowFor(hits: number): number {
  return Math.max(700, Math.round(2400 * 0.94 ** hits));
}

/** Próxima posição (0..1, 0..1), longe o bastante da atual para dar movimento. */
export function nextSpot(
  prev: { x: number; y: number },
  rand: () => number = Math.random,
): { x: number; y: number } {
  let best = prev;
  let far = -1;
  for (let i = 0; i < 6; i++) {
    const p = { x: rand(), y: rand() };
    const d = Math.hypot(p.x - prev.x, p.y - prev.y);
    if (d > far) {
      far = d;
      best = p;
    }
    if (d > 0.4) break;
  }
  return best;
}

export function resultText(hits: number, best: number): string {
  const n = hits === 1 ? "1 play" : `${hits} plays`;
  if (hits > 0 && hits >= best) return `Você acertou ${n}. É o seu recorde.`;
  return `Você acertou ${n}. Seu recorde é ${best}.`;
}
