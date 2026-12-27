import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, InstancedMesh, PlaneGeometry, LatheGeometry, BufferGeometry,
  BufferAttribute, InstancedBufferAttribute, ShaderMaterial, DataTexture, CanvasTexture, DataUtils, RGBAFormat, HalfFloatType,
  LinearFilter, LinearMipmapLinearFilter, RGFormat, NotEqualStencilFunc, ReplaceStencilOp, DoubleSide, Vector2, Vector3, Raycaster, Plane, Matrix4
} from "three";
import { CONFIG } from "./config.js";

const $ = s => document.querySelector(s);
const q = new URLSearchParams(location.search);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const STILL = q.has("og");                       // ?og = finished picture, no animation
const INSTANT = reduce || STILL;
/* one cloth, eight stops: what it shows, its dye, and how it changes on the way in */
const STEPS = [
  { art: "names", dye: "#E4511F" },
  { art: "names", dye: "#E4511F", aside: true },
  { art: "names", dye: "#E4511F", aside: true, away: true },   // the cloth makes room for the photos
  { art: "haldi", dye: "#DE930F", dip: true },
  { art: "garba", dye: "#56204A", dip: true },
  { art: "wedding", dye: "#BE2A1B", dip: true },
  { art: "venue", dye: "#E4511F" },
  { art: "field", dye: "#E4511F" }
];
// photos printed on the last cloth (x, y, width, height in cloth units); without them it stays plain
const PRINTS = [[.3, .42, .65, .76], [1.05, .42, .65, .76], [.3, 1.28, 1.4, .96]];
const printed = (CONFIG.clothPhotos || []).length === 3 && CONFIG.clothPhotos.every(c => PHOTOS[c.photo - 1]);
if (printed) STEPS[STEPS.length - 1].art = "photos";
let printPics = [];
const loadPrints = () => Promise.all(CONFIG.clothPhotos.map(c => { const i = new Image(); i.src = PHOTOS[c.photo - 1]; return i.decode().then(() => i); })).then(l => { printPics = l; });
function drawPrints(g, s) {                         // g is scaled so that s pixels = one cloth unit
  printPics.forEach((im, n) => {
    const [x, y, w, h] = PRINTS[n], c = CONFIG.clothPhotos[n], k = Math.max(w / im.width, h / im.height), sw = w / k, sh = h / k;
    g.drawImage(im, (im.width - sw) * (c.x ?? .5), (im.height - sh) * (c.y ?? .5), sw, sh, x * s, y * s, w * s, h * s);
  });
}
const LAST = STEPS.length - 1, GAL = STEPS.findIndex(s => s.away);
const GUEST = (q.get("g") || "").replace(/-/g, " ").trim().slice(0, 40);

