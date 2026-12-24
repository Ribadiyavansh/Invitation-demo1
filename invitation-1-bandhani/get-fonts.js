// node get-fonts.js  → downloads the web fonts once into src/fonts.css (all are open-licence, OFL)
const fs = require("fs"), path = require("path");
const url = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400..700&family=Hind+Vadodara:wght@400;600&family=Khand:wght@700&family=Kumar+One&family=Noto+Sans+Devanagari:wght@400..600&display=swap";
const want = { "Bricolage Grotesque": ["latin"], "Hind Vadodara": ["gujarati", "latin"], "Khand": ["devanagari"], "Kumar One": ["gujarati"], "Noto Sans Devanagari": ["devanagari"] };
(async () => {
  const css = await (await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36" } })).text();
  let out = "";
  for (const m of css.matchAll(/\/\* ([\w-]+) \*\/\s*(@font-face \{[^}]+\})/g)) {
    const fam = m[2].match(/font-family: '([^']+)'/)[1]; if (!want[fam]?.includes(m[1])) continue;
    const src = m[2].match(/url\(([^)]+)\)/)[1], buf = Buffer.from(await (await fetch(src)).arrayBuffer());
    console.log(fam, m[1], (buf.length / 1024).toFixed(0) + " KB");
    out += m[2].replace(src, "data:font/woff2;base64," + buf.toString("base64")).replace(/\s+/g, " ") + "\n";
  }
  fs.writeFileSync(path.join(__dirname, "src/fonts.css"), out); console.log("total", (out.length / 1024).toFixed(0), "KB");
})();
