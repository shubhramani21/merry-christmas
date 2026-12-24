// Cara and a little grey schnauzer playing in the snow at the very bottom.
// Tiny pixel sprites, drawn from the letter grids below. You shouldn't need to edit this file.
(() => {
  const scene = document.querySelector(".snow-play");
  if (!scene) return;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PX = 3; // size of one "pixel"

  const COLORS = {
    o: "#2b2226", // outline
    H: "#f1e6c8", h: "#d9c79a", // blonde hair
    S: "#f4cdb6", s: "#e2a98f", // skin
    E: "#2b2226", M: "#d9727f", B: "#f0a7a0", // eye, lips, blush
    P: "#f6a9d2", p: "#e48cbc", q: "#c96fa2", // pink hoodie + joggers
    W: "#eceef2", w: "#a8adb6", // silver trainers
    G: "#8f949b", g: "#686d74", L: "#d6d9dd", l: "#b9bdc3", // schnauzer greys
    n: "#1d1c20", e: "#1d1c20", R: "#c0392b", Y: "#f2c76b", // nose, eye, red collar, gold tag
  };

  // ---------- Cara (facing right) ----------
  const caraTop = [
    ".....ooooo.......",
    "....oHHHHHo......",
    "...oHHHHHHHo.....",
    "..oHHHHHHHHHo....",
    "..oHHHHHHHHSSo...",
    "..oHHHhHHSSSSo...",
    "..oHHHhHSSSESo...",
    "..oHHHhHSSSSSSo..",
    "..oHHHhHSBSSMo...",
    "..oHHHhHHSSSSo...",
    "..oHHHhHHoSSo....",
    "..oHHHhHHPPPPo...",
    ".oPHHHhHPPPPPPo..",
    "oPPHHhHPPPppPPo..",
    "oPPPHhPPPPppPPo..",
    "oPPPPPPPPPppPPo..",
    "oPPPPPPPPPppPPo..",
    ".oPPPPPPPPSsPo...",
    ".oqqqqqqqqqqqo...",
    "..oPPPPPPPPPo....",
  ];
  const caraLegs = [
    [ // standing
      "..oPPPPPPPPPo....",
      "..oPPPPoPPPPo....",
      "..oPPPo.oPPPo....",
      "..oPPPo.oPPPo....",
      "..oPPPo.oPPPo....",
      "..oqqqo.oqqqo....",
      "..oWWWWooWWWWo...",
      "..owwwwooowwwwo..",
    ],
    [ // stride
      "..oPPPPPPPPPo....",
      ".oPPPPooPPPPPo...",
      ".oPPPo..oPPPPo...",
      "oPPPo....oPPPo...",
      "oPPPo.....oPPPo..",
      "oqqqo.....oqqqo..",
      "oWWWWo....oWWWWo.",
      "owwwwo....owwwwwo",
    ],
    [ // passing
      "..oPPPPPPPPPo....",
      "...oPPPPPPPo.....",
      "...oPPPPPPo......",
      "...oPPPPPPo......",
      "...oPPPPPPo......",
      "...oqqqqqqo......",
      "...oWWWWWWWo.....",
      "...owwwwwwwwo....",
    ],
  ];

  // ---------- grey miniature schnauzer (facing right) ----------
  const dogTop = [
    "...........oo.........",
    "..........ogGoooooo...",
    "..........oGGGGGGGGo..",
    ".........oLLLLGGGGGGo.",
    ".........oGeLGGGGGGGno",
    "..oo.....oGGGLLLLLLLLo",
    ".ogGo....oRLLLLLLLLLo.",
    ".oGGo....oYLLLLLLLLLo.",
    "..oGGooooGGLLLLLLLLo..",
    "..oGGGGGGGGGLLLLLLo...",
    "..oGGGGGGGGGGGGGGo....",
    "..ogGGGGGGGGGGGGgo....",
    "..olLLoooooooolLLo....",
  ];
  const dogLegs = [
    [
      "...oLLo......oLLo.....",
      "...oLLo......oLLo.....",
      "...oLLo......oLLo.....",
      "...ooo.......ooo......",
    ],
    [
      "..oLLo........oLLo....",
      ".oLLo..........oLLo...",
      "oLLo............oLLo..",
      "ooo..............ooo..",
    ],
    [
      "....oLLo....oLLo......",
      ".....oLLo..oLLo.......",
      "......oLLooLLo........",
      "......ooo.ooo.........",
    ],
  ];

  function sprite(rows) {
    const w = Math.max(...rows.map((r) => r.length));
    let rects = "";
    rows.forEach((row, y) => {
      let x = 0;
      while (x < row.length) {
        const c = row[x];
        if (c === "." || !COLORS[c]) { x++; continue; }
        let run = 1;
        while (row[x + run] === c) run++;
        rects += `<rect x="${x}" y="${y}" width="${run}" height="1" fill="${COLORS[c]}"/>`;
        x += run;
      }
    });
    return `<svg viewBox="0 0 ${w} ${rows.length}" width="${w * PX}" height="${rows.length * PX}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
  }

  function makeActor(name, top, legs) {
    const el = document.createElement("div");
    el.className = "actor " + name;
    el.innerHTML = legs.map((l, i) => `<div class="frame${i ? "" : " on"}">${sprite(top.concat(l))}</div>`).join("");
    scene.appendChild(el);
    return {
      el, frames: [...el.children], x: 0, y: 0, vy: 0, face: 1, target: 0, wait: 0, frame: 0, step: 0,
      setFrame(i) { if (i !== this.frame) { this.frames[this.frame].classList.remove("on"); this.frames[i].classList.add("on"); this.frame = i; } },
    };
  }

  const cara = makeActor("cara", caraTop, caraLegs);
  const dog = makeActor("dog", dogTop, dogLegs);
  const caraW = 17 * PX, dogW = 22 * PX;

  let W = scene.clientWidth || innerWidth;
  const rand = (a, b) => a + Math.random() * (b - a);
  cara.x = W * 0.38; cara.target = cara.x; cara.wait = 1.2;
  dog.x = W * 0.58; dog.target = dog.x; dog.wait = 0.4; dog.face = -1;
  let dogMode = "follow";

  function place(a, w) {
    a.el.style.transform = `translate(${a.x - w / 2}px, ${-a.y}px) scaleX(${a.face})`;
  }

  function puff(x, small) {
    const p = document.createElement("i");
    p.className = "puff";
    p.style.left = x + rand(-6, 6) + "px";
    p.style.setProperty("--dx", rand(-14, 14) + "px");
    if (small) p.style.width = p.style.height = "3px";
    scene.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }

  function print(x, cls) {
    const f = document.createElement("i");
    f.className = "print " + cls;
    f.style.left = x + "px";
    scene.appendChild(f);
    setTimeout(() => f.remove(), 5000);
  }

  function heartAbove(a, w) {
    const r = a.el.getBoundingClientRect(), s = scene.getBoundingClientRect();
    const h = document.createElement("i");
    h.className = "play-heart";
    h.style.left = r.left - s.left + w / 2 - 8 + "px";
    h.style.bottom = s.bottom - r.top + 4 + "px";
    scene.appendChild(h);
    setTimeout(() => h.remove(), 1800);
  }

  // tap either of them
  dog.el.addEventListener("click", () => { if (dog.y === 0) dog.vy = 260; heartAbove(dog, dogW); });
  cara.el.addEventListener("click", () => {
    heartAbove(cara, caraW);
    dogMode = "follow"; dog.target = cara.x + cara.face * 34; dog.wait = 0;
  });

  if (reduceMotion) {
    cara.face = 1; dog.face = -1; dog.x = cara.x + 60;
    place(cara, caraW); place(dog, dogW);
    return;
  }

  function moveTo(a, speed, dt) {
    const d = a.target - a.x;
    if (Math.abs(d) < 2) { a.x = a.target; return false; }
    a.face = Math.sign(d);
    a.x += Math.sign(d) * Math.min(Math.abs(d), speed * dt);
    return true;
  }

  function tick(dt) {
    W = scene.clientWidth || W;
    const left = 30, right = W - 30;
    for (const a of [cara, dog]) { a.x = Math.min(right, Math.max(left, a.x)); a.target = Math.min(right, Math.max(left, a.target)); }

    // --- Cara: strolls about, stops to look around
    let walking = false;
    if (cara.wait > 0) cara.wait -= dt;
    else {
      walking = moveTo(cara, 34, dt);
      if (!walking) {
        cara.wait = rand(1.2, 3.2);
        cara.target = Math.min(right - 20, Math.max(left + 20, cara.x + rand(-1, 1) * W * 0.35));
      }
    }
    if (walking) {
      cara.step += dt * 34;
      const f = Math.floor(cara.step / 9) % 4;
      cara.setFrame(f % 2 ? 2 : 1);
      if (f !== cara.lastF) { cara.lastF = f; if (f % 2 === 0) print(cara.x - cara.face * 4, "foot"); }
      cara.y = f % 2 ? 1 : 0;
    } else {
      cara.setFrame(0); cara.y = 0;
      cara.face = dog.x > cara.x ? 1 : -1;
    }

    // --- dog: follows her, does zoomies, hops in the snow
    if (dog.wait > 0) dog.wait -= dt;
    let speed = 70, running = false;
    if (dog.wait <= 0) {
      if (dogMode === "zoom") speed = 175;
      if (dogMode === "follow") dog.target = cara.x + (dog.side || 1) * 40;
      dog.target = Math.min(right, Math.max(left, dog.target));
      running = moveTo(dog, speed, dt);
      if (!running) {
        if (dogMode === "zoom" && dog.laps > 0) {
          dog.laps--; dog.target = dog.x > W / 2 ? rand(left, W * 0.35) : rand(W * 0.65, right);
        } else if (Math.random() < 0.3) {
          dogMode = "zoom"; dog.laps = 2 + Math.floor(Math.random() * 2);
          dog.target = dog.x > W / 2 ? rand(left, W * 0.3) : rand(W * 0.7, right);
        } else {
          dogMode = "follow"; dog.side = Math.random() < 0.5 ? -1 : 1;
          dog.wait = rand(0.6, 2);
          dog.face = cara.x > dog.x ? 1 : -1;
          if (Math.random() < 0.55) dog.vy = rand(150, 230); // happy hop
        }
      }
    }
    if (running) {
      dog.step += dt * speed;
      dog.setFrame(Math.floor(dog.step / 10) % 2 ? 1 : 2);
      if (Math.random() < (dogMode === "zoom" ? 0.5 : 0.15)) puff(dog.x - dog.face * 18, true);
      if (Math.floor(dog.step / 10) !== dog.lastP) { dog.lastP = Math.floor(dog.step / 10); if (dog.lastP % 2 === 0) print(dog.x, "paw"); }
    } else if (dog.y === 0) dog.setFrame(0);

    // jumping
    if (dog.vy || dog.y > 0) {
      dog.y += dog.vy * dt; dog.vy -= 900 * dt;
      dog.setFrame(1);
      if (dog.y <= 0) { dog.y = 0; dog.vy = 0; for (let i = 0; i < 4; i++) puff(dog.x); }
    }

    place(cara, caraW); place(dog, dogW);
  }

  let last = 0, visible = false;
  const loop = (now) => {
    if (!visible) { last = 0; return; }
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    tick(dt);
    requestAnimationFrame(loop);
  };
  place(cara, caraW); place(dog, dogW);
  new IntersectionObserver(([e]) => {
    const was = visible; visible = e.isIntersecting;
    if (visible && !was) requestAnimationFrame(loop);
  }).observe(scene);
})();
