/* ==========================================================================
   RAAS — placeholder art generator
   Writes illustrated SVG stand-ins for every image the site uses into
   assets/img/. Run:  node _tools/make-placeholders.js
   When real photos are ready, put PNGs in _raw/, run _tools/prep.py, and set
   assetExt: "webp" in js/data.js.
   ========================================================================== */

const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "assets", "img");
fs.mkdirSync(OUT, { recursive: true });

/* Deterministic random so re-running gives the same art */
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const r = (a, b) => a + rnd() * (b - a);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const f = (n) => n.toFixed(1);

const svg = (w, h, body, defs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
  (defs ? `<defs>${defs}</defs>` : "") + body + `</svg>\n`;

const write = (name, content) => {
  fs.writeFileSync(path.join(OUT, name + ".svg"), content);
  console.log("  " + name + ".svg");
};

/* ---------------------------------------------------------------- plates */
/* Ivory speckled stoneware plate with an indigo rim, seen from ~40° above. */
const CX = 500, CY = 560, PRX = 440, PRY = 282;

const plateBase = (id) => {
  let speck = "";
  for (let i = 0; i < 140; i++) {
    const a = r(0, Math.PI * 2), d = Math.sqrt(rnd());
    speck += `<circle cx="${f(CX + Math.cos(a) * PRX * 0.97 * d)}" cy="${f(CY + Math.sin(a) * PRY * 0.97 * d)}" r="${f(r(0.8, 2.4))}" fill="#7a5a3a" opacity="${f(r(0.25, 0.6))}"/>`;
  }
  return {
    defs: `
      <radialGradient id="pl-${id}" cx="45%" cy="38%" r="70%">
        <stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#f3e8d3"/><stop offset="1" stop-color="#ddcdb0"/>
      </radialGradient>
      <radialGradient id="well-${id}" cx="50%" cy="40%" r="60%">
        <stop offset="0" stop-color="#f6ecd8"/><stop offset="1" stop-color="#e2d3b6"/>
      </radialGradient>
      <clipPath id="clip-${id}"><ellipse cx="${CX}" cy="${CY}" rx="${PRX}" ry="${PRY}"/></clipPath>`,
    body: `
      <ellipse cx="${CX}" cy="${CY + 24}" rx="${PRX - 6}" ry="${PRY - 4}" fill="#b9a789"/>
      <ellipse cx="${CX}" cy="${CY}" rx="${PRX}" ry="${PRY}" fill="url(#pl-${id})"/>
      <g clip-path="url(#clip-${id})">${speck}</g>
      <ellipse cx="${CX}" cy="${CY}" rx="${PRX - 16}" ry="${PRY - 11}" fill="none" stroke="#1f3a8f" stroke-width="5"/>
      <ellipse cx="${CX}" cy="${CY + 6}" rx="${PRX * 0.74}" ry="${PRY * 0.72}" fill="url(#well-${id})"/>`
  };
};

/* small helpers for food */
const leaf = (x, y, s, rot, c1 = "#3f8a2e", c2 = "#24561a") =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})">
     <path d="M0 0 C 14 -16 40 -16 56 0 C 40 16 14 16 0 0 Z" fill="${c1}"/>
     <path d="M2 0 L 52 0" stroke="${c2}" stroke-width="2" fill="none"/></g>`;

const swirl = (cx, cy, w, c = "#fff7e8") =>
  `<path d="M${cx - w} ${cy} C ${cx - w * 0.5} ${cy - w * 0.45}, ${cx + w * 0.2} ${cy - w * 0.4}, ${cx + w * 0.35} ${cy - w * 0.05}
     S ${cx - w * 0.2} ${cy + w * 0.3}, ${cx - w * 0.3} ${cy + w * 0.05} S ${cx + w * 0.5} ${cy - w * 0.25}, ${cx + w} ${cy - w * 0.1}"
     fill="none" stroke="${c}" stroke-width="${f(w * 0.09)}" stroke-linecap="round" opacity=".92"/>`;

const cube = (x, y, s, top = "#fbf1da", left = "#e9d4a8", right = "#d4a862") =>
  `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">
     <path d="M0 -20 L 26 -8 L 0 4 L -26 -8 Z" fill="${top}"/>
     <path d="M-26 -8 L 0 4 L 0 30 L -26 18 Z" fill="${left}"/>
     <path d="M26 -8 L 0 4 L 0 30 L 26 18 Z" fill="${right}"/></g>`;

const pool = (id, c1, c2, rx = 300, ry = 190) => ({
  defs: `<radialGradient id="pool-${id}" cx="45%" cy="38%" r="65%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`,
  body: `<ellipse cx="${CX}" cy="${CY - 6}" rx="${rx}" ry="${ry}" fill="url(#pool-${id})"/>
         <ellipse cx="${CX - rx * 0.3}" cy="${CY - ry * 0.45}" rx="${rx * 0.28}" ry="${ry * 0.12}" fill="#fff" opacity=".18"/>`
});

