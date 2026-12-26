// AksharLabs Studio — Native High-DPI Compositor (PNG / JPEG / WebP / PDF) + True Vector SVG Generator
// Zero watermarks, zero server uploads, zero fragile <foreignObject> font failures!

import { SHAPES, NEPALI_ART } from './elements-library.js';
import { generateQRSvg } from './qr.js';
import { unicodeToPreeti, hasDevanagari } from './nepali-engine.js';
import { isLegacyPreetiFont } from './fonts.js';

function resolveExportText(l) {
  const raw = String(l.text || '');
  const useLegacy = l.fontEncoding === 'preeti' || (l.fontEncoding !== 'unicode' && isLegacyPreetiFont(l.fontFamily));
  return useLegacy && hasDevanagari(raw) ? unicodeToPreeti(raw) : raw;
}

function splitGraphemes(str) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter('ne', { granularity: 'grapheme' }).segment(str), (s) => s.segment);
  }
  return Array.from(str);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const isExternal = /^https?:\/\//i.test(src) && !src.startsWith(window.location.origin);
    if (isExternal) img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function svgToDataUrl(svgString) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
}

export function buildLayerSvgString(layer) {
  if (layer.type === 'qr') {
    return generateQRSvg(layer.qrText || 'https://aksharlabs.studio', {
      fg: layer.qrFg || '#111827',
      bg: layer.qrBg || '#ffffff',
      margin: 2,
    });
  }
  if (layer.type === 'art' && !layer.isShape) {
    const def = NEPALI_ART.find((a) => a.id === layer.artId) || NEPALI_ART[0];
    const body = def.svg.replace(/COLOR/g, layer.fill || def.color);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${def.viewBox}" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
  }
  const shape = SHAPES.find((s) => s.id === layer.shapeId) || SHAPES[0];
  const fill = layer.fill === 'transparent' ? 'none' : (layer.fill || '#e03e2d');
  const stroke = layer.strokeWidth > 0 ? (layer.stroke || '#ffffff') : 'none';
  const sw = layer.strokeWidth || 0;
  let inner = shape.path;
  if (layer.shapeId === 'round-rect' && typeof layer.radius === 'number') {
    const r = Math.min(44, Math.max(0, layer.radius / 2));
    inner = `<rect x="4" y="4" width="92" height="92" rx="${r}"/>`;
  } else if (layer.shapeId === 'rect') {
    inner = `<rect x="0" y="0" width="100" height="100"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="${layer.shapeId === 'rect' || layer.shapeId === 'round-rect' || layer.shapeId === 'pill' ? 'none' : 'xMidYMid meet'}">
    <g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" vector-effect="non-scaling-stroke">${inner}</g>
  </svg>`;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}


function parseCssGradientToCanvas(ctx, css, w, h) {
  const s = String(css || '');
  const radMatch = s.match(/radial-gradient\(([^)]+)\)/i);
  if (radMatch) {
    const stops = s.match(/rgba?\([^)]+\)|#[0-9a-fA-F]{3,8}/g) || ['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.75)'];
    const g = ctx.createRadialGradient(0, -h * 0.05, Math.min(w, h) * 0.1, 0, 0, Math.max(w, h) * 0.72);
    g.addColorStop(0, stops[0]);
    g.addColorStop(1, stops[stops.length - 1]);
    return g;
  }
  const angMatch = s.match(/linear-gradient\(\s*(-?\d+(?:\.\d+)?)deg/i);
  const deg = angMatch ? Number(angMatch[1]) : 180;
  const rad = ((deg - 90) * Math.PI) / 180;
  const len = (Math.abs(Math.cos(rad)) * w + Math.abs(Math.sin(rad)) * h) / 2;
  const g = ctx.createLinearGradient(-Math.cos(rad) * len, -Math.sin(rad) * len, Math.cos(rad) * len, Math.sin(rad) * len);
  const stopRegex = /(rgba?\([^)]+\)|#[0-9a-fA-F]{3,8})(?:\s+(\d+(?:\.\d+)?)%)?/g;
  const found = [...s.matchAll(stopRegex)];
  if (!found.length) {
    g.addColorStop(0, 'rgba(0,0,0,0.5)');
    g.addColorStop(1, 'rgba(0,0,0,0.1)');
    return g;
  }
  found.forEach((m, i) => {
    const pos = m[2] !== undefined ? Math.min(1, Math.max(0, Number(m[2]) / 100)) : (found.length === 1 ? 0 : i / (found.length - 1));
    g.addColorStop(pos, m[1]);
  });
  return g;
}

function drawImageCover(ctx, img, x, y, w, h) {
  const ir = img.width / img.height;
  const br = w / h;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (ir > br) {
    sw = img.height * br;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / br;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function wrapTextLines(ctx, text, maxWidth) {
  const paragraphs = String(text || '').split('\n');
  const lines = [];
  for (const para of paragraphs) {
    if (!para) { lines.push(''); continue; }
    const words = para.split(' ');
    let cur = '';
    for (const word of words) {
      const test = cur ? cur + ' ' + word : word;
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur);
        cur = word;
      } else {
        cur = test;
      }
    }
    lines.push(cur);
  }
  return lines;
}

function drawTextLayer(ctx, l, texImg = null) {
  const displayText = resolveExportText(l);
  const isDev = hasDevanagari(displayText);
  const fontSize = l.fontSize || 40;
  const weight = l.fontWeight || 700;
  const style = l.italic ? 'italic ' : '';
  const family = l.fontFamily || 'Noto Sans Devanagari';
  const lh = (l.lineHeight || 1.25) * fontSize;
  const align = l.align || 'center';
  const effect = l.effect || 'none';
  ctx.font = `${style}${weight} ${fontSize}px "${family}", "Noto Sans Devanagari", sans-serif`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = align;
  if ('letterSpacing' in ctx) ctx.letterSpacing = isDev ? '0px' : `${l.letterSpacing || 0}px`;

  // Curved / Arc Text
  const curve = Number(l.curve || 0);
  if (Math.abs(curve) >= 5 && !displayText.includes('\n')) {
    const str = displayText;
    const chars = splitGraphemes(str);
    const totalW = Math.max(40, ctx.measureText(str).width);
    const radius = Math.max(fontSize * 1.4, (totalW * 180) / (Math.abs(curve) * Math.PI * 1.4));
    const sign = curve > 0 ? 1 : -1;
    const totalAngle = totalW / radius;
    let curAng = -totalAngle / 2;
    ctx.save();
    ctx.textAlign = 'center';
    chars.forEach((ch) => {
      const cw = ctx.measureText(ch).width;
      const dAng = cw / radius;
      curAng += dAng / 2;
      const ang = curAng;
      ctx.save();
      ctx.translate(0, sign * radius);
      ctx.rotate(sign * ang);
      ctx.translate(0, -sign * radius);
      if (l.strokeWidth > 0) {
        ctx.lineJoin = 'round';
        ctx.lineWidth = l.strokeWidth * 2;
        ctx.strokeStyle = l.stroke || '#000000';
        ctx.strokeText(ch, 0, 0);
      }
      ctx.fillStyle = l.color || '#ffffff';
      ctx.fillText(ch, 0, 0);
      ctx.restore();
      curAng += dAng / 2;
    });
    ctx.restore();
    return;
  }

  const lines = wrapTextLines(ctx, displayText, Math.max(20, l.w));
  const totalH = lines.length * lh;
  const startY = -totalH / 2 + lh / 2;
  const anchorX = align === 'left' ? -l.w / 2 : align === 'right' ? l.w / 2 : 0;

  // Text Background Pill
  if (effect === 'banner' || l.highlight || l.bgEnabled) {
    const bgCol = l.bgColor || l.highlight || '#dc143c';
    const padX = l.bgPadX ?? fontSize * 0.34;
    const padY = l.bgPadY ?? fontSize * 0.14;
    const rad = l.bgRadius ?? fontSize * 0.18;
    ctx.save();
    ctx.fillStyle = bgCol;
    lines.forEach((line, i) => {
      if (!line.trim()) return;
      const mw = ctx.measureText(line).width;
      const ry = startY + i * lh - fontSize * 0.5 - padY;
      const rx = align === 'left' ? anchorX - padX : align === 'right' ? anchorX - mw - padX : -mw / 2 - padX;
      drawRoundedRect(ctx, rx, ry, mw + padX * 2, fontSize + padY * 2, rad);
      ctx.fill();
    });
    ctx.restore();
  }

  let cachedPattern = null;
  if (l.colorMode === 'texture' && texImg) {
    const pat = ctx.createPattern(texImg, 'repeat');
    if (pat && pat.setTransform && typeof DOMMatrix !== 'undefined') {
      const s = Math.max(0.2, Math.min(3, (l.textureScale || 100) / 100));
      const baseScale = Math.max(l.w / Math.max(1, texImg.width), fontSize / Math.max(1, texImg.height)) * s;
      pat.setTransform(new DOMMatrix().translate(-l.w / 2, -totalH / 2).scale(baseScale, baseScale));
    }
    cachedPattern = pat;
  }

  const resolveFill = (y) => {
    if (cachedPattern) return cachedPattern;
    if (l.colorMode === 'gradient' && l.grad1 && l.grad2) {
      const ang = ((l.gradAngle ?? 90) - 90) * (Math.PI / 180);
      const len = fontSize * 0.7;
      const g = ctx.createLinearGradient(-Math.cos(ang) * len, y - Math.sin(ang) * len, Math.cos(ang) * len, y + Math.sin(ang) * len);
      g.addColorStop(0, l.grad1);
      g.addColorStop(1, l.grad2);
      return g;
    }
    if (effect === 'gold') {
      const g = ctx.createLinearGradient(0, y - fontSize * 0.5, 0, y + fontSize * 0.5);
      g.addColorStop(0, '#fff3b0');
      g.addColorStop(0.45, '#e5a93b');
      g.addColorStop(0.75, '#f5d27a');
      g.addColorStop(1, '#9a6510');
      return g;
    }
    return l.color || '#ffffff';
  };

  const drawPass = (text, x, y) => {
    const sw = l.strokeWidth || 0;
    const depth = Number(l.depth3d || 0);

    // 3D Text Extrusion
    if (depth > 0) {
      const dCol = l.depthColor || '#1e1b24';
      ctx.fillStyle = dCol;
      for (let d = depth; d >= 1; d--) {
        ctx.fillText(text, x + d * 0.9, y + d * 0.9);
      }
    }

    if (effect === 'sticker') {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 6;
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(10, fontSize * 0.14);
      ctx.strokeStyle = l.stroke || '#000000';
      ctx.strokeText(text, x, y);
      ctx.restore();
      ctx.fillStyle = resolveFill(y);
      ctx.fillText(text, x, y);
    } else if (effect === 'retro') {
      for (let d = 6; d >= 1; d--) {
        ctx.fillStyle = d % 2 === 0 ? '#7f1d1d' : '#111827';
        ctx.fillText(text, x + d * 1.4, y + d * 1.4);
      }
      ctx.fillStyle = resolveFill(y);
      ctx.fillText(text, x, y);
    } else if (effect === 'glitch') {
      ctx.fillStyle = 'rgba(0, 240, 255, 0.85)';
      ctx.fillText(text, x - 3, y);
      ctx.fillStyle = 'rgba(255, 0, 90, 0.85)';
      ctx.fillText(text, x + 3, y);
      ctx.fillStyle = resolveFill(y);
      ctx.fillText(text, x, y);
    } else if (effect === 'neon') {
      ctx.save();
      ctx.shadowColor = l.color || '#f59e0b';
      ctx.shadowBlur = 26;
      ctx.fillStyle = l.color || '#f59e0b';
      ctx.fillText(text, x, y);
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, x, y);
      ctx.restore();
    } else if (effect === 'hollow') {
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(2, sw || fontSize * 0.045);
      ctx.strokeStyle = l.color || '#ffffff';
      ctx.strokeText(text, x, y);
    } else {
      ctx.save();
      if (effect === 'elevation' || l.shadowBlur > 0) {
        ctx.shadowColor = l.shadowColor || 'rgba(0,0,0,0.6)';
        ctx.shadowBlur = l.shadowBlur || 16;
        ctx.shadowOffsetX = l.shadowX || 0;
        ctx.shadowOffsetY = l.shadowY ?? 6;
      }
      if (sw > 0) {
        ctx.lineJoin = 'round';
        ctx.lineWidth = sw * 2;
        ctx.strokeStyle = l.stroke || '#000000';
        ctx.strokeText(text, x, y);
      }
      ctx.fillStyle = resolveFill(y);
      ctx.fillText(text, x, y);
      ctx.restore();
    }

    if (l.underline) {
      const mw = ctx.measureText(text).width;
      const ux = align === 'left' ? x : align === 'right' ? x - mw : x - mw / 2;
      ctx.save();
      ctx.fillStyle = l.color || '#ffffff';
      ctx.fillRect(ux, y + fontSize * 0.44, mw, Math.max(2, fontSize * 0.06));
      ctx.restore();
    }
  };

  lines.forEach((line, i) => {
    if (line) drawPass(line, anchorX, startY + i * lh);
  });
}

