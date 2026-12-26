// AksharLabs Studio — 100% Local On-Device Background Remover
// Edge flood-fill smart cutout + global color key + soft feathering + interactive erase/restore brush.

export class BgRemoverEngine {
  constructor(canvas, img) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { willReadFrequently: true });
    this.width = img.naturalWidth || img.width;
    this.height = img.naturalHeight || img.height;

    // Limit working resolution to keep UI snappy on all devices
    const maxDim = 960;
    if (Math.max(this.width, this.height) > maxDim) {
      const ratio = maxDim / Math.max(this.width, this.height);
      this.width = Math.round(this.width * ratio);
      this.height = Math.round(this.height * ratio);
    }

    canvas.width = this.width;
    canvas.height = this.height;
    this.ctx.drawImage(img, 0, 0, this.width, this.height);
    this.originalData = this.ctx.getImageData(0, 0, this.width, this.height);
    this.workingData = new ImageData(new Uint8ClampedArray(this.originalData.data), this.width, this.height);
  }

  reset() {
    this.workingData = new ImageData(new Uint8ClampedArray(this.originalData.data), this.width, this.height);
    this.ctx.putImageData(this.workingData, 0, 0);
  }

  // Color distance weighted for human perception
  _dist(r1, g1, b1, r2, g2, b2) {
    const dr = r1 - r2, dg = g1 - g2, db = b1 - b2;
    return Math.sqrt(dr * dr * 0.299 + dg * dg * 0.587 + db * db * 0.114);
  }

  // Smart edge flood fill starting from all 4 borders/corners
  autoRemoveEdges(tolerance = 36, feather = 12) {
    this.reset();
    const { width: w, height: h } = this;
    const d = this.workingData.data;

    // Sample corner seed colors
    const seeds = [
      [0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1],
      [Math.floor(w / 2), 0], [Math.floor(w / 2), h - 1],
      [0, Math.floor(h / 2)], [w - 1, Math.floor(h / 2)],
    ];

    const visited = new Uint8Array(w * h);
    const queue = [];
    for (const [sx, sy] of seeds) {
      const idx = sy * w + sx;
      if (!visited[idx]) {
        visited[idx] = 1;
        const p = idx * 4;
        queue.push([sx, sy, d[p], d[p + 1], d[p + 2]]);
      }
    }

    const tol = tolerance * 1.4;
    const softMax = tol + feather * 1.6;
    let head = 0;

    while (head < queue.length) {
      const [x, y, sr, sg, sb] = queue[head++];
      const idx = y * w + x;
      const p = idx * 4;
      const dist = this._dist(d[p], d[p + 1], d[p + 2], sr, sg, sb);

      if (dist <= tol) {
        d[p + 3] = 0;
        const nbrs = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
        for (const [nx, ny] of nbrs) {
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const nIdx = ny * w + nx;
          if (visited[nIdx]) continue;
          visited[nIdx] = 1;
          const np = nIdx * 4;
          const nDist = this._dist(d[np], d[np + 1], d[np + 2], sr, sg, sb);
          if (nDist <= softMax) {
            queue.push([nx, ny, sr, sg, sb]);
          }
        }
      } else if (dist <= softMax) {
        const alphaScale = (dist - tol) / Math.max(1, softMax - tol);
        d[p + 3] = Math.min(d[p + 3], Math.round(alphaScale * 255));
      }
    }

    this.ctx.putImageData(this.workingData, 0, 0);
  }

  // Click-to-remove color region (magic wand)
  removeColorAt(x, y, tolerance = 32, feather = 10) {
    const { width: w, height: h } = this;
    x = Math.max(0, Math.min(w - 1, Math.floor(x)));
    y = Math.max(0, Math.min(h - 1, Math.floor(y)));
    const d = this.workingData.data;
    const p0 = (y * w + x) * 4;
    const tr = d[p0], tg = d[p0 + 1], tb = d[p0 + 2];
    const tol = tolerance * 1.4;
    const softMax = tol + feather * 1.6;

    for (let i = 0; i < w * h; i++) {
      const p = i * 4;
      const dist = this._dist(d[p], d[p + 1], d[p + 2], tr, tg, tb);
      if (dist <= tol) d[p + 3] = 0;
      else if (dist <= softMax) {
        const alphaScale = (dist - tol) / Math.max(1, softMax - tol);
        d[p + 3] = Math.min(d[p + 3], Math.round(alphaScale * 255));
      }
    }
    this.ctx.putImageData(this.workingData, 0, 0);
  }

  // Manual brush erase or restore
  paintBrush(x, y, radius = 22, mode = 'erase') {
    const { width: w, height: h } = this;
    const d = this.workingData.data;
    const orig = this.originalData.data;
    const r2 = radius * radius;
    const x0 = Math.max(0, Math.floor(x - radius));
    const x1 = Math.min(w - 1, Math.ceil(x + radius));
    const y0 = Math.max(0, Math.floor(y - radius));
    const y1 = Math.min(h - 1, Math.ceil(y + radius));

    for (let yy = y0; yy <= y1; yy++) {
      for (let xx = x0; xx <= x1; xx++) {
        const dx = xx - x, dy = yy - y;
        const d2 = dx * dx + dy * dy;
        if (d2 <= r2) {
          const p = (yy * w + xx) * 4;
          if (mode === 'erase') {
            d[p + 3] = 0;
          } else {
            d[p] = orig[p]; d[p + 1] = orig[p + 1]; d[p + 2] = orig[p + 2]; d[p + 3] = orig[p + 3];
          }
        }
      }
    }
    this.ctx.putImageData(this.workingData, 0, 0);
  }

  toDataURL() {
    return this.canvas.toDataURL('image/png');
  }
}