const coriander = (n, spread = 220) => {
  let out = "";
  for (let i = 0; i < n; i++)
    out += leaf(CX + r(-spread, spread), CY + r(-spread * 0.55, spread * 0.4), r(0.35, 0.6), r(0, 360), "#4f9a35", "#2c5e1c");
  return out;
};

const dishes = {
  makhani() {
    const p = pool("m", "#ef8a3c", "#b23d16");
    let chunks = "";
    for (let i = 0; i < 9; i++) {
      const x = CX + r(-200, 200), y = CY + r(-110, 80);
      chunks += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r(-30, 30))})">
        <rect x="-34" y="-22" width="68" height="44" rx="18" fill="#c8572a"/>
        <rect x="-30" y="-24" width="40" height="16" rx="8" fill="#7d2a0f" opacity=".7"/>
        <rect x="-26" y="-16" width="44" height="10" rx="5" fill="#e98a4c" opacity=".55"/></g>`;
    }
    return { defs: p.defs, body: p.body + chunks + swirl(CX - 20, CY - 20, 150) +
      cube(CX + 40, CY - 70, 1.1, "#fff1b8", "#f2d77a", "#e0bb52") + coriander(9) };
  },

  biryani() {
    let grains = "";
    for (let i = 0; i < 520; i++) {
      const a = r(0, Math.PI * 2), d = Math.sqrt(rnd());
      const x = CX + Math.cos(a) * 270 * d, y = CY - 40 + Math.sin(a) * 150 * d - (1 - d) * 120;
      const c = rnd() < 0.35 ? pick(["#f3a326", "#e88b17", "#f7c75a"]) : pick(["#fffaf0", "#f7efdc", "#f1e3c2"]);
      grains += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="9" ry="3" transform="rotate(${f(r(0, 180))} ${f(x)} ${f(y)})" fill="${c}"/>`;
    }
    let onions = "";
    for (let i = 0; i < 26; i++) {
      const x = CX + r(-200, 200), y = CY - 40 + r(-150, 70);
      onions += `<path d="M${f(x)} ${f(y)} q ${f(r(8, 18))} ${f(r(-14, 14))} ${f(r(20, 34))} 0" stroke="#7a3d12" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    }
    return {
      defs: `<radialGradient id="mound" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#f8e2a8"/><stop offset="1" stop-color="#d79a3a"/></radialGradient>`,
      body: `<path d="M${CX - 290} ${CY + 40} C ${CX - 280} ${CY - 170}, ${CX + 280} ${CY - 170}, ${CX + 290} ${CY + 40} C ${CX + 200} ${CY + 130}, ${CX - 200} ${CY + 130}, ${CX - 290} ${CY + 40} Z" fill="url(#mound)"/>` +
        grains + onions +
        `<g transform="translate(${CX + 110} ${CY - 60})"><ellipse rx="54" ry="40" fill="#fffdf6"/><ellipse cx="4" cy="2" rx="26" ry="20" fill="#f0a91f"/></g>` +
        leaf(CX - 120, CY - 110, 0.9, -20, "#4aa35a", "#2a6a36") + leaf(CX - 90, CY - 100, 0.8, 40, "#4aa35a", "#2a6a36")
    };
  },

  palak() {
    const p = pool("p", "#4f9139", "#1f4a16");
    let cubes = "";
    for (let i = 0; i < 8; i++) cubes += cube(CX + r(-190, 190), CY + r(-110, 60), r(1.1, 1.5));
    let ginger = "";
    for (let i = 0; i < 8; i++) {
      const x = CX + r(-60, 60), y = CY - 70 + r(-20, 20);
      ginger += `<path d="M${f(x)} ${f(y)} l ${f(r(-20, 20))} ${f(r(-26, -10))}" stroke="#f0d79a" stroke-width="5" stroke-linecap="round"/>`;
    }
    return { defs: p.defs, body: p.body + swirl(CX - 40, CY + 10, 160) + cubes + ginger };
  },

  tandoori() {
    let prawns = "";
    const spots = [[-150, -60], [-20, -100], [120, -70], [-90, 40], [60, 20], [180, 40]];
    for (const [dx, dy] of spots) {
      const x = CX + dx + r(-15, 15), y = CY + dy + r(-10, 10), rot = r(0, 360);
      prawns += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(1.55)">
        <path d="M-44 0 A 44 44 0 1 1 30 32" stroke="#e2542a" stroke-width="30" fill="none" stroke-linecap="round"/>
        <path d="M-44 0 A 44 44 0 1 1 30 32" stroke="#a82e12" stroke-width="30" stroke-dasharray="6 16" fill="none" opacity=".55"/>
        <path d="M-36 -18 A 40 40 0 0 1 20 -36" stroke="#ffb084" stroke-width="6" fill="none" opacity=".6" stroke-linecap="round"/>
        <path d="M30 32 l 16 14 l -2 -20 z" fill="#c43c18"/></g>`;
    }
    let rings = "";
    for (let i = 0; i < 6; i++)
      rings += `<ellipse cx="${f(CX + r(-220, 220))}" cy="${f(CY + r(-100, 90))}" rx="${f(r(26, 40))}" ry="${f(r(14, 22))}" fill="none" stroke="#a03a7a" stroke-width="6" opacity=".85"/>`;
    return { defs: "", body:
      `<path d="M${CX - 280} ${CY + 20} C ${CX - 200} ${CY - 170}, ${CX + 220} ${CY - 180}, ${CX + 290} ${CY - 10} C ${CX + 200} ${CY + 150}, ${CX - 180} ${CY + 160}, ${CX - 280} ${CY + 20} Z" fill="#c2421c" opacity=".35"/>` + rings + prawns +
      `<path d="M${CX + 190} ${CY + 70} l 80 -20 a 50 50 0 0 1 -80 20 z" fill="#d9e85a" stroke="#8bb33a" stroke-width="5"/>` +
      `<ellipse cx="${CX - 230}" cy="${CY + 30}" rx="46" ry="28" fill="#4d9a3a"/><ellipse cx="${CX - 236}" cy="${CY + 22}" rx="20" ry="9" fill="#8fd06a" opacity=".6"/>`
    };
  },

  dal() {
    const p = pool("d", "#7a3b1c", "#33160a");
    return { defs: p.defs, body: p.body + swirl(CX - 10, CY - 10, 180) + swirl(CX + 40, CY + 50, 90) +
      cube(CX - 60, CY - 60, 1.15, "#fff1b8", "#f2d77a", "#e0bb52") + coriander(7, 180) };
  },

  kulfi() {
    const kulfi = (x, y, rot, c1, c2) =>
      `<g transform="translate(${x} ${y}) rotate(${rot}) scale(1.4)">
        <rect x="-8" y="70" width="16" height="90" rx="4" fill="#d8b98a"/>
        <path d="M-46 -80 Q 0 -110 46 -80 L 34 80 Q 0 92 -34 80 Z" fill="${c1}"/>
        <path d="M-46 -80 Q 0 -110 46 -80 L 40 -30 Q 0 -10 -40 -30 Z" fill="${c2}"/>
        <path d="M-30 -70 L -24 60" stroke="#fff" stroke-width="8" opacity=".25" stroke-linecap="round"/></g>`;
    let crumbs = "", petals = "";
    for (let i = 0; i < 40; i++)
      crumbs += `<circle cx="${f(CX + r(-260, 260))}" cy="${f(CY + r(-140, 120))}" r="${f(r(4, 9))}" fill="${pick(["#8dbb4a", "#a9cf5f", "#6f9a36"])}"/>`;
    for (let i = 0; i < 9; i++)
      petals += `<path transform="translate(${f(CX + r(-250, 250))} ${f(CY + r(-120, 110))}) rotate(${f(r(0, 360))})" d="M0 0 C 18 -22 40 -10 34 10 C 26 28 6 22 0 0 Z" fill="${pick(["#e06a8a", "#c94a6e", "#f08aa6"])}"/>`;
    return { defs: "", body: crumbs + kulfi(CX - 150, CY - 40, -75, "#f2b8c6", "#f7d7df") +
      kulfi(CX + 10, CY + 10, -100, "#c8dc8e", "#e6f0c2") + kulfi(CX + 150, CY - 80, -60, "#f4c06a", "#fae0a6") + petals };
  }
};