export async function renderPageToCanvas(doc, page, scale = 1, { transparent = false } = {}) {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  const w = doc.width;
  const h = doc.height;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  // Background
  if (!transparent) {
    const bg = page.bg || { type: 'solid', color: '#1a1a1f' };
    if (bg.type === 'gradient') {
      const ang = ((bg.angle || 135) - 90) * (Math.PI / 180);
      const cx = w / 2, cy = h / 2;
      const len = Math.max(w, h) * 0.72;
      const g = ctx.createLinearGradient(
        cx - Math.cos(ang) * len, cy - Math.sin(ang) * len,
        cx + Math.cos(ang) * len, cy + Math.sin(ang) * len,
      );
      g.addColorStop(0, bg.color || '#1a1a1f');
      g.addColorStop(1, bg.color2 || '#0b0c10');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    } else if (bg.type === 'image' && bg.src) {
      ctx.fillStyle = bg.color || '#111115';
      ctx.fillRect(0, 0, w, h);
      try {
        const bgImg = await loadImage(bg.src);
        drawImageCover(ctx, bgImg, 0, 0, w, h);
      } catch { /* fallback to solid bg */ }
    } else {
      ctx.fillStyle = bg.color || '#1a1a1f';
      ctx.fillRect(0, 0, w, h);
    }
  }

  // Layers
  for (const l of page.layers) {
    if (l.visible === false) continue;
    ctx.save();
    ctx.globalAlpha = l.opacity ?? 1;
    ctx.globalCompositeOperation = l.blendMode && l.blendMode !== 'normal' ? l.blendMode : 'source-over';
    ctx.translate(l.x + l.w / 2, l.y + l.h / 2);
    if (l.rotation) ctx.rotate((l.rotation * Math.PI) / 180);
    ctx.scale(l.flipX ? -1 : 1, l.flipY ? -1 : 1);
    if (l.skewX || l.skewY) ctx.transform(1, Math.tan(((l.skewY || 0) * Math.PI) / 180), Math.tan(((l.skewX || 0) * Math.PI) / 180), 1, 0, 0);

    if (l.type === 'overlay') {
      ctx.fillStyle = parseCssGradientToCanvas(ctx, l.gradient, l.w, l.h);
      ctx.fillRect(-l.w / 2, -l.h / 2, l.w, l.h);
    } else if (l.type === 'photo-slot' && !l.src) {
      ctx.save();
      if (l.maskShape === 'circle') {
        ctx.beginPath();
        ctx.ellipse(0, 0, l.w / 2, l.h / 2, 0, 0, Math.PI * 2);
      } else {
        drawRoundedRect(ctx, -l.w / 2, -l.h / 2, l.w, l.h, l.radius || 16);
      }
      ctx.fillStyle = 'rgba(20, 22, 28, 0.58)';
      ctx.fill();
      ctx.strokeStyle = l.stroke || '#f5d27a';
      ctx.lineWidth = l.strokeWidth || 6;
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.font = '600 22px "Anek Devanagari", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(l.hint || 'फोटो यहाँ राख्नुहोस्', 0, 0);
      ctx.restore();
    } else if (l.type === 'text') {
      let texImg = null;
      if (l.colorMode === 'texture' && l.textureSrc) {
        try { texImg = await loadImage(l.textureSrc); } catch { texImg = null; }
      }
      drawTextLayer(ctx, l, texImg);
    } else if ((l.type === 'image' || l.type === 'photo-slot') && l.src) {
      try {
        const img = await loadImage(l.src);
        ctx.save();
        if (l.maskShape === 'circle') {
          ctx.beginPath();
          ctx.ellipse(0, 0, l.w / 2, l.h / 2, 0, 0, Math.PI * 2);
          ctx.clip();
        } else if (l.radius > 0) {
          drawRoundedRect(ctx, -l.w / 2, -l.h / 2, l.w, l.h, l.radius);
          ctx.clip();
        }
        const f = l.filters || {};
        ctx.filter = `brightness(${f.brightness ?? 100}%) contrast(${f.contrast ?? 100}%) saturate(${f.saturate ?? 100}%) sepia(${f.sepia ?? 0}%) grayscale(${f.grayscale ?? 0}%) blur(${f.blur ?? 0}px)`;
        drawImageCover(ctx, img, -l.w / 2, -l.h / 2, l.w, l.h);
        ctx.restore();
        if (l.strokeWidth > 0) {
          ctx.strokeStyle = l.stroke || '#ffffff';
          ctx.lineWidth = l.strokeWidth;
          if (l.maskShape === 'circle') {
            ctx.beginPath();
            ctx.ellipse(0, 0, l.w / 2, l.h / 2, 0, 0, Math.PI * 2);
            ctx.stroke();
          } else {
            drawRoundedRect(ctx, -l.w / 2, -l.h / 2, l.w, l.h, l.radius || 0);
            ctx.stroke();
          }
        }
      } catch { /* skip broken img */ }
    } else {
      // shape, art, qr
      const svgStr = buildLayerSvgString(l);
      try {
        const img = await loadImage(svgToDataUrl(svgStr));
        ctx.drawImage(img, -l.w / 2, -l.h / 2, l.w, l.h);
      } catch {
        ctx.fillStyle = l.fill || '#e03e2d';
        ctx.fillRect(-l.w / 2, -l.h / 2, l.w, l.h);
      }
    }

    ctx.restore();
  }

  return canvas;
}

