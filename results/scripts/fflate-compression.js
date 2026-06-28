/**
 * @file fflate-compression.js
 * @tier rendering
 * @origin webpack module 558.js (webcrack-extracted)
 *
 * fflate fast compression library. Creates Worker blob URLs for background deflate/inflate; imports Three.js workers.
 */

import * as n from "./0.js";
function i(A) {
  return URL.createObjectURL(
    new Blob([A], {
      type: "text/javascript",
    }),
  );
}
/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.6.9
*/
try {
  URL.revokeObjectURL(i(""));
} catch (A) {
  i = function (A) {
    return "data:application/javascript;charset=UTF-8," + encodeURI(A);
  };
  (function (A) {
    return new Worker(A, {
      type: "module",
    });
  });
}
var r = Uint8Array;
var o = Uint16Array;
var s = Uint32Array;
var a = new r([
  0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5,
  5, 5, 0, 0, 0, 0,
]);
var B = new r([
  0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11,
  11, 12, 12, 13, 13, 0, 0,
]);
var c = new r([
  16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
]);
function g(A, e) {
  var t = new o(31);
  for (var n = 0; n < 31; ++n) {
    t[n] = e += 1 << A[n - 1];
  }
  var i = new s(t[30]);
  for (n = 1; n < 30; ++n) {
    for (var r = t[n]; r < t[n + 1]; ++r) {
      i[r] = ((r - t[n]) << 5) | n;
    }
  }
  return [t, i];
}
var E = g(a, 2);
var Q = E[0];
var u = E[1];
Q[28] = 258;
u[258] = 28;
var l = g(B, 0);
var h = l[0];
l[1];
var w = new o(32768);
for (var C = 0; C < 32768; ++C) {
  var I = ((C & 43690) >>> 1) | ((C & 21845) << 1);
  I =
    (((I = ((I & 52428) >>> 2) | ((I & 13107) << 2)) & 61680) >>> 4) |
    ((I & 3855) << 4);
  w[C] = (((I & 65280) >>> 8) | ((I & 255) << 8)) >>> 1;
}
function M(A, e, t) {
  for (var n = A.length, i = 0, r = new o(e); i < n; ++i) {
    ++r[A[i] - 1];
  }
  var s;
  var a = new o(e);
  for (i = 0; i < e; ++i) {
    a[i] = (a[i - 1] + r[i - 1]) << 1;
  }
  if (t) {
    s = new o(1 << e);
    var B = 15 - e;
    for (i = 0; i < n; ++i) {
      if (A[i]) {
        var c = (i << 4) | A[i];
        var g = e - A[i];
        for (var E = a[A[i] - 1]++ << g, Q = E | ((1 << g) - 1); E <= Q; ++E) {
          s[w[E] >>> B] = c;
        }
      }
    }
  } else {
    s = new o(n);
    i = 0;
    for (; i < n; ++i) {
      if (A[i]) {
        s[i] = w[a[A[i] - 1]++] >>> (15 - A[i]);
      }
    }
  }
  return s;
}
var d = new r(288);
for (C = 0; C < 144; ++C) {
  d[C] = 8;
}
for (C = 144; C < 256; ++C) {
  d[C] = 9;
}
for (C = 256; C < 280; ++C) {
  d[C] = 7;
}
for (C = 280; C < 288; ++C) {
  d[C] = 8;
}
var p = new r(32);
for (C = 0; C < 32; ++C) {
  p[C] = 5;
}
var m = M(d, 9, 1);
var f = M(p, 5, 1);
function F(A) {
  var e = A[0];
  for (var t = 1; t < A.length; ++t) {
    if (A[t] > e) {
      e = A[t];
    }
  }
  return e;
}
function D(A, e, t) {
  var n = (e / 8) | 0;
  return ((A[n] | (A[n + 1] << 8)) >> (e & 7)) & t;
}
function Y(A, e) {
  var t = (e / 8) | 0;
  return (A[t] | (A[t + 1] << 8) | (A[t + 2] << 16)) >> (e & 7);
}
function N(A) {
  return ((A / 8) | 0) + (A & 7 && 1);
}
function y(A, e, t) {
  if (e == null || e < 0) {
    e = 0;
  }
  if (t == null || t > A.length) {
    t = A.length;
  }
  var n = new (A instanceof o ? o : A instanceof s ? s : r)(t - e);
  n.set(A.subarray(e, t));
  return n;
}
function U(A, e, t) {
  var n = A.length;
  if (!n || (t && !t.l && n < 5)) {
    return e || new r(0);
  }
  var i = !e || t;
  var o = !t || t.i;
  t ||= {};
  e ||= new r(n * 3);
  function s(A) {
    var t = e.length;
    if (A > t) {
      var n = new r(Math.max(t * 2, A));
      n.set(e);
      e = n;
    }
  }
  var g = t.f || 0;
  var E = t.p || 0;
  var u = t.b || 0;
  var l = t.l;
  var w = t.d;
  var C = t.m;
  var I = t.n;
  var d = n * 8;
  do {
    if (!l) {
      t.f = g = D(A, E, 1);
      var p = D(A, E + 1, 3);
      E += 3;
      if (!p) {
        var U = A[(J = N(E) + 4) - 4] | (A[J - 3] << 8);
        var T = J + U;
        if (T > n) {
          if (o) {
            throw "unexpected EOF";
          }
          break;
        }
        if (i) {
          s(u + U);
        }
        e.set(A.subarray(J, T), u);
        t.b = u += U;
        t.p = E = T * 8;
        continue;
      }
      if (p == 1) {
        l = m;
        w = f;
        C = 9;
        I = 5;
      } else {
        if (p != 2) {
          throw "invalid block type";
        }
        var x = D(A, E, 31) + 257;
        var R = D(A, E + 10, 15) + 4;
        var G = x + D(A, E + 5, 31) + 1;
        E += 14;
        var b = new r(G);
        var S = new r(19);
        for (var H = 0; H < R; ++H) {
          S[c[H]] = D(A, E + H * 3, 7);
        }
        E += R * 3;
        var v = F(S);
        var k = (1 << v) - 1;
        var j = M(S, v, 1);
        for (H = 0; H < G;) {
          var J;
          var z = j[D(A, E, k)];
          E += z & 15;
          if ((J = z >>> 4) < 16) {
            b[H++] = J;
          } else {
            var L = 0;
            var O = 0;
            for (
              J == 16
                ? ((O = 3 + D(A, E, 3)), (E += 2), (L = b[H - 1]))
                : J == 17
                  ? ((O = 3 + D(A, E, 7)), (E += 3))
                  : J == 18 && ((O = 11 + D(A, E, 127)), (E += 7));
              O--;
            ) {
              b[H++] = L;
            }
          }
        }
        var P = b.subarray(0, x);
        var V = b.subarray(x);
        C = F(P);
        I = F(V);
        l = M(P, C, 1);
        w = M(V, I, 1);
      }
      if (E > d) {
        if (o) {
          throw "unexpected EOF";
        }
        break;
      }
    }
    if (i) {
      s(u + 131072);
    }
    var W = (1 << C) - 1;
    var K = (1 << I) - 1;
    for (var X = E; ; X = E) {
      var _ = (L = l[Y(A, E) & W]) >>> 4;
      if ((E += L & 15) > d) {
        if (o) {
          throw "unexpected EOF";
        }
        break;
      }
      if (!L) {
        throw "invalid length/literal";
      }
      if (_ < 256) {
        e[u++] = _;
      } else {
        if (_ == 256) {
          X = E;
          l = null;
          break;
        }
        var Z = _ - 254;
        if (_ > 264) {
          var q = a[(H = _ - 257)];
          Z = D(A, E, (1 << q) - 1) + Q[H];
          E += q;
        }
        var $ = w[Y(A, E) & K];
        var AA = $ >>> 4;
        if (!$) {
          throw "invalid distance";
        }
        E += $ & 15;
        V = h[AA];
        if (AA > 3) {
          q = B[AA];
          V += Y(A, E) & ((1 << q) - 1);
          E += q;
        }
        if (E > d) {
          if (o) {
            throw "unexpected EOF";
          }
          break;
        }
        if (i) {
          s(u + 131072);
        }
        for (var eA = u + Z; u < eA; u += 4) {
          e[u] = e[u - V];
          e[u + 1] = e[u + 1 - V];
          e[u + 2] = e[u + 2 - V];
          e[u + 3] = e[u + 3 - V];
        }
        u = eA;
      }
    }
    t.l = l;
    t.p = X;
    t.b = u;
    if (l) {
      g = 1;
      t.m = C;
      t.d = w;
      t.n = I;
    }
  } while (!g);
  if (u == e.length) {
    return e;
  } else {
    return y(e, 0, u);
  }
}
var T = new r(0);
function x(A) {
  if ((A[0] & 15) != 8 || A[0] >>> 4 > 7 || ((A[0] << 8) | A[1]) % 31) {
    throw "invalid zlib data";
  }
  if (A[1] & 32) {
    throw "invalid zlib data: preset dictionaries not supported";
  }
}
function R(A, e) {
  return U((x(A), A.subarray(2, -4)), e);
}
var G = typeof TextDecoder != "undefined" && new TextDecoder();
try {
  G.decode(T, {
    stream: true,
  });
  1;
} catch (A) {}
function b(A, e, t) {
  const n = t.length - A - 1;
  if (e >= t[n]) {
    return n - 1;
  }
  if (e <= t[A]) {
    return A;
  }
  let i = A;
  let r = n;
  let o = Math.floor((i + r) / 2);
  while (e < t[o] || e >= t[o + 1]) {
    if (e < t[o]) {
      r = o;
    } else {
      i = o;
    }
    o = Math.floor((i + r) / 2);
  }
  return o;
}
function S(A, e, t, n) {
  const i = [];
  const r = [];
  const o = [];
  i[0] = 1;
  for (let s = 1; s <= t; ++s) {
    r[s] = e - n[A + 1 - s];
    o[s] = n[A + s] - e;
    let t = 0;
    for (let A = 0; A < s; ++A) {
      const e = o[A + 1];
      const n = r[s - A];
      const a = i[A] / (e + n);
      i[A] = t + e * a;
      t = n * a;
    }
    i[s] = t;
  }
  return i;
}
function H(A, e) {
  let t = 1;
  for (let e = 2; e <= A; ++e) {
    t *= e;
  }
  let n = 1;
  for (let A = 2; A <= e; ++A) {
    n *= A;
  }
  for (let t = 2; t <= A - e; ++t) {
    n *= t;
  }
  return t / n;
}
function v(A, e, t, i, r) {
  return (function (A) {
    const e = A.length;
    const t = [];
    const i = [];
    for (let r = 0; r < e; ++r) {
      const e = A[r];
      t[r] = new n.Vector3(e.x, e.y, e.z);
      i[r] = e.w;
    }
    const r = [];
    for (let A = 0; A < e; ++A) {
      const e = t[A].clone();
      for (let t = 1; t <= A; ++t) {
        e.sub(r[A - t].clone().multiplyScalar(H(A, t) * i[t]));
      }
      r[A] = e.divideScalar(i[0]);
    }
    return r;
  })(
    (function (A, e, t, i, r) {
      const o = r < A ? r : A;
      const s = [];
      const a = b(A, i, e);
      const B = (function (A, e, t, n, i) {
        const r = [];
        for (let A = 0; A <= t; ++A) {
          r[A] = 0;
        }
        const o = [];
        for (let A = 0; A <= n; ++A) {
          o[A] = r.slice(0);
        }
        const s = [];
        for (let A = 0; A <= t; ++A) {
          s[A] = r.slice(0);
        }
        s[0][0] = 1;
        const a = r.slice(0);
        const B = r.slice(0);
        for (let n = 1; n <= t; ++n) {
          a[n] = e - i[A + 1 - n];
          B[n] = i[A + n] - e;
          let t = 0;
          for (let A = 0; A < n; ++A) {
            const e = B[A + 1];
            const i = a[n - A];
            s[n][A] = e + i;
            const r = s[A][n - 1] / s[n][A];
            s[A][n] = t + e * r;
            t = i * r;
          }
          s[n][n] = t;
        }
        for (let A = 0; A <= t; ++A) {
          o[0][A] = s[A][t];
        }
        for (let A = 0; A <= t; ++A) {
          let e = 0;
          let i = 1;
          const a = [];
          for (let A = 0; A <= t; ++A) {
            a[A] = r.slice(0);
          }
          a[0][0] = 1;
          for (let r = 1; r <= n; ++r) {
            let n = 0;
            const B = A - r;
            const c = t - r;
            if (A >= r) {
              a[i][0] = a[e][0] / s[c + 1][B];
              n = a[i][0] * s[B][c];
            }
            const g = A - 1 <= c ? r - 1 : t - A;
            for (let A = B >= -1 ? 1 : -B; A <= g; ++A) {
              a[i][A] = (a[e][A] - a[e][A - 1]) / s[c + 1][B + A];
              n += a[i][A] * s[B + A][c];
            }
            if (A <= c) {
              a[i][r] = -a[e][r - 1] / s[c + 1][A];
              n += a[i][r] * s[A][c];
            }
            o[r][A] = n;
            const E = e;
            e = i;
            i = E;
          }
        }
        let c = t;
        for (let A = 1; A <= n; ++A) {
          for (let e = 0; e <= t; ++e) {
            o[A][e] *= c;
          }
          c *= t - A;
        }
        return o;
      })(a, i, A, o, e);
      const c = [];
      for (let A = 0; A < t.length; ++A) {
        const e = t[A].clone();
        const n = e.w;
        e.x *= n;
        e.y *= n;
        e.z *= n;
        c[A] = e;
      }
      for (let e = 0; e <= o; ++e) {
        const t = c[a - A].clone().multiplyScalar(B[e][0]);
        for (let n = 1; n <= A; ++n) {
          t.add(c[a - A + n].clone().multiplyScalar(B[e][n]));
        }
        s[e] = t;
      }
      for (let A = o + 1; A <= r + 1; ++A) {
        s[A] = new n.Vector4(0, 0, 0);
      }
      return s;
    })(A, e, t, i, r),
  );
}
class k extends n.Curve {
  constructor(A, e, t, i, r) {
    super();
    this.degree = A;
    this.knots = e;
    this.controlPoints = [];
    this.startKnot = i || 0;
    this.endKnot = r || this.knots.length - 1;
    for (let A = 0; A < t.length; ++A) {
      const e = t[A];
      this.controlPoints[A] = new n.Vector4(e.x, e.y, e.z, e.w);
    }
  }
  getPoint(A, e = new n.Vector3()) {
    const t =
      this.knots[this.startKnot] +
      A * (this.knots[this.endKnot] - this.knots[this.startKnot]);
    const i = (function (A, e, t, i) {
      const r = b(A, i, e);
      const o = S(r, i, A, e);
      const s = new n.Vector4(0, 0, 0, 0);
      for (let e = 0; e <= A; ++e) {
        const n = t[r - A + e];
        const i = o[e];
        const a = n.w * i;
        s.x += n.x * a;
        s.y += n.y * a;
        s.z += n.z * a;
        s.w += n.w * i;
      }
      return s;
    })(this.degree, this.knots, this.controlPoints, t);
    if (i.w !== 1) {
      i.divideScalar(i.w);
    }
    return e.set(i.x, i.y, i.z);
  }
  getTangent(A, e = new n.Vector3()) {
    const t =
      this.knots[0] + A * (this.knots[this.knots.length - 1] - this.knots[0]);
    const i = v(this.degree, this.knots, this.controlPoints, t, 1);
    e.copy(i[1]).normalize();
    return e;
  }
}
let j;
let J;
let z;
export class FBXLoader extends n.Loader {
  constructor(A) {
    super(A);
  }
  load(A, e, t, i) {
    const r = this;
    const o = r.path === "" ? n.LoaderUtils.extractUrlBase(A) : r.path;
    const s = new n.FileLoader(this.manager);
    s.setPath(r.path);
    s.setResponseType("arraybuffer");
    s.setRequestHeader(r.requestHeader);
    s.setWithCredentials(r.withCredentials);
    s.load(
      A,
      function (t) {
        try {
          e(r.parse(t, o));
        } catch (e) {
          if (i) {
            i(e);
          } else {
            console.error(e);
          }
          r.manager.itemError(A);
        }
      },
      t,
      i,
    );
  }
  parse(A, e) {
    if (
      (function (A) {
        const e = "Kaydara FBX Binary  \0";
        return A.byteLength >= e.length && e === oA(A, 0, e.length);
      })(A)
    ) {
      j = new K().parse(A);
    } else {
      const e = oA(A);
      if (
        !(function (A) {
          const e = [
            "K",
            "a",
            "y",
            "d",
            "a",
            "r",
            "a",
            "\\",
            "F",
            "B",
            "X",
            "\\",
            "B",
            "i",
            "n",
            "a",
            "r",
            "y",
            "\\",
            "\\",
          ];
          let t = 0;
          function n(e) {
            const n = A[e - 1];
            A = A.slice(t + e);
            t++;
            return n;
          }
          for (let A = 0; A < e.length; ++A) {
            if (n(1) === e[A]) {
              return false;
            }
          }
          return true;
        })(e)
      ) {
        throw new Error("THREE.FBXLoader: Unknown format.");
      }
      if (Z(e) < 7000) {
        throw new Error(
          "THREE.FBXLoader: FBX version not supported, FileVersion: " + Z(e),
        );
      }
      j = new W().parse(e);
    }
    const t = new n.TextureLoader(this.manager)
      .setPath(this.resourcePath || e)
      .setCrossOrigin(this.crossOrigin);
    return new O(t, this.manager).parse(j);
  }
}
class O {
  constructor(A, e) {
    this.textureLoader = A;
    this.manager = e;
  }
  parse() {
    J = this.parseConnections();
    const A = this.parseImages();
    const e = this.parseTextures(A);
    const t = this.parseMaterials(e);
    const n = this.parseDeformers();
    const i = new P().parse(n);
    this.parseScene(n, i, t);
    return z;
  }
  parseConnections() {
    const A = new Map();
    if ("Connections" in j) {
      j.Connections.connections.forEach(function (e) {
        const t = e[0];
        const n = e[1];
        const i = e[2];
        if (!A.has(t)) {
          A.set(t, {
            parents: [],
            children: [],
          });
        }
        const r = {
          ID: n,
          relationship: i,
        };
        A.get(t).parents.push(r);
        if (!A.has(n)) {
          A.set(n, {
            parents: [],
            children: [],
          });
        }
        const o = {
          ID: t,
          relationship: i,
        };
        A.get(n).children.push(o);
      });
    }
    return A;
  }
  parseImages() {
    const A = {};
    const e = {};
    if ("Video" in j.Objects) {
      const t = j.Objects.Video;
      for (const n in t) {
        const i = t[n];
        A[parseInt(n)] = i.RelativeFilename || i.Filename;
        if ("Content" in i) {
          const A =
            i.Content instanceof ArrayBuffer && i.Content.byteLength > 0;
          const r = typeof i.Content == "string" && i.Content !== "";
          if (A || r) {
            const A = this.parseImage(t[n]);
            e[i.RelativeFilename || i.Filename] = A;
          }
        }
      }
    }
    for (const t in A) {
      const n = A[t];
      if (e[n] !== undefined) {
        A[t] = e[n];
      } else {
        A[t] = A[t].split("\\").pop();
      }
    }
    return A;
  }
  parseImage(A) {
    const e = A.Content;
    const t = A.RelativeFilename || A.Filename;
    const n = t.slice(t.lastIndexOf(".") + 1).toLowerCase();
    let i;
    switch (n) {
      case "bmp":
        i = "image/bmp";
        break;
      case "jpg":
      case "jpeg":
        i = "image/jpeg";
        break;
      case "png":
        i = "image/png";
        break;
      case "tif":
        i = "image/tiff";
        break;
      case "tga":
        if (this.manager.getHandler(".tga") === null) {
          console.warn("FBXLoader: TGA loader not found, skipping ", t);
        }
        i = "image/tga";
        break;
      default:
        console.warn('FBXLoader: Image type "' + n + '" is not supported.');
        return;
    }
    if (typeof e == "string") {
      return "data:" + i + ";base64," + e;
    }
    {
      const A = new Uint8Array(e);
      return window.URL.createObjectURL(
        new Blob([A], {
          type: i,
        }),
      );
    }
  }
  parseTextures(A) {
    const e = new Map();
    if ("Texture" in j.Objects) {
      const t = j.Objects.Texture;
      for (const n in t) {
        const i = this.parseTexture(t[n], A);
        e.set(parseInt(n), i);
      }
    }
    return e;
  }
  parseTexture(A, e) {
    const t = this.loadTexture(A, e);
    t.ID = A.id;
    t.name = A.attrName;
    const i = A.WrapModeU;
    const r = A.WrapModeV;
    const o = i !== undefined ? i.value : 0;
    const s = r !== undefined ? r.value : 0;
    t.wrapS = o === 0 ? n.RepeatWrapping : n.ClampToEdgeWrapping;
    t.wrapT = s === 0 ? n.RepeatWrapping : n.ClampToEdgeWrapping;
    if ("Scaling" in A) {
      const e = A.Scaling.value;
      t.repeat.x = e[0];
      t.repeat.y = e[1];
    }
    if ("Translation" in A) {
      const e = A.Translation.value;
      t.offset.x = e[0];
      t.offset.y = e[1];
    }
    return t;
  }
  loadTexture(A, e) {
    let t;
    const i = this.textureLoader.path;
    const r = J.get(A.id).children;
    let o;
    if (r !== undefined && r.length > 0 && e[r[0].ID] !== undefined) {
      t = e[r[0].ID];
      if (t.indexOf("blob:") === 0 || t.indexOf("data:") === 0) {
        this.textureLoader.setPath(undefined);
      }
    }
    const s = A.FileName.slice(-3).toLowerCase();
    if (s === "tga") {
      const e = this.manager.getHandler(".tga");
      if (e === null) {
        console.warn(
          "FBXLoader: TGA loader not found, creating placeholder texture for",
          A.RelativeFilename,
        );
        o = new n.Texture();
      } else {
        e.setPath(this.textureLoader.path);
        o = e.load(t);
      }
    } else if (s === "psd") {
      console.warn(
        "FBXLoader: PSD textures are not supported, creating placeholder texture for",
        A.RelativeFilename,
      );
      o = new n.Texture();
    } else {
      o = this.textureLoader.load(t);
    }
    this.textureLoader.setPath(i);
    return o;
  }
  parseMaterials(A) {
    const e = new Map();
    if ("Material" in j.Objects) {
      const t = j.Objects.Material;
      for (const n in t) {
        const i = this.parseMaterial(t[n], A);
        if (i !== null) {
          e.set(parseInt(n), i);
        }
      }
    }
    return e;
  }
  parseMaterial(A, e) {
    const t = A.id;
    const i = A.attrName;
    let r = A.ShadingModel;
    if (typeof r == "object") {
      r = r.value;
    }
    if (!J.has(t)) {
      return null;
    }
    const o = this.parseParameters(A, e, t);
    let s;
    switch (r.toLowerCase()) {
      case "phong":
        s = new n.MeshPhongMaterial();
        break;
      case "lambert":
        s = new n.MeshLambertMaterial();
        break;
      default:
        console.warn(
          'THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',
          r,
        );
        s = new n.MeshPhongMaterial();
    }
    s.setValues(o);
    s.name = i;
    return s;
  }
  parseParameters(A, e, t) {
    const i = {};
    if (A.BumpFactor) {
      i.bumpScale = A.BumpFactor.value;
    }
    if (A.Diffuse) {
      i.color = new n.Color().fromArray(A.Diffuse.value).convertSRGBToLinear();
    } else if (
      !!A.DiffuseColor &&
      (A.DiffuseColor.type === "Color" || A.DiffuseColor.type === "ColorRGB")
    ) {
      i.color = new n.Color()
        .fromArray(A.DiffuseColor.value)
        .convertSRGBToLinear();
    }
    if (A.DisplacementFactor) {
      i.displacementScale = A.DisplacementFactor.value;
    }
    if (A.Emissive) {
      i.emissive = new n.Color()
        .fromArray(A.Emissive.value)
        .convertSRGBToLinear();
    } else if (
      !!A.EmissiveColor &&
      (A.EmissiveColor.type === "Color" || A.EmissiveColor.type === "ColorRGB")
    ) {
      i.emissive = new n.Color()
        .fromArray(A.EmissiveColor.value)
        .convertSRGBToLinear();
    }
    if (A.EmissiveFactor) {
      i.emissiveIntensity = parseFloat(A.EmissiveFactor.value);
    }
    if (A.Opacity) {
      i.opacity = parseFloat(A.Opacity.value);
    }
    if (i.opacity < 1) {
      i.transparent = true;
    }
    if (A.ReflectionFactor) {
      i.reflectivity = A.ReflectionFactor.value;
    }
    if (A.Shininess) {
      i.shininess = A.Shininess.value;
    }
    if (A.Specular) {
      i.specular = new n.Color()
        .fromArray(A.Specular.value)
        .convertSRGBToLinear();
    } else if (A.SpecularColor && A.SpecularColor.type === "Color") {
      i.specular = new n.Color()
        .fromArray(A.SpecularColor.value)
        .convertSRGBToLinear();
    }
    const r = this;
    J.get(t).children.forEach(function (A) {
      const t = A.relationship;
      switch (t) {
        case "Bump":
          i.bumpMap = r.getTexture(e, A.ID);
          break;
        case "Maya|TEX_ao_map":
          i.aoMap = r.getTexture(e, A.ID);
          break;
        case "DiffuseColor":
        case "Maya|TEX_color_map":
          i.map = r.getTexture(e, A.ID);
          if (i.map !== undefined) {
            i.map.colorSpace = n.SRGBColorSpace;
          }
          break;
        case "DisplacementColor":
          i.displacementMap = r.getTexture(e, A.ID);
          break;
        case "EmissiveColor":
          i.emissiveMap = r.getTexture(e, A.ID);
          if (i.emissiveMap !== undefined) {
            i.emissiveMap.colorSpace = n.SRGBColorSpace;
          }
          break;
        case "NormalMap":
        case "Maya|TEX_normal_map":
          i.normalMap = r.getTexture(e, A.ID);
          break;
        case "ReflectionColor":
          i.envMap = r.getTexture(e, A.ID);
          if (i.envMap !== undefined) {
            i.envMap.mapping = n.EquirectangularReflectionMapping;
            i.envMap.colorSpace = n.SRGBColorSpace;
          }
          break;
        case "SpecularColor":
          i.specularMap = r.getTexture(e, A.ID);
          if (i.specularMap !== undefined) {
            i.specularMap.colorSpace = n.SRGBColorSpace;
          }
          break;
        case "TransparentColor":
        case "TransparencyFactor":
          i.alphaMap = r.getTexture(e, A.ID);
          i.transparent = true;
          break;
        case "AmbientColor":
        case "ShininessExponent":
        case "SpecularFactor":
        case "VectorDisplacementColor":
        default:
          console.warn(
            "THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",
            t,
          );
      }
    });
    return i;
  }
  getTexture(A, e) {
    if ("LayeredTexture" in j.Objects && e in j.Objects.LayeredTexture) {
      console.warn(
        "THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer.",
      );
      e = J.get(e).children[0].ID;
    }
    return A.get(e);
  }
  parseDeformers() {
    const A = {};
    const e = {};
    if ("Deformer" in j.Objects) {
      const t = j.Objects.Deformer;
      for (const n in t) {
        const i = t[n];
        const r = J.get(parseInt(n));
        if (i.attrType === "Skin") {
          const e = this.parseSkeleton(r, t);
          e.ID = n;
          if (r.parents.length > 1) {
            console.warn(
              "THREE.FBXLoader: skeleton attached to more than one geometry is not supported.",
            );
          }
          e.geometryID = r.parents[0].ID;
          A[n] = e;
        } else if (i.attrType === "BlendShape") {
          const A = {
            id: n,
          };
          A.rawTargets = this.parseMorphTargets(r, t);
          A.id = n;
          if (r.parents.length > 1) {
            console.warn(
              "THREE.FBXLoader: morph target attached to more than one geometry is not supported.",
            );
          }
          e[n] = A;
        }
      }
    }
    return {
      skeletons: A,
      morphTargets: e,
    };
  }
  parseSkeleton(A, e) {
    const t = [];
    A.children.forEach(function (A) {
      const i = e[A.ID];
      if (i.attrType !== "Cluster") {
        return;
      }
      const r = {
        ID: A.ID,
        indices: [],
        weights: [],
        transformLink: new n.Matrix4().fromArray(i.TransformLink.a),
      };
      if ("Indexes" in i) {
        r.indices = i.Indexes.a;
        r.weights = i.Weights.a;
      }
      t.push(r);
    });
    return {
      rawBones: t,
      bones: [],
    };
  }
  parseMorphTargets(A, e) {
    const t = [];
    for (let n = 0; n < A.children.length; n++) {
      const i = A.children[n];
      const r = e[i.ID];
      const o = {
        name: r.attrName,
        initialWeight: r.DeformPercent,
        id: r.id,
        fullWeights: r.FullWeights.a,
      };
      if (r.attrType !== "BlendShapeChannel") {
        return;
      }
      o.geoID = J.get(parseInt(i.ID)).children.filter(function (A) {
        return A.relationship === undefined;
      })[0].ID;
      t.push(o);
    }
    return t;
  }
  parseScene(A, e, t) {
    z = new n.Group();
    const i = this.parseModels(A.skeletons, e, t);
    const r = j.Objects.Model;
    const o = this;
    i.forEach(function (A) {
      const e = r[A.ID];
      o.setLookAtProperties(A, e);
      J.get(A.ID).parents.forEach(function (e) {
        const t = i.get(e.ID);
        if (t !== undefined) {
          t.add(A);
        }
      });
      if (A.parent === null) {
        z.add(A);
      }
    });
    this.bindSkeleton(A.skeletons, e, i);
    this.createAmbientLight();
    z.traverse(function (A) {
      if (A.userData.transformData) {
        if (A.parent) {
          A.userData.transformData.parentMatrix = A.parent.matrix;
          A.userData.transformData.parentMatrixWorld = A.parent.matrixWorld;
        }
        const e = nA(A.userData.transformData);
        A.applyMatrix4(e);
        A.updateWorldMatrix();
      }
    });
    const s = new V().parse();
    if (z.children.length === 1 && z.children[0].isGroup) {
      z.children[0].animations = s;
      z = z.children[0];
    }
    z.animations = s;
  }
  parseModels(A, e, t) {
    const i = new Map();
    const r = j.Objects.Model;
    for (const o in r) {
      const s = parseInt(o);
      const a = r[o];
      const B = J.get(s);
      let c = this.buildSkeleton(B, A, s, a.attrName);
      if (!c) {
        switch (a.attrType) {
          case "Camera":
            c = this.createCamera(B);
            break;
          case "Light":
            c = this.createLight(B);
            break;
          case "Mesh":
            c = this.createMesh(B, e, t);
            break;
          case "NurbsCurve":
            c = this.createCurve(B, e);
            break;
          case "LimbNode":
          case "Root":
            c = new n.Bone();
            break;
          case "Null":
          default:
            c = new n.Group();
        }
        c.name = a.attrName
          ? n.PropertyBinding.sanitizeNodeName(a.attrName)
          : "";
        c.ID = s;
      }
      this.getTransformData(c, a);
      i.set(s, c);
    }
    return i;
  }
  buildSkeleton(A, e, t, i) {
    let r = null;
    A.parents.forEach(function (A) {
      for (const o in e) {
        const s = e[o];
        s.rawBones.forEach(function (e, o) {
          if (e.ID === A.ID) {
            const A = r;
            r = new n.Bone();
            r.matrixWorld.copy(e.transformLink);
            r.name = i ? n.PropertyBinding.sanitizeNodeName(i) : "";
            r.ID = t;
            s.bones[o] = r;
            if (A !== null) {
              r.add(A);
            }
          }
        });
      }
    });
    return r;
  }
  createCamera(A) {
    let e;
    let t;
    A.children.forEach(function (A) {
      const e = j.Objects.NodeAttribute[A.ID];
      if (e !== undefined) {
        t = e;
      }
    });
    if (t === undefined) {
      e = new n.Object3D();
    } else {
      let A = 0;
      if (
        t.CameraProjectionType !== undefined &&
        t.CameraProjectionType.value === 1
      ) {
        A = 1;
      }
      let i = 1;
      if (t.NearPlane !== undefined) {
        i = t.NearPlane.value / 1000;
      }
      let r = 1000;
      if (t.FarPlane !== undefined) {
        r = t.FarPlane.value / 1000;
      }
      let o = window.innerWidth;
      let s = window.innerHeight;
      if (t.AspectWidth !== undefined && t.AspectHeight !== undefined) {
        o = t.AspectWidth.value;
        s = t.AspectHeight.value;
      }
      const a = o / s;
      let B = 45;
      if (t.FieldOfView !== undefined) {
        B = t.FieldOfView.value;
      }
      const c = t.FocalLength ? t.FocalLength.value : null;
      switch (A) {
        case 0:
          e = new n.PerspectiveCamera(B, a, i, r);
          if (c !== null) {
            e.setFocalLength(c);
          }
          break;
        case 1:
          e = new n.OrthographicCamera(-o / 2, o / 2, s / 2, -s / 2, i, r);
          break;
        default:
          console.warn("THREE.FBXLoader: Unknown camera type " + A + ".");
          e = new n.Object3D();
      }
    }
    return e;
  }
  createLight(A) {
    let e;
    let t;
    A.children.forEach(function (A) {
      const e = j.Objects.NodeAttribute[A.ID];
      if (e !== undefined) {
        t = e;
      }
    });
    if (t === undefined) {
      e = new n.Object3D();
    } else {
      let A;
      A = t.LightType === undefined ? 0 : t.LightType.value;
      let i = 16777215;
      if (t.Color !== undefined) {
        i = new n.Color().fromArray(t.Color.value).convertSRGBToLinear();
      }
      let r = t.Intensity === undefined ? 1 : t.Intensity.value / 100;
      if (
        t.CastLightOnObject !== undefined &&
        t.CastLightOnObject.value === 0
      ) {
        r = 0;
      }
      let o = 0;
      if (t.FarAttenuationEnd !== undefined) {
        o =
          t.EnableFarAttenuation !== undefined &&
          t.EnableFarAttenuation.value === 0
            ? 0
            : t.FarAttenuationEnd.value;
      }
      const s = 1;
      switch (A) {
        case 0:
          e = new n.PointLight(i, r, o, s);
          break;
        case 1:
          e = new n.DirectionalLight(i, r);
          break;
        case 2:
          let A = Math.PI / 3;
          if (t.InnerAngle !== undefined) {
            A = n.MathUtils.degToRad(t.InnerAngle.value);
          }
          let a = 0;
          if (t.OuterAngle !== undefined) {
            a = n.MathUtils.degToRad(t.OuterAngle.value);
            a = Math.max(a, 1);
          }
          e = new n.SpotLight(i, r, o, A, a, s);
          break;
        default:
          console.warn(
            "THREE.FBXLoader: Unknown light type " +
              t.LightType.value +
              ", defaulting to a PointLight.",
          );
          e = new n.PointLight(i, r);
      }
      if (t.CastShadows !== undefined && t.CastShadows.value === 1) {
        e.castShadow = true;
      }
    }
    return e;
  }
  createMesh(A, e, t) {
    let i;
    let r = null;
    let o = null;
    const s = [];
    A.children.forEach(function (A) {
      if (e.has(A.ID)) {
        r = e.get(A.ID);
      }
      if (t.has(A.ID)) {
        s.push(t.get(A.ID));
      }
    });
    if (s.length > 1) {
      o = s;
    } else if (s.length > 0) {
      o = s[0];
    } else {
      o = new n.MeshPhongMaterial({
        color: 13421772,
      });
      s.push(o);
    }
    if ("color" in r.attributes) {
      s.forEach(function (A) {
        A.vertexColors = true;
      });
    }
    if (r.FBX_Deformer) {
      i = new n.SkinnedMesh(r, o);
      i.normalizeSkinWeights();
    } else {
      i = new n.Mesh(r, o);
    }
    return i;
  }
  createCurve(A, e) {
    const t = A.children.reduce(function (A, t) {
      if (e.has(t.ID)) {
        A = e.get(t.ID);
      }
      return A;
    }, null);
    const i = new n.LineBasicMaterial({
      color: 3342591,
      linewidth: 1,
    });
    return new n.Line(t, i);
  }
  getTransformData(A, e) {
    const t = {};
    if ("InheritType" in e) {
      t.inheritType = parseInt(e.InheritType.value);
    }
    t.eulerOrder = "RotationOrder" in e ? iA(e.RotationOrder.value) : "ZYX";
    if ("Lcl_Translation" in e) {
      t.translation = e.Lcl_Translation.value;
    }
    if ("PreRotation" in e) {
      t.preRotation = e.PreRotation.value;
    }
    if ("Lcl_Rotation" in e) {
      t.rotation = e.Lcl_Rotation.value;
    }
    if ("PostRotation" in e) {
      t.postRotation = e.PostRotation.value;
    }
    if ("Lcl_Scaling" in e) {
      t.scale = e.Lcl_Scaling.value;
    }
    if ("ScalingOffset" in e) {
      t.scalingOffset = e.ScalingOffset.value;
    }
    if ("ScalingPivot" in e) {
      t.scalingPivot = e.ScalingPivot.value;
    }
    if ("RotationOffset" in e) {
      t.rotationOffset = e.RotationOffset.value;
    }
    if ("RotationPivot" in e) {
      t.rotationPivot = e.RotationPivot.value;
    }
    A.userData.transformData = t;
  }
  setLookAtProperties(A, e) {
    if ("LookAtProperty" in e) {
      J.get(A.ID).children.forEach(function (e) {
        if (e.relationship === "LookAtProperty") {
          const t = j.Objects.Model[e.ID];
          if ("Lcl_Translation" in t) {
            const e = t.Lcl_Translation.value;
            if (A.target !== undefined) {
              A.target.position.fromArray(e);
              z.add(A.target);
            } else {
              A.lookAt(new n.Vector3().fromArray(e));
            }
          }
        }
      });
    }
  }
  bindSkeleton(A, e, t) {
    const i = this.parsePoseNodes();
    for (const r in A) {
      const o = A[r];
      J.get(parseInt(o.ID)).parents.forEach(function (A) {
        if (e.has(A.ID)) {
          const e = A.ID;
          J.get(e).parents.forEach(function (A) {
            if (t.has(A.ID)) {
              t.get(A.ID).bind(new n.Skeleton(o.bones), i[A.ID]);
            }
          });
        }
      });
    }
  }
  parsePoseNodes() {
    const A = {};
    if ("Pose" in j.Objects) {
      const e = j.Objects.Pose;
      for (const t in e) {
        if (e[t].attrType === "BindPose" && e[t].NbPoseNodes > 0) {
          const i = e[t].PoseNode;
          if (Array.isArray(i)) {
            i.forEach(function (e) {
              A[e.Node] = new n.Matrix4().fromArray(e.Matrix.a);
            });
          } else {
            A[i.Node] = new n.Matrix4().fromArray(i.Matrix.a);
          }
        }
      }
    }
    return A;
  }
  createAmbientLight() {
    if ("GlobalSettings" in j && "AmbientColor" in j.GlobalSettings) {
      const A = j.GlobalSettings.AmbientColor.value;
      const e = A[0];
      const t = A[1];
      const i = A[2];
      if (e !== 0 || t !== 0 || i !== 0) {
        const A = new n.Color(e, t, i).convertSRGBToLinear();
        z.add(new n.AmbientLight(A, 1));
      }
    }
  }
}
class P {
  constructor() {
    this.negativeMaterialIndices = false;
  }
  parse(A) {
    const e = new Map();
    if ("Geometry" in j.Objects) {
      const t = j.Objects.Geometry;
      for (const n in t) {
        const i = J.get(parseInt(n));
        const r = this.parseGeometry(i, t[n], A);
        e.set(parseInt(n), r);
      }
    }
    if (this.negativeMaterialIndices === true) {
      console.warn(
        "THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected.",
      );
    }
    return e;
  }
  parseGeometry(A, e, t) {
    switch (e.attrType) {
      case "Mesh":
        return this.parseMeshGeometry(A, e, t);
      case "NurbsCurve":
        return this.parseNurbsGeometry(e);
    }
  }
  parseMeshGeometry(A, e, t) {
    const n = t.skeletons;
    const i = [];
    const r = A.parents.map(function (A) {
      return j.Objects.Model[A.ID];
    });
    if (r.length === 0) {
      return;
    }
    const o = A.children.reduce(function (A, e) {
      if (n[e.ID] !== undefined) {
        A = n[e.ID];
      }
      return A;
    }, null);
    A.children.forEach(function (A) {
      if (t.morphTargets[A.ID] !== undefined) {
        i.push(t.morphTargets[A.ID]);
      }
    });
    const s = r[0];
    const a = {};
    if ("RotationOrder" in s) {
      a.eulerOrder = iA(s.RotationOrder.value);
    }
    if ("InheritType" in s) {
      a.inheritType = parseInt(s.InheritType.value);
    }
    if ("GeometricTranslation" in s) {
      a.translation = s.GeometricTranslation.value;
    }
    if ("GeometricRotation" in s) {
      a.rotation = s.GeometricRotation.value;
    }
    if ("GeometricScaling" in s) {
      a.scale = s.GeometricScaling.value;
    }
    const B = nA(a);
    return this.genGeometry(e, o, i, B);
  }
  genGeometry(A, e, t, i) {
    const r = new n.BufferGeometry();
    if (A.attrName) {
      r.name = A.attrName;
    }
    const o = this.parseGeoNode(A, e);
    const s = this.genBuffers(o);
    const a = new n.Float32BufferAttribute(s.vertex, 3);
    a.applyMatrix4(i);
    r.setAttribute("position", a);
    if (s.colors.length > 0) {
      r.setAttribute("color", new n.Float32BufferAttribute(s.colors, 3));
    }
    if (e) {
      r.setAttribute(
        "skinIndex",
        new n.Uint16BufferAttribute(s.weightsIndices, 4),
      );
      r.setAttribute(
        "skinWeight",
        new n.Float32BufferAttribute(s.vertexWeights, 4),
      );
      r.FBX_Deformer = e;
    }
    if (s.normal.length > 0) {
      const A = new n.Matrix3().getNormalMatrix(i);
      const e = new n.Float32BufferAttribute(s.normal, 3);
      e.applyNormalMatrix(A);
      r.setAttribute("normal", e);
    }
    s.uvs.forEach(function (A, e) {
      const t = e === 0 ? "uv" : `uv${e}`;
      r.setAttribute(t, new n.Float32BufferAttribute(s.uvs[e], 2));
    });
    if (o.material && o.material.mappingType !== "AllSame") {
      let A = s.materialIndex[0];
      let e = 0;
      s.materialIndex.forEach(function (t, n) {
        if (t !== A) {
          r.addGroup(e, n - e, A);
          A = t;
          e = n;
        }
      });
      if (r.groups.length > 0) {
        const e = r.groups[r.groups.length - 1];
        const t = e.start + e.count;
        if (t !== s.materialIndex.length) {
          r.addGroup(t, s.materialIndex.length - t, A);
        }
      }
      if (r.groups.length === 0) {
        r.addGroup(0, s.materialIndex.length, s.materialIndex[0]);
      }
    }
    this.addMorphTargets(r, A, t, i);
    return r;
  }
  parseGeoNode(A, e) {
    const t = {
      vertexPositions: A.Vertices !== undefined ? A.Vertices.a : [],
      vertexIndices:
        A.PolygonVertexIndex !== undefined ? A.PolygonVertexIndex.a : [],
    };
    if (A.LayerElementColor) {
      t.color = this.parseVertexColors(A.LayerElementColor[0]);
    }
    if (A.LayerElementMaterial) {
      t.material = this.parseMaterialIndices(A.LayerElementMaterial[0]);
    }
    if (A.LayerElementNormal) {
      t.normal = this.parseNormals(A.LayerElementNormal[0]);
    }
    if (A.LayerElementUV) {
      t.uv = [];
      let e = 0;
      while (A.LayerElementUV[e]) {
        if (A.LayerElementUV[e].UV) {
          t.uv.push(this.parseUVs(A.LayerElementUV[e]));
        }
        e++;
      }
    }
    t.weightTable = {};
    if (e !== null) {
      t.skeleton = e;
      e.rawBones.forEach(function (A, e) {
        A.indices.forEach(function (n, i) {
          if (t.weightTable[n] === undefined) {
            t.weightTable[n] = [];
          }
          t.weightTable[n].push({
            id: e,
            weight: A.weights[i],
          });
        });
      });
    }
    return t;
  }
  genBuffers(A) {
    const e = {
      vertex: [],
      normal: [],
      colors: [],
      uvs: [],
      materialIndex: [],
      vertexWeights: [],
      weightsIndices: [],
    };
    let t = 0;
    let n = 0;
    let i = false;
    let r = [];
    let o = [];
    let s = [];
    let a = [];
    let B = [];
    let c = [];
    const g = this;
    A.vertexIndices.forEach(function (E, Q) {
      let u;
      let l = false;
      if (E < 0) {
        E ^= -1;
        l = true;
      }
      let h = [];
      let w = [];
      r.push(E * 3, E * 3 + 1, E * 3 + 2);
      if (A.color) {
        const e = AA(Q, t, E, A.color);
        s.push(e[0], e[1], e[2]);
      }
      if (A.skeleton) {
        if (A.weightTable[E] !== undefined) {
          A.weightTable[E].forEach(function (A) {
            w.push(A.weight);
            h.push(A.id);
          });
        }
        if (w.length > 4) {
          if (!i) {
            console.warn(
              "THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights.",
            );
            i = true;
          }
          const A = [0, 0, 0, 0];
          const e = [0, 0, 0, 0];
          w.forEach(function (t, n) {
            let i = t;
            let r = h[n];
            e.forEach(function (e, t, n) {
              if (i > e) {
                n[t] = i;
                i = e;
                const o = A[t];
                A[t] = r;
                r = o;
              }
            });
          });
          h = A;
          w = e;
        }
        while (w.length < 4) {
          w.push(0);
          h.push(0);
        }
        for (let A = 0; A < 4; ++A) {
          B.push(w[A]);
          c.push(h[A]);
        }
      }
      if (A.normal) {
        const e = AA(Q, t, E, A.normal);
        o.push(e[0], e[1], e[2]);
      }
      if (A.material && A.material.mappingType !== "AllSame") {
        u = AA(Q, t, E, A.material)[0];
        if (u < 0) {
          g.negativeMaterialIndices = true;
          u = 0;
        }
      }
      if (A.uv) {
        A.uv.forEach(function (A, e) {
          const n = AA(Q, t, E, A);
          if (a[e] === undefined) {
            a[e] = [];
          }
          a[e].push(n[0]);
          a[e].push(n[1]);
        });
      }
      n++;
      if (l) {
        if (n > 4) {
          console.warn(
            "THREE.FBXLoader: Polygons with more than four sides are not supported. Make sure to triangulate the geometry during export.",
          );
        }
        g.genFace(e, A, r, u, o, s, a, B, c, n);
        t++;
        n = 0;
        r = [];
        o = [];
        s = [];
        a = [];
        B = [];
        c = [];
      }
    });
    return e;
  }
  genFace(A, e, t, n, i, r, o, s, a, B) {
    for (let c = 2; c < B; c++) {
      A.vertex.push(e.vertexPositions[t[0]]);
      A.vertex.push(e.vertexPositions[t[1]]);
      A.vertex.push(e.vertexPositions[t[2]]);
      A.vertex.push(e.vertexPositions[t[(c - 1) * 3]]);
      A.vertex.push(e.vertexPositions[t[(c - 1) * 3 + 1]]);
      A.vertex.push(e.vertexPositions[t[(c - 1) * 3 + 2]]);
      A.vertex.push(e.vertexPositions[t[c * 3]]);
      A.vertex.push(e.vertexPositions[t[c * 3 + 1]]);
      A.vertex.push(e.vertexPositions[t[c * 3 + 2]]);
      if (e.skeleton) {
        A.vertexWeights.push(s[0]);
        A.vertexWeights.push(s[1]);
        A.vertexWeights.push(s[2]);
        A.vertexWeights.push(s[3]);
        A.vertexWeights.push(s[(c - 1) * 4]);
        A.vertexWeights.push(s[(c - 1) * 4 + 1]);
        A.vertexWeights.push(s[(c - 1) * 4 + 2]);
        A.vertexWeights.push(s[(c - 1) * 4 + 3]);
        A.vertexWeights.push(s[c * 4]);
        A.vertexWeights.push(s[c * 4 + 1]);
        A.vertexWeights.push(s[c * 4 + 2]);
        A.vertexWeights.push(s[c * 4 + 3]);
        A.weightsIndices.push(a[0]);
        A.weightsIndices.push(a[1]);
        A.weightsIndices.push(a[2]);
        A.weightsIndices.push(a[3]);
        A.weightsIndices.push(a[(c - 1) * 4]);
        A.weightsIndices.push(a[(c - 1) * 4 + 1]);
        A.weightsIndices.push(a[(c - 1) * 4 + 2]);
        A.weightsIndices.push(a[(c - 1) * 4 + 3]);
        A.weightsIndices.push(a[c * 4]);
        A.weightsIndices.push(a[c * 4 + 1]);
        A.weightsIndices.push(a[c * 4 + 2]);
        A.weightsIndices.push(a[c * 4 + 3]);
      }
      if (e.color) {
        A.colors.push(r[0]);
        A.colors.push(r[1]);
        A.colors.push(r[2]);
        A.colors.push(r[(c - 1) * 3]);
        A.colors.push(r[(c - 1) * 3 + 1]);
        A.colors.push(r[(c - 1) * 3 + 2]);
        A.colors.push(r[c * 3]);
        A.colors.push(r[c * 3 + 1]);
        A.colors.push(r[c * 3 + 2]);
      }
      if (e.material && e.material.mappingType !== "AllSame") {
        A.materialIndex.push(n);
        A.materialIndex.push(n);
        A.materialIndex.push(n);
      }
      if (e.normal) {
        A.normal.push(i[0]);
        A.normal.push(i[1]);
        A.normal.push(i[2]);
        A.normal.push(i[(c - 1) * 3]);
        A.normal.push(i[(c - 1) * 3 + 1]);
        A.normal.push(i[(c - 1) * 3 + 2]);
        A.normal.push(i[c * 3]);
        A.normal.push(i[c * 3 + 1]);
        A.normal.push(i[c * 3 + 2]);
      }
      if (e.uv) {
        e.uv.forEach(function (e, t) {
          if (A.uvs[t] === undefined) {
            A.uvs[t] = [];
          }
          A.uvs[t].push(o[t][0]);
          A.uvs[t].push(o[t][1]);
          A.uvs[t].push(o[t][(c - 1) * 2]);
          A.uvs[t].push(o[t][(c - 1) * 2 + 1]);
          A.uvs[t].push(o[t][c * 2]);
          A.uvs[t].push(o[t][c * 2 + 1]);
        });
      }
    }
  }
  addMorphTargets(A, e, t, n) {
    if (t.length === 0) {
      return;
    }
    A.morphTargetsRelative = true;
    A.morphAttributes.position = [];
    const i = this;
    t.forEach(function (t) {
      t.rawTargets.forEach(function (t) {
        const r = j.Objects.Geometry[t.geoID];
        if (r !== undefined) {
          i.genMorphGeometry(A, e, r, n, t.name);
        }
      });
    });
  }
  genMorphGeometry(A, e, t, i, r) {
    const o = e.PolygonVertexIndex !== undefined ? e.PolygonVertexIndex.a : [];
    const s = t.Vertices !== undefined ? t.Vertices.a : [];
    const a = t.Indexes !== undefined ? t.Indexes.a : [];
    const B = A.attributes.position.count * 3;
    const c = new Float32Array(B);
    for (let A = 0; A < a.length; A++) {
      const e = a[A] * 3;
      c[e] = s[A * 3];
      c[e + 1] = s[A * 3 + 1];
      c[e + 2] = s[A * 3 + 2];
    }
    const g = {
      vertexIndices: o,
      vertexPositions: c,
    };
    const E = this.genBuffers(g);
    const Q = new n.Float32BufferAttribute(E.vertex, 3);
    Q.name = r || t.attrName;
    Q.applyMatrix4(i);
    A.morphAttributes.position.push(Q);
  }
  parseNormals(A) {
    const e = A.MappingInformationType;
    const t = A.ReferenceInformationType;
    const n = A.Normals.a;
    let i = [];
    if (t === "IndexToDirect") {
      if ("NormalIndex" in A) {
        i = A.NormalIndex.a;
      } else if ("NormalsIndex" in A) {
        i = A.NormalsIndex.a;
      }
    }
    return {
      dataSize: 3,
      buffer: n,
      indices: i,
      mappingType: e,
      referenceType: t,
    };
  }
  parseUVs(A) {
    const e = A.MappingInformationType;
    const t = A.ReferenceInformationType;
    const n = A.UV.a;
    let i = [];
    if (t === "IndexToDirect") {
      i = A.UVIndex.a;
    }
    return {
      dataSize: 2,
      buffer: n,
      indices: i,
      mappingType: e,
      referenceType: t,
    };
  }
  parseVertexColors(A) {
    const e = A.MappingInformationType;
    const t = A.ReferenceInformationType;
    const i = A.Colors.a;
    let r = [];
    if (t === "IndexToDirect") {
      r = A.ColorIndex.a;
    }
    for (let A = 0, e = new n.Color(); A < i.length; A += 4) {
      e.fromArray(i, A).convertSRGBToLinear().toArray(i, A);
    }
    return {
      dataSize: 4,
      buffer: i,
      indices: r,
      mappingType: e,
      referenceType: t,
    };
  }
  parseMaterialIndices(A) {
    const e = A.MappingInformationType;
    const t = A.ReferenceInformationType;
    if (e === "NoMappingInformation") {
      return {
        dataSize: 1,
        buffer: [0],
        indices: [0],
        mappingType: "AllSame",
        referenceType: t,
      };
    }
    const n = A.Materials.a;
    const i = [];
    for (let A = 0; A < n.length; ++A) {
      i.push(A);
    }
    return {
      dataSize: 1,
      buffer: n,
      indices: i,
      mappingType: e,
      referenceType: t,
    };
  }
  parseNurbsGeometry(A) {
    const e = parseInt(A.Order);
    if (isNaN(e)) {
      console.error(
        "THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",
        A.Order,
        A.id,
      );
      return new n.BufferGeometry();
    }
    const t = e - 1;
    const i = A.KnotVector.a;
    const r = [];
    const o = A.Points.a;
    for (let A = 0, e = o.length; A < e; A += 4) {
      r.push(new n.Vector4().fromArray(o, A));
    }
    let s;
    let a;
    if (A.Form === "Closed") {
      r.push(r[0]);
    } else if (A.Form === "Periodic") {
      s = t;
      a = i.length - 1 - s;
      for (let A = 0; A < t; ++A) {
        r.push(r[A]);
      }
    }
    const B = new k(t, i, r, s, a).getPoints(r.length * 12);
    return new n.BufferGeometry().setFromPoints(B);
  }
}
class V {
  parse() {
    const A = [];
    const e = this.parseClips();
    if (e !== undefined) {
      for (const t in e) {
        const n = e[t];
        const i = this.addClip(n);
        A.push(i);
      }
    }
    return A;
  }
  parseClips() {
    if (j.Objects.AnimationCurve === undefined) {
      return;
    }
    const A = this.parseAnimationCurveNodes();
    this.parseAnimationCurves(A);
    const e = this.parseAnimationLayers(A);
    return this.parseAnimStacks(e);
  }
  parseAnimationCurveNodes() {
    const A = j.Objects.AnimationCurveNode;
    const e = new Map();
    for (const t in A) {
      const n = A[t];
      if (n.attrName.match(/S|R|T|DeformPercent/) !== null) {
        const A = {
          id: n.id,
          attr: n.attrName,
          curves: {},
        };
        e.set(A.id, A);
      }
    }
    return e;
  }
  parseAnimationCurves(A) {
    const e = j.Objects.AnimationCurve;
    for (const t in e) {
      const n = {
        id: e[t].id,
        times: e[t].KeyTime.a.map(q),
        values: e[t].KeyValueFloat.a,
      };
      const i = J.get(n.id);
      if (i !== undefined) {
        const e = i.parents[0].ID;
        const t = i.parents[0].relationship;
        if (t.match(/X/)) {
          A.get(e).curves.x = n;
        } else if (t.match(/Y/)) {
          A.get(e).curves.y = n;
        } else if (t.match(/Z/)) {
          A.get(e).curves.z = n;
        } else if (t.match(/DeformPercent/) && A.has(e)) {
          A.get(e).curves.morph = n;
        }
      }
    }
  }
  parseAnimationLayers(A) {
    const e = j.Objects.AnimationLayer;
    const t = new Map();
    for (const i in e) {
      const e = [];
      const r = J.get(parseInt(i));
      if (r !== undefined) {
        r.children.forEach(function (t, i) {
          if (A.has(t.ID)) {
            const r = A.get(t.ID);
            if (
              r.curves.x !== undefined ||
              r.curves.y !== undefined ||
              r.curves.z !== undefined
            ) {
              if (e[i] === undefined) {
                const A = J.get(t.ID).parents.filter(function (A) {
                  return A.relationship !== undefined;
                })[0].ID;
                if (A !== undefined) {
                  const r = j.Objects.Model[A.toString()];
                  if (r === undefined) {
                    console.warn(
                      "THREE.FBXLoader: Encountered a unused curve.",
                      t,
                    );
                    return;
                  }
                  const o = {
                    modelName: r.attrName
                      ? n.PropertyBinding.sanitizeNodeName(r.attrName)
                      : "",
                    ID: r.id,
                    initialPosition: [0, 0, 0],
                    initialRotation: [0, 0, 0],
                    initialScale: [1, 1, 1],
                  };
                  z.traverse(function (A) {
                    if (A.ID === r.id) {
                      o.transform = A.matrix;
                      if (A.userData.transformData) {
                        o.eulerOrder = A.userData.transformData.eulerOrder;
                      }
                    }
                  });
                  o.transform ||= new n.Matrix4();
                  if ("PreRotation" in r) {
                    o.preRotation = r.PreRotation.value;
                  }
                  if ("PostRotation" in r) {
                    o.postRotation = r.PostRotation.value;
                  }
                  e[i] = o;
                }
              }
              if (e[i]) {
                e[i][r.attr] = r;
              }
            } else if (r.curves.morph !== undefined) {
              if (e[i] === undefined) {
                const A = J.get(t.ID).parents.filter(function (A) {
                  return A.relationship !== undefined;
                })[0].ID;
                const r = J.get(A).parents[0].ID;
                const o = J.get(r).parents[0].ID;
                const s = J.get(o).parents[0].ID;
                const a = j.Objects.Model[s];
                const B = {
                  modelName: a.attrName
                    ? n.PropertyBinding.sanitizeNodeName(a.attrName)
                    : "",
                  morphName: j.Objects.Deformer[A].attrName,
                };
                e[i] = B;
              }
              e[i][r.attr] = r;
            }
          }
        });
        t.set(parseInt(i), e);
      }
    }
    return t;
  }
  parseAnimStacks(A) {
    const e = j.Objects.AnimationStack;
    const t = {};
    for (const n in e) {
      const i = J.get(parseInt(n)).children;
      if (i.length > 1) {
        console.warn(
          "THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.",
        );
      }
      const r = A.get(i[0].ID);
      t[n] = {
        name: e[n].attrName,
        layer: r,
      };
    }
    return t;
  }
  addClip(A) {
    let e = [];
    const t = this;
    A.layer.forEach(function (A) {
      e = e.concat(t.generateTracks(A));
    });
    return new n.AnimationClip(A.name, -1, e);
  }
  generateTracks(A) {
    const e = [];
    let t = new n.Vector3();
    let i = new n.Quaternion();
    let r = new n.Vector3();
    if (A.transform) {
      A.transform.decompose(t, i, r);
    }
    t = t.toArray();
    i = new n.Euler().setFromQuaternion(i, A.eulerOrder).toArray();
    r = r.toArray();
    if (A.T !== undefined && Object.keys(A.T.curves).length > 0) {
      const n = this.generateVectorTrack(
        A.modelName,
        A.T.curves,
        t,
        "position",
      );
      if (n !== undefined) {
        e.push(n);
      }
    }
    if (A.R !== undefined && Object.keys(A.R.curves).length > 0) {
      const t = this.generateRotationTrack(
        A.modelName,
        A.R.curves,
        i,
        A.preRotation,
        A.postRotation,
        A.eulerOrder,
      );
      if (t !== undefined) {
        e.push(t);
      }
    }
    if (A.S !== undefined && Object.keys(A.S.curves).length > 0) {
      const t = this.generateVectorTrack(A.modelName, A.S.curves, r, "scale");
      if (t !== undefined) {
        e.push(t);
      }
    }
    if (A.DeformPercent !== undefined) {
      const t = this.generateMorphTrack(A);
      if (t !== undefined) {
        e.push(t);
      }
    }
    return e;
  }
  generateVectorTrack(A, e, t, i) {
    const r = this.getTimesForAllAxes(e);
    const o = this.getKeyframeTrackValues(r, e, t);
    return new n.VectorKeyframeTrack(A + "." + i, r, o);
  }
  generateRotationTrack(A, e, t, i, r, o) {
    if (e.x !== undefined) {
      this.interpolateRotations(e.x);
      e.x.values = e.x.values.map(n.MathUtils.degToRad);
    }
    if (e.y !== undefined) {
      this.interpolateRotations(e.y);
      e.y.values = e.y.values.map(n.MathUtils.degToRad);
    }
    if (e.z !== undefined) {
      this.interpolateRotations(e.z);
      e.z.values = e.z.values.map(n.MathUtils.degToRad);
    }
    const s = this.getTimesForAllAxes(e);
    const a = this.getKeyframeTrackValues(s, e, t);
    if (i !== undefined) {
      (i = i.map(n.MathUtils.degToRad)).push(o);
      i = new n.Euler().fromArray(i);
      i = new n.Quaternion().setFromEuler(i);
    }
    if (r !== undefined) {
      (r = r.map(n.MathUtils.degToRad)).push(o);
      r = new n.Euler().fromArray(r);
      r = new n.Quaternion().setFromEuler(r).invert();
    }
    const B = new n.Quaternion();
    const c = new n.Euler();
    const g = [];
    for (let A = 0; A < a.length; A += 3) {
      c.set(a[A], a[A + 1], a[A + 2], o);
      B.setFromEuler(c);
      if (i !== undefined) {
        B.premultiply(i);
      }
      if (r !== undefined) {
        B.multiply(r);
      }
      B.toArray(g, (A / 3) * 4);
    }
    return new n.QuaternionKeyframeTrack(A + ".quaternion", s, g);
  }
  generateMorphTrack(A) {
    const e = A.DeformPercent.curves.morph;
    const t = e.values.map(function (A) {
      return A / 100;
    });
    const i = z.getObjectByName(A.modelName).morphTargetDictionary[A.morphName];
    return new n.NumberKeyframeTrack(
      A.modelName + ".morphTargetInfluences[" + i + "]",
      e.times,
      t,
    );
  }
  getTimesForAllAxes(A) {
    let e = [];
    if (A.x !== undefined) {
      e = e.concat(A.x.times);
    }
    if (A.y !== undefined) {
      e = e.concat(A.y.times);
    }
    if (A.z !== undefined) {
      e = e.concat(A.z.times);
    }
    e = e.sort(function (A, e) {
      return A - e;
    });
    if (e.length > 1) {
      let A = 1;
      let t = e[0];
      for (let n = 1; n < e.length; n++) {
        const i = e[n];
        if (i !== t) {
          e[A] = i;
          t = i;
          A++;
        }
      }
      e = e.slice(0, A);
    }
    return e;
  }
  getKeyframeTrackValues(A, e, t) {
    const n = t;
    const i = [];
    let r = -1;
    let o = -1;
    let s = -1;
    A.forEach(function (A) {
      if (e.x) {
        r = e.x.times.indexOf(A);
      }
      if (e.y) {
        o = e.y.times.indexOf(A);
      }
      if (e.z) {
        s = e.z.times.indexOf(A);
      }
      if (r !== -1) {
        const A = e.x.values[r];
        i.push(A);
        n[0] = A;
      } else {
        i.push(n[0]);
      }
      if (o !== -1) {
        const A = e.y.values[o];
        i.push(A);
        n[1] = A;
      } else {
        i.push(n[1]);
      }
      if (s !== -1) {
        const A = e.z.values[s];
        i.push(A);
        n[2] = A;
      } else {
        i.push(n[2]);
      }
    });
    return i;
  }
  interpolateRotations(A) {
    for (let e = 1; e < A.values.length; e++) {
      const t = A.values[e - 1];
      const n = A.values[e] - t;
      const i = Math.abs(n);
      if (i >= 180) {
        const r = i / 180;
        const o = n / r;
        let s = t + o;
        const a = A.times[e - 1];
        const B = (A.times[e] - a) / r;
        let c = a + B;
        const g = [];
        const E = [];
        while (c < A.times[e]) {
          g.push(c);
          c += B;
          E.push(s);
          s += o;
        }
        A.times = sA(A.times, e, g);
        A.values = sA(A.values, e, E);
      }
    }
  }
}
class W {
  getPrevNode() {
    return this.nodeStack[this.currentIndent - 2];
  }
  getCurrentNode() {
    return this.nodeStack[this.currentIndent - 1];
  }
  getCurrentProp() {
    return this.currentProp;
  }
  pushStack(A) {
    this.nodeStack.push(A);
    this.currentIndent += 1;
  }
  popStack() {
    this.nodeStack.pop();
    this.currentIndent -= 1;
  }
  setCurrentProp(A, e) {
    this.currentProp = A;
    this.currentPropName = e;
  }
  parse(A) {
    this.currentIndent = 0;
    this.allNodes = new _();
    this.nodeStack = [];
    this.currentProp = [];
    this.currentPropName = "";
    const e = this;
    const t = A.split(/[\r\n]+/);
    t.forEach(function (A, n) {
      const i = A.match(/^[\s\t]*;/);
      const r = A.match(/^[\s\t]*$/);
      if (i || r) {
        return;
      }
      const o = A.match("^\\t{" + e.currentIndent + "}(\\w+):(.*){", "");
      const s = A.match(
        "^\\t{" + e.currentIndent + "}(\\w+):[\\s\\t\\r\\n](.*)",
      );
      const a = A.match("^\\t{" + (e.currentIndent - 1) + "}}");
      if (o) {
        e.parseNodeBegin(A, o);
      } else if (s) {
        e.parseNodeProperty(A, s, t[++n]);
      } else if (a) {
        e.popStack();
      } else if (A.match(/^[^\s\t}]/)) {
        e.parseNodePropertyContinued(A);
      }
    });
    return this.allNodes;
  }
  parseNodeBegin(A, e) {
    const t = e[1].trim().replace(/^"/, "").replace(/"$/, "");
    const n = e[2].split(",").map(function (A) {
      return A.trim().replace(/^"/, "").replace(/"$/, "");
    });
    const i = {
      name: t,
    };
    const r = this.parseNodeAttr(n);
    const o = this.getCurrentNode();
    if (this.currentIndent === 0) {
      this.allNodes.add(t, i);
    } else if (t in o) {
      if (t === "PoseNode") {
        o.PoseNode.push(i);
      } else if (o[t].id !== undefined) {
        o[t] = {};
        o[t][o[t].id] = o[t];
      }
      if (r.id !== "") {
        o[t][r.id] = i;
      }
    } else if (typeof r.id == "number") {
      o[t] = {};
      o[t][r.id] = i;
    } else if (t !== "Properties70") {
      o[t] = t === "PoseNode" ? [i] : i;
    }
    if (typeof r.id == "number") {
      i.id = r.id;
    }
    if (r.name !== "") {
      i.attrName = r.name;
    }
    if (r.type !== "") {
      i.attrType = r.type;
    }
    this.pushStack(i);
  }
  parseNodeAttr(A) {
    let e = A[0];
    if (A[0] !== "") {
      e = parseInt(A[0]);
      if (isNaN(e)) {
        e = A[0];
      }
    }
    let t = "";
    let n = "";
    if (A.length > 1) {
      t = A[1].replace(/^(\w+)::/, "");
      n = A[2];
    }
    return {
      id: e,
      name: t,
      type: n,
    };
  }
  parseNodeProperty(A, e, t) {
    let n = e[1].replace(/^"/, "").replace(/"$/, "").trim();
    let i = e[2].replace(/^"/, "").replace(/"$/, "").trim();
    if (n === "Content" && i === ",") {
      i = t.replace(/"/g, "").replace(/,$/, "").trim();
    }
    const r = this.getCurrentNode();
    if (r.name !== "Properties70") {
      if (n === "C") {
        const A = i.split(",").slice(1);
        const e = parseInt(A[0]);
        const t = parseInt(A[1]);
        let o = i.split(",").slice(3);
        o = o.map(function (A) {
          return A.trim().replace(/^"/, "");
        });
        n = "connections";
        i = [e, t];
        (function (A, e) {
          for (let t = 0, n = A.length, i = e.length; t < i; t++, n++) {
            A[n] = e[t];
          }
        })(i, o);
        if (r[n] === undefined) {
          r[n] = [];
        }
      }
      if (n === "Node") {
        r.id = i;
      }
      if (n in r && Array.isArray(r[n])) {
        r[n].push(i);
      } else if (n !== "a") {
        r[n] = i;
      } else {
        r.a = i;
      }
      this.setCurrentProp(r, n);
      if (n === "a" && i.slice(-1) !== ",") {
        r.a = rA(i);
      }
    } else {
      this.parseNodeSpecialProperty(A, n, i);
    }
  }
  parseNodePropertyContinued(A) {
    const e = this.getCurrentNode();
    e.a += A;
    if (A.slice(-1) !== ",") {
      e.a = rA(e.a);
    }
  }
  parseNodeSpecialProperty(A, e, t) {
    const n = t.split('",').map(function (A) {
      return A.trim().replace(/^\"/, "").replace(/\s/, "_");
    });
    const i = n[0];
    const r = n[1];
    const o = n[2];
    const s = n[3];
    let a = n[4];
    switch (r) {
      case "int":
      case "enum":
      case "bool":
      case "ULongLong":
      case "double":
      case "Number":
      case "FieldOfView":
        a = parseFloat(a);
        break;
      case "Color":
      case "ColorRGB":
      case "Vector3D":
      case "Lcl_Translation":
      case "Lcl_Rotation":
      case "Lcl_Scaling":
        a = rA(a);
    }
    this.getPrevNode()[i] = {
      type: r,
      type2: o,
      flag: s,
      value: a,
    };
    this.setCurrentProp(this.getPrevNode(), i);
  }
}
class K {
  parse(A) {
    const e = new X(A);
    e.skip(23);
    const t = e.getUint32();
    if (t < 6400) {
      throw new Error(
        "THREE.FBXLoader: FBX version not supported, FileVersion: " + t,
      );
    }
    const n = new _();
    while (!this.endOfContent(e)) {
      const A = this.parseNode(e, t);
      if (A !== null) {
        n.add(A.name, A);
      }
    }
    return n;
  }
  endOfContent(A) {
    if (A.size() % 16 == 0) {
      return ((A.getOffset() + 160 + 16) & -16) >= A.size();
    } else {
      return A.getOffset() + 160 + 16 >= A.size();
    }
  }
  parseNode(A, e) {
    const t = {};
    const n = e >= 7500 ? A.getUint64() : A.getUint32();
    const i = e >= 7500 ? A.getUint64() : A.getUint32();
    if (e >= 7500) {
      A.getUint64();
    } else {
      A.getUint32();
    }
    const r = A.getUint8();
    const o = A.getString(r);
    if (n === 0) {
      return null;
    }
    const s = [];
    for (let e = 0; e < i; e++) {
      s.push(this.parseProperty(A));
    }
    const a = s.length > 0 ? s[0] : "";
    const B = s.length > 1 ? s[1] : "";
    const c = s.length > 2 ? s[2] : "";
    for (
      t.singleProperty = i === 1 && A.getOffset() === n;
      n > A.getOffset();
    ) {
      const n = this.parseNode(A, e);
      if (n !== null) {
        this.parseSubNode(o, t, n);
      }
    }
    t.propertyList = s;
    if (typeof a == "number") {
      t.id = a;
    }
    if (B !== "") {
      t.attrName = B;
    }
    if (c !== "") {
      t.attrType = c;
    }
    if (o !== "") {
      t.name = o;
    }
    return t;
  }
  parseSubNode(A, e, t) {
    if (t.singleProperty === true) {
      const A = t.propertyList[0];
      if (Array.isArray(A)) {
        e[t.name] = t;
        t.a = A;
      } else {
        e[t.name] = A;
      }
    } else if (A === "Connections" && t.name === "C") {
      const A = [];
      t.propertyList.forEach(function (e, t) {
        if (t !== 0) {
          A.push(e);
        }
      });
      if (e.connections === undefined) {
        e.connections = [];
      }
      e.connections.push(A);
    } else if (t.name === "Properties70") {
      Object.keys(t).forEach(function (A) {
        e[A] = t[A];
      });
    } else if (A === "Properties70" && t.name === "P") {
      let A = t.propertyList[0];
      let n = t.propertyList[1];
      const i = t.propertyList[2];
      const r = t.propertyList[3];
      let o;
      if (A.indexOf("Lcl ") === 0) {
        A = A.replace("Lcl ", "Lcl_");
      }
      if (n.indexOf("Lcl ") === 0) {
        n = n.replace("Lcl ", "Lcl_");
      }
      o =
        n === "Color" ||
        n === "ColorRGB" ||
        n === "Vector" ||
        n === "Vector3D" ||
        n.indexOf("Lcl_") === 0
          ? [t.propertyList[4], t.propertyList[5], t.propertyList[6]]
          : t.propertyList[4];
      e[A] = {
        type: n,
        type2: i,
        flag: r,
        value: o,
      };
    } else if (e[t.name] === undefined) {
      if (typeof t.id == "number") {
        e[t.name] = {};
        e[t.name][t.id] = t;
      } else {
        e[t.name] = t;
      }
    } else if (t.name === "PoseNode") {
      if (!Array.isArray(e[t.name])) {
        e[t.name] = [e[t.name]];
      }
      e[t.name].push(t);
    } else if (e[t.name][t.id] === undefined) {
      e[t.name][t.id] = t;
    }
  }
  parseProperty(A) {
    const e = A.getString(1);
    let t;
    switch (e) {
      case "C":
        return A.getBoolean();
      case "D":
        return A.getFloat64();
      case "F":
        return A.getFloat32();
      case "I":
        return A.getInt32();
      case "L":
        return A.getInt64();
      case "R":
        t = A.getUint32();
        return A.getArrayBuffer(t);
      case "S":
        t = A.getUint32();
        return A.getString(t);
      case "Y":
        return A.getInt16();
      case "b":
      case "c":
      case "d":
      case "f":
      case "i":
      case "l":
        const n = A.getUint32();
        const i = A.getUint32();
        const r = A.getUint32();
        if (i === 0) {
          switch (e) {
            case "b":
            case "c":
              return A.getBooleanArray(n);
            case "d":
              return A.getFloat64Array(n);
            case "f":
              return A.getFloat32Array(n);
            case "i":
              return A.getInt32Array(n);
            case "l":
              return A.getInt64Array(n);
          }
        }
        const o = R(new Uint8Array(A.getArrayBuffer(r)));
        const s = new X(o.buffer);
        switch (e) {
          case "b":
          case "c":
            return s.getBooleanArray(n);
          case "d":
            return s.getFloat64Array(n);
          case "f":
            return s.getFloat32Array(n);
          case "i":
            return s.getInt32Array(n);
          case "l":
            return s.getInt64Array(n);
        }
        break;
      default:
        throw new Error("THREE.FBXLoader: Unknown property type " + e);
    }
  }
}
class X {
  constructor(A, e) {
    this.dv = new DataView(A);
    this.offset = 0;
    this.littleEndian = e === undefined || e;
    this._textDecoder = new TextDecoder();
  }
  getOffset() {
    return this.offset;
  }
  size() {
    return this.dv.buffer.byteLength;
  }
  skip(A) {
    this.offset += A;
  }
  getBoolean() {
    return (this.getUint8() & 1) == 1;
  }
  getBooleanArray(A) {
    const e = [];
    for (let t = 0; t < A; t++) {
      e.push(this.getBoolean());
    }
    return e;
  }
  getUint8() {
    const A = this.dv.getUint8(this.offset);
    this.offset += 1;
    return A;
  }
  getInt16() {
    const A = this.dv.getInt16(this.offset, this.littleEndian);
    this.offset += 2;
    return A;
  }
  getInt32() {
    const A = this.dv.getInt32(this.offset, this.littleEndian);
    this.offset += 4;
    return A;
  }
  getInt32Array(A) {
    const e = [];
    for (let t = 0; t < A; t++) {
      e.push(this.getInt32());
    }
    return e;
  }
  getUint32() {
    const A = this.dv.getUint32(this.offset, this.littleEndian);
    this.offset += 4;
    return A;
  }
  getInt64() {
    let A;
    let e;
    if (this.littleEndian) {
      A = this.getUint32();
      e = this.getUint32();
    } else {
      e = this.getUint32();
      A = this.getUint32();
    }
    if (e & 2147483648) {
      e = ~e & 4294967295;
      A = ~A & 4294967295;
      if (A === 4294967295) {
        e = (e + 1) & 4294967295;
      }
      A = (A + 1) & 4294967295;
      return -(e * 4294967296 + A);
    } else {
      return e * 4294967296 + A;
    }
  }
  getInt64Array(A) {
    const e = [];
    for (let t = 0; t < A; t++) {
      e.push(this.getInt64());
    }
    return e;
  }
  getUint64() {
    let A;
    let e;
    if (this.littleEndian) {
      A = this.getUint32();
      e = this.getUint32();
    } else {
      e = this.getUint32();
      A = this.getUint32();
    }
    return e * 4294967296 + A;
  }
  getFloat32() {
    const A = this.dv.getFloat32(this.offset, this.littleEndian);
    this.offset += 4;
    return A;
  }
  getFloat32Array(A) {
    const e = [];
    for (let t = 0; t < A; t++) {
      e.push(this.getFloat32());
    }
    return e;
  }
  getFloat64() {
    const A = this.dv.getFloat64(this.offset, this.littleEndian);
    this.offset += 8;
    return A;
  }
  getFloat64Array(A) {
    const e = [];
    for (let t = 0; t < A; t++) {
      e.push(this.getFloat64());
    }
    return e;
  }
  getArrayBuffer(A) {
    const e = this.dv.buffer.slice(this.offset, this.offset + A);
    this.offset += A;
    return e;
  }
  getString(A) {
    const e = this.offset;
    let t = new Uint8Array(this.dv.buffer, e, A);
    this.skip(A);
    const n = t.indexOf(0);
    if (n >= 0) {
      t = new Uint8Array(this.dv.buffer, e, n);
    }
    return this._textDecoder.decode(t);
  }
}
class _ {
  add(A, e) {
    this[A] = e;
  }
}
function Z(A) {
  const e = A.match(/FBXVersion: (\d+)/);
  if (e) {
    return parseInt(e[1]);
  }
  throw new Error(
    "THREE.FBXLoader: Cannot find the version number for the file given.",
  );
}
function q(A) {
  return A / 46186158000;
}
const $ = [];
function AA(A, e, t, n) {
  let i;
  switch (n.mappingType) {
    case "ByPolygonVertex":
      i = A;
      break;
    case "ByPolygon":
      i = e;
      break;
    case "ByVertice":
      i = t;
      break;
    case "AllSame":
      i = n.indices[0];
      break;
    default:
      console.warn(
        "THREE.FBXLoader: unknown attribute mapping type " + n.mappingType,
      );
  }
  if (n.referenceType === "IndexToDirect") {
    i = n.indices[i];
  }
  const r = i * n.dataSize;
  const o = r + n.dataSize;
  return (function (A, e, t, n) {
    for (let i = t, r = 0; i < n; i++, r++) {
      A[r] = e[i];
    }
    return A;
  })($, n.buffer, r, o);
}
const eA = new n.Euler();
const tA = new n.Vector3();
function nA(A) {
  const e = new n.Matrix4();
  const t = new n.Matrix4();
  const i = new n.Matrix4();
  const r = new n.Matrix4();
  const o = new n.Matrix4();
  const s = new n.Matrix4();
  const a = new n.Matrix4();
  const B = new n.Matrix4();
  const c = new n.Matrix4();
  const g = new n.Matrix4();
  const E = new n.Matrix4();
  const Q = new n.Matrix4();
  const u = A.inheritType ? A.inheritType : 0;
  if (A.translation) {
    e.setPosition(tA.fromArray(A.translation));
  }
  if (A.preRotation) {
    const e = A.preRotation.map(n.MathUtils.degToRad);
    e.push(A.eulerOrder || n.Euler.DEFAULT_ORDER);
    t.makeRotationFromEuler(eA.fromArray(e));
  }
  if (A.rotation) {
    const e = A.rotation.map(n.MathUtils.degToRad);
    e.push(A.eulerOrder || n.Euler.DEFAULT_ORDER);
    i.makeRotationFromEuler(eA.fromArray(e));
  }
  if (A.postRotation) {
    const e = A.postRotation.map(n.MathUtils.degToRad);
    e.push(A.eulerOrder || n.Euler.DEFAULT_ORDER);
    r.makeRotationFromEuler(eA.fromArray(e));
    r.invert();
  }
  if (A.scale) {
    o.scale(tA.fromArray(A.scale));
  }
  if (A.scalingOffset) {
    a.setPosition(tA.fromArray(A.scalingOffset));
  }
  if (A.scalingPivot) {
    s.setPosition(tA.fromArray(A.scalingPivot));
  }
  if (A.rotationOffset) {
    B.setPosition(tA.fromArray(A.rotationOffset));
  }
  if (A.rotationPivot) {
    c.setPosition(tA.fromArray(A.rotationPivot));
  }
  if (A.parentMatrixWorld) {
    E.copy(A.parentMatrix);
    g.copy(A.parentMatrixWorld);
  }
  const l = t.clone().multiply(i).multiply(r);
  const h = new n.Matrix4();
  h.extractRotation(g);
  const w = new n.Matrix4();
  w.copyPosition(g);
  const C = w.clone().invert().multiply(g);
  const I = h.clone().invert().multiply(C);
  const M = o;
  const d = new n.Matrix4();
  if (u === 0) {
    d.copy(h).multiply(l).multiply(I).multiply(M);
  } else if (u === 1) {
    d.copy(h).multiply(I).multiply(l).multiply(M);
  } else {
    const A = new n.Matrix4()
      .scale(new n.Vector3().setFromMatrixScale(E))
      .clone()
      .invert();
    const e = I.clone().multiply(A);
    d.copy(h).multiply(l).multiply(e).multiply(M);
  }
  const p = c.clone().invert();
  const m = s.clone().invert();
  let f = e
    .clone()
    .multiply(B)
    .multiply(c)
    .multiply(t)
    .multiply(i)
    .multiply(r)
    .multiply(p)
    .multiply(a)
    .multiply(s)
    .multiply(o)
    .multiply(m);
  const F = new n.Matrix4().copyPosition(f);
  const D = g.clone().multiply(F);
  Q.copyPosition(D);
  f = Q.clone().multiply(d);
  f.premultiply(g.invert());
  return f;
}
function iA(A) {
  const e = ["ZYX", "YZX", "XZY", "ZXY", "YXZ", "XYZ"];
  if ((A = A || 0) === 6) {
    console.warn(
      "THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect.",
    );
    return e[0];
  } else {
    return e[A];
  }
}
function rA(A) {
  return A.split(",").map(function (A) {
    return parseFloat(A);
  });
}
function oA(A, e = 0, t = A.byteLength) {
  return new TextDecoder().decode(new Uint8Array(A, e, t));
}
function sA(A, e, t) {
  return A.slice(0, e).concat(t).concat(A.slice(e));
}