console.log("Plates:");
for (const [id, make] of Object.entries(dishes)) {
  const base = plateBase(id), food = make();
  write("dish-" + id, svg(1000, 1000, base.body + food.body, base.defs + food.defs));
}

/* ----------------------------------------------------------- brass thali */
console.log("Thali, hall:");
{
  let dents = "";
  for (let i = 0; i < 520; i++) {
    const a = r(0, Math.PI * 2), d = Math.sqrt(rnd()) * 0.9;
    const x = 700 + Math.cos(a) * 700 * d, y = 700 + Math.sin(a) * 700 * d, s = r(10, 26);
    dents += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s)}" fill="url(#dent)" opacity="${f(r(0.35, 0.8))}"/>`;
  }
  const rings = [600, 470, 330, 150].map((rad, i) =>
    `<circle cx="700" cy="700" r="${rad}" fill="none" stroke="#7a5418" stroke-width="${i === 0 ? 6 : 3}" opacity=".45"/>
     <circle cx="700" cy="700" r="${rad - 6}" fill="none" stroke="#ffe7a6" stroke-width="2" opacity=".35"/>`).join("");
  write("board", svg(1400, 1400,
    `<circle cx="700" cy="700" r="700" fill="url(#brass)"/>${dents}${rings}
     <circle cx="700" cy="700" r="676" fill="none" stroke="#6b4612" stroke-width="44" opacity=".55"/>
     <circle cx="700" cy="700" r="660" fill="none" stroke="#ffe2a0" stroke-width="3" opacity=".5"/>
     <ellipse cx="520" cy="430" rx="380" ry="220" fill="#fff6d8" opacity=".14"/>`,
    `<radialGradient id="brass" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#f3d488"/><stop offset=".55" stop-color="#c9973f"/><stop offset="1" stop-color="#8a5d1c"/></radialGradient>
     <radialGradient id="dent" cx="35%" cy="35%" r="65%"><stop offset="0" stop-color="#fff2c4" stop-opacity=".7"/><stop offset=".6" stop-color="#c9973f" stop-opacity="0"/><stop offset="1" stop-color="#6b4612" stop-opacity=".45"/></radialGradient>`));
}

