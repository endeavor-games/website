type Pair = { bg: string; fg: string };

/** Cores do jogo como variáveis CSS; `light` vale no tema claro. */
export function colorVars(colors: (Pair & { light?: Pair }) | undefined, bg: string, fg: string): string {
  if (!colors) return "";
  const light = colors.light ?? colors;
  return `${bg}:light-dark(${light.bg},${colors.bg});${fg}:light-dark(${light.fg},${colors.fg})`;
}
