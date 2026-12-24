// Her grey schnauzer playing in the snow at the very bottom.
// Drawn as a small picture (SVG); legs and tail move with CSS. You shouldn't need to edit this file.
(() => {
  const scene = document.querySelector(".snow-play");
  if (!scene) return;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // fluffy fringe along the belly
  let fringe = "M34 55 L80 54";
  for (let x = 80, i = 0; x > 34; x -= 3, i++) fringe += ` L${x - 1.5} ${i % 2 ? 61 : 64.5}`;
  fringe += " L34 60 Z";

  const leg = (x, cls, far) => `
    <g transform="translate(${x} 52)"><g class="leg ${cls}">
      <path d="M-5 -3 Q0 -7 5 -3 L5 26 Q5.5 31 1.5 31.5 L-5.5 31.5 Q-7.5 31 -5.5 27.5 Z" fill="url(#${far ? "legFar" : "legNear"})"/>
      <path d="M-5 14 L-6.5 22 L-4 20 L-5 27 M5 13 L6.2 20" stroke="${far ? "#a9a397" : "#f3eee2"}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    </g></g>`;

  const dogSVG = `
  <svg viewBox="0 -14 126 102" aria-hidden="true">
    <defs>
      <linearGradient id="coat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3c3f44"/><stop offset=".45" stop-color="#6c7076"/><stop offset="1" stop-color="#a7aab0"/>
      </linearGradient>
      <linearGradient id="headG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#55595f"/><stop offset="1" stop-color="#8e9298"/>
      </linearGradient>
      <linearGradient id="legNear" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7f8389"/><stop offset=".35" stop-color="#cfc9bb"/><stop offset="1" stop-color="#e9e3d4"/>
      </linearGradient>
      <linearGradient id="legFar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#55595e"/><stop offset=".4" stop-color="#9f998c"/><stop offset="1" stop-color="#b9b3a5"/>
      </linearGradient>
    </defs>

    <ellipse class="shadow" cx="58" cy="85" rx="34" ry="3.2" fill="rgba(40,60,60,.22)"/>

    <!-- far legs -->
    ${leg(40, "b", true)}${leg(76, "a", true)}

    <g class="torso">
      <!-- tail -->
      <g transform="translate(30 39)"><g class="tail">
        <path d="M-2 2 Q-8 -8 -5 -16 Q-2 -19 1 -15 Q1 -7 4 -1 Z" fill="#4a4d52"/>
        <path d="M-5 -15 Q-3 -18 0 -16" stroke="#8b8f95" stroke-width="1" fill="none"/>
      </g></g>

      <!-- body -->
      <path d="M27 42 Q29 33 42 33 L74 31 Q86 31 88 41 L88 52 Q86 59 78 59 L36 59 Q27 59 26.5 51 Z" fill="url(#coat)"/>
      <path d="M38 36 Q50 33.5 62 34.5 M44 39 Q55 37 70 37.5 M34 45 Q38 41 46 42" stroke="#30333a" stroke-width=".9" fill="none" opacity=".55" stroke-linecap="round"/>
      <path d="${fringe}" fill="#ddd6c6"/>

      <!-- chest furnishing -->
      <path d="M84 38 Q94 44 91 57 L88 60 L86 56 L83 59 Q80 50 81 42 Z" fill="#e2dccc"/>

      <!-- neck -->
      <path d="M74 35 Q78 22 88 18 L96 34 Q92 45 84 46 Z" fill="url(#headG)"/>
      <!-- collar -->
      <path d="M82 31 Q89 37 97 30 L98.5 34 Q90 42 81 35.5 Z" fill="#b8352e"/>
      <circle cx="90" cy="39.5" r="2.2" fill="#f2c76b"/>

      <g class="head">
        <!-- ears: big and upright -->
        <path d="M86 18 Q79 3 83 -9 Q93 -2 95 12 Z" fill="#3a3d42"/>
        <path d="M89.5 16 Q87 -2 96 -12 Q107 -1 102.5 15 Z" fill="#4a4d53"/>
        <path d="M92.5 13 Q91.5 0 96 -7 Q102.5 1 100 13 Z" fill="#b99a98"/>
        <path d="M93.5 6 Q95 2 96.5 -2 M98.5 4 Q98.5 1 97.5 -2" stroke="#d7c3bf" stroke-width=".7" fill="none"/>
        <!-- skull -->
        <path d="M84 16 Q88 8 98 9 Q104 9.5 106 14 L106 26 L88 31 Q82 25 84 16 Z" fill="url(#headG)"/>
        <!-- muzzle with dark bridge -->
        <path d="M100 15 L116 17.5 Q120.5 18.5 120 22.5 L119 28 L101 30 Z" fill="#7b7f85"/>
        <path d="M100 15 L116 17.5 Q118 18 118.5 19.5 L101 19 Z" fill="#2e3035"/>
        <!-- moustache -->
        <path d="M103 20.5 Q112 21 119.5 22.5 L119 28.5 L103 28 Z" fill="#d9d2c2"/>
        <!-- beard -->
        <path d="M98.5 24 L120.5 25.5 Q121.5 34 116.5 41 L114 37.5 L112 44 L108.5 39 L105.5 45.5 L103 39.5 L99.5 43 L98 37.5 L95.5 39 Q94.5 30 98.5 24 Z" fill="#e7e0d0"/>
        <path d="M103 31 L104.5 39 M108 31 L109 39 M112.5 30 L114 37 M99 31 L99.5 36" stroke="#c9c1ae" stroke-width=".8" stroke-linecap="round"/>
        <!-- nose -->
        <ellipse cx="119.2" cy="20.4" rx="2.9" ry="2.5" fill="#141416"/>
        <circle cx="118.4" cy="19.5" r=".7" fill="#5a5a60"/>
        <!-- eye and eyebrows -->
        <ellipse cx="99" cy="17.3" rx="1.9" ry="1.8" fill="#121214"/>
        <circle cx="99.6" cy="16.7" r=".55" fill="#fff"/>
        <path d="M92.5 13.5 Q98 9.5 106 13.8 L104 16.6 Q98.5 13.4 94 16 Z" fill="#ebe5d6"/>
        <path d="M95 13 L93 11.8 M98 11.6 L97 10 M101.5 11.8 L101.5 10.2" stroke="#ebe5d6" stroke-width="1.1" stroke-linecap="round"/>
      </g>
    </g>

    <!-- near legs -->
    ${leg(34, "a", false)}${leg(82, "b", false)}
  </svg>`;

  const el = document.createElement("div");
  el.className = "actor dog";
  el.innerHTML = dogSVG;
  scene.appendChild(el);
  const DOG_W = 92;
  const dog = { x: 0, y: 0, vy: 0, face: 1, target: 0, wait: 0, step: 0 };

  let W = scene.clientWidth || innerWidth;
  const rand = (a, b) => a + Math.random() * (b - a);
  dog.x = W * 0.5; dog.target = dog.x; dog.wait = 0.8;
  let mode = "wander", laps = 0;

  function place() {
    el.style.transform = `translate(${dog.x - DOG_W / 2}px, ${-dog.y}px) scaleX(${dog.face})`;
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

  function print(x) {
    const f = document.createElement("i");
    f.className = "print paw";
    f.style.left = x + "px";
    scene.appendChild(f);
    setTimeout(() => f.remove(), 5000);
  }

  function heart() {
    const r = el.getBoundingClientRect(), s = scene.getBoundingClientRect();
    const h = document.createElement("i");
    h.className = "play-heart";
    h.style.left = r.left - s.left + DOG_W / 2 - 8 + "px";
    h.style.bottom = s.bottom - r.top + 2 + "px";
    scene.appendChild(h);
    setTimeout(() => h.remove(), 1800);
  }

  el.addEventListener("click", () => { if (dog.y === 0) dog.vy = 280; heart(); });

  if (reduceMotion) { place(); return; }

  function tick(dt) {
    W = scene.clientWidth || W;
    const left = 52, right = W - 52;
    dog.x = Math.min(right, Math.max(left, dog.x));
    dog.target = Math.min(right, Math.max(left, dog.target));

    if (dog.wait > 0) dog.wait -= dt;
    const speed = mode === "zoom" ? 170 : 62;
    let running = false;
    if (dog.wait <= 0) {
      const d = dog.target - dog.x;
      if (Math.abs(d) > 2) {
        running = true;
        dog.face = Math.sign(d);
        dog.x += Math.sign(d) * Math.min(Math.abs(d), speed * dt);
      } else if (mode === "zoom" && laps > 0) {
        laps--; dog.target = dog.x > W / 2 ? rand(left, W * 0.35) : rand(W * 0.65, right);
      } else if (Math.random() < 0.3) {
        mode = "zoom"; laps = 1 + Math.floor(Math.random() * 2);
        dog.target = dog.x > W / 2 ? rand(left, W * 0.3) : rand(W * 0.7, right);
      } else {
        mode = "wander";
        dog.target = dog.x + rand(-1, 1) * W * 0.3;
        dog.wait = rand(0.8, 2.4);
        if (Math.random() < 0.5) dog.vy = rand(160, 240); // happy hop
      }
    }

    if (running) {
      const before = Math.floor(dog.step / 16);
      dog.step += speed * dt;
      if (Math.floor(dog.step / 16) !== before) print(dog.x - dog.face * 20);
      if (Math.random() < (mode === "zoom" ? 0.45 : 0.1)) puff(dog.x - dog.face * 30, true);
    }

    if (dog.vy || dog.y > 0) {
      dog.y += dog.vy * dt; dog.vy -= 900 * dt;
      if (dog.y <= 0) { dog.y = 0; dog.vy = 0; for (let i = 0; i < 4; i++) puff(dog.x); }
    }

    el.classList.toggle("run", running && dog.y === 0);
    el.classList.toggle("zoom", mode === "zoom");
    el.classList.toggle("air", dog.y > 0);
    place();
  }

  let last = 0, visible = false;
  const loop = (now) => {
    if (!visible) { last = 0; return; }
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    tick(dt);
    requestAnimationFrame(loop);
  };
  place();
  new IntersectionObserver(([e]) => {
    const was = visible; visible = e.isIntersecting;
    if (visible && !was) requestAnimationFrame(loop);
  }).observe(scene);
})();
