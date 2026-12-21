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

export function gameActions(g: GameData): { play?: string; playSoon?: boolean; learn: string; repo?: string } {
  const actions: { play?: string; playSoon?: boolean; learn: string; repo?: string } = {
    learn: "/jogos/" + g.slug,
  };
  if (g.status === "online") {
    if (g.playUrl) actions.play = g.playUrl;
    else actions.playSoon = true;
  }
  if (g.repoUrl) actions.repo = g.repoUrl;
  return actions;
}
