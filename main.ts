// Whitespace squeezer: byte-level single pass, collapse space/tab runs, trim lines
const fs = require('node:fs');
const path = require('node:path');
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inDir).find((n: string) => fs.statSync(path.join(inDir, n)).isFile());
const buf: Buffer = fs.readFileSync(path.join(inDir, name));
const out = Buffer.allocUnsafe(buf.length);
let o = 0, pending = false, lineStart = true;
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if (b === 32 || b === 9) { if (!lineStart) pending = true; }
  else if (b === 10) { pending = false; out[o++] = 10; lineStart = true; }
  else { if (pending) { out[o++] = 32; pending = false; } out[o++] = b; lineStart = false; }
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, name.replace(/\.in$/, '') + '.out'), out.subarray(0, o));
