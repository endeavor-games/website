export type GameData = {
  slug: string;
  title: string;
  status: "online" | "em-breve";
  playUrl?: string;
  repoUrl?: string;
  order: number;
};

export function sortGames<T extends { order: number; title: string }>(games: T[]): T[] {
  return [...games].sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, "pt-BR"));
}

export function gameActions(g: GameData): { play?: string; learn: string; repo?: string } {
  const actions: { play?: string; learn: string; repo?: string } = {
    learn: "/jogos/" + g.slug,
  };
  if (g.playUrl && g.status === "online") actions.play = g.playUrl;
  if (g.repoUrl) actions.repo = g.repoUrl;
  return actions;
}
