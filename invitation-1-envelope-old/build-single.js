// Optional: builds invitation-single.html with every image (and music) embedded as base64,
// so the invitation can be shared as ONE file (WhatsApp, email, Drive).
// Usage (from this folder):  node build-single.js
const fs = require("fs");
const path = require("path");

const root = __dirname;
const SLOTS = ["01-envelope-scene", "02-hero-feet", "03-blessings-paper", "04-kolam-ritual",
  "05-mandap-sunset", "06-celebrations-paper", "07-venue-lawns"];
const EXT = { ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".jpeg": "image/jpeg" };

const embed = {};
for (const slot of SLOTS) {
  for (const ext of Object.keys(EXT)) {
    const file = path.join(root, "images", slot + ext);
    if (fs.existsSync(file)) {
      embed["images/" + slot] = `data:${EXT[ext]};base64,` + fs.readFileSync(file).toString("base64");
      console.log("embedded", "images/" + slot + ext);
      break;
    }
  }
}
const music = path.join(root, "audio", "music.mp3");
if (fs.existsSync(music)) {
  embed["audio/music.mp3"] = "data:audio/mpeg;base64," + fs.readFileSync(music).toString("base64");
  console.log("embedded audio/music.mp3");
}

let html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const tag = `<script>window.__EMBED=${JSON.stringify(embed)};</script>\n`;
const at = html.indexOf("<script>");
html = html.slice(0, at) + tag + html.slice(at);

const out = path.join(root, "invitation-single.html");
fs.writeFileSync(out, html);
console.log(`wrote ${path.basename(out)} (${(fs.statSync(out).size / 1048576).toFixed(2)} MB)`);
