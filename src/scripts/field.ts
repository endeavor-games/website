type P = { x: number; y: number };

const root = document.querySelector<HTMLElement>("[data-field]");
const canvas = root?.querySelector("canvas");
const ctx = canvas?.getContext("2d");
if (root && canvas && ctx) start(root, canvas, ctx);

function start(root: HTMLElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pause = root.querySelector<HTMLButtonElement>("[data-pause]");

  let w = 0;
  let h = 0;
  let gap = 46;
  let visible = true;
  let paused = false;
  let raf = 0;
  let clock = 0;
  let last = 0;
  let focus: P = { x: 0, y: 0 };
  let aim: P = { x: 0, y: 0 };
  let dot = "";
  /** Áreas de texto: os plays recuam atrás delas para não atrapalhar a leitura. */
  let quiet: { l: number; t: number; r: number; b: number }[] = [];

  function resize() {
    const r = root.getBoundingClientRect();
    w = r.width;
    h = r.height;
    gap = w < 640 ? 34 : 46;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    quiet = [...root.querySelectorAll("h1, p, [data-pause], nav, header > a")].map((e) => {
      const q = e.getBoundingClientRect();
      return { l: q.left - r.left - 18, t: q.top - r.top - 14, r: q.right - r.left + 18, b: q.bottom - r.top + 14 };
    });
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    aim = { x: w * 0.72, y: h * 0.5 };
    focus = { ...aim };
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const t = clock / 1000;
    for (let j = 0, y = gap / 2; y < h + gap; y += gap * 0.86, j++) {
      for (let x = j % 2 ? 0 : gap / 2; x < w + gap; x += gap) {
        const wave =
          Math.sin(x * 0.006 + y * 0.011 - t * 0.9) * 0.6 + Math.sin(x * 0.013 - y * 0.007 + t * 0.6) * 0.4;
        const dx = focus.x - x;
        const dy = focus.y - y;
        const dist = Math.hypot(dx, dy);
        const k = (wave + 1) / 2;
        const near = Math.exp(-dist / 260) * 0.35;
        const size = gap * (0.1 + 0.24 * Math.min(1.5, k + near));
        const hush = quiet.some((q) => x > q.l && x < q.r && y > q.t && y < q.b) ? 0.22 : 1;
        ctx.save();
        ctx.translate(x, y + wave * gap * 0.35);
        ctx.rotate(Math.atan2(dy, dx) + wave * 0.35);
        ctx.globalAlpha = hush * (0.1 + 0.42 * Math.min(1.3, k + near));
        ctx.fillStyle = dot;
        ctx.beginPath();
        ctx.moveTo(size, 0);
        ctx.lineTo(-size * 0.7, -size * 0.8);
        ctx.lineTo(-size * 0.7, size * 0.8);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  function frame(now: number) {
    const dt = Math.min(50, now - last);
    last = now;
    clock += dt;
    const ease = 1 - Math.exp(-dt / 160);
    focus.x += (aim.x - focus.x) * ease;
    focus.y += (aim.y - focus.y) * ease;
    draw();
    raf = requestAnimationFrame(frame);
  }

  function sync() {
    const run = visible && !paused && !reduced.matches && !document.hidden;
    cancelAnimationFrame(raf);
    if (run) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    } else {
      focus = { ...aim };
      draw();
    }
    if (pause) pause.hidden = reduced.matches;
  }

  pause?.addEventListener("click", () => {
    paused = !paused;
    pause.textContent = paused ? "Mover o fundo" : "Pausar o fundo";
    document.documentElement.classList.toggle("paused", paused);
    sync();
  });

  root.addEventListener("pointermove", (e) => {
    const r = root.getBoundingClientRect();
    aim = { x: e.clientX - r.left, y: e.clientY - r.top };
  });

  const recolor = () => {
    dot = getComputedStyle(canvas).color;
    draw();
  };
  recolor();
  new MutationObserver(recolor).observe(document.documentElement, { attributeFilter: ["data-theme"] });

  new ResizeObserver(resize).observe(root);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    sync();
  }).observe(root);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  document.fonts?.ready.then(resize);
}
