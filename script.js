// You shouldn't need to edit this file. Personal content lives in content.js.
(() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const G = GIFT;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- butterflies ----------
  const PALETTES = {
    rose: ["#e8a29c", "#f4d2ca", "#b56c66"],
    gold: ["#e0b664", "#f3e0b4", "#a37c38"],
    lilac: ["#c7b0de", "#e7dcf3", "#8670a3"],
    cream: ["#fff3e6", "#ffffff", "#fff3e6"],
  };
  const butterfly = (name) => {
    const [a, b, line] = PALETTES[name] || PALETTES.rose;
    const delay = (-Math.random() * 2).toFixed(2);
    return `<svg class="bfly" viewBox="0 0 40 32" aria-hidden="true">
      <g class="wings" style="animation-delay:${delay}s" stroke="${line}" stroke-width=".6" stroke-opacity=".55">
        <path d="M20 15C14 2 2 0 3 9c1 6 9 8 17 7z" fill="${a}"/>
        <path d="M20 15C26 2 38 0 37 9c-1 6-9 8-17 7z" fill="${a}"/>
        <path d="M20 17c-7 0-14 5-11 11 3 4 9-3 11-10z" fill="${b}"/>
        <path d="M20 17c7 0 14 5 11 11-3 4-9-3-11-10z" fill="${b}"/>
      </g>
      <path d="M20 12.5v11" stroke="${line}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M20 12.5c-.8-3.5-2.6-5.6-4.6-6.6M20 12.5c.8-3.5 2.6-5.6 4.6-6.6" stroke="${line}" stroke-width=".7" fill="none" stroke-linecap="round"/>
    </svg>`;
  };
  const placeButterflies = (root) =>
    root.querySelectorAll("[data-butterfly]").forEach((n) => (n.innerHTML = butterfly(n.dataset.butterfly)));

  // ---------- fill in content ----------
  $("openingLine").textContent = G.openingLine;
  $("herNameIntro").textContent = G.herName;
  $("herName").textContent = G.herName;
  $("signoff").textContent = G.letterSignoff;
  $("fromName").textContent = G.fromName;
  $("meetLabel").textContent = G.meetLabel;
  $("closing").textContent = G.closing;
  G.letter.forEach((p) => $("letterBody").appendChild(el("p", null, p)));

  G.timeline.forEach((t) => {
    const li = el("li");
    if (t.butterfly) {
      const b = el("span", "card-bfly");
      b.dataset.butterfly = "rose";
      li.appendChild(b);
    }
    li.append(el("div", "date", t.date), el("h3", null, t.title));
    if (t.image) {
      const fig = el("figure", "tl-photo");
      const img = el("img");
      img.src = t.image;
      img.alt = t.title;
      img.loading = "lazy";
      img.onerror = () => { img.onerror = null; img.src = "photos/drawing-placeholder.svg"; };
      fig.appendChild(img);
      li.appendChild(fig);
    }
    li.appendChild(el("p", null, t.text));
    $("timeline").appendChild(li);
  });

  G.photos.forEach((ph) => {
    const fig = el("figure", "polaroid");
    const img = el("img");
    img.src = ph.file;
    img.alt = ph.caption;
    img.loading = "lazy";
    fig.append(img, el("figcaption", null, ph.caption));
    $("photos").appendChild(fig);
  });

  G.reasons.forEach((r) => {
    const card = el("button", "card");
    card.setAttribute("aria-label", r.front);
    const inner = el("div", "card-inner");
    inner.append(el("div", "card-face card-front", r.front), el("div", "card-face card-back", r.back));
    card.appendChild(inner);
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    $("reasons").appendChild(card);
  });

  G.songs.forEach((s) => {
    const card = el(s.link ? "a" : "div", "song");
    if (s.link) {
      card.href = s.link;
      card.target = "_blank";
      card.rel = "noopener";
    }
    const play = el("span", "song-play");
    play.setAttribute("aria-hidden", "true");
    const text = el("div", "song-text");
    text.append(el("h3", null, s.title), el("p", null, s.note));
    card.append(play, text);
    $("songs").appendChild(card);
  });

  // hide sections with nothing in them
  if (!G.photos.length) $("photoSection").remove();
  if (!G.reasons.length) $("reasonSection").remove();
  if (!G.songs.length) $("songSection").remove();
  if (!G.meetDate) $("countdownSection").remove();

  placeButterflies(document);

  // ---------- countdown ----------
  if (G.meetDate) {
    const target = new Date(G.meetDate).getTime();
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      let diff = Math.max(0, target - Date.now());
      if (diff === 0) $("meetLabel").textContent = G.meetArrived || G.meetLabel;
      const d = Math.floor(diff / 864e5); diff %= 864e5;
      const h = Math.floor(diff / 36e5); diff %= 36e5;
      const m = Math.floor(diff / 6e4); diff %= 6e4;
      $("cd-d").textContent = d;
      $("cd-h").textContent = pad(h);
      $("cd-m").textContent = pad(m);
      $("cd-s").textContent = pad(Math.floor(diff / 1000));
    };
    tick();
    setInterval(tick, 1000);
  }

  // ---------- open the gift ----------
  $("gift").addEventListener("click", () => {
    $("gift").classList.add("open");
    burst(window.innerWidth / 2, window.innerHeight / 2, 16);
    setTimeout(() => $("intro").classList.add("leaving"), 700);
    setTimeout(() => {
      $("intro").remove();
      $("main").hidden = false;
      $("main").classList.add("show");
      window.scrollTo(0, 0);
    }, 1400);
  });

  // when she taps "send a hug back", it quietly fills in Shubh's Google Form, which emails him
  const HUG_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdSbsD8nUF0CrmcXEW5lyP4bqcKIpJv6IxAaIlAImBTzs1RVg/formResponse";
  let hugs = 0, lastHug = 0;
  $("heartsBtn").addEventListener("click", (e) => {
    burst(e.clientX, e.clientY, 14);
    hugs++;
    const now = Date.now();
    if (now - lastHug < 5000) return; // at most one email every few seconds
    lastHug = now;
    const msg = hugs === 1 ? "Cara sent you a hug" : `Cara sent you a hug (${hugs} hugs so far)`;
    const body = new URLSearchParams({ "entry.538132720": msg });
    fetch(HUG_FORM, { method: "POST", mode: "no-cors", body, keepalive: true }).catch(() => {});
  });

  $("envelope").addEventListener("click", () => {
    $("envelope").remove();
    $("letter").hidden = false;
  });

  function burst(x, y, count) {
    for (let i = 0; i < count; i++) {
      const h = el("span", "float-heart" + (i % 3 === 2 ? " f" : ""));
      h.style.left = x - 12 + "px";
      h.style.top = y - 12 + "px";
      h.style.setProperty("--dx", (Math.random() - 0.5) * 260 + "px");
      h.style.setProperty("--r", (Math.random() - 0.5) * 90 + "deg");
      h.style.animationDelay = Math.random() * 0.3 + "s";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 3000);
    }
  }

  // ---------- reveal on scroll ----------
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("in"), io.unobserve(en.target))),
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((s) => io.observe(s));

  // ---------- background: snow + floating butterflies ----------
  const flutter = $("flutter");
  const fliers = ["rose", "gold", "lilac", "rose", "lilac"].map((name, i) => {
    const node = el("div", "flier");
    node.innerHTML = butterfly(name);
    const size = 18 + Math.random() * 12;
    node.style.width = size + "px";
    node.style.opacity = (0.45 + Math.random() * 0.25).toFixed(2);
    flutter.appendChild(node);
    return {
      node, size,
      x: Math.random() * innerWidth,
      y: ((i + 0.5) / 5) * innerHeight,
      a: Math.random() * Math.PI * 2,
      v: 0.25 + Math.random() * 0.2,
      t: Math.random() * 100,
    };
  });
  const placeFlier = (f, tilt = 0) => {
    f.node.style.transform = `translate(${f.x}px, ${f.y}px) rotate(${tilt}deg)`;
  };
  fliers.forEach((f) => placeFlier(f));
  if (reduceMotion) return;

  const c = $("snow");
  const ctx = c.getContext("2d");
  let W, H, flakes;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = c.width = innerWidth * dpr;
    H = c.height = innerHeight * dpr;
    const n = Math.round(Math.min(70, innerWidth / 8));
    flakes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: (Math.random() * 2.2 + 0.8) * dpr,
      s: (Math.random() * 0.5 + 0.3) * dpr,
      w: Math.random() * Math.PI * 2,
    }));
  };
  resize();
  addEventListener("resize", resize);

  (function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "rgba(200, 170, 160, .55)";
    for (const f of flakes) {
      f.y += f.s; f.w += 0.01; f.x += Math.sin(f.w) * 0.4;
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }

    const w = innerWidth, h = innerHeight, m = 40;
    for (const f of fliers) {
      f.t += 0.02;
      f.a += (Math.random() - 0.5) * 0.06;
      // steer gently back toward the middle near the edges
      const cx = w / 2 - f.x, cy = h / 2 - f.y;
      if (f.x < m || f.x > w - m - f.size || f.y < m || f.y > h - m - f.size) {
        const want = Math.atan2(cy, cx);
        let d = want - f.a;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        f.a += d * 0.03;
      }
      const vx = Math.cos(f.a) * f.v;
      f.x += vx;
      f.y += Math.sin(f.a) * f.v + Math.sin(f.t * 3) * 0.25;
      placeFlier(f, Math.max(-25, Math.min(25, vx * 40)));
    }
    requestAnimationFrame(draw);
  })();
})();
