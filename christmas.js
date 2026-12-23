// Christmas touches: Santa's sleigh, fairy lights, and the snowy night at the end.
// You shouldn't need to edit this file.
(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NS = "http://www.w3.org/2000/svg";

  // ---------------- Santa's sleigh (silhouette) ----------------
  const deer = (x, i) => `
    <g transform="translate(${x} 14)"><g class="deer" style="animation-delay:${(-i * 0.18).toFixed(2)}s">
      <ellipse cx="22" cy="22" rx="13" ry="5.5"/>
      <path d="M31 20 L39 9 L43 11 L36 23 Z"/>
      <path d="M38 8 Q42 5 47 7 L49 9 Q46 11 41 11 Z"/>
      <path d="M39 7 L36 5 L39.5 8.5 Z"/>
      <g fill="none" stroke="currentColor" stroke-linecap="round">
        <path stroke-width="1.2" d="M40 6 L37 -1 M38.4 2.6 L34.5 1.2 M37 -1 L35.5 -4 M42 6 L43.5 -1 M42.8 2 L46 0.4"/>
        <path stroke-width="2.1" d="M32 25 L38 30 L42 29 M30 26 L34 33 M14 25 L8 30 L4 29 M16 26 L12 33"/>
        <path stroke-width="1.6" d="M9.5 19.5 L6 17.5"/>
      </g>
    </g></g>`;
  const sleighSVG = `
    <svg viewBox="0 -8 320 70" aria-hidden="true" fill="currentColor">
      <path d="M44 25 L290 35" stroke="currentColor" stroke-width=".8" fill="none"/>
      <circle cx="14" cy="21" r="9"/>
      <path d="M22 34 Q20 18 30 16 Q38 16 38 30 Z"/>
      <circle cx="31" cy="12" r="5"/>
      <path d="M26 10 Q30 0 38 2 L41 6 Q35 4.5 36 10 Z"/>
      <circle cx="41.5" cy="6.5" r="2"/>
      <path d="M34 22 L44 25" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M6 30 H50 Q58 30 60 22 L64 22 Q62 40 46 40 H10 Q4 40 6 30 Z"/>
      <g fill="none" stroke="currentColor" stroke-linecap="round">
        <path stroke-width="2" d="M6.5 30 Q2 23 8 20"/>
        <path stroke-width="2" d="M4 46 H54 Q64 46 66 38"/>
        <path stroke-width="1.5" d="M14 40 V46 M44 40 V46"/>
      </g>
      ${[95, 150, 205, 260].map(deer).join("")}
    </svg>`;

  function flySleigh() {
    if (reduceMotion) return;
    const s = document.createElement("div");
    s.id = "sleigh";
    s.innerHTML = sleighSVG;
    document.body.appendChild(s);
    const w = s.offsetWidth, h = s.offsetHeight;
    const startX = -w - 10, endX = innerWidth + 20;
    const baseY = innerHeight * 0.16;
    const dur = 7000;
    let t0 = null, lastSpark = 0;
    const step = (now) => {
      if (t0 === null) t0 = now;
      const p = Math.min(1, (now - t0) / dur);
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // ease in-out
      const x = startX + (endX - startX) * e;
      const y = baseY + 26 - Math.sin(Math.PI * e) * 46;
      const tilt = -Math.cos(Math.PI * e) * 5;
      s.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
      s.style.opacity = p < 0.04 ? p / 0.04 : p > 0.96 ? (1 - p) / 0.04 : 1;
      if (now - lastSpark > 45 && p < 0.97) {
        lastSpark = now;
        const d = document.createElement("i");
        d.className = "spark";
        d.style.left = x + w * 0.05 + Math.random() * 8 + "px";
        d.style.top = y + h * 0.62 + (Math.random() - 0.5) * 8 + "px";
        document.body.appendChild(d);
        setTimeout(() => d.remove(), 1600);
      }
      if (p < 1) requestAnimationFrame(step);
      else s.remove();
    };
    requestAnimationFrame(step);
  }
  const gift = document.getElementById("gift");
  if (gift) gift.addEventListener("click", () => setTimeout(flySleigh, 1700), { once: true });

  // ---------------- fairy lights ----------------
  const BULBS = ["#ffcf6e", "#ff6f61", "#8fdca0", "#fff0c4"];
  let lightCount = 0;
  function drawLights(host) {
    const W = Math.max(200, host.clientWidth);
    const H = 46, seg = 88, sag = 20, top = 6;
    const n = Math.ceil(W / seg);
    const id = "l" + lightCount++;
    let wire = `M0 ${top}`;
    let bulbs = "";
    let k = 0;
    for (let i = 0; i < n; i++) {
      const x0 = i * seg, cx = x0 + seg / 2, x1 = x0 + seg;
      wire += ` Q${cx} ${top + sag * 2} ${x1} ${top}`;
      for (const t of [0.22, 0.5, 0.78]) {
        const bx = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
        const by = (1 - t) ** 2 * top + 2 * (1 - t) * t * (top + sag * 2) + t * t * top;
        const c = k % BULBS.length;
        const delay = (-Math.random() * 3).toFixed(2);
        bulbs += `<g class="bulb" style="animation-delay:${delay}s">
          <circle cx="${bx}" cy="${by + 8}" r="11" fill="url(#${id}g${c})" class="glow"/>
          <rect x="${bx - 2}" y="${by - 1}" width="4" height="3.5" rx="1" fill="#3d4a3f"/>
          <ellipse cx="${bx}" cy="${by + 7}" rx="3.3" ry="5" fill="${BULBS[c]}"/>
        </g>`;
        k++;
      }
    }
    const defs = BULBS.map(
      (col, i) => `<radialGradient id="${id}g${i}"><stop offset="0" stop-color="${col}" stop-opacity=".85"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`
    ).join("");
    host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
      <defs>${defs}</defs>
      <path d="${wire}" fill="none" stroke="#3d4a3f" stroke-width="1.2"/>
      ${bulbs}
    </svg>`;
  }
  const lightHosts = [...document.querySelectorAll(".lights")];
  const redrawLights = () => lightHosts.forEach((h) => h.offsetParent !== null && drawLights(h));
  redrawLights();
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(redrawLights, 200); });
  // lights inside the gift become visible only after it opens
  if (gift) gift.addEventListener("click", () => setTimeout(redrawLights, 1500), { once: true });

  // ---------------- snowy night at the end ----------------
  const trees = [
    [22, 72, 42, 0], [58, 98, 52, 1], [96, 58, 32, 0], [140, 40, 22, 0],
    [252, 44, 24, 0], [352, 70, 38, 0], [300, 108, 56, 1], [388, 80, 46, 0],
  ];
  const treePath = (x, h, w, b = 138) =>
    [[1, 0.28, 0.62], [0.8, 0.4, 0.32], [0.55, 0.5, 0.05]]
      .map(([a, ww, y]) => `M${x} ${b - a * h} L${x + ww * w} ${b - y * h} L${x - ww * w} ${b - y * h} Z`)
      .join(" ") + ` M${x - 2.5} ${b - 0.06 * h} h5 v8 h-5 Z`;
  const night = document.querySelector(".night-trees");
  if (night) {
    const star = (cx, cy, r) => {
      let d = "";
      for (let i = 0; i < 10; i++) {
        const rr = i % 2 ? r * 0.42 : r;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(2) + " " + (cy + rr * Math.sin(a)).toFixed(2);
      }
      return d + "Z";
    };
    night.innerHTML = `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="starglow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f1ec"/><stop offset="1" stop-color="#d9dfe0"/></linearGradient>
      </defs>
      ${trees.map(([x, h, w, front]) => `<path d="${treePath(x, h, w)}" fill="${front ? "#07140f" : "#0c1f18"}"/>`).join("")}
      <circle cx="300" cy="27" r="16" fill="url(#starglow)" class="star-glow"/>
      <path d="${star(300, 27, 6)}" fill="#f2c76b"/>
      <path d="M0 132 Q70 122 150 130 T300 127 T400 126 V150 H0 Z" fill="url(#ground)"/>
    </svg>`;
  }
  const flakes = document.querySelector(".night-snow");
  if (flakes && !reduceMotion) {
    for (let i = 0; i < 34; i++) {
      const f = document.createElement("i");
      const s = 1.5 + Math.random() * 3;
      f.style.cssText = `--x:${Math.random() * 100}%;--s:${s}px;--d:${8 + Math.random() * 9}s;--dl:${-Math.random() * 17}s;--drift:${(Math.random() - 0.5) * 60}px;opacity:${0.45 + Math.random() * 0.45}`;
      flakes.appendChild(f);
    }
  }
})();
