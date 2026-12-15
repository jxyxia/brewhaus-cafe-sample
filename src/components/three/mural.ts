import { INK } from "./toon";

const C = { mural: "#F6CE3B", brick: "#E5432F", sky: "#4BA3E3" };

/** Umbrellas painted on the mural, in the 512×224 design grid: [x, y, radius, colour]. */
export const MURAL_UMBRELLAS: [number, number, number, string][] = [
  [214, 150, 44, C.brick],
  [330, 142, 40, C.sky],
  [442, 156, 34, C.brick],
];

/**
 * Draws the café's mural (a yellow café street with red and blue umbrellas, after the real wall)
 * on a canvas that is 512×224 × `scale`. `glow` adds the pendant-lamp glow seen from the street.
 */
export function drawMural(ctx: CanvasRenderingContext2D, scale: number, glow: boolean) {
  ctx.save();
  ctx.scale(scale, scale);
  ctx.fillStyle = "#FFF6E2";
  ctx.fillRect(0, 0, 512, 224);
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK;
  ctx.lineJoin = "round";

  ctx.fillStyle = C.mural;
  ctx.fillRect(26, 24, 150, 176);
  ctx.strokeRect(26, 24, 150, 176);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(176, 52, 130, 148);
  ctx.strokeRect(176, 52, 130, 148);
  ctx.fillRect(306, 34, 120, 166);
  ctx.strokeRect(306, 34, 120, 166);
  ctx.lineWidth = 2;
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      ctx.strokeRect(42 + c * 44, 40 + r * 40, 26, 26);
      if (c < 2) ctx.strokeRect(196 + c * 56, 68 + r * 36, 30, 22);
      if (c < 2) ctx.strokeRect(326 + c * 50, 52 + r * 38, 28, 24);
    }

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(48, 150, 100, 34);
  ctx.strokeRect(48, 150, 100, 34);
  ctx.fillStyle = INK;
  ctx.font = "italic 700 26px Caveat, cursive";
  ctx.textAlign = "center";
  ctx.fillText("Café", 98, 176);

  // a black cat sitting by the first building, as on the real wall
  ctx.beginPath();
  ctx.ellipse(14, 196, 9, 12, 0, 0, Math.PI * 2);
  ctx.arc(14, 180, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(9, 177);
  ctx.lineTo(10, 170);
  ctx.lineTo(13, 175);
  ctx.moveTo(15, 175);
  ctx.lineTo(18, 170);
  ctx.lineTo(19, 177);
  ctx.fill();

  MURAL_UMBRELLAS.forEach(([x, y, r, fill]) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, 214);
    ctx.stroke();
  });

  ctx.fillStyle = "rgba(240,226,200,0.9)";
  ctx.fillRect(0, 204, 512, 20);
  if (glow)
    [123, 389].forEach((x) => {
      const g = ctx.createRadialGradient(x, 60, 4, x, 60, 110);
      g.addColorStop(0, "rgba(255,196,110,0.65)");
      g.addColorStop(1, "rgba(255,196,110,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 224);
    });
  ctx.restore();
}
