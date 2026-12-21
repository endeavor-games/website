import { describe, it, expect } from "vitest";
import { gameActions, sortGames } from "../../src/lib/games";

const base = {
  slug: "ff15",
  title: "FF15",
  status: "online" as const,
  repoUrl: "https://github.com/endeavor-games/ff15",
  order: 1,
};

describe("gameActions", () => {
  it("sem playUrl: só learn, repo e playSoon", () => {
    expect(gameActions(base)).toEqual({
      playSoon: true,
      learn: "/jogos/ff15",
      repo: "https://github.com/endeavor-games/ff15",
    });
  });
  it("online sem playUrl: playSoon", () => {
    expect(gameActions({ ...base, status: "online" }).playSoon).toBe(true);
    expect(gameActions({ ...base, status: "online", playUrl: "https://x.test" }).playSoon).toBeUndefined();
    expect(gameActions({ ...base, status: "em-breve" }).playSoon).toBeUndefined();
  });
  it("com playUrl e online: play", () => {
    expect(gameActions({ ...base, playUrl: "https://x.test" }).play).toBe("https://x.test");
  });
  it("em-breve com playUrl: sem play", () => {
    expect(gameActions({ ...base, status: "em-breve", playUrl: "https://x.test" }).play).toBeUndefined();
  });
});

describe("sortGames", () => {
  it("ordena por order e desempata por title", () => {
    const r = sortGames([
      { order: 2, title: "B" },
      { order: 1, title: "Z" },
      { order: 1, title: "A" },
    ]);
    expect(r.map((g) => g.title)).toEqual(["A", "Z", "B"]);
  });
});
