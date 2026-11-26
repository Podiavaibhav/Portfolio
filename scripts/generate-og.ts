import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M 64 0 L 0 0 0 64" fill="none" stroke="#edeef0" stroke-opacity="0.026" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#0a0b0d"/>
  <rect width="1200" height="630" fill="url(#grid)"/>

  <rect x="118" y="226" width="820" height="150" fill="none" stroke="#ff5c7a" stroke-width="2"/>
  <rect x="110" y="204" width="150" height="22" fill="#0a0b0d"/>
  <text x="118" y="220" fill="#ff5c7a" font-family="Menlo, monospace" font-size="15">headline 0.58</text>

  <rect x="64" y="392" width="560" height="64" fill="none" stroke="#6bd6ff" stroke-width="2"/>
  <rect x="64" y="368" width="112" height="22" fill="#0a0b0d"/>
  <text x="66" y="384" fill="#6bd6ff" font-family="Menlo, monospace" font-size="15">role 0.95</text>

  <rect x="64" y="196" width="960" height="150" fill="none" stroke="#c8ff3e" stroke-width="2"/>
  <rect x="64" y="170" width="112" height="22" fill="#0a0b0d"/>
  <text x="66" y="186" fill="#c8ff3e" font-family="Menlo, monospace" font-size="15">name 0.97</text>

  <text x="64" y="306" fill="#edeef0" font-family="Helvetica, Arial, sans-serif" font-size="82" font-weight="bold" letter-spacing="-2">Vaibhav Deep Singh</text>
  <text x="64" y="434" fill="#c8ff3e" font-family="Menlo, monospace" font-size="23">AI/ML  /  Computer Vision  /  Data</text>
</svg>`;

const output = join(process.cwd(), "public", "og.png");
await mkdir(join(process.cwd(), "public"), { recursive: true });
await sharp(Buffer.from(svg)).png().toFile(output);
process.stdout.write(`Wrote ${output}\n`);
