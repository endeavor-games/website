import { nextSpot, resultText, windowFor } from "../lib/game";

type P = { x: number; y: number };

const root = document.querySelector<HTMLElement>("[data-field]");
const canvas = root?.querySelector("canvas");
const ctx = canvas?.getContext("2d");
if (root && canvas && ctx) start(root, canvas, ctx);

function start(root: HTMLElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const target = root.querySelector<HTMLButtonElement>("[data-target]");
  const area = root.querySelector<HTMLElement>("[data-area]");
  const status = root.querySelector<HTMLElement>("[data-status]");
  const score = root.querySelector<HTMLElement>("[data-score]");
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
  const dot = getComputedStyle(root).getPropertyValue("--dot").trim();
  /** Áreas de texto: os plays recuam atrás delas para não atrapalhar a leitura. */
  let quiet: { l: number; t: number; r: number; b: number }[] = [];
  const ripples: { p: P; t: number }[] = [];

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
    place(spot);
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
        let k = (wave + 1) / 2;
        for (const r of ripples) {
          const age = (clock - r.t) / 1000;
          const ring = Math.hypot(r.p.x - x, r.p.y - y) - age * 760;
          k += Math.exp(-(ring * ring) / 3600) * Math.max(0, 1.5 - age);
        }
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
    while (ripples.length && clock - ripples[0].t > 1500) ripples.shift();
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
      ripples.length = 0;
      draw();
    }
    if (pause) pause.hidden = reduced.matches;
  }

  // ---- joguinho ----
  let spot: P = { x: 0.62, y: 0.5 };
  let hits = 0;
  let playing = false;
  let timer = 0;
  let best = 0;
  try {
    best = Number(localStorage.getItem("recorde")) || 0;
  } catch (e) {}

  function place(p: P) {
    spot = p;
    if (!target || !area) {
      aim = { x: w * 0.8, y: h * 0.5 };
      return;
    }
    const a = area.getBoundingClientRect();
    const r = root.getBoundingClientRect();
    const s = target.offsetWidth;
    const x = a.left - r.left + p.x * (a.width - s);
    const y = a.top - r.top + p.y * (a.height - s);
    target.style.transform = `translate(${x}px, ${y}px)`;
    aim = { x: x + s / 2, y: y + s / 2 };
  }

  function arm() {
    const ms = windowFor(hits);
    clearTimeout(timer);
    timer = window.setTimeout(end, ms);
    target!.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    target!
      .querySelector("svg")!
      .animate([{ transform: "scale(1)" }, { transform: "scale(0.35)" }], { duration: ms, fill: "forwards" });
  }

  function end() {
    playing = false;
    if (hits > best) {
      best = hits;
      try {
        localStorage.setItem("recorde", String(best));
      } catch (e) {}
    }
    target!.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    target!.dataset.idle = "";
    status!.textContent = `${resultText(hits, best)} Aperte o play para tentar de novo.`;
    if (paused || reduced.matches) sync();
  }

  target?.addEventListener("click", () => {
    if (!playing) {
      playing = true;
      hits = 0;
      delete target.dataset.idle;
      status!.textContent = "Não deixe o play sumir.";
    }
    hits++;
    score!.textContent = String(hits);
    if (!paused && !reduced.matches) ripples.push({ p: { ...aim }, t: clock });
    place(nextSpot(spot));
    arm();
    if (paused || reduced.matches) sync();
  });

  pause?.addEventListener("click", () => {
    paused = !paused;
    pause.textContent = paused ? "Mover o fundo" : "Pausar o fundo";
    sync();
  });

  // Nas páginas sem joguinho, os plays seguem o cursor.
  if (!target) {
    root.addEventListener("pointermove", (e) => {
      const r = root.getBoundingClientRect();
      aim = { x: e.clientX - r.left, y: e.clientY - r.top };
    });
  }

  new ResizeObserver(resize).observe(root);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    sync();
  }).observe(root);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  if (target) {
    root.querySelectorAll<HTMLElement>("[data-game]").forEach((e) => (e.hidden = false));
  }
  document.fonts?.ready.then(resize);
}
