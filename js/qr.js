// AksharLabs Studio — Lightweight Pure-JS QR Code SVG Generator (Zero External Dependencies)
// Implements QR Model 2 Byte mode (Versions 1..6, Error Correction L)

const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 256) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
})();

function gfMul(a, b) {
  return a && b ? EXP[LOG[a] + LOG[b]] : 0;
}

function polyMul(p, q) {
  const res = new Uint8Array(p.length + q.length - 1);
  for (let i = 0; i < p.length; i++) {
    for (let j = 0; j < q.length; j++) res[i + j] ^= gfMul(p[i], q[j]);
  }
  return res;
}

function rsGenPoly(ecLen) {
  let p = new Uint8Array([1]);
  for (let i = 0; i < ecLen; i++) p = polyMul(p, new Uint8Array([1, EXP[i]]));
  return p;
}

function rsCompute(data, ecLen) {
  const gen = rsGenPoly(ecLen);
  const res = new Uint8Array(data.length + ecLen);
  res.set(data, 0);
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
    }
  }
  return res.slice(data.length);
}

// [version, size, totalDataBytes, ecBytesPerBlock, alignPos[]]
const VERSIONS = [
  null,
  [1, 21, 19, 7, []],
  [2, 25, 34, 10, [6, 18]],
  [3, 29, 55, 15, [6, 22]],
  [4, 33, 80, 20, [6, 26]],
  [5, 37, 108, 26, [6, 30]],
  [6, 41, 136, 18, [6, 34]],
];

const FORMAT_BITS_L_M0 = 0x77c4; // EC Level L, Mask 0

export function encodeQRMatrix(text) {
  const bytes = new TextEncoder().encode(text || 'https://aksharlabs.studio');
  let spec = VERSIONS[1];
  for (let v = 1; v < VERSIONS.length; v++) {
    const cap = VERSIONS[v][2] - 2;
    if (bytes.length <= cap) { spec = VERSIONS[v]; break; }
  }
  const [ver, size, dataCap, ecLen, alignPos] = spec;
  const maxBytes = Math.min(bytes.length, dataCap - 2);

  // Bit buffer
  const bits = [];
  const push = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  push(0b0100, 4); // byte mode
  push(maxBytes, 8);
  for (let i = 0; i < maxBytes; i++) push(bytes[i], 8);
  const totalBits = dataCap * 8;
  for (let i = 0; i < 4 && bits.length < totalBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const data = new Uint8Array(dataCap);
  for (let i = 0; i < bits.length / 8; i++) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
    data[i] = b;
  }
  const pads = [0xec, 0x11];
  for (let i = bits.length / 8, p = 0; i < dataCap; i++, p++) data[i] = pads[p % 2];

  // For v6 split into 2 blocks, else 1 block
  let codewords;
  if (ver === 6) {
    const b1 = data.slice(0, 68), b2 = data.slice(68, 136);
    const e1 = rsCompute(b1, ecLen), e2 = rsCompute(b2, ecLen);
    const out = [];
    for (let i = 0; i < 68; i++) { out.push(b1[i], b2[i]); }
    for (let i = 0; i < ecLen; i++) { out.push(e1[i], e2[i]); }
    codewords = new Uint8Array(out);
  } else {
    const ec = rsCompute(data, ecLen);
    codewords = new Uint8Array(data.length + ec.length);
    codewords.set(data, 0);
    codewords.set(ec, data.length);
  }

  const mat = Array.from({ length: size }, () => Array(size).fill(null));
  const reserved = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = r0 + r, cc = c0 + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const dark = inOuter && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        mat[rr][cc] = dark ? 1 : 0;
        reserved[rr][cc] = true;
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Alignment patterns
  if (alignPos.length) {
    for (const r0 of alignPos) {
      for (const c0 of alignPos) {
        if (reserved[r0][c0]) continue;
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            const dark = Math.max(Math.abs(r), Math.abs(c)) !== 1;
            mat[r0 + r][c0 + c] = dark ? 1 : 0;
            reserved[r0 + r][c0 + c] = true;
          }
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    if (!reserved[6][i]) { mat[6][i] = i % 2 === 0 ? 1 : 0; reserved[6][i] = true; }
    if (!reserved[i][6]) { mat[i][6] = i % 2 === 0 ? 1 : 0; reserved[i][6] = true; }
  }
  // Dark module
  mat[size - 8][8] = 1;
  reserved[size - 8][8] = true;

  // Reserve format info cells
  for (let i = 0; i < 9; i++) {
    if (!reserved[8][i]) reserved[8][i] = true;
    if (!reserved[i][8]) reserved[i][8] = true;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = true;
    reserved[size - 1 - i][8] = true;
  }

  // Place data bits (zigzag)
  const cwBits = [];
  for (const byte of codewords) for (let b = 7; b >= 0; b--) cwBits.push((byte >> b) & 1);
  let bi = 0;
  let up = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const row = up ? size - 1 - step : step;
      for (const cOff of [0, 1]) {
        const c = col - cOff;
        if (reserved[row][c]) continue;
        let bit = bi < cwBits.length ? cwBits[bi++] : 0;
        if ((row + c) % 2 === 0) bit ^= 1; // Mask 0
        mat[row][c] = bit;
      }
    }
    up = !up;
  }

  // Write format bits (Level L, Mask 0)
  for (let i = 0; i < 15; i++) {
    const bit = (FORMAT_BITS_L_M0 >> i) & 1;
    // Vertical
    if (i < 6) mat[i][8] = bit;
    else if (i < 8) mat[i + 1][8] = bit;
    else mat[size - 15 + i][8] = bit;
    // Horizontal
    if (i < 8) mat[8][size - 1 - i] = bit;
    else if (i < 9) mat[8][7] = bit;
    else mat[8][14 - i] = bit;
  }

  return mat;
}

export function generateQRSvg(text, { fg = '#111827', bg = '#ffffff', margin = 2 } = {}) {
  const mat = encodeQRMatrix(text);
  const n = mat.length;
  const full = n + margin * 2;
  let rects = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c]) rects += `<rect x="${c + margin}" y="${r + margin}" width="1" height="1" rx="0.15"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" shape-rendering="crispEdges">
    <rect width="${full}" height="${full}" fill="${bg}" rx="1.2"/>
    <g fill="${fg}">${rects}</g>
  </svg>`;
}
