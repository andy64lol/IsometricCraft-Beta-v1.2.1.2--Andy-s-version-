var t;
var n;
var i;
var r;
var o;
var s;
var a;
var B;
var c;
var g;
var E;
var Q;
var u;
var l;
var h;
var w;
var C;
var I = null;
var M = [
  0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767,
  65535,
];
var d = [
  3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67,
  83, 99, 115, 131, 163, 195, 227, 258, 0, 0,
];
var p = [
  0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5,
  5, 5, 0, 99, 99,
];
var m = [
  1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769,
  1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577,
];
var f = [
  0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11,
  11, 12, 12, 13, 13,
];
var F = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
function D() {
  this.next = null;
  this.list = null;
}
function Y() {
  this.e = 0;
  this.b = 0;
  this.n = 0;
  this.t = null;
}
function N(A, e, t, n, i, r) {
  var o;
  this.BMAX = 16;
  this.N_MAX = 288;
  this.status = 0;
  this.root = null;
  this.m = 0;
  var s;
  var a;
  var B;
  var c;
  var g;
  var E;
  var Q;
  var u;
  var l;
  var h;
  var w;
  var C;
  var I;
  var M;
  var d;
  var p;
  var m = [];
  var f = [];
  var F = new Y();
  var N = [];
  var y = [];
  var U = [];
  p = this.root = null;
  g = 0;
  for (; g < this.BMAX + 1; g++) {
    m[g] = 0;
  }
  for (g = 0; g < this.BMAX + 1; g++) {
    f[g] = 0;
  }
  for (g = 0; g < this.BMAX; g++) {
    N[g] = null;
  }
  for (g = 0; g < this.N_MAX; g++) {
    y[g] = 0;
  }
  for (g = 0; g < this.BMAX + 1; g++) {
    U[g] = 0;
  }
  s = e > 256 ? A[256] : this.BMAX;
  u = A;
  l = 0;
  g = e;
  do {
    m[u[l]]++;
    l++;
  } while (--g > 0);
  if (m[0] === e) {
    this.root = null;
    this.m = 0;
    this.status = 0;
    return;
  }
  for (E = 1; E <= this.BMAX && m[E] === 0; E++);
  Q = E;
  if (r < E) {
    r = E;
  }
  g = this.BMAX;
  for (; g !== 0 && m[g] === 0; g--);
  B = g;
  if (r > g) {
    r = g;
  }
  I = 1 << E;
  for (; E < g; E++, I <<= 1) {
    if ((I -= m[E]) < 0) {
      this.status = 2;
      this.m = r;
      return;
    }
  }
  if ((I -= m[g]) < 0) {
    this.status = 2;
    this.m = r;
    return;
  }
  m[g] += I;
  U[1] = E = 0;
  u = m;
  l = 1;
  C = 2;
  while (--g > 0) {
    U[C++] = E += u[l++];
  }
  u = A;
  l = 0;
  g = 0;
  do {
    if ((E = u[l++]) !== 0) {
      y[U[E]++] = g;
    }
  } while (++g < e);
  e = U[B];
  U[0] = g = 0;
  u = y;
  l = 0;
  c = -1;
  w = f[0] = 0;
  h = null;
  M = 0;
  for (; Q <= B; Q++) {
    for (o = m[Q]; o-- > 0;) {
      while (Q > w + f[1 + c]) {
        w += f[1 + c];
        c++;
        M = (M = B - w) > r ? r : M;
        if ((a = 1 << (E = Q - w)) > o + 1) {
          a -= o + 1;
          C = Q;
          while (++E < M && !((a <<= 1) <= m[++C])) {
            a -= m[C];
          }
        }
        if (w + E > s && w < s) {
          E = s - w;
        }
        M = 1 << E;
        f[1 + c] = E;
        h = [];
        d = 0;
        for (; d < M; d++) {
          h[d] = new Y();
        }
        (p = p ? (p.next = new D()) : (this.root = new D())).next = null;
        p.list = h;
        N[c] = h;
        if (c > 0) {
          U[c] = g;
          F.b = f[c];
          F.e = 16 + E;
          F.t = h;
          E = (g & ((1 << w) - 1)) >> (w - f[c]);
          N[c - 1][E].e = F.e;
          N[c - 1][E].b = F.b;
          N[c - 1][E].n = F.n;
          N[c - 1][E].t = F.t;
        }
      }
      F.b = Q - w;
      if (l >= e) {
        F.e = 99;
      } else if (u[l] < t) {
        F.e = u[l] < 256 ? 16 : 15;
        F.n = u[l++];
      } else {
        F.e = i[u[l] - t];
        F.n = n[u[l++] - t];
      }
      a = 1 << (Q - w);
      E = g >> w;
      for (; E < M; E += a) {
        h[E].e = F.e;
        h[E].b = F.b;
        h[E].n = F.n;
        h[E].t = F.t;
      }
      for (E = 1 << (Q - 1); (g & E) != 0; E >>= 1) {
        g ^= E;
      }
      for (g ^= E; (g & ((1 << w) - 1)) !== U[c];) {
        w -= f[c];
        c--;
      }
    }
  }
  this.m = f[1];
  this.status = I !== 0 && B !== 1 ? 1 : 0;
}
function y(A) {
  while (a < A) {
    s |= (w.length === C ? -1 : w[C++] & 255) << a;
    a += 8;
  }
}
function U(A) {
  return s & M[A];
}
function T(A) {
  s >>= A;
  a -= A;
}
function x(A, e, i) {
  var r;
  var o;
  var s;
  if (i === 0) {
    return 0;
  }
  for (s = 0; ;) {
    y(l);
    r = (o = Q.list[U(l)]).e;
    while (r > 16) {
      if (r === 99) {
        return -1;
      }
      T(o.b);
      y((r -= 16));
      r = (o = o.t[U(r)]).e;
    }
    T(o.b);
    if (r !== 16) {
      if (r === 15) {
        break;
      }
      y(r);
      g = o.n + U(r);
      T(r);
      y(h);
      r = (o = u.list[U(h)]).e;
      while (r > 16) {
        if (r === 99) {
          return -1;
        }
        T(o.b);
        y((r -= 16));
        r = (o = o.t[U(r)]).e;
      }
      T(o.b);
      y(r);
      E = n - o.n - U(r);
      T(r);
      while (g > 0 && s < i) {
        g--;
        E &= 32767;
        n &= 32767;
        A[e + s++] = t[n++] = t[E++];
      }
      if (s === i) {
        return i;
      }
    } else {
      n &= 32767;
      A[e + s++] = t[n++] = o.n;
      if (s === i) {
        return i;
      }
    }
  }
  B = -1;
  return s;
}
function R(A, e, i) {
  var r;
  T((r = a & 7));
  y(16);
  r = U(16);
  T(16);
  y(16);
  if (r !== (~s & 65535)) {
    return -1;
  }
  T(16);
  g = r;
  r = 0;
  while (g > 0 && r < i) {
    g--;
    n &= 32767;
    y(8);
    A[e + r++] = t[n++] = U(8);
    T(8);
  }
  if (g === 0) {
    B = -1;
  }
  return r;
}
function G(A, e, t) {
  if (!I) {
    var n;
    var s;
    var a = [];
    for (n = 0; n < 144; n++) {
      a[n] = 8;
    }
    for (; n < 256; n++) {
      a[n] = 9;
    }
    for (; n < 280; n++) {
      a[n] = 7;
    }
    for (; n < 288; n++) {
      a[n] = 8;
    }
    if ((s = new N(a, 288, 257, d, p, (r = 7))).status !== 0) {
      console.error("HufBuild error: " + s.status);
      return -1;
    }
    I = s.root;
    r = s.m;
    n = 0;
    for (; n < 30; n++) {
      a[n] = 5;
    }
    if ((s = new N(a, 30, 0, m, f, (o = 5))).status > 1) {
      I = null;
      console.error("HufBuild error: " + s.status);
      return -1;
    }
    i = s.root;
    o = s.m;
  }
  Q = I;
  u = i;
  l = r;
  h = o;
  return x(A, e, t);
}
function b(A, e, t) {
  var n;
  var i;
  var r;
  var o;
  var s;
  var a;
  var B;
  var c;
  var g;
  var E = [];
  for (n = 0; n < 316; n++) {
    E[n] = 0;
  }
  y(5);
  B = 257 + U(5);
  T(5);
  y(5);
  c = 1 + U(5);
  T(5);
  y(4);
  a = 4 + U(4);
  T(4);
  if (B > 286 || c > 30) {
    return -1;
  }
  for (i = 0; i < a; i++) {
    y(3);
    E[F[i]] = U(3);
    T(3);
  }
  for (; i < 19; i++) {
    E[F[i]] = 0;
  }
  if ((g = new N(E, 19, 19, null, null, (l = 7))).status !== 0) {
    return -1;
  }
  Q = g.root;
  l = g.m;
  o = B + c;
  n = r = 0;
  while (n < o) {
    y(l);
    T((i = (s = Q.list[U(l)]).b));
    if ((i = s.n) < 16) {
      E[n++] = r = i;
    } else if (i === 16) {
      y(2);
      i = 3 + U(2);
      T(2);
      if (n + i > o) {
        return -1;
      }
      while (i-- > 0) {
        E[n++] = r;
      }
    } else if (i === 17) {
      y(3);
      i = 3 + U(3);
      T(3);
      if (n + i > o) {
        return -1;
      }
      while (i-- > 0) {
        E[n++] = 0;
      }
      r = 0;
    } else {
      y(7);
      i = 11 + U(7);
      T(7);
      if (n + i > o) {
        return -1;
      }
      while (i-- > 0) {
        E[n++] = 0;
      }
      r = 0;
    }
  }
  g = new N(E, B, 257, d, p, (l = 9));
  if (l === 0) {
    g.status = 1;
  }
  if (g.status !== 0 && g.status !== 1) {
    return -1;
  }
  Q = g.root;
  l = g.m;
  n = 0;
  for (; n < c; n++) {
    E[n] = E[n + B];
  }
  g = new N(E, c, 0, m, f, (h = 6));
  u = g.root;
  if (((h = g.m) === 0 && B > 257) || g.status !== 0) {
    return -1;
  } else {
    return x(A, e, t);
  }
}
function S(A, e, i) {
  var r;
  var o;
  for (r = 0; r < i;) {
    if (c && B === -1) {
      return r;
    }
    if (g > 0) {
      if (B !== 0) {
        while (g > 0 && r < i) {
          g--;
          E &= 32767;
          n &= 32767;
          A[e + r++] = t[n++] = t[E++];
        }
      } else {
        while (g > 0 && r < i) {
          g--;
          n &= 32767;
          y(8);
          A[e + r++] = t[n++] = U(8);
          T(8);
        }
        if (g === 0) {
          B = -1;
        }
      }
      if (r === i) {
        return r;
      }
    }
    if (B === -1) {
      if (c) {
        break;
      }
      y(1);
      if (U(1) !== 0) {
        c = true;
      }
      T(1);
      y(2);
      B = U(2);
      T(2);
      Q = null;
      g = 0;
    }
    switch (B) {
      case 0:
        o = R(A, e + r, i - r);
        break;
      case 1:
        o = Q ? x(A, e + r, i - r) : G(A, e + r, i - r);
        break;
      case 2:
        o = Q ? x(A, e + r, i - r) : b(A, e + r, i - r);
        break;
      default:
        o = -1;
    }
    if (o === -1) {
      if (c) {
        return 0;
      } else {
        return -1;
      }
    }
    r += o;
  }
  return r;
}
module.exports = function (A) {
  var e;
  var i = [];
  t ||= [];
  n = 0;
  s = 0;
  a = 0;
  B = -1;
  c = false;
  g = E = 0;
  Q = null;
  w = A;
  C = 0;
  do {
    e = S(i, i.length, 1024);
  } while (e > 0);
  w = null;
  return i;
};
