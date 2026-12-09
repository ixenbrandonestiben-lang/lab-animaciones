// Genera app/icon.png, app/icon.ico, instalador/lab-animaciones.png e instalador/lab-animaciones.ico sin dependencias externas.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const root = path.resolve(__dirname, '..');
const W = 256;
const H = 256;
const raw = Buffer.alloc((W * 4 + 1) * H);

function roundRect(x, y, rx, ry, rw, rh, r) {
  const cx = Math.max(rx + r, Math.min(x, rx + rw - r));
  const cy = Math.max(ry + r, Math.min(y, ry + rh - r));
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
}

for (let y = 0; y < H; y++) {
  const row = y * (W * 4 + 1);
  raw[row] = 0;
  for (let x = 0; x < W; x++) {
    let r = 0, g = 0, b = 0, a = 0;
    if (roundRect(x, y, 8, 8, 240, 240, 48)) {
      const t = (x + y) / (W + H);
      r = Math.round(13 + t * 14);
      g = Math.round(15 + t * 16);
      b = Math.round(20 + t * 24);
      a = 255;
      if (!roundRect(x, y, 12, 12, 232, 232, 44)) {
        r = 38; g = 43; b = 58;
      }
      if (roundRect(x, y, 52, 118, 38, 84, 16)) {
        r = 34; g = 211; b = 238;
      } else if (roundRect(x, y, 109, 54, 38, 148, 16)) {
        r = 167; g = 139; b = 250;
      } else if (roundRect(x, y, 166, 86, 38, 116, 16)) {
        r = 244; g = 114; b = 182;
      }
    }
    const off = row + 1 + x * 4;
    raw[off] = r; raw[off + 1] = g; raw[off + 2] = b; raw[off + 3] = a;
  }
}

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(raw)),
  chunk('IEND', Buffer.alloc(0)),
]);

const hdr = Buffer.alloc(22);
hdr.writeUInt16LE(0, 0);
hdr.writeUInt16LE(1, 2);
hdr.writeUInt16LE(1, 4);
hdr[6] = 0; hdr[7] = 0; hdr[8] = 0; hdr[9] = 0;
hdr.writeUInt16LE(1, 10);
hdr.writeUInt16LE(32, 12);
hdr.writeUInt32LE(png.length, 14);
hdr.writeUInt32LE(22, 18);
const ico = Buffer.concat([hdr, png]);

fs.mkdirSync(path.join(root, 'app'), { recursive: true });
fs.mkdirSync(path.join(root, 'instalador'), { recursive: true });
fs.writeFileSync(path.join(root, 'app', 'icon.png'), png);
fs.writeFileSync(path.join(root, 'app', 'icon.ico'), ico);
fs.writeFileSync(path.join(root, 'instalador', 'lab-animaciones.png'), png);
fs.writeFileSync(path.join(root, 'instalador', 'lab-animaciones.ico'), ico);
console.log('Iconos generados:', png.length, 'bytes PNG /', ico.length, 'bytes ICO');