/* ------------------------------------------------------------ dining hall */
{
  const arch = (x) => `
    <path d="M${x} 760 L ${x} 330 A 130 130 0 0 1 ${x + 260} 330 L ${x + 260} 760 Z" fill="url(#archglow)"/>
    <path d="M${x} 760 L ${x} 330 A 130 130 0 0 1 ${x + 260} 330 L ${x + 260} 760" fill="none" stroke="#c9a46a" stroke-width="6" opacity=".5"/>`;
  const lamp = (x, y) => `<line x1="${x}" y1="0" x2="${x}" y2="${y - 30}" stroke="#3a2614" stroke-width="3"/>
    <circle cx="${x}" cy="${y}" r="150" fill="url(#lampglow)"/>
    <path d="M${x - 36} ${y} Q ${x} ${y - 56} ${x + 36} ${y} Z" fill="#b8893b"/>`;
  write("room", svg(1600, 900,
    `<rect width="1600" height="900" fill="url(#wall)"/>
     ${[140, 520, 900, 1280].map(arch).join("")}
     <rect y="700" width="1600" height="200" fill="url(#floor)"/>
     <path d="M140 690 L 1460 690 L 1540 760 L 60 760 Z" fill="#6b4422"/>
     <rect x="60" y="760" width="1480" height="22" fill="#4a2d14"/>
     ${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${200 + i * 135}" cy="722" rx="44" ry="13" fill="#fbf3e6"/><ellipse cx="${200 + i * 135}" cy="722" rx="44" ry="13" fill="none" stroke="#1f3a8f" stroke-width="2"/>`).join("")}
     ${Array.from({ length: 6 }, (_, i) => `<rect x="${290 + i * 210}" y="690" width="8" height="20" fill="#fff4d6"/><circle cx="${294 + i * 210}" cy="684" r="7" fill="#ffd27a"/>`).join("")}
     ${[400, 800, 1200].map((x) => lamp(x, 230)).join("")}`,
    `<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d6b4"/><stop offset="1" stop-color="#c79e6a"/></linearGradient>
     <linearGradient id="archglow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a3a1c"/><stop offset="1" stop-color="#3a1a0c"/></linearGradient>
     <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5502a"/><stop offset="1" stop-color="#6e2f14"/></linearGradient>
     <radialGradient id="lampglow"><stop offset="0" stop-color="#ffd890" stop-opacity=".75"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>`));
}

/* ------------------------------------------------------------ ingredients */
console.log("Ingredients:");
const G = (id, a, b) => `<radialGradient id="${id}" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const chilli = (c1, c2) => svg(400, 400,
  `<g transform="rotate(-38 200 200)">
     <path d="M110 200 C 120 160, 260 150, 330 190 C 300 210, 200 240, 110 220 Z" fill="url(#c)"/>
     <path d="M130 196 C 180 178, 250 176, 300 188" stroke="#fff" stroke-width="6" opacity=".35" fill="none" stroke-linecap="round"/>
     <path d="M112 210 C 90 204, 76 190, 70 168" stroke="#3d7a22" stroke-width="12" fill="none" stroke-linecap="round"/>
     <ellipse cx="114" cy="210" rx="16" ry="20" fill="#4f8f2c"/></g>`, G("c", c1, c2));

const ingredients = {
  tomato: () => svg(400, 400, `<circle cx="200" cy="215" r="135" fill="url(#t)"/><ellipse cx="150" cy="160" rx="40" ry="24" fill="#fff" opacity=".3"/>
    <path d="M200 95 l 18 30 l 34 -10 l -22 26 l 26 22 l -36 -2 l -20 30 l -2 -34 l -34 -4 l 30 -16 z" fill="#3f8a2e"/>
    <path d="M200 100 q 6 -40 30 -50" stroke="#3f8a2e" stroke-width="10" fill="none" stroke-linecap="round"/>`, G("t", "#ff6a4a", "#b81e10")),
  "chilli-green": () => chilli("#7cc04a", "#2f6a1a"),
  "chilli-red": () => chilli("#ff5a3a", "#9c1408"),
  "curry-leaf": () => svg(400, 400, `<path d="M80 330 C 160 250, 250 160, 330 70" stroke="#2c5a1a" stroke-width="7" fill="none"/>` +
    [0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((t, i) => {
      const x = 80 + 250 * t, y = 330 - 260 * t, side = i % 2 ? 1 : -1;
      return `<g transform="translate(${x} ${y}) rotate(${-45 + side * 55})"><path d="M0 0 C 20 -22 62 -22 84 0 C 62 22 20 22 0 0 Z" fill="${i % 2 ? "#3f7d26" : "#2f6a1c"}"/><path d="M4 0 L 80 0" stroke="#1d4510" stroke-width="2"/></g>`;
    }).join("")),
  cardamom: () => svg(400, 400, [[140, 210, -30], [250, 180, 20], [210, 280, 80]].map(([x, y, rot]) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="70" ry="38" fill="url(#cd)"/>
     <path d="M-60 0 Q 0 -14 60 0 M-58 12 Q 0 0 58 12 M-58 -12 Q 0 -26 58 -12" stroke="#5a7a2c" stroke-width="3" fill="none" opacity=".6"/>
     <circle cx="70" cy="0" r="7" fill="#7a8a3c"/></g>`).join(""), G("cd", "#c8d890", "#6f8f3a")),
  "star-anise": () => svg(400, 400, `<g transform="translate(200 200)">` +
    Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45})"><path d="M0 -10 C 30 -40, 40 -120, 0 -150 C -40 -120, -30 -40, 0 -10 Z" fill="url(#sa)"/><ellipse cy="-70" rx="12" ry="18" fill="#c08a4a"/></g>`).join("") +
    `<circle r="22" fill="#5a2e14"/></g>`, G("sa", "#9a5a2c", "#4a220c")),
  cinnamon: () => svg(400, 400, `<g transform="rotate(-30 200 200)">
    <rect x="60" y="160" width="280" height="80" rx="10" fill="url(#cn)"/>
    <path d="M70 175 L 330 175 M70 225 L 330 225" stroke="#5a2a10" stroke-width="4" opacity=".5"/>
    <ellipse cx="340" cy="200" rx="22" ry="40" fill="#8a4a20"/><path d="M340 170 a 18 30 0 1 1 -6 40" stroke="#4a200a" stroke-width="5" fill="none"/></g>`,
    `<linearGradient id="cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c47a3c"/><stop offset=".5" stop-color="#9a5224"/><stop offset="1" stop-color="#6a3212"/></linearGradient>`),
  saffron: () => {
    let th = "";
    for (let i = 0; i < 18; i++) {
      const x = r(110, 290), y = r(110, 290), a = r(0, Math.PI * 2), l = r(50, 110);
      th += `<path d="M${f(x)} ${f(y)} q ${f(Math.cos(a) * l * 0.5 + r(-20, 20))} ${f(Math.sin(a) * l * 0.5 + r(-20, 20))} ${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}" stroke="${pick(["#d4220e", "#e8401c", "#b01a08"])}" stroke-width="${f(r(4, 7))}" fill="none" stroke-linecap="round"/>`;
    }
    return svg(400, 400, th);
  },
  garlic: () => svg(400, 400, `<path d="M200 70 C 210 110, 320 150, 320 240 C 320 320, 260 340, 200 340 C 140 340, 80 320, 80 240 C 80 150, 190 110, 200 70 Z" fill="url(#g)"/>
    <path d="M200 110 C 170 170, 160 260, 190 336 M200 110 C 240 170, 250 260, 220 336 M200 110 C 120 170, 110 270, 140 330 M200 110 C 280 170, 290 270, 260 330" stroke="#c9b99a" stroke-width="4" fill="none"/>
    <path d="M196 70 l 8 0 l 4 -30 l -16 0 z" fill="#d9c9a6"/>`, G("g", "#fffdf6", "#e2d4b8")),
  ginger: () => svg(400, 400, `<g fill="url(#gi)">
    <ellipse cx="190" cy="220" rx="110" ry="62"/><ellipse cx="290" cy="170" rx="54" ry="38" transform="rotate(-30 290 170)"/>
    <ellipse cx="110" cy="160" rx="48" ry="34" transform="rotate(30 110 160)"/><ellipse cx="230" cy="300" rx="44" ry="30"/></g>
    <path d="M120 220 q 40 -10 80 4 M200 250 q 30 -6 70 6" stroke="#9a6a34" stroke-width="3" fill="none" opacity=".6"/>`, G("gi", "#f0cf94", "#b98a4a")),
  paneer: () => svg(400, 400, cube(200, 190, 4.2)),
  spinach: () => svg(400, 400, `<g transform="rotate(-30 200 200)">
    <path d="M60 200 C 100 90, 280 70, 350 200 C 280 330, 100 310, 60 200 Z" fill="url(#sp2)"/>
    <path d="M40 200 L 340 200" stroke="#9cd07a" stroke-width="5"/>
    ${[110, 170, 230, 290].map((x) => `<path d="M${x} 200 q 20 -40 50 -70 M${x} 200 q 20 40 50 70" stroke="#9cd07a" stroke-width="3" fill="none" opacity=".7"/>`).join("")}</g>`,
    G("sp2", "#5aa83a", "#1f5a14")),
  lime: () => svg(400, 400, `<circle cx="200" cy="200" r="150" fill="#5a9a2a"/><circle cx="200" cy="200" r="136" fill="#f4f8d8"/><circle cx="200" cy="200" r="124" fill="url(#li)"/>` +
    Array.from({ length: 10 }, (_, i) => `<line x1="200" y1="200" x2="${f(200 + Math.cos(i * Math.PI / 5) * 124)}" y2="${f(200 + Math.sin(i * Math.PI / 5) * 124)}" stroke="#f4f8d8" stroke-width="6"/>`).join("") +
    `<circle cx="200" cy="200" r="16" fill="#f4f8d8"/>`, G("li", "#d8ec8a", "#9ccc4a")),
  pistachio: () => svg(400, 400, [[150, 170, -20], [250, 160, 30], [200, 250, 70], [130, 270, 10], [280, 260, -40]].map(([x, y, rot]) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="56" ry="36" fill="#e8d8b0"/><ellipse rx="56" ry="36" fill="none" stroke="#b49a68" stroke-width="3"/>
     <path d="M-30 -6 Q 0 -30 30 -6 Q 0 10 -30 -6 Z" fill="#8cbf4a"/><path d="M-18 -10 Q 0 -22 18 -10" stroke="#5a3a6a" stroke-width="4" fill="none" opacity=".5"/></g>`).join("")),
  "rose-petals": () => svg(400, 400, Array.from({ length: 6 }, () =>
    `<path transform="translate(${f(r(110, 290))} ${f(r(110, 290))}) rotate(${f(r(0, 360))}) scale(${f(r(1.6, 2.4))})" d="M0 0 C 18 -22 40 -10 34 10 C 26 28 6 22 0 0 Z" fill="${pick(["#e06a8a", "#c94a6e", "#f08aa6", "#d65a7c"])}"/>`).join(""))
};

for (const [name, make] of Object.entries(ingredients)) write(name, make());
console.log("Done.");