/* ---------------- text ---------------- */
const LANGS = Object.keys(CONFIG.text);
let lang = LANGS.includes(q.get("lang")) ? q.get("lang") : CONFIG.defaultLang;
function renderText() {
  const t = CONFIG.text[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelectorAll("[data-k]").forEach(el => { el.textContent = t[el.dataset.k]; });
  $("#greet").textContent = GUEST ? t.forGuest.replace("{g}", GUEST) : t.greet;
  document.querySelectorAll("[data-cal]").forEach(a => {
    const k = a.dataset.cal, e = CONFIG.events[k];
    a.href = "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: `${t[k]} · ${t.names}`, dates: `${e.start}/${e.end}`, ctz: "Asia/Kolkata", details: t[k + "Note"], location: `${t[k + "Where"]}, ${t.venAddr}` });
    a.setAttribute("aria-label", `${t.cal}: ${t[k]}`);
  });
  $("#map").href = CONFIG.mapsLink;
  $("#reply").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t.replyText + (GUEST ? "\n" + GUEST : ""))}`;
  document.querySelectorAll(".hang").forEach((h, i) => { h.querySelector("figcaption").textContent = t.captions[i] || ""; h.querySelector("button").setAttribute("aria-label", t.captions[i] || t.galTitle); });
  $("#fold").textContent = scene3d?.folded() ? t.unfold : t.fold;
  document.querySelectorAll("#langs button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
}

/* ---------------- where every knot goes ----------------
   The names are drawn once on a hidden canvas, then sampled into dots,
   so changing the names in config.js changes the cloth. */
const W = 2, H = 2.66;                           // cloth size in world units
/* the pictures on each cloth, drawn as plain shapes and then turned into dots */
const seg = (g, w, ...pts) => { g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };
const blob = (g, x, y, rx, ry = rx) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
const poly = (g, ...pts) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); };
const ART = {
  haldi(g) { // two turmeric handprints
    for (const m of [-1, 1]) {
      g.save(); g.translate(1 + m * .39, 1.62); g.scale(m, 1); g.rotate(.1);
      blob(g, 0, 0, .215, .25);
      seg(g, .1, [-.13, -.29], [-.17, -.60]); seg(g, .1, [-.01, -.33], [-.01, -.72]); seg(g, .1, [.11, -.30], [.145, -.66]);
      seg(g, .09, [.215, -.19], [.30, -.46]); seg(g, .1, [-.2, -.03], [-.32, -.22]);
      g.restore();
    }
  },
  garba(g) { // dancers in a ring, seen as on old bandhani
    for (let k = 0; k < 8; k++) {
      g.save(); g.translate(1, 1.33); g.rotate(k * Math.PI / 4); g.translate(0, -.36);
      poly(g, [0, -.24], [.125, 0], [-.125, 0]); blob(g, 0, -.33, .046);
      seg(g, .034, [-.17, -.31], [0, -.2], [.17, -.31]);
      g.restore();
    }
    seg(g, .05, [.86, 1.19], [1.14, 1.47]); seg(g, .05, [1.14, 1.19], [.86, 1.47]);
  },
  wedding(g) { // the couple, joined by the knotted cloth
    blob(g, .62, .86, .125, .13); blob(g, .62, .73, .165, .085); seg(g, .05, [.68, .68], [.75, .53]);
    poly(g, [.47, 1.04], [.77, 1.04], [.80, 1.6], [.44, 1.6]); seg(g, .1, [.535, 1.69], [.52, 1.99]); seg(g, .1, [.705, 1.69], [.72, 1.99]);
    blob(g, 1.39, .92, .115, .125); g.lineWidth = .05; g.beginPath(); g.arc(1.39, .92, .205, Math.PI * .95, Math.PI * 2.05); g.stroke();
    poly(g, [1.29, 1.09], [1.49, 1.09], [1.72, 2.03], [1.06, 2.03]);
    g.lineWidth = .045; g.beginPath(); g.moveTo(.80, 1.16); g.quadraticCurveTo(1.02, 1.52, 1.25, 1.2); g.stroke(); blob(g, 1.02, 1.36, .078);
  },
  // small cloths that hang where a photo will go
  chai(g) { // two glasses of tea
    for (const x of [.64, 1.36]) {
      g.fillRect(x - .2, 1.18, .4, .06); g.fillRect(x - .2, 1.3, .4, .56); g.fillRect(x - .14, 1.9, .28, .06);
      g.lineWidth = .05; for (const d of [-.1, .1]) { g.beginPath(); g.moveTo(x + d, 1.06); g.bezierCurveTo(x + d - .12, .92, x + d + .12, .8, x + d, .64); g.stroke(); }
    }
  },
  rann(g) { // the full moon over white ground
    blob(g, 1, 1.02, .42);
    seg(g, .05, [.3, 1.66], [1.7, 1.66]); seg(g, .05, [.5, 1.82], [1.5, 1.82]); seg(g, .05, [.72, 1.98], [1.28, 1.98]);
  },
  kite(g) {
    poly(g, [1.12, .5], [1.56, 1.02], [1.12, 1.5], [.68, 1.02]); poly(g, [1.12, 1.44], [1.27, 1.68], [.97, 1.68]);
    g.globalCompositeOperation = "destination-out"; seg(g, .045, [1.12, .4], [1.12, 1.5]); g.lineWidth = .045; g.beginPath(); g.moveTo(.7, 1.04); g.quadraticCurveTo(1.12, .66, 1.54, 1.04); g.stroke(); g.globalCompositeOperation = "source-over";
    g.lineWidth = .04; g.beginPath(); g.moveTo(1.08, 1.7); g.bezierCurveTo(1, 2, .6, 1.75, .42, 2.16); g.stroke();
  },
  swing(g) {
    seg(g, .08, [.36, .5], [1.64, .5]); seg(g, .04, [.58, .52], [.58, 1.72]); seg(g, .04, [1.42, .52], [1.42, 1.72]); seg(g, .1, [.44, 1.76], [1.56, 1.76]);
    blob(g, .83, 1.02, .1, .11); poly(g, [.74, 1.18], [.93, 1.18], [.99, 1.7], [.7, 1.7]);
    blob(g, 1.17, 1.06, .095, .105); poly(g, [1.08, 1.21], [1.26, 1.21], [1.33, 1.7], [1.02, 1.7]);
  },
  rings(g) {
    g.lineWidth = .1; g.beginPath(); g.arc(.8, 1.42, .34, 0, 7); g.stroke(); g.beginPath(); g.arc(1.22, 1.42, .34, 0, 7); g.stroke();
    poly(g, [1.22, 1.04], [1.36, .86], [1.29, .76], [1.15, .76], [1.08, .86]);
  },
  venue(g) { // a map pin
    blob(g, 1, 1.08, .44); poly(g, [.60, 1.26], [1.40, 1.26], [1, 2.02]);
    g.globalCompositeOperation = "destination-out"; blob(g, 1, 1.08, .17); g.globalCompositeOperation = "source-over";
  }
};
function layoutDots(art = "names") {
  const t = CONFIG.text[lang], dots = [];
  const rand = (s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9E3779B9 | 0) >>> 0) / 4294967296)(7);
  const add = (x, y, r) => dots.push({ x: x + (rand() - .5) * .004, y: y + (rand() - .5) * .004, r: r * (.9 + rand() * .2) });

  // names: x and y are in cloth units, 0..W and 0..H
  const S = 200, c = document.createElement("canvas"); c.width = W * S; c.height = H * S;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = g.strokeStyle = "#fff"; g.lineJoin = "round";
  const line = (str, cy, maxW, maxH) => {
    let px = 300; g.font = `${t.dotWeight} ${px}px ${t.dotFont}`;
    let m = g.measureText(str), w = m.width, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    px *= Math.min(maxW * S / w, maxH * S / h); g.font = `${t.dotWeight} ${px}px ${t.dotFont}`;
    m = g.measureText(str);
    g.fillText(str, W * S / 2, cy * S + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    g.lineWidth = px * t.dotBold; if (t.dotBold) g.strokeText(str, W * S / 2, cy * S + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  };
  if (art === "names") {
    line(t.first, .82, 1.5, .54);
    line(t.amp, 1.33, .34, .3);
    line(t.second, 1.84, 1.5, .54);
  } else if (ART[art]) { g.setTransform(S, 0, 0, S, 0, 0); g.lineCap = "round"; ART[art](g); g.setTransform(1, 0, 0, 1, 0, 0); }
  const px = g.getImageData(0, 0, c.width, c.height).data;
  const ink = (x, y) => { // share of a small area covered by the letter
    let n = 0, k = 0;
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) {
      const i = Math.round(x * S + a * 1.5), j = Math.round(y * S + b * 1.5); k++;
      if (i >= 0 && j >= 0 && i < c.width && j < c.height && px[(j * c.width + i) * 4 + 3] > 128) n++;
    }
    return n / k;
  };
  const sp = .0295;
  for (let y = .4, r = 0; y < 2.26; y += sp, r++)
    for (let x = .2; x < 1.8; x += sp) if (ink(x, y) > .5) add(x, y, .0127);

  // two tight rows round the edge
  const edge = (m, step, r) => {
    const nx = Math.round((W - 2 * m) / step), ny = Math.round((H - 2 * m) / step);
    for (let i = 0; i <= nx; i++) { const x = m + (W - 2 * m) * i / nx; add(x, m, r); add(x, H - m, r); }
    for (let j = 1; j < ny; j++) { const y = m + (H - 2 * m) * j / ny; add(m, y, r); add(W - m, y, r); }
  };
  edge(.075, .05, .015); edge(.13, .05, .015);

  // one row of ties round every printed photo; neighbours share a row
  if (art === "photos") {
    const seen = [], m = .05, put = (x, y) => { if (!seen.some(q => Math.hypot(q[0] - x, q[1] - y) < .03)) { seen.push([x, y]); add(x, y, .0125); } };
    for (const [x, y, w, h] of PRINTS) {
      const a = w + 2 * m, b = h + 2 * m, nx = Math.round(a / .05), ny = Math.round(b / .05);
      for (let i = 0; i <= nx; i++) { put(x - m + a * i / nx, y - m); put(x - m + a * i / nx, y + h + m); }
      for (let j = 1; j < ny; j++) { put(x - m, y - m + b * j / ny); put(x + w + m, y - m + b * j / ny); }
    }
  }

  // field: groups of four, kept clear of the letters
  for (let j = 0; j < 15; j++) for (let i = 0; i < 11; i++) {
    const x = .25 + i * .15 + (j % 2 ? .075 : 0), y = .25 + j * .1545;
    if (x > W - .23) continue;
    if (art === "names" && Math.abs(x - W / 2) < .7 && ((y > .42 && y < 1.12) || (y > 1.55 && y < 2.14))) continue;   // no strays between letters
    if (art === "photos" && y > .33 && y < 2.33) continue;                                    // the photos hang here
    if (art === "garba" && Math.hypot(x - W / 2, y - H / 2) < .84) continue;                 // room for the ring to turn
    let near = false;
    for (let a = -5; a <= 5 && !near; a++) for (let b = -3; b <= 3; b++) if (ink(x + a * .035, y + b * .035) > 0) { near = true; break; }
    if (!near) for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) add(x + dx * .022, y + dy * .022, .0125);
  }
  return dots;
}

/* ---------------- fallback: phones without WebGL ---------------- */
let step = 0;
function drawFlat() {
  const c = $("#stage"), dpr = Math.min(devicePixelRatio || 1, 2), st = STEPS[step];
  c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  const g = c.getContext("2d"); if (!g) return;
  if (st.away) { g.strokeStyle = "#BFB39F"; g.lineWidth = 3 * dpr; g.beginPath(); g.moveTo(0, c.height * .075); g.lineTo(c.width, c.height * .075); g.stroke(); return; }
  const s = Math.min(c.width / (W * 1.12), c.height * .56 / H), sx = st.aside ? .3 : 1, ox = st.aside ? 16 * dpr : (c.width - W * s) / 2, oy = c.height * .08;
  document.documentElement.style.setProperty("--col", ox / dpr + W * s * sx / dpr + 20 + "px");
  g.fillStyle = st.dye; g.fillRect(ox, oy, W * s * sx, H * s);
  if (st.art === "photos") { g.save(); g.translate(ox, oy); drawPrints(g, s); g.restore(); }
  g.fillStyle = "#F9F4EA";
  for (const d of layoutDots(st.art)) { g.beginPath(); g.ellipse(ox + d.x * s * sx, oy + d.y * s, d.r * s * sx, d.r * s, 0, 0, 7); g.fill(); }
}

/* ---------------- shared shader code ---------------- */
const NX = 25, NY = 34;                            // 33 rows of cells, so the cloth folds in exact thirds
const COMMON = /* glsl */`
uniform sampler2D uPos;
const vec2 GRID = vec2(${NX}.0, ${NY}.0);
// smooth (B-spline) read of the simulated cloth; xyz = place, w = seconds since this part came undone
vec4 cloth(vec2 uv){
  vec2 st = clamp(uv, 0., 1.) * (GRID - 1.);
  vec2 i = floor(st), f = st - i, o = 1. - f;
  vec2 w0 = o*o*o/6., w1 = 2./3. - .5*f*f*(2.-f), w2 = 2./3. - .5*o*o*(2.-o), w3 = f*f*f/6.;
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 h0 = (i + .5 - 1. + w1/g0) / GRID, h1 = (i + .5 + 1. + w3/g1) / GRID;
  return g0.y*(g0.x*texture2D(uPos, h0) + g1.x*texture2D(uPos, vec2(h1.x,h0.y)))
       + g1.y*(g0.x*texture2D(uPos, vec2(h0.x,h1.y)) + g1.x*texture2D(uPos, h1));
}
float opened(float t){ return smoothstep(0., .32, t); }
`;
const SHADE = /* glsl */`
const vec3 L = vec3(-.46, .60, .655);
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
vec3 srgb(vec3 c){ return pow(clamp(c, 0., 1.), vec3(1./2.2)); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
vec3 silk(vec3 N, vec3 T, vec3 V, vec2 uv, vec3 dye){
  float nl = dot(N, L), wrap = clamp(nl*.62 + .38, 0., 1.), nv = clamp(dot(N, V), 0., 1.);
  vec3 h = normalize(L + V);
  float th = dot(normalize(T), h);
  float thread = pow(max(0., 1. - th*th), 26.) * clamp(nl*1.4, 0., 1.);
  float broad = pow(max(0., dot(N, h)), 18.);
  vec3 deep = dye * vec3(.52, .20, .34);
  vec3 col = mix(deep, dye, smoothstep(.05, .85, wrap));
  col = mix(col, dye * vec3(.86, .55, .85), pow(1. - nv, 2.) * .6);          // shot silk: edge turns rosier
  vec2 fw = fwidth(uv);
  float slub = .5 + (noise(uv*vec2(22.,420.)) - .5) * .6 * clamp(1.4 - fw.y*420.*1.4, 0., 1.) + (noise(uv*vec2(340.,16.)) - .5) * .5 * clamp(1.4 - fw.x*340.*1.4, 0., 1.);
  col *= .93 + .14 * slub;
  col += (dye * 1.25 + .05) * (thread * .07 + broad * .10) * (.6 + .8*slub);
  return col;
}
`;

/* ---------------- 3D scene ---------------- */
function start3D() {
  const canvas = $("#stage");
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, stencil: true, powerPreference: "high-performance" });
  if (!renderer.capabilities.isWebGL2) throw new Error("no webgl2");
  let dpr = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  const scene = new Scene(), cam = new PerspectiveCamera(28, 1, .1, 60);
  const WALL = -.34;

  /* ----- cloth simulation (position based, on the CPU: only 825 points) ----- */
  const N = NX * NY, p = new Float32Array(N * 3), pp = new Float32Array(N * 3), im = new Float32Array(N).fill(1);
  const since = new Float32Array(N).fill(-1), popAt = new Float32Array(N), sc = new Float32Array(N), tied = new Float32Array(N);
  const id = (i, j) => j * NX + i, dx = W / (NX - 1), dy = H / (NY - 1);
  const AI = (NX - 1) / 2 | 0, AJ = 24, ANCHOR = id(AI, AJ);   // AJ: the row the thread is wound round
  const TIE = .68, FULL = .925, PIN = .5, WAIST = .13;                    // how small the tied cloth is; slight fullness once open
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const k = id(i, j);
    tied[k] = TIE - .1 + .2 * rnd(); sc[k] = tied[k];
    const near = Math.exp(-(((j - AJ) / 5) ** 2)), wide = PIN + (WAIST - PIN) * near;
    p[k * 3] = (i * dx - W / 2) * wide; p[k * 3 + 1] = -j * dy * TIE;
    p[k * 3 + 2] = Math.sin(i * 1.55 + Math.sin(j * .2) * .5) * .085 + (rnd() - .5) * .04;
    const ex = (i - AI) * dx, ey = (AJ - j) * dy;
    popAt[k] = Math.hypot(ex, ey) * .52 + rnd() * .1;
    if (j === 0 && i % 4 === 0) im[k] = 0;
  }
  pp.set(p);
  const con = [];                                  // a, b, rest, stiffness
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const a = id(i, j);
    if (i + 1 < NX) con.push(a, id(i + 1, j), dx, 1);
    if (j + 1 < NY) con.push(a, id(i, j + 1), dy, 1);
    if (i + 1 < NX && j + 1 < NY) { const d = Math.hypot(dx, dy); con.push(a, id(i + 1, j + 1), d, .5, id(i + 1, j), id(i, j + 1), d, .5); }
    if (i + 2 < NX) con.push(a, id(i + 2, j), 2 * dx, .12);
    if (j + 2 < NY) con.push(a, id(i, j + 2), 2 * dy, .12);
  }
  const C = new Float32Array(con), CN = C.length, CA = new Uint16Array(CN / 4), CB = new Uint16Array(CN / 4);
  for (let n = 0; n < CN / 4; n++) { CA[n] = C[n * 4]; CB[n] = C[n * 4 + 1]; }

  /* ----- the loose thread ----- */
  const RN = 18, RL = 1.4 / (RN - 1), r = new Float32Array(RN * 3), rp = new Float32Array(RN * 3);
  for (let k = 0; k < RN; k++) { r[k * 3] = p[ANCHOR * 3] + Math.sin(k * .5) * .02; r[k * 3 + 1] = p[ANCHOR * 3 + 1] - k * RL; r[k * 3 + 2] = .05; }
  rp.set(r);

  const waist = { x: 0, y: p[ANCHOR * 3 + 1] };
  let time = 0, state = "tied", relT = 0, grab = null, touch = null, auto = 0;
  const wind = reduce ? 0 : 1;

  function release() {
    if (!INSTANT) navigator.vibrate?.(12);
    if (state !== "tied") return;
    state = "open"; relT = time; grab = null; auto = 0;
    document.body.classList.add("open"); knots.visible = true;
    $("#pull").disabled = true;
    setTimeout(opened3D, INSTANT ? 0 : 1500);
  }

  function tick(dt) {
    time += dt;
    if (state === "open" && direct(dt)) return;
    const g = -7.5 * dt * dt, open = state === "open", rt = time - relT;
    aside += (want.aside - aside) * Math.min(1, dt * 3.2); away += (want.away - away) * Math.min(1, dt * 3.4);
    const ax = asideX + (goneX - asideX) * away;
    // untie wave
    if (open) for (let k = 0; k < N; k++) if (rt > popAt[k]) {
      if (since[k] < 0) { since[k] = 0; if (im[k]) p[k * 3 + 2] += (.012 + .02 * Math.abs(Math.sin(k * 12.9))) * (reduce ? 0 : 1); }
      since[k] = Math.min(20, since[k] + dt);
      const e = Math.min(1, since[k] / .3), s = e * e * (3 - 2 * e);
      sc[k] = tied[k] + (1 - tied[k]) * s;
    }
    // pegs along the line spread as the top comes undone
    for (let i = 0; i < NX; i += 4) {
      const k = i, s = (sc[k] - tied[k]) / (1 - tied[k]), w = PIN + (FULL - PIN) * s;
      p[k * 3] = (i * dx - W / 2) * (w + (.25 - w) * aside) + ax * aside; p[k * 3 + 1] = lineY(p[k * 3]); p[k * 3 + 2] = (i % 8 ? .1 : -.04) * aside;
    }
    const damp = open && rt < 3 ? .982 : .975;
    for (let k = 0; k < N; k++) {
      if (!im[k]) continue;
      const a = k * 3, x = p[a], y = p[a + 1], z = p[a + 2];
      const wz = wind * (1 + 5 * sunk) * (Math.sin(time * 1.1 + x * 1.7 + y * .9) + .6 * Math.sin(time * 2.3 - y * 2.1 + x)) * .55 * dt * dt;
      p[a] += (x - pp[a]) * damp; p[a + 1] += (y - pp[a + 1]) * damp + g; p[a + 2] += (z - pp[a + 2]) * damp + wz;
      pp[a] = x; pp[a + 1] = y; pp[a + 2] = z;
    }
    // the thread wound round the waist
    if (!open) for (let j = AJ - 1; j <= AJ + 1; j++) for (let i = 0; i < NX; i++) {
      const a = id(i, j) * 3, c = ANCHOR * 3, u = (i - AI) / AI, cx = waist.x, bulge = Math.sqrt(1 - u * u * .98);
      p[a] += (cx + u * WAIST - p[a]) * .5;
      p[a + 2] += (.1 * bulge + Math.sin(i * 1.55) * .035 - p[a + 2]) * .5;
      if (j === AJ && i === AI) { waist.x += Math.sin(time * .8) * .0006 - waist.x * .02; waist.y = p[c + 1]; }
    }
    // drawn aside, it falls in pleats like a curtain, so it never drifts over the words
    if (aside > .02) for (let j = 1; j < NY; j++) for (let i = 0; i < NX; i++) {
      const a = id(i, j) * 3;
      p[a] += (ax + (i * dx - W / 2) * .3 - p[a]) * .09 * aside; p[a + 2] += (.03 - .085 * Math.cos(i * Math.PI / 4) - p[a + 2]) * .05 * aside;
    }
    // finger on the silk
    if (touch) for (let k = 0; k < N; k++) {
      if (!im[k]) continue;
      const a = k * 3, ex = p[a] - touch.x, ey = p[a + 1] - touch.y, d2 = ex * ex + ey * ey;
      if (d2 < .16) { const f = Math.exp(-d2 / .035); p[a + 2] += (-.24 - p[a + 2]) * f * .16; p[a] += touch.vx * f * .22; p[a + 1] += touch.vy * f * .22; }
    }
    if (touch) { touch.vx *= .6; touch.vy *= .6; }

    // thread
    const attached = !open;
    if (auto) { auto += dt; grab = { x: r[0] + .03, y: autoY - auto * 1.7, z: .1 }; if (auto > .42) release(); }
    if (open && r[1] < -9) { /* gone */ } else {
      for (let k = 0; k < RN; k++) {
        const a = k * 3, x = r[a], y = r[a + 1], z = r[a + 2];
        r[a] += (x - rp[a]) * .985 + wind * Math.sin(time * 1.6 + k * .35) * .22 * dt * dt * k / RN; r[a + 1] += (y - rp[a + 1]) * .985 + g; r[a + 2] += (z - rp[a + 2]) * .97;
        rp[a] = x; rp[a + 1] = y; rp[a + 2] = z;
      }
      const A = ANCHOR * 3;
      for (let it = 0; it < 14; it++) {
        if (attached) { r[0] = p[A]; r[1] = p[A + 1]; r[2] = p[A + 2] + .06; }
        if (grab) { const a = (RN - 1) * 3; r[a] = grab.x; r[a + 1] = grab.y; r[a + 2] = grab.z; }
        for (let k = 0; k < RN - 1; k++) {
          const a = k * 3, b = a + 3, ex = r[b] - r[a], ey = r[b + 1] - r[a + 1], ez = r[b + 2] - r[a + 2];
          const l = Math.hypot(ex, ey, ez) || 1e-6, f = (l - RL) / l * .5;
          r[a] += ex * f; r[a + 1] += ey * f; r[a + 2] += ez * f; r[b] -= ex * f; r[b + 1] -= ey * f; r[b + 2] -= ez * f;
        }
      }
      if (attached && grab) { // a tight thread tugs the cloth, then gives
        const ex = grab.x - p[A], ey = grab.y - p[A + 1], l = Math.hypot(ex, ey), over = l - RL * (RN - 1);
        if (over > 0) for (let i = -2; i <= 2; i++) {
          const a = id(AI + i, AJ) * 3, f = Math.min(over, .5) * .3 * (1 - Math.abs(i) * .2);
          p[a] += ex / l * f; p[a + 1] += ey / l * f; if (!i) waist.x += ex / l * f * .1;
        }
        if (over > .34) release();
      }
    }

    // keep the weave together
    for (let it = 0; it < iters; it++) for (let c = 0, n = 0; c < CN; c += 4, n++) {
      const ka = CA[n], kb = CB[n], wa = im[ka], wb = im[kb], ws = wa + wb; if (!ws) continue;
      const a = ka * 3, b = kb * 3, ex = p[b] - p[a], ey = p[b + 1] - p[a + 1], ez = p[b + 2] - p[a + 2];
      const rest = C[c + 2] * (sc[ka] + sc[kb]) * .5, l = Math.sqrt(ex * ex + ey * ey + ez * ez) || 1e-6;
      const f = (l - rest) / l * C[c + 3] / ws;
      p[a] += ex * f * wa; p[a + 1] += ey * f * wa; p[a + 2] += ez * f * wa;
      p[b] -= ex * f * wb; p[b + 1] -= ey * f * wb; p[b + 2] -= ez * f * wb;
    }
    for (let k = 0; k < N; k++) if (p[k * 3 + 2] < WALL + .03) p[k * 3 + 2] = WALL + .03;
  }
  let aside = 0, asideX = -.72, away = 0, goneX = -2, sunk = 0; const want = { aside: 0, away: 0 };
  let autoY = 0, iters = 7, cost = 0;                  // slower phones get fewer passes, not a frozen page
  function lineY(x) { return .085 * x * x / (x * x + 1.6) - .025; }   // the washing line sags a little

  /* ----- textures ----- */
  const half = new Uint16Array(N * 4);
  const posTex = new DataTexture(half, NX, NY, RGBAFormat, HalfFloatType);
  posTex.minFilter = posTex.magFilter = LinearFilter;
  function upload() {
    const f = DataUtils.toHalfFloat;
    for (let k = 0; k < N; k++) { half[k * 4] = f(p[k * 3]); half[k * 4 + 1] = f(p[k * 3 + 1]); half[k * 4 + 2] = f(p[k * 3 + 2]); half[k * 4 + 3] = f(since[k]); }
    posTex.needsUpdate = true;
  }
  const TW = 1024, TH = Math.round(TW * H / W), sheets = {};
  function sheet(art) {
    if (sheets[art]) return sheets[art];
    const t = new DataTexture(new Uint8Array(TW * TH * 2), TW, TH, RGFormat);
    t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    sheets[art] = t; print(art); return t;
  }
  const hex = h => new Vector3(...[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));

  const pic = new CanvasTexture(document.createElement("canvas")); pic.flipY = false; pic.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const uni = { uPic: { value: pic }, uPicA: { value: 0 }, uPicB: { value: 0 }, uPos: { value: posTex }, uDots: { value: null }, uDots2: { value: null }, uWave: { value: -1 }, uWet: { value: 0 }, uSpin: { value: 0 }, uEye: { value: new Vector3() }, uDye: { value: hex(STEPS[0].dye) }, uDye2: { value: hex(STEPS[0].dye) } };

  /* ----- cloth mesh ----- */
  const NORMALS = /* glsl */`
    const float E = .011;
    vec3 du = cloth(uv0 + vec2(E,0.)).xyz - cloth(uv0 - vec2(E,0.)).xyz;
    vec3 dv = cloth(uv0 - vec2(0.,E)).xyz - cloth(uv0 + vec2(0.,E)).xyz;`;
  const plane = new PlaneGeometry(1, 1, 88, 118);
  const clothMat = new ShaderMaterial({
    uniforms: uni, side: DoubleSide,
    vertexShader: COMMON + /* glsl */`
      varying vec2 vUv; varying vec3 vP, vT, vB; varying float vS;
      void main(){ vec2 uv0 = vec2(uv.x, 1. - uv.y); vec4 c = cloth(uv0); ${NORMALS}
        vUv = uv0; vP = c.xyz; vS = c.w; vT = du; vB = dv; gl_Position = projectionMatrix * viewMatrix * vec4(c.xyz, 1.); }`,
    fragmentShader: COMMON + SHADE + /* glsl */`
      uniform sampler2D uDots, uDots2, uPic; uniform float uPicA, uPicB, uWave, uWet, uSpin; uniform vec3 uEye, uDye, uDye2; varying vec2 vUv; varying vec3 vP, vT, vB; varying float vS;
      float sel, back;
      vec2 dots(vec2 uv){ vec2 a = mix(texture2D(uDots, uv).rg, texture2D(uDots2, uv).rg, back * uPicA);   // the photos are printed on the front only
        if (uSpin != 0.) { vec2 q = (uv - .5) * vec2(${W}., ${H}); float c = cos(uSpin), s = sin(uSpin); vec2 b = texture2D(uDots, vec2(c*q.x - s*q.y, s*q.x + c*q.y) / vec2(${W}., ${H}) + .5).rg; a = mix(b, a, step(.8, length(q))); }
        return sel > 0. ? mix(a, texture2D(uDots2, uv).rg, sel) : a; }
      void main(){
        float reach = length((vUv - vec2(.5,.5)) * vec2(${W}., ${H})) + noise(vUv*9.)*.12;
        sel = uWave < 0. ? 0. : smoothstep(-.03, .03, uWave - reach);
        back = dot(cross(vT, vB), uEye - vP) < 0. && uWave < 0. ? 1. : 0.;
        float o = opened(vS); vec2 d = dots(vUv);
        vec2 e = vec2(1.6/${TW}., 1.6/${TH}.);
        float gx = dots(vUv + vec2(e.x,0.)).g - dots(vUv - vec2(e.x,0.)).g;
        float gy = dots(vUv - vec2(0.,e.y)).g - dots(vUv + vec2(0.,e.y)).g;
        vec3 T = normalize(vT), B = normalize(vB), N = normalize(cross(vT, vB));
        vec3 V = normalize(uEye - vP); if (dot(N, V) < 0.) N = -N;
        float crease = noise(vUv*vec2(34.,46.)) - .5, crease2 = noise(vUv*vec2(46.,30.) + 9.) - .5;
        float amt = mix(3.6, .85, o);
        N = normalize(N - T*(gx*amt + crease*mix(.75,.10,o)) - B*(gy*amt + crease2*mix(.75,.10,o)));
        vec3 dye = lin(mix(uDye, uDye2, sel)) * (1. - .42*uWet*smoothstep(-.1, 1., vUv.y)), col = silk(N, T, V, vUv, dye);
        float on = mix(uPicA, uPicB, sel) * (1. - back);
        if (on > 0.) {                                         // a photo printed into the silk: same folds, neutral light
          vec2 q = vUv * vec2(${W}., ${H}); float in_ = 0.;
          ${PRINTS.map(([x, y, w, h]) => `{ vec2 a = min(q - vec2(${x.toFixed(3)}, ${y.toFixed(3)}), vec2(${(x + w).toFixed(3)}, ${(y + h).toFixed(3)}) - q); in_ = max(in_, smoothstep(0., .008, min(a.x, a.y))); }`).join("\n          ")}
          vec3 ph = lin(texture2D(uPic, vUv).rgb); float nl = clamp(dot(N, L)*.62 + .38, 0., 1.);
          ph = ph * (.50 + .62*nl) * (.96 + .08*noise(vUv*vec2(60.,520.))) + .035 * pow(max(0., dot(N, normalize(L + V))), 18.);
          col = mix(col, ph, in_ * on);
        }
        col += .10 * uWet * pow(max(0., dot(N, normalize(L + V))), 40.);
        col *= mix(1. - .28*d.g, 1., o);
        float w = max(fwidth(d.r), .02), m = smoothstep(.30 - w, .30 + w, d.r) * o, pin = smoothstep(.80, .97, d.r);
        vec3 white = lin(vec3(.985,.955,.90)) * (.62 + .44*clamp(dot(N,L)*.62+.38,0.,1.));
        col = mix(col, mix(white, dye, pin*.55), m);
        float flash = smoothstep(0.,.05,vS) * (1. - smoothstep(.05,.45,vS));   // the wave catches light as it passes
        col += lin(vec3(1.,.66,.40)) * flash * .16;
        if (uWave >= 0.) col += lin(vec3(1.,.72,.5)) * .22 * exp(-pow((uWave - reach) * 14., 2.));
        gl_FragColor = vec4(srgb(col), 1.);
      }`
  });
  const clothMesh = new Mesh(plane, clothMat);

  /* ----- hard sunlight shadow on the wall ----- */
  const PROJ = `vec3 onWall(vec3 q){ const vec3 L = vec3(-.46,.60,.655); float k=(q.z - (${WALL.toFixed(3)}))/L.z; return vec3(q.xy - L.xy*k*.62, ${WALL.toFixed(3)}); }`;
  const SHADOW = `void main(){ gl_FragColor = vec4(.21,.10,.13,.17); }`;
  const ONCE = { depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: NotEqualStencilFunc, stencilZPass: ReplaceStencilOp }; // overlapping shadows never add up
  const shMat = new ShaderMaterial({ ...ONCE, uniforms: uni, transparent: true, side: DoubleSide,
    vertexShader: COMMON + PROJ + `void main(){ gl_Position = projectionMatrix*viewMatrix*vec4(onWall(cloth(vec2(uv.x,1.-uv.y)).xyz),1.); }`, fragmentShader: SHADOW });
  const shMesh = new Mesh(new PlaneGeometry(1, 1, 44, 60), shMat);

  /* ----- the knots: real little pinches of cloth bound with cotton ----- */
  // two separate pieces (pinched cloth, cotton ring) so the ring can fly off whole
  const turn = list => new LatheGeometry(list.map(a => new Vector2(a[0], a[1])), 7);
  const parts = [turn([[.95, 0], [.62, .22], [.40, .50], [.40, .84], [.60, 1.10], [.42, 1.36], [0, 1.46]]), turn([[.41, .48], [.56, .56], [.56, .78], [.41, .88]])];
  const lathe = new BufferGeometry(), gather = n => parts.flatMap(g => [...g.attributes[n].array]);
  const first = parts[0].attributes.position.count, total = first + parts[1].attributes.position.count;
  lathe.setAttribute("position", new BufferAttribute(new Float32Array(gather("position")), 3));
  lathe.setAttribute("normal", new BufferAttribute(new Float32Array(gather("normal")), 3));
  lathe.setAttribute("aBind", new BufferAttribute(new Float32Array(total).map((_, k) => k >= first ? 1 : 0), 1));
  lathe.setIndex([...parts[0].index.array, ...[...parts[1].index.array].map(k => k + first)]);
  const knotMat = new ShaderMaterial({ uniforms: uni, side: DoubleSide,
    vertexShader: COMMON + /* glsl */`
      attribute vec4 aDot; attribute float aBind; varying vec3 vN, vP; varying float vBind, vY;
      void main(){ vec2 uv0 = aDot.xy; vec4 c = cloth(uv0); ${NORMALS}
        vec3 n = normalize(cross(du, dv)), t = normalize(du), b = cross(n, t);
        float o = opened(c.w), s = aDot.z * mix(1.25, 1., o), age = max(c.w, 0.);
        vec3 q = position, w;
        float flat_ = 1. - o;
        w = c.xyz + (t*q.x + b*q.z)*s*flat_ + n*(q.y*s*flat_);
        if (aBind > .5 && c.w > 0.) {                          // the binding thread springs off and falls
          float a = aDot.w*6.283, z = max(0., 1. - age/1.1);
          w = c.xyz + (t*q.x + b*q.z)*s*(1.+age*2.)*z + n*(q.y*s*z + .02 + age*(.25+.3*aDot.w)) + vec3(cos(a)*.35*age, sin(a)*.2*age - 2.6*age*age, 0.);
        } else if (o >= .999) { w = vec3(0., 0., -99.); }
        vN = normalize(t*normal.x + n*normal.y + b*normal.z); vP = w; vBind = aBind; vY = q.y;
        gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader: SHADE + /* glsl */`
      uniform vec3 uEye, uDye; varying vec3 vN, vP; varying float vBind, vY;
      void main(){ vec3 N = normalize(vN), V = normalize(uEye - vP); if (dot(N,V)<0.) N=-N;
        vec3 dye = lin(uDye); float nl = clamp(dot(N,L)*.6+.4,0.,1.);
        vec3 col = mix(dye*vec3(.45,.16,.28), dye*1.12, nl) * (.72 + .28*smoothstep(0.,.5,vY));
        vec3 cot = lin(vec3(.955,.925,.86)) * (.45 + .62*nl);
        gl_FragColor = vec4(srgb(mix(col, cot, step(.5, vBind))), 1.); }`
  });
  const MAX = 3200, knots = new InstancedMesh(lathe, knotMat, MAX), aDot = new InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
  lathe.setAttribute("aDot", aDot);
  const I = new Matrix4(); for (let k = 0; k < MAX; k++) knots.setMatrixAt(k, I);

  function print(art) {
    const dots = layoutDots(art), t = sheets[art], data = t.image.data, S = TW / W; data.fill(0);
    dots.forEach((d, n) => {
      if (art === "names" && n < MAX) aDot.setXYZW(n, d.x / W, d.y / H, d.r, (n * .618) % 1);
      const cx = d.x * S, cy = d.y * S, R = d.r * S * 1.45, G = d.r * S * 2.9, sq = .82;   // dots are slightly square, like real ones
      for (let y = Math.max(0, Math.floor(cy - G)); y <= Math.min(TH - 1, cy + G); y++)
        for (let x = Math.max(0, Math.floor(cx - G)); x <= Math.min(TW - 1, cx + G); x++) {
          const ax = Math.abs(x + .5 - cx), ay = Math.abs(y + .5 - cy), k = (y * TW + x) * 2;
          const l = Math.hypot(ax, ay), dq = l * sq + Math.max(ax, ay) * (1 - sq) * 1.2;
          const v = 255 * Math.max(0, 1 - dq / R), u = 255 * Math.max(0, 1 - l / G) ** 1.5;
          if (v > data[k]) data[k] = v; if (u > data[k + 1]) data[k + 1] = u;
        }
    });
    if (art === "names") { knots.count = Math.min(MAX, dots.length); aDot.needsUpdate = true; }
    t.needsUpdate = true; return dots.length;
  }

  /* ----- dye bath: rises over the cloth, then drains away ----- */
  const bath = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false,
    uniforms: { uLevel: { value: -9 }, uT: { value: 0 }, uInk: { value: new Vector3() }, uBox: { value: new Vector3() } },
    vertexShader: `uniform vec3 uBox; varying vec2 vP; void main(){ vP = vec2(position.x*uBox.x, position.y*uBox.y + uBox.z); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 0., 1.); }`,
    fragmentShader: SHADE + `uniform float uLevel, uT; uniform vec3 uInk; varying vec2 vP;
      void main(){
        float w = .030*sin(vP.x*3.1 + uT*3.2) + .018*sin(vP.x*7.3 - uT*4.6), back = uLevel + w + .085 + .012*sin(vP.x*5. + uT*2.), y = vP.y, front = uLevel + w;
        float px = fwidth(y), a = smoothstep(back + px, back - px, y); if (a <= 0.) discard;
        float top = smoothstep(front - px, front + px, y), deep = clamp((front - y)*1.1, 0., 1.);
        vec3 c = lin(uInk); vec3 body = c * mix(.92, .55, deep), sur = mix(c, vec3(1.), .16 + .10*noise(vec2(vP.x*7. + uT, y*40.)));
        float al = mix(mix(.80, 1., deep*1.6), .90, top);
        gl_FragColor = vec4(srgb(mix(body, sur, top)), a * clamp(al, 0., 1.)); }` }));
  bath.renderOrder = 10; bath.frustumCulled = false; bath.visible = false; scene.add(bath);

  /* ----- line and thread as soft tubes ----- */
  function tube(n, rad, color, shadow) {
    const SD = 6, geo = new BufferGeometry(), pos = new Float32Array(n * SD * 3), nor = new Float32Array(n * SD * 3), idx = [];
    for (let k = 0; k < n - 1; k++) for (let s = 0; s < SD; s++) { const a = k * SD + s, b = k * SD + (s + 1) % SD; idx.push(a, a + SD, b, b, a + SD, b + SD); }
    geo.setIndex(idx); geo.setAttribute("position", new BufferAttribute(pos, 3)); geo.setAttribute("normal", new BufferAttribute(nor, 3));
    const mat = new ShaderMaterial({ side: DoubleSide,
      vertexShader: `varying vec3 vN; void main(){ vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }`,
      fragmentShader: SHADE + `varying vec3 vN; void main(){ float nl = clamp(dot(normalize(vN),L)*.6+.4,0.,1.); gl_FragColor = vec4(srgb(lin(vec3(${color}))*(.4+.68*nl)),1.); }` });
    const m = new Mesh(geo, mat); m.frustumCulled = false; scene.add(m);
    if (shadow) { const sm = new Mesh(geo, new ShaderMaterial({ ...ONCE, transparent: true, side: DoubleSide, vertexShader: PROJ + `void main(){ gl_Position = projectionMatrix*viewMatrix*vec4(onWall(position),1.); }`, fragmentShader: SHADOW })); sm.frustumCulled = false; sm.renderOrder = -1; scene.add(sm); }
    return (pt, rr) => {
      for (let k = 0; k < n; k++) {
        const a = pt(Math.max(0, k - 1)), b = pt(Math.min(n - 1, k + 1)), c = pt(k), R = rr ? rr(k) : rad;
        let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
        for (let s = 0; s < SD; s++) {
          const h = s / SD * Math.PI * 2, ca = Math.cos(h), sa = Math.sin(h), o = (k * SD + s) * 3;
          nor[o] = -ty * ca; nor[o + 1] = tx * ca; nor[o + 2] = sa;
          pos[o] = c[0] - ty * ca * R; pos[o + 1] = c[1] + tx * ca * R; pos[o + 2] = c[2] + sa * R;
        }
      }
      geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
    };
  }
  const setLine = tube(40, .011, ".80,.76,.68", true);
  setLine(k => { const x = -9 + 18 * k / 39; return [x, lineY(x) + .004, 0]; });
  const setThread = tube(RN, .0085, ".96,.93,.87", true);
  const CO = 84, setCoil = tube(CO, .0095, ".96,.93,.87", false);
  const PATH = [[-.5, 0, .06], [-.46, 0, .19], [.46, 0, .19], [.5, 0, .06], [.3, .2, -.08], [0, .44, .06], [0, .41, .19], [0, -.41, .19], [0, -.44, .06], [0, -.2, -.08]];
  const packPt = k => {
    const s = k / (CO - 1) * (PATH.length - 1), i = Math.min(PATH.length - 2, s | 0), t = s - i, a = PATH[i], b = PATH[i + 1], z = tieUp();
    return [(a[0] + (b[0] - a[0]) * t) * z, PACK_Y + (a[1] + (b[1] - a[1]) * t) * z, a[2] + (b[2] - a[2]) * t];
  };
  const bowPt = k => { const h = k / (RN - 1) * Math.PI * 2, z = tieUp(); return [Math.sin(h) * .15 * z, PACK_Y + (Math.sin(h * 2) * .062 + Math.abs(Math.sin(h)) * .02) * z, .215]; };
  const coilPt = k => {
    const a = k / CO * Math.PI * 8 + Math.PI, t = state === "open" ? Math.min(3, time - relT) : 0, R = (WAIST + .035) * (1 + t * 1.6), y = (k / CO - .5) * .085;
    return [waist.x + Math.sin(a) * R, waist.y + y * (1 + t * 3) + (k % 7 - 3) * .0012 - 3.6 * t * t + t * .3 * Math.sin(k * .2), .03 + Math.cos(a) * R * .85 + t * .2];
  };
  const threadPt = k => [r[k * 3], r[k * 3 + 1], r[k * 3 + 2]];
  const threadR = k => k >= RN - 1 ? .004 : k === RN - 2 ? .03 : k === RN - 3 ? .026 : .0085;  // a knot at the end to hold

  shMesh.renderOrder = -1;
  for (const m of [shMesh, clothMesh, knots]) { m.frustumCulled = false; scene.add(m); }

  /* ----- fit to the screen ----- */
  let vh = 1;
  function fit() {
    const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false);
    cam.aspect = w / h;
    vh = Math.max(W * 1.13 / cam.aspect, (H + .2) / .6);
    cam.position.set(0, vh * .085 - vh / 2, vh / 2 / Math.tan(14 * Math.PI / 180));
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(); uni.uEye.value.copy(cam.position);
    const vw = vh * cam.aspect; asideX = Math.max(-vw / 2 + .3, -1.15); goneX = -vw / 2 - .75;
    document.documentElement.style.setProperty("--col", ((asideX + .47) / vw + .5) * w + "px");
    bath.material.uniforms.uBox.value.set(vw * 1.1, vh * 1.1, cam.position.y);
  }
  addEventListener("resize", () => { fit(); draw(); });

  /* ----- touch ----- */
  const ray = new Raycaster(), flat = new Plane(new Vector3(0, 0, 1), 0), nd = new Vector2(), hit = new Vector3();
  const at = e => { nd.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(nd, cam); return ray.ray.intersectPlane(flat, hit); };
  canvas.addEventListener("pointerdown", e => {
    const h = at(e); if (!h) return; canvas.setPointerCapture(e.pointerId);
    if (state === "tied") {
      let d = 9; for (let k = 3; k < RN; k++) d = Math.min(d, Math.hypot(r[k * 3] - h.x, r[k * 3 + 1] - h.y));
      if (d < .34) { const b = (RN - 1) * 3; grab = { x: r[b], y: r[b + 1], z: .08, ox: r[b] - h.x, oy: r[b + 1] - h.y, moved: 0 }; return; }
    }
    touch = { x: h.x, y: h.y, vx: 0, vy: 0 }; tapAt = [e.clientX, e.clientY, performance.now()];
  });
  canvas.addEventListener("pointermove", e => {
    const h = at(e); if (!h) return;
    if (grab && !auto) { grab.moved += Math.hypot(h.x + grab.ox - grab.x, h.y + grab.oy - grab.y); grab.x = h.x + grab.ox; grab.y = h.y + grab.oy; }
    if (touch) { touch.vx = Math.max(-.08, Math.min(.08, h.x - touch.x)); touch.vy = Math.max(-.08, Math.min(.08, h.y - touch.y)); touch.x = h.x; touch.y = h.y; }
    else if (e.pointerType === "mouse" && state === "tied") {
      let d = 9; for (let k = 3; k < RN; k++) d = Math.min(d, Math.hypot(r[k * 3] - h.x, r[k * 3 + 1] - h.y));
      canvas.style.cursor = d < .34 ? "grab" : "";
    }
  });
  let tapAt = null;
  canvas.addEventListener("pointerup", e => {
    if (state === "open" && step === LAST && tapAt && performance.now() - tapAt[2] < 450 && Math.hypot(e.clientX - tapAt[0], e.clientY - tapAt[1]) < 9) toggleFold();
    tapAt = null;
  });
  const up = () => { if (grab && !auto) { const tap = grab.moved < .04; grab = null; if (tap) pull(); } touch = null; };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  function pull() {                                 // tap or keyboard: the thread pulls itself
    if (state !== "tied" || auto) return;
    if (reduce) { release(); settle(300); return; }
    autoY = r[(RN - 1) * 3 + 1]; auto = 1e-4;
  }
  $("#pull").addEventListener("click", pull);

  /* ----- moving between stops ----- */
  let spin = 0, ringT = 0, cue = false, change = null, shown = STEPS[0];             // change = the bath or wave now under way
  const level = k => { const lo = cam.position.y - vh / 2 - .3; return lo + (.42 - lo) * k; };
  const ease = x => x * x * (3 - 2 * x);
  function setCloth(st) { uni.uDots.value = sheet(st.art); uni.uDye.value.copy(hex(st.dye)); uni.uPicA.value = st.art === "photos" ? 1 : 0; if (st.art === "photos") uni.uDots2.value = sheet("field"); uni.uWave.value = -1; shown = st; }
  function goTo(st) {                              // returns how long until the words may appear, in ms
    want.aside = st.aside ? 1 : 0; want.away = st.away ? 1 : 0; if (step !== LAST) foldTo = 0;
    if (INSTANT) { const moved = aside !== want.aside || away !== want.away; setCloth(st); aside = want.aside; away = want.away; if (foldT) { foldT = 0; p.set(hang); pp.set(p); } settle(moved ? 150 : 1); return 0; }
    if (change) { cue = true; return -1; }
    if (st.art === shown.art && st.dye === shown.dye) { if (st.aside) { cue = true; return -1; } return 500; }
    startChange(st); cue = true; return -1;          // -1: the cloth itself says when the words may appear
  }
  function startChange(st) {
    if (st.dip) { change = { kind: "bath", t: 0, swapped: false }; bath.material.uniforms.uInk.value.copy(hex(st.dye)); bath.visible = true; }
    else { change = { kind: "wave", t: 0, st }; uni.uDots2.value = sheet(st.art); uni.uPicB.value = st.art === "photos" ? 1 : 0; uni.uDye2.value.copy(hex(st.dye)); }
  }
  function direct(dt) {
    uni.uWet.value = Math.max(0, uni.uWet.value - dt * .32);
    if (shown.art === "garba") { spin += dt * .42 * Math.min(1, ringT += dt * .4); uni.uSpin.value = spin; } else { spin = ringT = 0; uni.uSpin.value = 0; }   // the dancers go round
    if (change) {
      change.t += dt;
      if (change.kind === "bath") {
        const u = bath.material.uniforms, UP = .85, DOWN = 1.1; u.uT.value = time;
        u.uLevel.value = level(change.t < UP ? ease(change.t / UP) : 1 - ease(Math.min(1, Math.max(0, change.t - UP - .12) / DOWN)));
        sunk = change.t < UP ? change.t / UP : Math.max(0, 1 - (change.t - UP) / DOWN);
        if (!change.swapped && change.t >= UP) { change.swapped = true; setCloth(STEPS[step]); u.uInk.value.copy(hex(STEPS[step].dye)); uni.uWet.value = 1; }
        if (change.t > UP + DOWN + .12) { bath.visible = false; sunk = 0; change = null; }
      } else {
        uni.uWave.value = change.t * 2.1; if (uni.uWave.value > 2) { setCloth(change.st); change = null; }
      }
      if (!change && (STEPS[step].art !== shown.art || STEPS[step].dye !== shown.dye)) startChange(STEPS[step]);   // the guest scrolled on meanwhile
    }
    if (cue && (!STEPS[step].aside || (aside > .985 && away < .03) || (STEPS[step].away && away > .75)) && (!change || (shown === STEPS[step] && change.t > 1.6) || (change.kind === "wave" && change.st === STEPS[step] && change.t > .5))) { cue = false; words(0); }
    // folding: thirds, then half, then the thread
    const was = foldT, d = foldTo * FOLD_END - foldT; foldT += Math.sign(d) * Math.min(Math.abs(d), dt * (foldTo ? 1 : 1.6));
    if (foldT > 0) {
      if (was === 0) hang.set(p);
      pose(foldT);
    } else if (was > 0) pp.set(p);
    return foldT > 0;
  }

  /* ----- folding the cloth away ----- */
  const PACK_Y = -1.28, FOLD_END = 2.9, hang = new Float32Array(N * 3);
  let foldT = 0, foldTo = 0;
  const part = (t, a, b) => ease(Math.max(0, Math.min(1, (t - a) / (b - a))));
  function tieUp() { return part(foldT, 2.2, 2.85); }
  function pose(t) {
    const b = part(t, 0, .45), f1 = part(t, .25, 1.05) * Math.PI, f2 = part(t, .75, 1.55) * Math.PI, f3 = part(t, 1.4, 2.25) * Math.PI, h = H / 3, z0 = .075;
    const sway = Math.sin(time * 1.1) * .02;
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const a = id(i, j) * 3; let x = i * dx - W / 2, y = H / 2 - j * dy, z = 0;
      if (y < -h / 2) { const d = -h / 2 - y; y = -h / 2 - d * Math.cos(f1); z = d * Math.sin(f1) + .03 * f1 / Math.PI; }
      else if (y > h / 2) { const d = y - h / 2; y = h / 2 + d * Math.cos(f2); z = d * Math.sin(f2) + .06 * f2 / Math.PI; }
      if (x > 0) { const d = x, q = z - z0; x = d * Math.cos(f3) - q * Math.sin(f3); z = z0 + d * Math.sin(f3) + q * Math.cos(f3); if (f3 === 0) z = q + z0; }
      x += .5 * f3 / Math.PI; z += x * sway;
      const Y = y + PACK_Y - .02 * Math.sin(f3);
      p[a] = hang[a] + (x - hang[a]) * b; p[a + 1] = hang[a + 1] + (Y - hang[a + 1]) * b; p[a + 2] = hang[a + 2] + (z - hang[a + 2]) * b;
    }
  }
  function toggleFold() {
    if (state !== "open" || step !== LAST) return;
    foldTo = foldTo ? 0 : 1; renderText();
    if (INSTANT) { hang.set(p); foldT = foldTo * FOLD_END; if (foldT) pose(foldT); else pp.set(p); draw(); }
  }

  /* ----- run ----- */
  function draw() { upload(); if (tieUp() > 0) { setThread(bowPt, () => .012); setCoil(packPt); } else { setThread(threadPt, threadR); setCoil(coilPt); }
    knots.visible = state === "tied" || time - relT < 4; renderer.render(scene, cam); }
  function settle(n) { for (let k = 0; k < n; k++) tick(1 / 60); draw(); }
  let last = 0, acc = 0, slow = 0, frames = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden) { last = now; return; }
    const ms = now - last; last = now; acc += Math.min(ms, 50) / 1000;
    let n = 0; while (acc >= 1 / 60 && n < 3) { const t = performance.now(); tick(1 / 60); cost = cost * .95 + (performance.now() - t) * .05; acc -= 1 / 60; n++; }
    if (frames > 40 && cost > 7 && iters > 4) { iters--; cost = 0; frames = 0; } if (n === 3) acc = 0;
    if (n) draw();
    if (++frames > 30 && ms < 200) { slow = slow * .95 + ms * .05; if (slow > 26 && dpr > 1) { dpr = Math.max(1, dpr - .5); renderer.setPixelRatio(dpr); fit(); slow = 0; frames = 0; } }
  }

  function printPhotos() {
    const c = pic.image; c.width = TW; c.height = TH; drawPrints(c.getContext("2d"), TW / W); pic.dispose(); pic.needsUpdate = true; renderer.initTexture(pic); draw();
  }
  canvas.addEventListener("webglcontextlost", e => e.preventDefault());
  fit(); setCloth(STEPS[0]); const count = knots.count;
  settle(reduce ? 240 : 90);
  if (STILL) { release(); settle(500); } else if (reduce) draw(); else requestAnimationFrame(t => { last = t; loop(t); });
  if (q.has("debug")) window.__b = { settle, release, pull, draw, p, r, count, tick, sheets, toggleFold, fold: () => foldT, info: () => renderer.info.render, still: () => { draw(); } };
  return {
    lineAt: px => { const x = (px / innerWidth - .5) * vh * cam.aspect; return (cam.position.y + vh / 2 - lineY(x)) / vh * innerHeight; },   // where the line is on screen
    goTo, toggleFold, printPhotos, folded: () => foldTo === 1,
    retie() { print("names"); draw(); },
    warm() { // make the other pictures while the guest reads, one at a time
      const todo = ["haldi", "garba", "wedding", "venue", "field", STEPS[LAST].art];
      const next = () => { const a = todo.shift(); if (!a) return; renderer.initTexture(sheet(a)); setTimeout(next, 120); }; setTimeout(next, 400);
    }
  };
}

