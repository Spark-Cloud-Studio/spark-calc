import sharp from "sharp";
import { readFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const ASSETS = join(ROOT, "assets");

const BG_COLOR = { r: 26, g: 26, b: 46, alpha: 1 }; // #1a1a2e

const svgRaw = readFileSync(join(ASSETS, "spark-icon.svg"), "utf-8");

// Remove the tiny width/height and CSS class so it renders at the viewBox size
const svgClean = svgRaw
  .replace(/width="32"/, "")
  .replace(/height="32"/, "")
  .replace(/class="[^"]*"/, "");

async function generateIcon(svg, size, bgColor, outputName) {
  const svgSized = svg.replace(
    "<svg",
    `<svg width="${size}" height="${size}"`
  );
  const svgBuffer = Buffer.from(svgSized);

  const logoRendered = await sharp(svgBuffer, { density: 300 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const bg = bgColor
    ? { r: bgColor.r, g: bgColor.g, b: bgColor.b, alpha: 1 }
    : { r: 0, g: 0, b: 0, alpha: 0 };

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: bg,
    },
  })
    .composite([{ input: logoRendered, gravity: "centre" }])
    .png()
    .toFile(join(ASSETS, outputName));

  console.log(`Generated ${outputName} (${size}x${size})`);
}

async function generateAdaptiveIcon(svg, size, padding) {
  const logoSize = Math.round(size * (1 - padding * 2));
  const svgSized = svg.replace(
    "<svg",
    `<svg width="${logoSize}" height="${logoSize}"`
  );
  const svgBuffer = Buffer.from(svgSized);

  const logoRendered = await sharp(svgBuffer, { density: 300 })
    .resize(logoSize, logoSize, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: logoRendered, gravity: "centre" }])
    .png()
    .toFile(join(ASSETS, "adaptive-icon.png"));

  console.log(`Generated adaptive-icon.png (${size}x${size}, ${padding * 100}% padding)`);
}

async function main() {
  mkdirSync(ASSETS, { recursive: true });

  // icon.png - 1024x1024, solid dark background
  await generateIcon(svgClean, 1024, BG_COLOR, "icon.png");

  // adaptive-icon.png - 1024x1024, transparent bg, 30% padding for safe zone
  await generateAdaptiveIcon(svgClean, 1024, 0.3);

  // splash-icon.png - 512x512, transparent background
  await generateIcon(svgClean, 512, null, "splash-icon.png");

  // favicon.png - 48x48, solid dark background
  await generateIcon(svgClean, 48, BG_COLOR, "favicon.png");

  console.log("\nAll assets generated successfully!");
}

main().catch((err) => {
  console.error("Error generating assets:", err);
  process.exit(1);
});
