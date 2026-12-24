// node build-single.js  → index.html and invitation-single.html (same page, Three.js included, no other files needed)
const fs = require("fs"), path = require("path"), esbuild = require("esbuild");
const root = __dirname;
const pics = [];   // images/photos/1.webp ... made by make-photos.py
for (let i = 1; i <= 12; i++) { const p = path.join(root, "images/photos", i + ".webp"); pics.push(fs.existsSync(p) ? "data:image/webp;base64," + fs.readFileSync(p).toString("base64") : ""); }
const js = esbuild.buildSync({ entryPoints: [path.join(root, "src/main.js")], bundle: true, define: { PHOTOS: JSON.stringify(pics) }, minify: true, format: "iife", target: "es2020", write: false, legalComments: "none" })
  .outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const page = fs.readFileSync(path.join(root, "src/page.html"), "utf8");
const fonts = fs.readFileSync(path.join(root, "src/fonts.css"), "utf8");
const out = page.replace("/*FONTS*/", () => fonts).replace("<!--SCRIPT-->", () => `<!-- includes three.js (MIT licence, threejs.org) -->\n<script>${js}</script>`);
// written here and in the main folder, where this is the live design 1
for (const dir of [root, path.join(root, "..")]) for (const f of ["index.html", "invitation-single.html"]) fs.writeFileSync(path.join(dir, f), out);
console.log(`wrote index.html and invitation-single.html (${(out.length / 1024).toFixed(0)} KB)`);