/* ---------------- page: scrolling picks the stop, the cloth follows ---------------- */
let scene3d = null, wordsT = 0;
const panels = [...document.querySelectorAll(".panel")], root = document.documentElement, stops = document.querySelectorAll(".stop");
function words(delay) {
  clearTimeout(wordsT); panels.forEach(p => p.classList.remove("on"));
  const show = () => panels[step].classList.add("on"); if (delay < 0) return; delay ? wordsT = setTimeout(show, delay) : show();
}
function goStep(n) {
  if (n === step) return; step = n;
  let wait = 0; if (scene3d) wait = scene3d.goTo(STEPS[n]); else drawFlat();
  renderText(); if (n === GAL) startGallery(); words(wait);
}
function opened3D() {                              // the cloth is open: words appear and the page can scroll
  root.classList.add("go"); words(0); scene3d?.warm();
  const s = +q.get("step"); if (STILL && s > 0 && s <= LAST) { goStep(s); if (q.has("fold")) scene3d?.toggleFold(); }
}
const pageH = () => stops[1].offsetTop - stops[0].offsetTop || innerHeight;
addEventListener("scroll", () => { if (root.classList.contains("go") && !STILL) goStep(Math.max(0, Math.min(LAST, Math.round(scrollY / pageH())))); }, { passive: true });
history.scrollRestoration = "manual"; scrollTo(0, 0);
$("#more").addEventListener("click", () => scrollTo({ top: pageH(), behavior: reduce ? "auto" : "smooth" }));
$("#fold").addEventListener("click", () => scene3d?.toggleFold());

