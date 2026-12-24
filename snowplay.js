// A little grey schnauzer playing in the snow at the very bottom.
// Tiny pixel sprites, drawn from the letter grids below. You shouldn't need to edit this file.
(() => {
  const scene = document.querySelector(".snow-play");
  if (!scene) return;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PX = 3; // size of one "pixel"

  const COLORS = {
    o: "#2b2226", // outline
    G: "#8f949b", g: "#686d74", L: "#d6d9dd", l: "#b9bdc3", // schnauzer greys
    n: "#1d1c20", e: "#1d1c20", R: "#c0392b", Y: "#f2c76b", // nose, eye, red collar, gold tag
  };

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

  const dog = makeActor("dog", dogTop, dogLegs);
  const dogW = 22 * PX;

  let W = scene.clientWidth || innerWidth;
  const rand = (a, b) => a + Math.random() * (b - a);
  dog.x = W * 0.5; dog.target = dog.x; dog.wait = 0.8;
  let dogMode = "wander";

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

  // tap the dog
  dog.el.addEventListener("click", () => { if (dog.y === 0) dog.vy = 260; heartAbove(dog, dogW); });

  if (reduceMotion) {
    place(dog, dogW);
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
    const left = 40, right = W - 40;
    for (const a of [dog]) { a.x = Math.min(right, Math.max(left, a.x)); a.target = Math.min(right, Math.max(left, a.target)); }

    // --- dog: trots about, does zoomies, hops in the snow
    if (dog.wait > 0) dog.wait -= dt;
    let speed = 70, running = false;
    if (dog.wait <= 0) {
      if (dogMode === "zoom") speed = 175;
      dog.target = Math.min(right, Math.max(left, dog.target));
      running = moveTo(dog, speed, dt);
      if (!running) {
        if (dogMode === "zoom" && dog.laps > 0) {
          dog.laps--; dog.target = dog.x > W / 2 ? rand(left, W * 0.35) : rand(W * 0.65, right);
        } else if (Math.random() < 0.3) {
          dogMode = "zoom"; dog.laps = 2 + Math.floor(Math.random() * 2);
          dog.target = dog.x > W / 2 ? rand(left, W * 0.3) : rand(W * 0.7, right);
        } else {
          dogMode = "wander";
          dog.target = dog.x + rand(-1, 1) * W * 0.3;
          dog.wait = rand(0.6, 2.2);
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

    place(dog, dogW);
  }

  let last = 0, visible = false;
  const loop = (now) => {
    if (!visible) { last = 0; return; }
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    tick(dt);
    requestAnimationFrame(loop);
  };
  place(dog, dogW);
  new IntersectionObserver(([e]) => {
    const was = visible; visible = e.isIntersecting;
    if (visible && !was) requestAnimationFrame(loop);
  }).observe(scene);
})();
