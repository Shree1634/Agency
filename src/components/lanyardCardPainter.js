/**
 * Procedural 2D canvas painter for the 3D Stick.dev Lanyard card faces.
 * Coordinates assume portrait 1024 x 1440 dimensions matching Lanyard card UVs,
 * leaving y = 0..175 clear for the beveled hardware slot cutout.
 */

function roundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawStudioSwatches(ctx, centerX, y) {
  const swatches = [
    { w: 56, color: '#477BDB' },
    { w: 36, color: '#F07868' },
    { w: 28, color: '#F2B84B' },
    { w: 22, color: '#79BFA6' },
  ];
  const gap = 14;
  const totalW = swatches.reduce((acc, s) => acc + s.w, 0) + gap * (swatches.length - 1);
  let cursor = centerX - totalW / 2;

  for (const sw of swatches) {
    ctx.fillStyle = sw.color;
    roundedRectPath(ctx, cursor, y, sw.w, 12, 4);
    ctx.fill();
    cursor += sw.w + gap;
  }
}

function drawWordmark(ctx, centerX, baselineY, fontSize = 152) {
  ctx.save();
  ctx.font = `800 ${fontSize}px Inter, system-ui, -apple-system, sans-serif`;
  ctx.textBaseline = 'alphabetic';

  const leftPart = 'Stick';
  const rightPart = '.dev';
  const leftW = ctx.measureText(leftPart).width;
  const rightW = ctx.measureText(rightPart).width;
  const totalW = leftW + rightW;
  const startX = centerX - totalW / 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(leftPart, startX, baselineY);

  ctx.fillStyle = '#6FA3FF';
  ctx.fillText(rightPart, startX + leftW, baselineY);
  ctx.restore();
}

function drawCardShell(ctx, width, height) {
  // Deep charcoal card chassis matching Stick.dev palette (no purple)
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#1B2430');
  bg.addColorStop(0.55, '#141B25');
  bg.addColorStop(1, '#0F151D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Crisp hairline architectural blueprint grid subtly recessed into card
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
  ctx.lineWidth = 2;
  for (let gx = 64; gx < width; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, height);
    ctx.stroke();
  }
  for (let gy = 64; gy < height; gy += 64) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(width, gy);
    ctx.stroke();
  }
  ctx.restore();

  // Inner chamfered perimeter rule
  ctx.save();
  ctx.strokeStyle = 'rgba(111, 163, 255, 0.24)';
  ctx.lineWidth = 3;
  roundedRectPath(ctx, 36, 36, width - 72, height - 72, 40);
  ctx.stroke();
  ctx.restore();
}

function drawFallbackVectorMascot(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Soft pedestal halo behind mascot silhouette
  ctx.fillStyle = 'rgba(71, 123, 219, 0.14)';
  ctx.beginPath();
  ctx.arc(0, 0, 140, 0, Math.PI * 2);
  ctx.fill();

  // Mascot head
  ctx.fillStyle = '#243140';
  ctx.strokeStyle = '#6FA3FF';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(0, -56, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Expressive glowing mint eyes
  ctx.fillStyle = '#79BFA6';
  ctx.beginPath();
  ctx.ellipse(-22, -58, 12, 14, 0, 0, Math.PI * 2);
  ctx.ellipse(22, -58, 12, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Shoulders & torso
  ctx.fillStyle = '#243140';
  ctx.beginPath();
  ctx.moveTo(-70, 112);
  ctx.quadraticCurveTo(-70, 26, 0, 26);
  ctx.quadraticCurveTo(70, 26, 70, 112);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export function paintStickDevCardFront(canvas, mascotImage) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = 1024;
  const h = 1440;
  ctx.save();
  ctx.scale(canvas.width / w, canvas.height / h);

  drawCardShell(ctx, w, h);

  // Keep collar zone clean & uncluttered below top lanyard slot hole
  // Primary visual frame showcasing official Stick.dev mascot artwork
  const frameX = 96;
  const frameY = 216;
  const frameW = w - frameX * 2; // 832
  const frameH = 606;

  ctx.save();
  // Soft depth backdrop beneath mascot showcase frame
  ctx.fillStyle = '#222E3D';
  roundedRectPath(ctx, frameX, frameY, frameW, frameH, 32);
  ctx.fill();

  roundedRectPath(ctx, frameX, frameY, frameW, frameH, 32);
  ctx.clip();

  if (mascotImage && mascotImage.width > 0 && mascotImage.height > 0) {
    // Draw mascot hero cropped gently closer on the character while filling 848x590 cleanly
    const scale = Math.max(frameW / mascotImage.width, frameH / mascotImage.height) * 1.12;
    const drawW = mascotImage.width * scale;
    const drawH = mascotImage.height * scale;
    const drawX = frameX + (frameW - drawW) * 0.52;
    const drawY = frameY + (frameH - drawH) * 0.45;
    ctx.drawImage(mascotImage, drawX, drawY, drawW, drawH);

    // Subtle dark edge vignette anchoring bright backdrop cleanly into dark card body
    const vignette = ctx.createRadialGradient(
      w / 2,
      frameY + frameH / 2,
      frameH * 0.28,
      w / 2,
      frameY + frameH / 2,
      frameW * 0.64
    );
    vignette.addColorStop(0, 'rgba(15, 21, 29, 0)');
    vignette.addColorStop(1, 'rgba(15, 21, 29, 0.24)');
    ctx.fillStyle = vignette;
    ctx.fillRect(frameX, frameY, frameW, frameH);
  } else {
    drawFallbackVectorMascot(ctx, w / 2, frameY + frameH / 2, 1.45);
  }
  ctx.restore();

  // Crisp border frame around mascot image
  ctx.save();
  ctx.strokeStyle = 'rgba(111, 163, 255, 0.48)';
  ctx.lineWidth = 4;
  roundedRectPath(ctx, frameX, frameY, frameW, frameH, 32);
  ctx.stroke();
  ctx.restore();

  // Prominent high-contrast "Stick.dev" wordmark below mascot
  drawWordmark(ctx, w / 2, 1024, 162);

  // Subtle role subtitle
  ctx.save();
  ctx.font = '600 30px Inter, system-ui, sans-serif';
  ctx.fillStyle = '#B8C6D6';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SOFTWARE FOR GROWTH', w / 2, 1112);
  ctx.restore();

  // Signature Stick.dev studio color bar at base
  drawStudioSwatches(ctx, w / 2, 1212);
  ctx.restore();
}

export function paintStickDevCardBack(canvas, mascotImage) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = 1024;
  const h = 1440;
  ctx.save();
  ctx.scale(canvas.width / w, canvas.height / h);

  drawCardShell(ctx, w, h);

  // Clean vector mascot emblem + crisp Stick.dev mark on back so 180-deg flip reads clearly
  drawFallbackVectorMascot(ctx, w / 2, 540, 1.55);

  if (mascotImage && mascotImage.width > 0) {
    ctx.save();
    ctx.strokeStyle = 'rgba(121, 191, 166, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(w / 2, 540, 232, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  drawWordmark(ctx, w / 2, 926, 150);

  ctx.save();
  ctx.font = '600 28px Inter, system-ui, sans-serif';
  ctx.fillStyle = '#9FB2C8';
  ctx.textAlign = 'center';
  ctx.fillText('INTERNATIONAL DIGITAL STUDIO', w / 2, 1012);
  ctx.restore();

  drawStudioSwatches(ctx, w / 2, 1126);
  ctx.restore();
}
