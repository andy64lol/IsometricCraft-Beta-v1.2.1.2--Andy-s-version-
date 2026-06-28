const n = require("./549.js");
const i = require("./59.js");
const r = [
  7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45,
  50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230,
  253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963,
  1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327,
  3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442,
  11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794,
  32767,
];
const o = [-1, -1, -1, -1, 2, 4, 6, 8, -1, -1, -1, -1, 2, 4, 6, 8];
let s = null;
module.exports = class {
  constructor(A) {
    this.audioContext = A;
  }
  static get STEP_TABLE() {
    return r;
  }
  static get INDEX_TABLE() {
    return o;
  }
  decode(A) {
    return new Promise((e, t) => {
      const r = new n(A);
      if (r.readUint8String(4) !== "RIFF") {
        i.warn("incorrect adpcm wav header");
        t();
      }
      const o = r.readInt32();
      if (o + 8 !== A.byteLength) {
        i.warn(`adpcm wav length in header: ${o} is incorrect`);
      }
      if (r.readUint8String(4) !== "WAVE") {
        i.warn("incorrect adpcm wav header");
        t();
      }
      const s = this.extractChunk("fmt ", r);
      this.encoding = s.readUint16();
      this.channels = s.readUint16();
      this.samplesPerSecond = s.readUint32();
      this.bytesPerSecond = s.readUint32();
      this.blockAlignment = s.readUint16();
      this.bitsPerSample = s.readUint16();
      s.position += 2;
      this.samplesPerBlock = s.readUint16();
      this.adpcmBlockSize = (this.samplesPerBlock - 1) / 2 + 4;
      const a = this.extractChunk("data", r);
      const B = this.numberOfSamples(a, this.adpcmBlockSize);
      const c = this.audioContext.createBuffer(1, B, this.samplesPerSecond);
      this.imaDecompress(a, this.adpcmBlockSize, c.getChannelData(0));
      e(c);
    });
  }
  extractChunk(A, e) {
    for (e.position = 12; e.position < e.getLength() - 8;) {
      const t = e.readUint8String(4);
      const n = e.readInt32();
      if (t === A) {
        return e.extract(n);
      }
      e.position += n;
    }
  }
  numberOfSamples(A, e) {
    if (!A) {
      return 0;
    }
    A.position = 0;
    const t = A.getBytesAvailable();
    return (
      ((t / e) | 0) * ((e - 4) * 2) +
      1 +
      Math.max((t % e) - 4, 0) * 2 +
      Math.min(t % e, 1)
    );
  }
  imaDecompress(A, e, t) {
    let n;
    let i;
    let a;
    let B = 0;
    let c = -1;
    if (!A) {
      return;
    }
    A.position = 0;
    const g = t.length;
    const E = (e - 4) * 2;
    const Q = (function () {
      if (s === null) {
        const A = r.length;
        const e = o.length;
        s = new Array(A * e).fill(0);
        let t = 0;
        for (let n = 0; n < A; n++) {
          for (let A = 0; A < e; A++) {
            const e = r[n];
            let i = 0;
            if (A & 4) {
              i += e;
            }
            if (A & 2) {
              i += e >> 1;
            }
            if (A & 1) {
              i += e >> 2;
            }
            i += e >> 3;
            s[t++] = A & 8 ? -i : i;
          }
        }
      }
      return s;
    })();
    let u = 0;
    while (u < g) {
      n = A.readInt16();
      B = A.readUint8();
      A.position++;
      if (B > 88) {
        B = 88;
      }
      t[u++] = n / 32768;
      const e = Math.min(E, g - u);
      const r = u;
      while (u - r < e) {
        c = A.readUint8();
        i = c & 15;
        a = Q[B * 16 + i];
        B += o[i];
        if (B > 88) {
          B = 88;
        } else if (B < 0) {
          B = 0;
        }
        n += a;
        if (n > 32767) {
          n = 32767;
        } else if (n < -32768) {
          n = -32768;
        }
        t[u++] = n / 32768;
        i = (c >> 4) & 15;
        a = Q[B * 16 + i];
        B += o[i];
        if (B > 88) {
          B = 88;
        } else if (B < 0) {
          B = 0;
        }
        n += a;
        if (n > 32767) {
          n = 32767;
        } else if (n < -32768) {
          n = -32768;
        }
        t[u++] = n / 32768;
      }
    }
  }
};
