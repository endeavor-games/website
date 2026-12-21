# Endeavor Games

Site do estúdio Endeavor Games: vitrine de jogos, uma página por jogo e a página Sobre.
Publicado em https://endeavor-games.github.io/website/

## Desenvolvimento

```
npm install
npm run dev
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
coverAlt: Descrição da imagem   # opcional (use junto com cover)
order: 3
---
```

O corpo do arquivo é o texto da página do jogo.
