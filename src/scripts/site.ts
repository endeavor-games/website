import Lenis from "lenis";

const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Rolagem suave na roda do mouse e nos links da página; no toque, fica a do aparelho.
let lenis: Lenis | undefined;
const smooth = () => {
  lenis?.destroy();
  lenis = calm.matches ? undefined : new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 });
};
smooth();
calm.addEventListener("change", smooth);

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
