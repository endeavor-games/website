# Possíveis melhorias

Ideias ainda não feitas, da mais importante para a menos.

## Movimento

- **Deixar a movimentação mais suave.** Pontos para ajustar: a força da rolagem suave (`lerp` em `src/scripts/site.ts`), o atraso das animações ligadas à rolagem (`sync` em `Opening.astro` e `GameStory.astro`) e a troca entre uma tela e outra do FF15.
- Tirar a engasgada curta (cerca de 0,15 s) da primeira rolagem no computador. Causa provável, ainda não confirmada: as imagens sendo carregadas nessa hora.
- Conferir em celular de verdade, no Firefox e no Safari. Até aqui, só no Edge.

## Conteúdo

- Levar a riqueza da página inicial para as páginas do FF15, do 13 a 0 e Sobre.
- Mostrar o 13 a 0 com imagens quando houver algo do jogo.
- Colocar o botão Jogar do FF15 quando a versão online sair (`playUrl` em `src/content/games/ff15.md`).

## Acabamento

- Deixar o menu e o botão de tema acessíveis no meio da página, não só no topo.
- Criar uma imagem própria para quando o link é compartilhado; hoje aparece só a logo.
