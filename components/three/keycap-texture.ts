import * as THREE from "three";
import type { KeyDef, KeyGlyph } from "@/lib/content/stack";
import { TECH_ICONS } from "@/lib/tech-icons";
import { MARK_CENTER, MARK_PATH, MARK_VIEWBOX } from "@/lib/gmp-mark";

/** Pixels per key unit on the legend textures. */
const PX = 256;

type Fonts = { sans: string; mono: string };

/** Font stacks resolved from the CSS variables next/font defines. */
export function resolveFonts(): Fonts {
  const style = getComputedStyle(document.documentElement);
  return {
    sans: style.getPropertyValue("--font-geist-sans").trim() || "system-ui, sans-serif",
    mono: style.getPropertyValue("--font-geist-mono").trim() || "ui-monospace, monospace",
  };
}

function drawGlyph(ctx: CanvasRenderingContext2D, glyph: KeyGlyph, cx: number, cy: number, size: number, fonts: Fonts) {
  ctx.save();
  ctx.strokeStyle = "#fff";
  ctx.fillStyle = "#fff";
  ctx.lineWidth = size * 0.075;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const s = size / 2;

  if (glyph === "microservices") {
    // Three nodes wired together.
    const nodes: [number, number][] = [
      [cx, cy - s * 0.62],
      [cx - s * 0.7, cy + s * 0.5],
      [cx + s * 0.7, cy + s * 0.5],
    ];
    ctx.beginPath();
    ctx.moveTo(...nodes[0]);
    ctx.lineTo(...nodes[1]);
    ctx.moveTo(...nodes[0]);
    ctx.lineTo(...nodes[2]);
    ctx.moveTo(...nodes[1]);
    ctx.lineTo(...nodes[2]);
    ctx.stroke();
    const box = s * 0.42;
    for (const [x, y] of nodes) {
      ctx.beginPath();
      ctx.roundRect(x - box / 2, y - box / 2, box, box, box * 0.25);
      ctx.fill();
    }
  } else if (glyph === "webhooks") {
    // A curved arrow looping between two endpoints.
    ctx.beginPath();
    ctx.arc(cx - s * 0.55, cy + s * 0.45, s * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.55, cy + s * 0.3);
    ctx.bezierCurveTo(cx - s * 0.6, cy - s * 0.75, cx + s * 0.6, cy - s * 0.75, cx + s * 0.55, cy + s * 0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + s * 0.25, cy + s * 0.02);
    ctx.lineTo(cx + s * 0.55, cy + s * 0.32);
    ctx.lineTo(cx + s * 0.82, cy + s * 0.0);
    ctx.stroke();
  } else if (glyph === "sparkle") {
    const star = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
    };
    star(cx - s * 0.12, cy + s * 0.08, s * 0.78);
    star(cx + s * 0.62, cy - s * 0.55, s * 0.3);
  } else if (glyph === "braces") {
    ctx.font = `500 ${size * 0.9}px ${fonts.mono}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("{ }", cx, cy + size * 0.04);
  }
  ctx.restore();
}

function drawGmp(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) {
  const [vx, vy, vw, vh] = MARK_VIEWBOX.split(" ").map(Number);
  const scale = size / Math.max(vw, vh);
  const path = new Path2D(MARK_PATH);
  ctx.save();
  ctx.translate(cx - (vw * scale) / 2 - vx * scale, cy - (vh * scale) / 2 - vy * scale);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#fff";
  ctx.fill(path);
  ctx.translate(MARK_CENTER.x, MARK_CENTER.y);
  ctx.rotate(Math.PI);
  ctx.translate(-MARK_CENTER.x, -MARK_CENTER.y);
  ctx.globalAlpha = 0.55;
  ctx.fill(path);
  ctx.restore();
}

/**
 * White-on-transparent legend for the top face of a keycap. The material tints
 * it, so one texture serves the idle, hover and brand-colour states.
 */
export function createLegendTexture(key: KeyDef, topWidth: number, topDepth: number, fonts: Fonts) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(topWidth * PX);
  canvas.height = Math.round(topDepth * PX);
  const ctx = canvas.getContext("2d")!;
  const w = canvas.width;
  const h = canvas.height;
  const hasShort = Boolean(key.short) && key.short !== key.text && key.width <= 1.25;
  const cx = w / 2;
  const cy = hasShort ? h * 0.4 : h / 2;
  const iconSize = h * (hasShort ? 0.46 : 0.52);

  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (key.icon === "gmp") {
    drawGmp(ctx, cx, cy, iconSize * 1.05);
  } else if (key.icon) {
    const icon = TECH_ICONS[key.icon];
    const scale = iconSize / 24;
    const offsetX = key.width > 2 && key.short ? -w * 0.14 : 0;
    ctx.save();
    ctx.translate(cx + offsetX - iconSize / 2, cy - iconSize / 2);
    ctx.scale(scale, scale);
    ctx.fill(new Path2D(icon.path));
    ctx.restore();
    // Wide keys (space bar): name next to the icon.
    if (key.width > 2 && key.short) {
      ctx.font = `500 ${h * 0.25}px ${fonts.sans}`;
      ctx.textAlign = "left";
      ctx.fillText(key.short, cx + offsetX + iconSize * 0.75, cy + h * 0.01);
      ctx.textAlign = "center";
    }
  } else if (key.glyph) {
    drawGlyph(ctx, key.glyph, cx, cy, iconSize, fonts);
  } else if (key.text) {
    const modifier = !key.info; // tab, shift, ctrl…
    if (modifier || key.width > 1.5) {
      ctx.font = `400 ${h * 0.17}px ${fonts.mono}`;
      ctx.globalAlpha = 0.75;
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillText(key.text, h * 0.14, h - h * 0.12);
      ctx.globalAlpha = 1;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
    } else {
      ctx.font = `600 ${h * (key.text.length > 2 ? 0.27 : 0.36)}px ${fonts.sans}`;
      ctx.fillText(key.text, cx, cy + h * 0.02);
    }
  }

  if (hasShort) {
    ctx.font = `500 ${h * 0.135}px ${fonts.mono}`;
    ctx.globalAlpha = 0.7;
    ctx.fillText(key.short!, cx, h * 0.82);
    ctx.globalAlpha = 1;
  }

  if (key.legend && key.legend.length === 1) {
    ctx.font = `400 ${h * 0.11}px ${fonts.mono}`;
    ctx.globalAlpha = 0.45;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(key.legend, h * 0.1, h * 0.09);
    ctx.globalAlpha = 1;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}
