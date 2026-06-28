const n = require("./4.js");
const i = require("./1.js");
const r = require("./3.js");
const o = require("./430.js");
const s = require("./431.js").createNoise3D;
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.noise;
    this.seed = 123;
    this.size = 50;
    this.generator = new o(this.seed);
  }
  getInfo() {
    return {
      id: "iygPerlin",
      name: "Perlin Noise",
      color1: "#525252",
      color2: "#636363",
      blocks: [
        {
          opcode: "GetNoise",
          blockType: i.REPORTER,
          text: n({
            id: "iygPerlin.GetNoise",
            default:
              "Get perlin noise with seed [SEED] and octave [OCTAVE] at x [X], y [Y], and z [Z]",
            description:
              "Get seeded perlin noise at a specified x and y and z.",
          }),
          arguments: {
            SEED: {
              type: r.NUMBER,
              defaultValue: 123,
            },
            OCTAVE: {
              type: r.NUMBER,
              defaultValue: 4,
            },
            X: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            Z: {
              type: r.NUMBER,
              defaultValue: 0,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "GetRandomNoise",
          blockType: i.REPORTER,
          text: n({
            id: "iygPerlin.GetRandomNoise",
            default: "Get noise with seed [SEED] at x [X], y [Y], and z [Z]",
            description:
              "Get seeded noise with a specified seed at a specified x and y and z.",
          }),
          arguments: {
            SEED: {
              type: r.NUMBER,
              defaultValue: 123,
            },
            X: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            Z: {
              type: r.NUMBER,
              defaultValue: 0,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "GeneratePerlinNoise",
          blockType: i.COMMAND,
          text: n({
            id: "iygPerlin.GeneratePerlinNoise",
            default:
              "Pre-generate perlin noise with seed [SEED] and octave [OCTAVE]",
            description: "Pre-generate seeded perlin noise.",
          }),
          arguments: {
            SEED: {
              type: r.NUMBER,
              defaultValue: 123,
            },
            OCTAVE: {
              type: r.NUMBER,
              defaultValue: 4,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "GenerateRandomNoise",
          blockType: i.COMMAND,
          hideFromPalette: true,
          text: n({
            id: "iygPerlin.GenerateRandomNoise",
            default: "not needed [SEED] [SIZE]",
            description: "Pre-generate seeded noise.",
          }),
          arguments: {
            SEED: {
              type: r.NUMBER,
              defaultValue: 123,
            },
            SIZE: {
              type: r.NUMBER,
              defaultValue: 50,
            },
          },
        },
        {
          opcode: "getSimplexNoise",
          blockType: i.REPORTER,
          hideFromPalette: true,
          text: n({
            id: "iygPerlin.getSimplexNoise",
            default:
              "Get simplex noise with seed [SEED] at x [X], y [Y], and z [Z]",
            description:
              "Get simplex noise with a specified seed at a specified x and y and z.",
          }),
          arguments: {
            SEED: {
              type: r.NUMBER,
              defaultValue: 123,
            },
            X: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            Z: {
              type: r.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "GetNoiseV2",
          blockType: i.REPORTER,
          text: n({
            id: "iygPerlin.GetNoiseV2",
            default:
              "Get perlin noise with seed [SEED] and octave [OCTAVE] at x [X], y [Y], and z [Z]",
            description:
              "Get seeded perlin noise at a specified x and y and z.",
          }),
          arguments: {
            SEED: {
              type: r.NUMBER,
              defaultValue: 123,
            },
            OCTAVE: {
              type: r.NUMBER,
              defaultValue: 4,
            },
            X: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            Z: {
              type: r.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "GetRandomNoiseV2",
          blockType: i.REPORTER,
          text: n({
            id: "iygPerlin.GetRandomNoiseV2",
            default:
              "Get random noise with seed [SEED] at x [X], y [Y], and z [Z]",
            description:
              "Get seeded random noise with a specified seed at a specified x and y and z.",
          }),
          arguments: {
            SEED: {
              type: r.NUMBER,
              defaultValue: 123,
            },
            X: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            Z: {
              type: r.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "GeneratePerlinNoiseV2",
          blockType: i.COMMAND,
          text: n({
            id: "iygPerlin.GeneratePerlinNoiseV2",
            default:
              "Pre-generate perlin noise with seed [SEED] and octave [OCTAVE]",
            description: "Pre-generate seeded perlin noise.",
          }),
          arguments: {
            SEED: {
              type: r.NUMBER,
              defaultValue: 123,
            },
            OCTAVE: {
              type: r.NUMBER,
              defaultValue: 4,
            },
          },
        },
      ],
    };
  }
  goodSeedRandom() {
    this.generator.init_seed(this.seed);
    let A = this.generator.random_incl();
    this.seed = A * 4294967296;
    return A;
  }
  dumbSeedRandom() {
    this.generator.init_seed(this.seed);
    let A = this.generator.random_incl();
    this.seed = (this.seed * 1664525 + 1013904223) % 4294967296;
    return A;
  }
  GeneratePerlinNoise(A, e) {
    A.X = 0;
    A.Y = 0;
    A.Z = 0;
    this.GetNoise(A, e);
  }
  GenerateRandomNoise(A, e) {
    let t = A.SEED;
    let n = A.SIZE;
    if (this.noise == null || t != this.seed) {
      this.noise = new Array(n);
      this.seed = t;
      for (let A = 0; A < n; A++) {
        this.noise[A] = new Array(n);
        for (let e = 0; e < n; e++) {
          this.noise[A][e] = new Array(n);
          for (let t = 0; t < n; t++) {
            this.noise[A][e][t] = this.dumbSeedRandom();
          }
        }
      }
      this.seed = t;
      this.prev_seed = t;
      this.size = n;
    }
    if (n > this.size && t == this.seed) {
      this.seed = this.prev_seed;
      for (let A = this.size; A < n + 1; A++) {
        this.noise[A] = new Array(n);
        for (let e = this.size; e < n + 1; e++) {
          this.noise[A][e] = new Array(n);
          for (let t = this.size; t < n + 1; t++) {
            this.noise[A][e][t] = this.dumbSeedRandom();
          }
        }
      }
    }
  }
  GetRandomNoise(A, e) {
    let t = A.SEED;
    let n = A.X;
    let i = A.Y;
    let r = A.Z;
    let o = this.seed;
    this.seed = t + n + i * 1000 + r * 10000;
    let s = this.dumbSeedRandom();
    this.seed = o;
    return s;
  }
  generatePerlin(A, e, t, n, i, r) {
    const o = (A) => (1 - Math.cos(A * Math.PI)) * 0.5;
    if (this.perlin == null || A != this.seed) {
      this.perlin = new Array(4096);
      this.seed = A;
      for (let A = 0; A < 4096; A++) {
        this.perlin[A] = t();
      }
      this.seed = A;
    }
    if (n < 0) {
      n = -n;
    }
    if (i < 0) {
      i = -i;
    }
    if (r < 0) {
      r = -r;
    }
    let s;
    let a;
    let B;
    let c;
    let g;
    let E = Math.floor(n);
    let Q = Math.floor(i);
    let u = Math.floor(r);
    let l = n - E;
    let h = i - Q;
    let w = r - u;
    let C = 0;
    let I = 0.5;
    for (let A = 0; A < e; A++) {
      let A = E + (Q << 4) + (u << 8);
      s = o(l);
      a = o(h);
      B = this.perlin[A & 4095];
      B += s * (this.perlin[(A + 1) & 4095] - B);
      c = this.perlin[(A + 16) & 4095];
      c += s * (this.perlin[(A + 16 + 1) & 4095] - c);
      B += a * (c - B);
      A += 256;
      c = this.perlin[A & 4095];
      c += s * (this.perlin[(A + 1) & 4095] - c);
      g = this.perlin[(A + 16) & 4095];
      g += s * (this.perlin[(A + 16 + 1) & 4095] - g);
      c += a * (g - c);
      B += o(w) * (c - B);
      C += B * I;
      I *= 0.5;
      E <<= 1;
      l *= 2;
      Q <<= 1;
      h *= 2;
      u <<= 1;
      w *= 2;
      if (l >= 1) {
        E++;
        l--;
      }
      if (h >= 1) {
        Q++;
        h--;
      }
      if (w >= 1) {
        u++;
        w--;
      }
    }
    return C % 1;
  }
  GetNoise(A, e) {
    let t = A.SEED;
    let n = A.OCTAVE === Infinity ? 4 : A.OCTAVE;
    let i = A.X + 0.5;
    let r = A.Y + 0.5;
    let o = A.Z + 0.5;
    return this.generatePerlin(t, n, this.dumbSeedRandom.bind(this), i, r, o);
  }
  GetNoiseV2(A, e) {
    let t = A.SEED;
    let n = A.OCTAVE === Infinity ? 4 : A.OCTAVE;
    let i = A.X + 0.5;
    let r = A.Y + 0.5;
    let o = A.Z + 0.5;
    return this.generatePerlin(t, n, this.goodSeedRandom.bind(this), i, r, o);
  }
  GetRandomNoiseV2(A, e) {
    let t = A.SEED;
    let n = A.X;
    let i = A.Y;
    let r = A.Z;
    let o = this.seed;
    this.seed = t + n * 743 + i * 942 + r * 645;
    let s = this.goodSeedRandom.bind(this)();
    this.seed = o;
    return s;
  }
  GeneratePerlinNoiseV2(A, e) {
    A.X = 0;
    A.Y = 0;
    A.Z = 0;
    this.GetNoiseV2(A, e);
  }
  getSimplexNoise(A) {
    const e = A.SEED;
    const t = A.X;
    const n = A.Y;
    const i = A.Z;
    this.generator.init_seed(e);
    return s(this.generator.random_incl.bind(this.generator))(t, n, i);
  }
};
