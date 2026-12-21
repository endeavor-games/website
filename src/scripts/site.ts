import Lenis from "lenis";

const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Rolagem suave na roda do mouse e nos links da página; no toque, fica a do aparelho.
let lenis: Lenis | undefined;
const smooth = () => {
  lenis?.destroy();
  lenis = calm.matches ? undefined : new Lenis({ autoRaf: true, lerp: 0.12 });
};
smooth();
calm.addEventListener("change", smooth);

// O Lenis tem `anchors`, mas deixa o navegador pular ao destino antes de animar, e a tela pisca.
document.addEventListener("click", (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>("a[href*='#']:not(.skip)");
  if (!lenis || !a || a.origin + a.pathname !== location.origin + location.pathname) return;
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  lenis.scrollTo(a.hash, {
    duration: 1.4,
    easing: (t) => (1 - Math.cos(Math.PI * t)) / 2,
    // Já no lugar, o navegador só atualiza o endereço e o ponto de partida do teclado.
    onComplete: () => (location.hash = a.hash),
  });
});

const top = document.querySelector<HTMLElement>("[data-top]")!;
const toggleTop = () => top.classList.toggle("away", scrollY < innerHeight * 1.3);
toggleTop();
addEventListener("scroll", toggleTop, { passive: true });

// Só esconde o que ainda está abaixo da tela: sem script, tudo já nasce visível.
if (!calm.matches) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.remove("wait");
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  for (const el of document.querySelectorAll("[data-reveal]")) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add("wait");
    io.observe(el);
  }
}
