#!/usr/bin/env node
// Genera una imagen con la API de Google (Gemini / Nano Banana).
// Uso: node scripts/nano.mjs "prompt" salida.png [--ref imagen.png] [--ar 4:5] [--size 1K|2K|4K]
// Lee GEMINI_API_KEY (y opcional GEMINI_IMAGE_MODEL) del entorno o de .env
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

// Node no usa HTTPS_PROXY por defecto; sin el proxy no se inyecta la clave.
if ((process.env.HTTPS_PROXY || process.env.https_proxy) && !process.env.NODE_USE_ENV_PROXY) {
  const r = spawnSync(process.execPath, process.argv.slice(1), { stdio: "inherit", env: { ...process.env, NODE_USE_ENV_PROXY: "1" } });
  process.exit(r.status ?? 1);
}

if (fs.existsSync(".env")) {
  for (const l of fs.readFileSync(".env", "utf8").split("\n")) {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
// Sin clave local: el proxy del entorno inyecta X-Goog-Api-Key (Network secret).
const KEY = process.env.GEMINI_API_KEY || "proxy-injected";
const MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-3-pro-image";
const [prompt, out = "out.png", ...rest] = process.argv.slice(2);
if (!prompt) { console.error('Uso: node scripts/nano.mjs "prompt" salida.png [--ref img.png]'); process.exit(1); }

const parts = [{ text: prompt }];
for (let ri = rest.indexOf("--ref"); ri >= 0; ri = rest.indexOf("--ref", ri + 1)) {
  const f = rest[ri + 1];
  const mime = f.endsWith(".jpg") || f.endsWith(".jpeg") ? "image/jpeg" : f.endsWith(".webp") ? "image/webp" : "image/png";
  parts.push({ inline_data: { mime_type: mime, data: fs.readFileSync(f).toString("base64") } });
}
const opt = (f) => { const i = rest.indexOf(f); return i >= 0 ? rest[i + 1] : undefined; };
const imageConfig = {};
if (opt("--ar")) imageConfig.aspectRatio = opt("--ar");
if (opt("--size")) imageConfig.imageSize = opt("--size");
const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
  body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ["IMAGE"], ...(Object.keys(imageConfig).length && { imageConfig }) } }),
});
const j = await r.json();
if (!r.ok) { console.error(JSON.stringify(j, null, 2)); process.exit(1); }
const img = j.candidates?.[0]?.content?.parts?.find(p => p.inlineData || p.inline_data);
if (!img) { console.error("Sin imagen en la respuesta:", JSON.stringify(j).slice(0, 500)); process.exit(1); }
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
fs.writeFileSync(out, Buffer.from((img.inlineData || img.inline_data).data, "base64"));
console.log(`OK → ${out} (${MODEL})`);
