const n = Math.sqrt(3);
const i = Math.sqrt(5);
const r = (n - 1) * 0.5;
const o = (3 - n) / 6;
const s = 1 / 6;
const a = (i - 1) / 4;
const B = (5 - i) / 20;
const c = (A) => Math.floor(A) | 0;
const g = new Float64Array([
  1, 1, -1, 1, 1, -1, -1, -1, 1, 0, -1, 0, 1, 0, -1, 0, 0, 1, 0, -1, 0, 1, 0,
  -1,
]);
const E = new Float64Array([
  1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0,
  -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1,
]);
const Q = new Float64Array([
  0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1,
  0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1,
  -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1,
  0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1,
  -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0,
  -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0,
]);
export function createNoise2D(A = Math.random) {
  const e = buildPermutationTable(A);
  const t = new Float64Array(e).map((A) => g[(A % 12) * 2]);
  const n = new Float64Array(e).map((A) => g[(A % 12) * 2 + 1]);
  return function (A, i) {
    let s = 0;
    let a = 0;
    let B = 0;
    const g = (A + i) * r;
    const E = c(A + g);
    const Q = c(i + g);
    const u = (E + Q) * o;
    const l = A - (E - u);
    const h = i - (Q - u);
    let w;
    let C;
    if (l > h) {
      w = 1;
      C = 0;
    } else {
      w = 0;
      C = 1;
    }
    const I = l - w + o;
    const M = h - C + o;
    const d = l - 1 + o * 2;
    const p = h - 1 + o * 2;
    const m = E & 255;
    const f = Q & 255;
    let F = 0.5 - l * l - h * h;
    if (F >= 0) {
      const A = m + e[f];
      F *= F;
      s = F * F * (t[A] * l + n[A] * h);
    }
    let D = 0.5 - I * I - M * M;
    if (D >= 0) {
      const A = m + w + e[f + C];
      D *= D;
      a = D * D * (t[A] * I + n[A] * M);
    }
    let Y = 0.5 - d * d - p * p;
    if (Y >= 0) {
      const A = m + 1 + e[f + 1];
      Y *= Y;
      B = Y * Y * (t[A] * d + n[A] * p);
    }
    return (s + a + B) * 70;
  };
}
export function createNoise3D(A = Math.random) {
  const e = buildPermutationTable(A);
  const t = new Float64Array(e).map((A) => E[(A % 12) * 3]);
  const n = new Float64Array(e).map((A) => E[(A % 12) * 3 + 1]);
  const i = new Float64Array(e).map((A) => E[(A % 12) * 3 + 2]);
  return function (A, r, o) {
    let a;
    let B;
    let g;
    let E;
    const Q = (A + r + o) * (1 / 3);
    const u = c(A + Q);
    const l = c(r + Q);
    const h = c(o + Q);
    const w = (u + l + h) * s;
    const C = A - (u - w);
    const I = r - (l - w);
    const M = o - (h - w);
    let d;
    let p;
    let m;
    let f;
    let F;
    let D;
    if (C >= I) {
      if (I >= M) {
        d = 1;
        p = 0;
        m = 0;
        f = 1;
        F = 1;
        D = 0;
      } else if (C >= M) {
        d = 1;
        p = 0;
        m = 0;
        f = 1;
        F = 0;
        D = 1;
      } else {
        d = 0;
        p = 0;
        m = 1;
        f = 1;
        F = 0;
        D = 1;
      }
    } else if (I < M) {
      d = 0;
      p = 0;
      m = 1;
      f = 0;
      F = 1;
      D = 1;
    } else if (C < M) {
      d = 0;
      p = 1;
      m = 0;
      f = 0;
      F = 1;
      D = 1;
    } else {
      d = 0;
      p = 1;
      m = 0;
      f = 1;
      F = 1;
      D = 0;
    }
    const Y = C - d + s;
    const N = I - p + s;
    const y = M - m + s;
    const U = C - f + s * 2;
    const T = I - F + s * 2;
    const x = M - D + s * 2;
    const R = C - 1 + 0.5;
    const G = I - 1 + 0.5;
    const b = M - 1 + 0.5;
    const S = u & 255;
    const H = l & 255;
    const v = h & 255;
    let k = 0.6 - C * C - I * I - M * M;
    if (k < 0) {
      a = 0;
    } else {
      const A = S + e[H + e[v]];
      k *= k;
      a = k * k * (t[A] * C + n[A] * I + i[A] * M);
    }
    let j = 0.6 - Y * Y - N * N - y * y;
    if (j < 0) {
      B = 0;
    } else {
      const A = S + d + e[H + p + e[v + m]];
      j *= j;
      B = j * j * (t[A] * Y + n[A] * N + i[A] * y);
    }
    let J = 0.6 - U * U - T * T - x * x;
    if (J < 0) {
      g = 0;
    } else {
      const A = S + f + e[H + F + e[v + D]];
      J *= J;
      g = J * J * (t[A] * U + n[A] * T + i[A] * x);
    }
    let z = 0.6 - R * R - G * G - b * b;
    if (z < 0) {
      E = 0;
    } else {
      const A = S + 1 + e[H + 1 + e[v + 1]];
      z *= z;
      E = z * z * (t[A] * R + n[A] * G + i[A] * b);
    }
    return (a + B + g + E) * 32;
  };
}
export function createNoise4D(A = Math.random) {
  const e = buildPermutationTable(A);
  const t = new Float64Array(e).map((A) => Q[(A % 32) * 4]);
  const n = new Float64Array(e).map((A) => Q[(A % 32) * 4 + 1]);
  const i = new Float64Array(e).map((A) => Q[(A % 32) * 4 + 2]);
  const r = new Float64Array(e).map((A) => Q[(A % 32) * 4 + 3]);
  return function (A, o, s, g) {
    let E;
    let Q;
    let u;
    let l;
    let h;
    const w = (A + o + s + g) * a;
    const C = c(A + w);
    const I = c(o + w);
    const M = c(s + w);
    const d = c(g + w);
    const p = (C + I + M + d) * B;
    const m = A - (C - p);
    const f = o - (I - p);
    const F = s - (M - p);
    const D = g - (d - p);
    let Y = 0;
    let N = 0;
    let y = 0;
    let U = 0;
    if (m > f) {
      Y++;
    } else {
      N++;
    }
    if (m > F) {
      Y++;
    } else {
      y++;
    }
    if (m > D) {
      Y++;
    } else {
      U++;
    }
    if (f > F) {
      N++;
    } else {
      y++;
    }
    if (f > D) {
      N++;
    } else {
      U++;
    }
    if (F > D) {
      y++;
    } else {
      U++;
    }
    const T = Y >= 3 ? 1 : 0;
    const x = N >= 3 ? 1 : 0;
    const R = y >= 3 ? 1 : 0;
    const G = U >= 3 ? 1 : 0;
    const b = Y >= 2 ? 1 : 0;
    const S = N >= 2 ? 1 : 0;
    const H = y >= 2 ? 1 : 0;
    const v = U >= 2 ? 1 : 0;
    const k = Y >= 1 ? 1 : 0;
    const j = N >= 1 ? 1 : 0;
    const J = y >= 1 ? 1 : 0;
    const z = U >= 1 ? 1 : 0;
    const L = m - T + B;
    const O = f - x + B;
    const P = F - R + B;
    const V = D - G + B;
    const W = m - b + B * 2;
    const K = f - S + B * 2;
    const X = F - H + B * 2;
    const _ = D - v + B * 2;
    const Z = m - k + B * 3;
    const q = f - j + B * 3;
    const $ = F - J + B * 3;
    const AA = D - z + B * 3;
    const eA = m - 1 + B * 4;
    const tA = f - 1 + B * 4;
    const nA = F - 1 + B * 4;
    const iA = D - 1 + B * 4;
    const rA = C & 255;
    const oA = I & 255;
    const sA = M & 255;
    const aA = d & 255;
    let BA = 0.6 - m * m - f * f - F * F - D * D;
    if (BA < 0) {
      E = 0;
    } else {
      const A = rA + e[oA + e[sA + e[aA]]];
      BA *= BA;
      E = BA * BA * (t[A] * m + n[A] * f + i[A] * F + r[A] * D);
    }
    let cA = 0.6 - L * L - O * O - P * P - V * V;
    if (cA < 0) {
      Q = 0;
    } else {
      const A = rA + T + e[oA + x + e[sA + R + e[aA + G]]];
      cA *= cA;
      Q = cA * cA * (t[A] * L + n[A] * O + i[A] * P + r[A] * V);
    }
    let gA = 0.6 - W * W - K * K - X * X - _ * _;
    if (gA < 0) {
      u = 0;
    } else {
      const A = rA + b + e[oA + S + e[sA + H + e[aA + v]]];
      gA *= gA;
      u = gA * gA * (t[A] * W + n[A] * K + i[A] * X + r[A] * _);
    }
    let EA = 0.6 - Z * Z - q * q - $ * $ - AA * AA;
    if (EA < 0) {
      l = 0;
    } else {
      const A = rA + k + e[oA + j + e[sA + J + e[aA + z]]];
      EA *= EA;
      l = EA * EA * (t[A] * Z + n[A] * q + i[A] * $ + r[A] * AA);
    }
    let QA = 0.6 - eA * eA - tA * tA - nA * nA - iA * iA;
    if (QA < 0) {
      h = 0;
    } else {
      const A = rA + 1 + e[oA + 1 + e[sA + 1 + e[aA + 1]]];
      QA *= QA;
      h = QA * QA * (t[A] * eA + n[A] * tA + i[A] * nA + r[A] * iA);
    }
    return (E + Q + u + l + h) * 27;
  };
}
export function buildPermutationTable(A) {
  const e = new Uint8Array(512);
  for (let A = 0; A < 256; A++) {
    e[A] = A;
  }
  for (let t = 0; t < 255; t++) {
    const n = t + ~~(A() * (256 - t));
    const i = e[t];
    e[t] = e[n];
    e[n] = i;
  }
  for (let A = 256; A < 512; A++) {
    e[A] = e[A - 256];
  }
  return e;
}
