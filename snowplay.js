// Cara and her grey schnauzer sitting together in the snow at the very bottom; she pets him.
// Drawn as one small picture (SVG); the gentle movements are CSS. You shouldn't need to edit this file.
(() => {
  const scene = document.querySelector(".snow-play");
  if (!scene) return;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- the schnauzer, sitting (drawn facing right, flipped to face her) ----------
  const dog = `
    <!-- tail -->
    <g transform="translate(60 80)"><g class="dtail">
      <path d="M2 0 Q-8 -2 -13 -9 Q-15 -13 -11 -13 Q-6 -7 3 -5 Z" fill="#4a4d52"/>
    </g></g>
    <!-- far front leg -->
    <path d="M88.5 54 Q92 52 95.5 54 L96 84 Q96.5 87 93 87 L87.5 87 Q86 86 88 83 Z" fill="url(#legFar)"/>
    <!-- body and haunch -->
    <path d="M62 86 Q56 70 64 58 Q72 46 84 40 L98 37 Q104 50 102 66 L100 86 Z" fill="url(#coat)"/>
    <ellipse cx="73" cy="71" rx="15" ry="14" fill="url(#coat)"/>
    <path d="M64 64 Q70 58 80 60 M66 72 Q72 67 80 69" stroke="#30333a" stroke-width=".9" fill="none" opacity=".5" stroke-linecap="round"/>
    <ellipse cx="82" cy="84.5" rx="10" ry="3.2" fill="#ddd6c6"/>
    <!-- neck and chest -->
    <path d="M80 44 Q78 26 88 18 L98 30 Q102 40 100 48 Z" fill="url(#headG)"/>
    <path d="M94 36 Q107 42 104 60 L102 70 L99.5 65 L97 70 Q96 52 91 44 Z" fill="#e2dccc"/>
    <!-- near front leg -->
    <path d="M95 52 Q99 50 103 52 L103.5 84 Q104 87.5 100 87.5 L94 87.5 Q92 86.5 94.5 83 Z" fill="url(#legNear)"/>
    <path d="M95 68 L93.8 75 M103 67 L104 73" stroke="#f3eee2" stroke-width="1.1" stroke-linecap="round"/>
    <!-- collar -->
    <path d="M82 31 Q89 37 97 30 L98.5 34 Q90 42 81 35.5 Z" fill="#b8352e"/>
    <circle cx="90" cy="39.5" r="2.2" fill="#f2c76b"/>
    <g class="dhead">
      <path d="M86 18 Q79 3 83 -9 Q93 -2 95 12 Z" fill="#3a3d42"/>
      <path d="M89.5 16 Q87 -2 96 -12 Q107 -1 102.5 15 Z" fill="#4a4d53"/>
      <path d="M92.5 13 Q91.5 0 96 -7 Q102.5 1 100 13 Z" fill="#b99a98"/>
      <path d="M93.5 6 Q95 2 96.5 -2 M98.5 4 Q98.5 1 97.5 -2" stroke="#d7c3bf" stroke-width=".7" fill="none"/>
      <path d="M84 16 Q88 8 98 9 Q104 9.5 106 14 L106 26 L88 31 Q82 25 84 16 Z" fill="url(#headG)"/>
      <path d="M100 15 L116 17.5 Q120.5 18.5 120 22.5 L119 28 L101 30 Z" fill="#7b7f85"/>
      <path d="M100 15 L116 17.5 Q118 18 118.5 19.5 L101 19 Z" fill="#2e3035"/>
      <path d="M103 20.5 Q112 21 119.5 22.5 L119 28.5 L103 28 Z" fill="#d9d2c2"/>
      <path d="M98.5 24 L120.5 25.5 Q121.5 34 116.5 41 L114 37.5 L112 44 L108.5 39 L105.5 45.5 L103 39.5 L99.5 43 L98 37.5 L95.5 39 Q94.5 30 98.5 24 Z" fill="#e7e0d0"/>
      <path d="M103 31 L104.5 39 M108 31 L109 39 M112.5 30 L114 37 M99 31 L99.5 36" stroke="#c9c1ae" stroke-width=".8" stroke-linecap="round"/>
      <ellipse cx="119.2" cy="20.4" rx="2.9" ry="2.5" fill="#141416"/>
      <circle cx="118.4" cy="19.5" r=".7" fill="#5a5a60"/>
      <path d="M97 17.6 Q99 19.4 101.2 17.4" stroke="#121214" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      <path d="M92.5 13.5 Q98 9.5 106 13.8 L104 16.6 Q98.5 13.4 94 16 Z" fill="#ebe5d6"/>
      <path d="M95 13 L93 11.8 M98 11.6 L97 10 M101.5 11.8 L101.5 10.2" stroke="#ebe5d6" stroke-width="1.1" stroke-linecap="round"/>
    </g>`;

  // ---------- Cara, sitting, facing him ----------
  const cara = `
    <!-- far leg -->
    <path d="M40 101 L63 86 L71 107" stroke="#c96fa2" stroke-width="8.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M64 108 Q69 105.5 75 108 Q80 110 79.5 112.5 L64 112.5 Z" fill="#b9bdc4"/>
    <!-- long hair behind -->
    <path d="M46 35 Q34.5 40 35 58 Q34 74 38.5 88 Q42 86.5 44 82 Q46.5 85 48 80 Q48.5 66 51.5 52 Z" fill="#e6d3a3"/>
    <path d="M39.5 50 Q37.5 66 39.5 84 M43 46 Q41.5 62 43.5 80 M46 48 Q45.5 62 46.5 76" stroke="#d2bb84" stroke-width=".8" fill="none"/>
    <!-- hoodie -->
    <path d="M40.5 66 Q42.5 58.5 50 58.5 Q56.5 59 58 68 L57.5 99 Q49.5 105 39 103 Q36.5 88 40.5 66 Z" fill="#f6a9d2"/>
    <path d="M40.5 62 Q38.5 68 41.5 73.5 Q45.5 68 47.5 60.5 Z" fill="#e48cbc"/>
    <path d="M39 98 Q48 100.5 57.5 97" stroke="#e48cbc" stroke-width="3" fill="none"/>
    <!-- near leg: thigh, shin, cuff, trainer -->
    <path d="M43 100 L68 84.5" stroke="#f6a9d2" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M68 84.5 L79 104.5" stroke="#f6a9d2" stroke-width="8.5" fill="none" stroke-linecap="round"/>
    <path d="M75.5 101.5 L82 104.8" stroke="#e48cbc" stroke-width="5" stroke-linecap="round"/>
    <path d="M71.5 106 Q78 103.5 85 106.5 Q91 108.5 90.5 112.5 L71.5 112.5 Z" fill="#eceef2"/>
    <path d="M71.5 111 H90.5" stroke="#a8adb6" stroke-width="2"/>
    <path d="M76 106.6 L80 105.8" stroke="#a8adb6" stroke-width=".8"/>
    <!-- neck and head -->
    <path d="M48 52 H54 V60 H48 Z" fill="#e8b89f"/>
    <g class="chead">
      <ellipse cx="55" cy="45" rx="8.6" ry="10" fill="#f4cdb6"/>
      <ellipse cx="58.6" cy="49" rx="2" ry="1.2" fill="#f0a7a0" opacity=".7"/>
      <path d="M56.2 45.6 Q58.6 47.6 61 45.4" stroke="#3a2a26" stroke-width="1" fill="none" stroke-linecap="round"/>
      <path d="M57 43.3 Q59 42.3 61 43" stroke="#b89a68" stroke-width=".7" fill="none" stroke-linecap="round"/>
      <path d="M58.2 52.4 Q59.7 53.4 61 52.2" stroke="#d27a84" stroke-width=".9" fill="none" stroke-linecap="round"/>
      <path d="M62.6 47.2 Q63.6 49 62.4 49.8" stroke="#e2a98f" stroke-width=".7" fill="none" stroke-linecap="round"/>
      <!-- hair: top, side part and the strand by her face -->
      <path d="M46 51 Q42.5 35 52 33.5 Q61 32.5 64 40.5 Q59 38 55 39.5 Q51 42 50 53 Z" fill="#efdfb3"/>
      <path d="M55 39.5 Q52.5 44 52.5 56 Q51 60 49 59 Q49 46 55 39.5 Z" fill="#e6d3a3"/>
      <path d="M48 38 Q52 35 58 35.5" stroke="#fbf1d4" stroke-width="1" fill="none" stroke-linecap="round"/>
    </g>
`;

  // her arm reaching over to pet him (drawn last so it sits on top)
  const arm = `
    <g transform="translate(52 64)"><g class="arm">
      <path d="M0 0 Q22 15 43 6.5" stroke="#f6a9d2" stroke-width="7.5" fill="none" stroke-linecap="round"/>
      <path d="M0 0 Q12 9 22 11" stroke="#e48cbc" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>
      <path d="M40.5 7.5 L44.5 5.5" stroke="#e48cbc" stroke-width="6" stroke-linecap="round"/>
      <path d="M44 3.5 Q50 1.5 53 5 Q54.5 8 52 10.5 Q49.5 8 47 9.5 Q44.5 9 44 3.5 Z" fill="#f4cdb6"/>
      <path d="M48.5 8.2 Q50 9.5 50.8 11" stroke="#e2a98f" stroke-width=".6" fill="none"/>
    </g></g>`;

  scene.innerHTML = `
  <div class="pair">
    <svg viewBox="22 24 114 92" aria-hidden="true">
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
      <ellipse cx="86" cy="112.5" rx="52" ry="3.5" fill="rgba(40,60,60,.2)"/>
      ${cara}
      <g transform="translate(149.4 67.3) scale(-0.52 0.52)">${dog}</g>
      ${arm}
    </svg>
  </div>`;

  const pair = scene.querySelector(".pair");

  function heart() {
    const h = document.createElement("i");
    h.className = "play-heart";
    h.style.left = `calc(50% + ${Math.round(Math.random() * 24 - 4)}px)`;
    h.style.bottom = "112px";
    scene.appendChild(h);
    setTimeout(() => h.remove(), 1800);
  }
  pair.addEventListener("click", heart);

  if (reduceMotion) return;
  // a little heart drifts up now and then while they're on screen
  let timer = null;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !timer) timer = setInterval(heart, 3800);
    if (!e.isIntersecting && timer) { clearInterval(timer); timer = null; }
  }).observe(scene);
})();
