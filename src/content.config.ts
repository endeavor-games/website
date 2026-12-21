import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const hex = z.string().regex(/^#[0-9a-f]{6}$/i);

const games = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/games" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        tagline: z.string(),
        status: z.enum(["online", "em-breve"]),
        playUrl: z.url().optional(),
        repoUrl: z.url().optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        /** Legenda da capa na sequência de telas da home. */
        coverTitle: z.string().optional(),
        coverText: z.string().optional(),
        coverFacts: z.array(z.string()).optional(),
        /** Recorte ampliado que sai da tela, na home. */
        coverDetail: image().optional(),
        /** Frase que explica o jogo na home. */
        intro: z.string().optional(),
        /** Cartas do paredão atrás do título, na home. */
        wall: z.array(image()).optional(),
        /** Posições do time; sem `src`, a vaga está aberta. */
        lineup: z.array(z.object({ role: z.string(), src: image().optional(), alt: z.string().optional() })).optional(),
        screenshots: z.array(z.object({
              src: image(),
              alt: z.string(),
              title: z.string(),
              text: z.string(),
              facts: z.array(z.string()).optional(),
              detail: image().optional(),
            }),
          ).optional(),
        /** Cores da seção do jogo na home. */
        colors: z.object({ bg: hex, fg: hex, light: z.object({ bg: hex, fg: hex }).optional() }).optional(),
        /** Cartas para experimentar na home. */
        cards: z.array(z.object({ src: image(), alt: z.string(), pick: z.string(), role: z.string() })).optional(),
        notice: z.string().optional(),
        order: z.number(),
      })
      .refine((d) => !d.cover || (d.coverAlt && d.coverAlt.length > 0), {
        message: "coverAlt é obrigatório quando há cover",
        path: ["coverAlt"],
      }),
});

export const collections = { games };