// ─── True Vector SVG Exporter ────────────────────────────────────────
function escapeXml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export async function renderPageToSvg(doc, page) {
  const w = doc.width;
  const h = doc.height;
  const bg = page.bg || { type: 'solid', color: '#1a1a1f' };
  let defs = '';
  let bgMarkup = '';

  if (bg.type === 'gradient') {
    defs += `<linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg.color || '#1a1a1f'}"/>
      <stop offset="100%" stop-color="${bg.color2 || '#0b0c10'}"/>
    </linearGradient>`;
    bgMarkup = `<rect width="${w}" height="${h}" fill="url(#bgGrad)"/>`;
  } else if (bg.type === 'image' && bg.src) {
    const href = await toDataUrlSafe(bg.src);
    bgMarkup = `<rect width="${w}" height="${h}" fill="${bg.color || '#111115'}"/>
      <image href="${href}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;
  } else {
    bgMarkup = `<rect width="${w}" height="${h}" fill="${bg.color || '#1a1a1f'}"/>`;
  }

  let body = '';
  for (const l of page.layers) {
    if (l.visible === false) continue;
    const cx = l.x + l.w / 2, cy = l.y + l.h / 2;
    const tx = `translate(${cx} ${cy}) rotate(${l.rotation || 0}) scale(${l.flipX ? -1 : 1} ${l.flipY ? -1 : 1})`;
    const op = l.opacity ?? 1;

    if (l.type === 'text') {
      const fs = l.fontSize || 40;
      const lh = (l.lineHeight || 1.25) * fs;
      const lines = String(l.text || '').split('\n');
      const totalH = lines.length * lh;
      const anchor = l.align === 'left' ? 'start' : l.align === 'right' ? 'end' : 'middle';
      const ax = l.align === 'left' ? -l.w / 2 : l.align === 'right' ? l.w / 2 : 0;
      const fill = l.effect === 'hollow' ? 'none' : (l.color || '#ffffff');
      const stroke = l.effect === 'hollow' ? (l.color || '#ffffff') : (l.strokeWidth > 0 ? (l.stroke || '#000') : 'none');
      const sw = l.effect === 'hollow' ? Math.max(2, fs * 0.045) : (l.strokeWidth || 0);
      const tspans = lines.map((ln, idx) => `<tspan x="${ax}" y="${-totalH / 2 + lh / 2 + idx * lh}">${escapeXml(ln)}</tspan>`).join('');
      body += `<g transform="${tx}" opacity="${op}">
        <text font-family="${escapeXml(l.fontFamily || 'Noto Sans Devanagari')}, sans-serif" font-size="${fs}" font-weight="${l.fontWeight || 700}" text-anchor="${anchor}" dominant-baseline="central" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" paint-order="stroke">${tspans}</text>
      </g>\n`;
    } else if (l.type === 'overlay') {
      body += `<g transform="${tx}" opacity="${op}"><rect x="${-l.w / 2}" y="${-l.h / 2}" width="${l.w}" height="${l.h}" fill="rgba(0,0,0,0.45)"/></g>\n`;
    } else if (l.type === 'photo-slot' && !l.src) {
      body += `<g transform="${tx}" opacity="${op}"><rect x="${-l.w / 2}" y="${-l.h / 2}" width="${l.w}" height="${l.h}" rx="${l.maskShape === 'circle' ? l.w : (l.radius || 16)}" fill="rgba(20,22,28,0.55)" stroke="${l.stroke || '#f5d27a'}" stroke-width="${l.strokeWidth || 6}"/></g>\n`;
    } else if ((l.type === 'image' || l.type === 'photo-slot') && l.src) {
      const href = await toDataUrlSafe(l.src);
      body += `<g transform="${tx}" opacity="${op}">
        <image href="${href}" x="${-l.w / 2}" y="${-l.h / 2}" width="${l.w}" height="${l.h}" preserveAspectRatio="xMidYMid slice"/>
      </g>\n`;
    } else {
      const svgInner = buildLayerSvgString(l).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      const vb = l.type === 'art' && !l.isShape ? (NEPALI_ART.find((a) => a.id === l.artId)?.viewBox || '0 0 100 100') : '0 0 100 100';
      body += `<g transform="${tx}" opacity="${op}">
        <svg x="${-l.w / 2}" y="${-l.h / 2}" width="${l.w}" height="${l.h}" viewBox="${vb}">${svgInner}</svg>
      </g>\n`;
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>${defs}</defs>
  ${bgMarkup}
  ${body}
</svg>`;
}

async function toDataUrlSafe(src) {
  if (src.startsWith('data:')) return src;
  try {
    const img = await loadImage(src);
    const c = document.createElement('canvas');
    c.width = img.naturalWidth || img.width;
    c.height = img.naturalHeight || img.height;
    c.getContext('2d').drawImage(img, 0, 0);
    return c.toDataURL('image/jpeg', 0.9);
  } catch {
    return src;
  }
}

// ─── Minimal Pure-JS Multi-Page PDF Writer (Embeds Crisp JPEG Streams) ──
export function canvasesToPdfBlob(canvases, pageW, pageH) {
  const encoders = new TextEncoder();
  const chunks = [];
  let offset = 0;
  const pushStr = (s) => { const b = encoders.encode(s); chunks.push(b); offset += b.length; };
  const pushBytes = (b) => { chunks.push(b); offset += b.length; };

  const offsets = [];
  const objCount = 2 + canvases.length * 3;
  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  const startObj = (n) => { offsets[n] = offset; pushStr(`${n} 0 obj\n`); };
  const endObj = () => pushStr('endobj\n');

  // 1: Catalog
  startObj(1); pushStr('<< /Type /Catalog /Pages 2 0 R >>\n'); endObj();
  // 2: Pages
  const kids = canvases.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  startObj(2); pushStr(`<< /Type /Pages /Kids [${kids}] /Count ${canvases.length} >>\n`); endObj();

  // Page size in pt (1px = 0.75pt)
  const ptW = (pageW * 0.75).toFixed(2);
  const ptH = (pageH * 0.75).toFixed(2);

  canvases.forEach((canvas, i) => {
    const pageObj = 3 + i * 3;
    const contentObj = 4 + i * 3;
    const imgObj = 5 + i * 3;
    const b64 = canvas.toDataURL('image/jpeg', 0.93).split(',')[1];
    const bin = atob(b64);
    const jpegBytes = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) jpegBytes[k] = bin.charCodeAt(k);

    startObj(pageObj);
    pushStr(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ptW} ${ptH}] /Resources << /XObject << /Im${i} ${imgObj} 0 R >> >> /Contents ${contentObj} 0 R >>\n`);
    endObj();

    const stream = `q ${ptW} 0 0 ${ptH} 0 0 cm /Im${i} Do Q\n`;
    startObj(contentObj);
    pushStr(`<< /Length ${stream.length} >>\nstream\n${stream}endstream\n`);
    endObj();

    startObj(imgObj);
    pushStr(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`);
    pushBytes(jpegBytes);
    pushStr('\nendstream\n');
    endObj();
  });

  const xrefPos = offset;
  pushStr(`xref\n0 ${objCount + 1}\n0000000000 65535 f \n`);
  for (let i = 1; i <= objCount; i++) {
    pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
  }
  pushStr(`trailer\n<< /Size ${objCount + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

  return new Blob(chunks, { type: 'application/pdf' });
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
