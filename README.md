# Endeavor Games

Site do estúdio Endeavor Games: vitrine de jogos, uma página por jogo e a página Sobre.
Publicado em https://endeavor-games.github.io/website/

## Desenvolvimento

```
npm install
npm run dev
npm test             # testes unitários
npm run check        # astro check (tipos)
npm run test:build   # build + testes das páginas geradas
```

## Como adicionar um jogo

Crie `src/content/games/<slug>.md` com este front matter:

```
---
title: Nome do jogo
tagline: Frase curta
status: online        # online | em-breve
playUrl: https://...  # opcional; o botão Jogar só aparece com ele
repoUrl: https://...  # opcional
cover: ./capa.png     # opcional
coverAlt: Descrição da imagem   # obrigatório quando há cover
screenshots:                    # opcional; lista de imagens na página do jogo
  - src: ./print.png
    alt: Descrição da imagem    # alt, title e text são obrigatórios em cada item
    title: Título da tela
    text: Uma ou duas frases sobre ela
colors:                         # opcional; cores da seção e da página do jogo
  bg: "#0A1630"
  fg: "#F4E9D2"
  light:                        # opcional; as mesmas cores no tema claro
    bg: "#DFE7F8"
    fg: "#0A1630"
cards:                          # opcional; cartas para escolher na home
  - src: ./carta.png
    alt: Descrição da carta
    pick: Frase que aparece ao escolher
coverTitle: Título da capa     # opcional; legenda da capa na sequência de telas da home
coverText: Texto da capa       # opcional
intro: O que é o jogo          # opcional; uma frase na home
wall: [./a.webp, ./b.webp]     # opcional; cartas do paredão atrás do título
lineup: []                     # opcional; vagas do time (role, src e alt; sem src = vaga aberta)
notice: Aviso curto             # opcional; texto discreto no fim da página do jogo
order: 3
---
```

O corpo do arquivo é o texto da página do jogo.