/* ---------------- photos on the line ---------------- */
const rack = $("#rack"), view = $("#view"), hangs = [];
function swatch(art, dye) {                        // a small dyed cloth, until the real photo is added
  const c = document.createElement("canvas"), s = 300; c.width = W * s; c.height = H * s; c.className = "pic";
  const g = c.getContext("2d"); g.fillStyle = dye; g.fillRect(0, 0, c.width, c.height);
  const f = g.createLinearGradient(0, 0, c.width, c.height * .12);                          // soft folds
  [[0, .10], [.14, -.07], [.3, .12], [.46, -.08], [.63, .09], [.8, -.07], [1, .13]].forEach(([x, a]) => f.addColorStop(x, a > 0 ? `rgba(30,5,20,${a * 1.5})` : `rgba(255,225,200,${-a * 1.6})`));
  g.fillStyle = f; g.fillRect(0, 0, c.width, c.height);
  for (const d of layoutDots(art)) {
    g.fillStyle = "rgba(40,8,20,.2)"; g.beginPath(); g.arc(d.x * s + 1.6, d.y * s + 2, d.r * s * 1.12, 0, 7); g.fill();
    g.fillStyle = "#F9F4EA"; g.beginPath(); g.arc(d.x * s, d.y * s, d.r * s * .96, 0, 7); g.fill();
  }
  return c;
}
CONFIG.photos.forEach((ph, i) => {
  const h = document.createElement("figure"), b = document.createElement("button"), cap = document.createElement("figcaption");
  let pic; if (PHOTOS[i]) { pic = new Image(); pic.src = PHOTOS[i]; pic.className = "pic"; pic.alt = ""; pic.decoding = "async"; pic.draggable = false; } else pic = swatch(ph.art, ph.dye);
  h.className = "hang"; h.style.setProperty("--d", ([0, 60, 130, 210][i] ?? 300) + "ms");
  b.type = "button"; b.append(pic); h.append(b, cap); rack.append(h); hangs.push({ h, b, pic, a: 0, v: 0 });
  b.addEventListener("click", () => { if (!dragged) enlarge(i); });
});
let lastX = 0, gust = 0, swayOn = false;
function hangAll(t) {                              // keep every peg on the line, and let the photos swing as they travel
  const box = rack.scrollLeft; gust = gust * .8 + (box - lastX) * .2; lastX = box;
  hangs.forEach((o, i) => {
    const cx = o.h.offsetLeft + o.h.offsetWidth / 2 - box, y = scene3d ? scene3d.lineAt(Math.max(-200, Math.min(innerWidth + 200, cx))) : innerHeight * .075;
    if (!INSTANT) { o.v += (-o.a * .035 - o.v * .085) + Math.max(-1.6, Math.min(1.6, gust * .045)) * .16; o.a += o.v; }
    o.h.style.transform = `translateY(${y.toFixed(1)}px)`;
    const idle = INSTANT ? 0 : Math.sin(t / 1150 + i * 1.9) * .45;
    o.b.style.transform = `rotate(${(o.a + idle).toFixed(2)}deg) rotateX(${(INSTANT ? 0 : Math.sin(t / 1500 + i) * 1.6 - Math.abs(o.a) * .8).toFixed(2)}deg)`;
  });
}
function sway(t) { if (step !== GAL || document.hidden) { swayOn = false; return; } hangAll(t); requestAnimationFrame(sway); }
function startGallery() { lastX = rack.scrollLeft; hangAll(0); if (!INSTANT && !swayOn) { swayOn = true; requestAnimationFrame(sway); } }
addEventListener("resize", () => { if (step === GAL) hangAll(0); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && step === GAL) startGallery(); });
if (INSTANT) rack.addEventListener("scroll", () => hangAll(0), { passive: true });
// a mouse can pull the line too; fingers use the phone's own scrolling
let pull0 = null, dragged = false;
rack.addEventListener("pointerdown", e => { dragged = false; if (e.pointerType === "mouse" && e.button === 0) pull0 = [e.clientX, rack.scrollLeft]; });
addEventListener("pointermove", e => { if (!pull0) return; const d = e.clientX - pull0[0]; if (Math.abs(d) > 5) { dragged = true; rack.classList.add("drag"); } if (dragged) rack.scrollLeft = pull0[1] - d; });
addEventListener("pointerup", () => { pull0 = null; rack.classList.remove("drag"); });
// tapping unpegs a photo and brings it close
let from = null;
const flight = () => { const a = from.getBoundingClientRect(), b = view.querySelector(".pic").getBoundingClientRect(); return `translate(${a.x + a.width / 2 - b.x - b.width / 2}px,${a.y + a.height / 2 - b.y - b.height / 2}px) scale(${a.width / b.width})`; };
function enlarge(i) {
  const src = hangs[i].pic; let big;
  if (src.tagName === "CANVAS") { big = src.cloneNode(); big.getContext("2d").drawImage(src, 0, 0); } else { big = src.cloneNode(); big.alt = CONFIG.text[lang].captions[i] || ""; }
  view.querySelector(".big").replaceChildren(big); view.querySelector("p").textContent = CONFIG.text[lang].captions[i] || "";
  view.setAttribute("aria-label", CONFIG.text[lang].captions[i] || ""); from = src; view.showModal(); view.offsetWidth; view.classList.add("in"); src.style.visibility = "hidden";
  if (!INSTANT) big.animate([{ transform: flight() }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.32,.72,0,1)" });
}
let closing = false;
function putBack() {
  if (!view.open || closing) return; const done = () => view.close();
  if (INSTANT) return done(); closing = true; view.classList.remove("in");
  view.querySelector(".pic").animate([{ transform: "none" }, { transform: flight() }], { duration: 260, easing: "cubic-bezier(.23,1,.32,1)", fill: "forwards" }).finished.then(done, done);
}
view.addEventListener("close", () => { closing = false; view.classList.remove("in"); from.style.visibility = ""; from.closest("button").focus({ preventScroll: true }); });   // however it was closed
view.addEventListener("cancel", e => { e.preventDefault(); putBack(); });
view.addEventListener("click", putBack);
view.addEventListener("wheel", e => e.preventDefault(), { passive: false });

/* ---------------- go ---------------- */
renderText();
if (STILL) root.classList.add("still");
const loadFont = () => { const t = CONFIG.text[lang]; return Promise.race([document.fonts.load(`${t.dotWeight} 80px ${t.dotFont}`, t.first + t.second + t.amp), new Promise(r => setTimeout(r, 2500))]).catch(() => {}); };
document.querySelectorAll("#langs button").forEach(b => b.addEventListener("click", async () => {
  lang = b.dataset.lang; renderText(); await loadFont(); scene3d ? scene3d.retie() : drawFlat();
}));
loadFont().then(() => {
  try { if (q.has("flat")) throw new Error("flat"); scene3d = start3D(); }
  catch (err) {
    console.warn("3D cloth not available:", err.message);
    const c = $("#stage"), n = c.cloneNode(); c.replaceWith(n);   // a canvas can't switch from WebGL to 2D
    drawFlat(); addEventListener("resize", drawFlat); document.body.classList.add("open"); $("#fold").hidden = true; opened3D();
  }
  if (printed) loadPrints().then(() => { scene3d ? scene3d.printPhotos() : drawFlat(); }).catch(() => {});
  document.body.classList.add("ready");
});
