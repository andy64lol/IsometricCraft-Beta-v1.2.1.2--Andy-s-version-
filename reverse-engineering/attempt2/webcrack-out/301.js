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
var I;
var M;
var d;
var p;
var m;
var f;
var F;
var D;
var Y;
var N;
var y;
var U;
var T;
var x;
var R;
var G;
var b;
var S;
var H;
var v;
var k;
var j;
var J;
var z;
var L;
var O;
var P;
var V;
var W;
var K;
var X;
var _;
var Z;
var q;
var $;
var AA;
var eA;
var tA;
var nA;
var iA = parseInt(17 / 3, 10);
var rA = null;
function oA() {
  this.fc = 0;
  this.dl = 0;
}
function sA() {
  this.dyn_tree = null;
  this.static_tree = null;
  this.extra_bits = null;
  this.extra_base = 0;
  this.elems = 0;
  this.max_length = 0;
  this.max_code = 0;
}
function aA(A, e, t, n) {
  this.good_length = A;
  this.max_lazy = e;
  this.nice_length = t;
  this.max_chain = n;
}
function BA() {
  this.next = null;
  this.len = 0;
  this.ptr = [];
  this.off = 0;
}
var cA = [
  0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5,
  5, 5, 0,
];
var gA = [
  0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11,
  11, 12, 12, 13, 13,
];
var EA = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7];
var QA = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
var uA = [
  new aA(0, 0, 0, 0),
  new aA(4, 4, 8, 4),
  new aA(4, 5, 16, 8),
  new aA(4, 6, 32, 32),
  new aA(4, 4, 16, 16),
  new aA(8, 16, 32, 32),
  new aA(8, 16, 128, 128),
  new aA(8, 32, 128, 256),
  new aA(32, 128, 258, 1024),
  new aA(32, 258, 258, 4096),
];
function lA(A) {
  A.next = t;
  t = A;
}
function hA(A) {
  return E[32768 + A];
}
function wA(A, e) {
  return (E[32768 + A] = e);
}
function CA(A) {
  rA[s + o++] = A;
  if (s + o === 8192) {
    (function () {
      var A;
      var e;
      if (o !== 0) {
        if (t !== null) {
          r = t;
          t = t.next;
        } else {
          r = new BA();
        }
        r.next = null;
        r.len = r.off = 0;
        A = r;
        if (n === null) {
          n = i = A;
        } else {
          i = i.next = A;
        }
        A.len = o - s;
        e = 0;
        for (; e < A.len; e++) {
          A.ptr[e] = rA[s + e];
        }
        o = s = 0;
      }
      var r;
    })();
  }
}
function IA(A) {
  A &= 65535;
  if (s + o < 8190) {
    rA[s + o++] = A & 255;
    rA[s + o++] = A >>> 8;
  } else {
    CA(A & 255);
    CA(A >>> 8);
  }
}
function MA() {
  h = ((h << iA) ^ (B[p + 3 - 1] & 255)) & 32767;
  w = hA(h);
  E[p & 32767] = w;
  wA(h, p);
}
function dA(A, e) {
  kA(e[A].fc, e[A].dl);
}
function pA(A) {
  return (A < 256 ? P[A] : P[256 + (A >> 7)]) & 255;
}
function mA(A, e, t) {
  return A[e].fc < A[t].fc || (A[e].fc === A[t].fc && L[e] <= L[t]);
}
function fA(A, e, t) {
  var n;
  for (n = 0; n < t && nA < tA.length; n++) {
    A[e + n] = tA[nA++] & 255;
  }
  return n;
}
function FA(A) {
  var e;
  var t;
  var n;
  var i;
  var r = D;
  var o = p;
  var s = d;
  var a = p > 32506 ? p - 32506 : 0;
  var c = p + 258;
  var g = B[o + s - 1];
  var Q = B[o + s];
  if (d >= y) {
    r >>= 2;
  }
  do {
    if (
      B[(e = A) + s] === Q &&
      B[e + s - 1] === g &&
      B[e] === B[o] &&
      B[++e] === B[o + 1]
    ) {
      o += 2;
      e++;
      while (o < c) {
        i = false;
        n = 0;
        for (; n < 8; n += 1) {
          e += 1;
          if (B[(o += 1)] !== B[e]) {
            i = true;
            break;
          }
        }
        if (i) {
          break;
        }
      }
      t = 258 - (c - o);
      o = c - 258;
      if (t > s) {
        m = A;
        s = t;
        if (t >= U) {
          break;
        }
        g = B[o + s - 1];
        Q = B[o + s];
      }
    }
  } while ((A = E[A & 32767]) > a && --r != 0);
  return s;
}
function DA() {
  var A;
  var e;
  var t = 65536 - F - p;
  if (t === -1) {
    t--;
  } else if (p >= 65274) {
    for (A = 0; A < 32768; A++) {
      B[A] = B[A + 32768];
    }
    m -= 32768;
    p -= 32768;
    l -= 32768;
    A = 0;
    for (; A < 32768; A++) {
      wA(A, (e = hA(A)) >= 32768 ? e - 32768 : 0);
    }
    for (A = 0; A < 32768; A++) {
      e = E[A];
      E[A] = e >= 32768 ? e - 32768 : 0;
    }
    t += 32768;
  }
  if (!f) {
    if ((A = fA(B, p + F, t)) <= 0) {
      f = true;
    } else {
      F += A;
    }
  }
}
function YA() {
  if (!f) {
    Q = 0;
    u = 0;
    (function () {
      var A;
      var e;
      var t;
      var n;
      var i;
      if (G[0].dl !== 0) {
        return;
      }
      S.dyn_tree = T;
      S.static_tree = R;
      S.extra_bits = cA;
      S.extra_base = 257;
      S.elems = 286;
      S.max_length = 15;
      S.max_code = 0;
      H.dyn_tree = x;
      H.static_tree = G;
      H.extra_bits = gA;
      H.extra_base = 0;
      H.elems = 30;
      H.max_length = 15;
      H.max_code = 0;
      v.dyn_tree = b;
      v.static_tree = null;
      v.extra_bits = EA;
      v.extra_base = 0;
      v.elems = 19;
      v.max_length = 7;
      v.max_code = 0;
      t = 0;
      n = 0;
      for (; n < 28; n++) {
        V[n] = t;
        A = 0;
        for (; A < 1 << cA[n]; A++) {
          O[t++] = n;
        }
      }
      O[t - 1] = n;
      i = 0;
      n = 0;
      for (; n < 16; n++) {
        W[n] = i;
        A = 0;
        for (; A < 1 << gA[n]; A++) {
          P[i++] = n;
        }
      }
      for (i >>= 7; n < 30; n++) {
        W[n] = i << 7;
        A = 0;
        for (; A < 1 << (gA[n] - 7); A++) {
          P[256 + i++] = n;
        }
      }
      for (e = 0; e <= 15; e++) {
        k[e] = 0;
      }
      A = 0;
      while (A <= 143) {
        R[A++].dl = 8;
        k[8]++;
      }
      while (A <= 255) {
        R[A++].dl = 9;
        k[9]++;
      }
      while (A <= 279) {
        R[A++].dl = 7;
        k[7]++;
      }
      while (A <= 287) {
        R[A++].dl = 8;
        k[8]++;
      }
      xA(R, 287);
      A = 0;
      for (; A < 30; A++) {
        G[A].dl = 5;
        G[A].fc = jA(A, 5);
      }
      UA();
    })();
    (function () {
      var A;
      for (A = 0; A < 32768; A++) {
        E[32768 + A] = 0;
      }
      Y = uA[N].max_lazy;
      y = uA[N].good_length;
      U = uA[N].nice_length;
      D = uA[N].max_chain;
      p = 0;
      l = 0;
      if ((F = fA(B, 0, 65536)) <= 0) {
        f = true;
        F = 0;
        return;
      }
      for (f = false; F < 262 && !f;) {
        DA();
      }
      h = 0;
      A = 0;
      for (; A < 2; A++) {
        h = ((h << iA) ^ (B[A] & 255)) & 32767;
      }
    })();
    n = null;
    o = 0;
    s = 0;
    if (N <= 3) {
      d = 2;
      M = 0;
    } else {
      M = 2;
      I = false;
    }
    a = false;
  }
}
function NA(A, e, t) {
  var i;
  if (r || (YA(), (r = true), F !== 0)) {
    if ((i = yA(A, e, t)) === t) {
      return t;
    } else if (a) {
      return i;
    } else {
      if (N <= 3) {
        (function () {
          while (F !== 0 && n === null) {
            var A;
            MA();
            if (w !== 0 && p - w <= 32506 && (M = FA(w)) > F) {
              M = F;
            }
            if (M >= 3) {
              A = HA(p - m, M - 3);
              F -= M;
              if (M <= Y) {
                M--;
                do {
                  p++;
                  MA();
                } while (--M != 0);
                p++;
              } else {
                p += M;
                M = 0;
                h = (((h = B[p] & 255) << iA) ^ (B[p + 1] & 255)) & 32767;
              }
            } else {
              A = HA(0, B[p] & 255);
              F--;
              p++;
            }
            for (A && (SA(0), (l = p)); F < 262 && !f;) {
              DA();
            }
          }
        })();
      } else {
        (function () {
          while (F !== 0 && n === null) {
            MA();
            d = M;
            C = m;
            M = 2;
            if (w !== 0 && d < Y && p - w <= 32506) {
              if ((M = FA(w)) > F) {
                M = F;
              }
              if (M === 3 && p - m > 4096) {
                M--;
              }
            }
            if (d >= 3 && M <= d) {
              var A;
              A = HA(p - 1 - C, d - 3);
              F -= d - 1;
              d -= 2;
              do {
                p++;
                MA();
              } while (--d != 0);
              I = false;
              M = 2;
              p++;
              if (A) {
                SA(0);
                l = p;
              }
            } else if (I) {
              if (HA(0, B[p - 1] & 255)) {
                SA(0);
                l = p;
              }
              p++;
              F--;
            } else {
              I = true;
              p++;
              F--;
            }
            while (F < 262 && !f) {
              DA();
            }
          }
        })();
      }
      if (F === 0) {
        if (I) {
          HA(0, B[p - 1] & 255);
        }
        SA(1);
        a = true;
      }
      return i + yA(A, i + e, t - i);
    }
  } else {
    a = true;
    return 0;
  }
}
function yA(A, e, t) {
  var i;
  var r;
  var a;
  for (i = 0; n !== null && i < t;) {
    if ((r = t - i) > n.len) {
      r = n.len;
    }
    a = 0;
    for (; a < r; a++) {
      A[e + i + a] = n.ptr[n.off + a];
    }
    var B;
    n.off += r;
    n.len -= r;
    i += r;
    if (n.len === 0) {
      B = n;
      n = n.next;
      lA(B);
    }
  }
  if (i === t) {
    return i;
  }
  if (s < o) {
    if ((r = t - i) > o - s) {
      r = o - s;
    }
    a = 0;
    for (; a < r; a++) {
      A[e + i + a] = rA[s + a];
    }
    i += r;
    if (o === (s += r)) {
      o = s = 0;
    }
  }
  return i;
}
function UA() {
  var A;
  for (A = 0; A < 286; A++) {
    T[A].fc = 0;
  }
  for (A = 0; A < 30; A++) {
    x[A].fc = 0;
  }
  for (A = 0; A < 19; A++) {
    b[A].fc = 0;
  }
  T[256].fc = 1;
  AA = eA = 0;
  X = _ = Z = 0;
  q = 0;
  $ = 1;
}
function TA(A, e) {
  for (
    var t = j[e], n = e << 1;
    n <= J && (n < J && mA(A, j[n + 1], j[n]) && n++, !mA(A, t, j[n]));
  ) {
    j[e] = j[n];
    e = n;
    n <<= 1;
  }
  j[e] = t;
}
function xA(A, e) {
  var t;
  var n;
  var i = [];
  var r = 0;
  for (t = 1; t <= 15; t++) {
    r = (r + k[t - 1]) << 1;
    i[t] = r;
  }
  for (n = 0; n <= e; n++) {
    var o = A[n].dl;
    if (o !== 0) {
      A[n].fc = jA(i[o]++, o);
    }
  }
}
function RA(A) {
  var e;
  var t;
  var n = A.dyn_tree;
  var i = A.static_tree;
  var r = A.elems;
  var o = -1;
  var s = r;
  J = 0;
  z = 573;
  e = 0;
  for (; e < r; e++) {
    if (n[e].fc !== 0) {
      j[++J] = o = e;
      L[e] = 0;
    } else {
      n[e].dl = 0;
    }
  }
  while (J < 2) {
    var a = (j[++J] = o < 2 ? ++o : 0);
    n[a].fc = 1;
    L[a] = 0;
    AA--;
    if (i !== null) {
      eA -= i[a].dl;
    }
  }
  A.max_code = o;
  e = J >> 1;
  for (; e >= 1; e--) {
    TA(n, e);
  }
  do {
    e = j[1];
    j[1] = j[J--];
    TA(n, 1);
    t = j[1];
    j[--z] = e;
    j[--z] = t;
    n[s].fc = n[e].fc + n[t].fc;
    if (L[e] > L[t] + 1) {
      L[s] = L[e];
    } else {
      L[s] = L[t] + 1;
    }
    n[e].dl = n[t].dl = s;
    j[1] = s++;
    TA(n, 1);
  } while (J >= 2);
  j[--z] = j[1];
  (function (A) {
    var e;
    var t;
    var n;
    var i;
    var r;
    var o;
    var s = A.dyn_tree;
    var a = A.extra_bits;
    var B = A.extra_base;
    var c = A.max_code;
    var g = A.max_length;
    var E = A.static_tree;
    var Q = 0;
    for (i = 0; i <= 15; i++) {
      k[i] = 0;
    }
    s[j[z]].dl = 0;
    e = z + 1;
    for (; e < 573; e++) {
      if ((i = s[s[(t = j[e])].dl].dl + 1) > g) {
        i = g;
        Q++;
      }
      s[t].dl = i;
      if (!(t > c)) {
        k[i]++;
        r = 0;
        if (t >= B) {
          r = a[t - B];
        }
        o = s[t].fc;
        AA += o * (i + r);
        if (E !== null) {
          eA += o * (E[t].dl + r);
        }
      }
    }
    if (Q !== 0) {
      do {
        for (i = g - 1; k[i] === 0;) {
          i--;
        }
        k[i]--;
        k[i + 1] += 2;
        k[g]--;
        Q -= 2;
      } while (Q > 0);
      for (i = g; i !== 0; i--) {
        for (t = k[i]; t !== 0;) {
          if (!((n = j[--e]) > c)) {
            if (s[n].dl !== i) {
              AA += (i - s[n].dl) * s[n].fc;
              s[n].fc = i;
            }
            t--;
          }
        }
      }
    }
  })(A);
  xA(n, o);
}
function GA(A, e) {
  var t;
  var n;
  var i = -1;
  var r = A[0].dl;
  var o = 0;
  var s = 7;
  var a = 4;
  if (r === 0) {
    s = 138;
    a = 3;
  }
  A[e + 1].dl = 65535;
  t = 0;
  for (; t <= e; t++) {
    n = r;
    r = A[t + 1].dl;
    if (!(++o < s) || n !== r) {
      if (o < a) {
        b[n].fc += o;
      } else if (n !== 0) {
        if (n !== i) {
          b[n].fc++;
        }
        b[16].fc++;
      } else if (o <= 10) {
        b[17].fc++;
      } else {
        b[18].fc++;
      }
      o = 0;
      i = n;
      if (r === 0) {
        s = 138;
        a = 3;
      } else if (n === r) {
        s = 6;
        a = 3;
      } else {
        s = 7;
        a = 4;
      }
    }
  }
}
function bA(A, e) {
  var t;
  var n;
  var i = -1;
  var r = A[0].dl;
  var o = 0;
  var s = 7;
  var a = 4;
  if (r === 0) {
    s = 138;
    a = 3;
  }
  t = 0;
  for (; t <= e; t++) {
    n = r;
    r = A[t + 1].dl;
    if (!(++o < s) || n !== r) {
      if (o < a) {
        do {
          dA(n, b);
        } while (--o != 0);
      } else if (n !== 0) {
        if (n !== i) {
          dA(n, b);
          o--;
        }
        dA(16, b);
        kA(o - 3, 2);
      } else if (o <= 10) {
        dA(17, b);
        kA(o - 3, 3);
      } else {
        dA(18, b);
        kA(o - 11, 7);
      }
      o = 0;
      i = n;
      if (r === 0) {
        s = 138;
        a = 3;
      } else if (n === r) {
        s = 6;
        a = 3;
      } else {
        s = 7;
        a = 4;
      }
    }
  }
}
function SA(A) {
  var e;
  var t;
  var n;
  var i;
  var r;
  i = p - l;
  K[Z] = q;
  RA(S);
  RA(H);
  n = (function () {
    var A;
    GA(T, S.max_code);
    GA(x, H.max_code);
    RA(v);
    A = 18;
    for (; A >= 3 && b[QA[A]].dl === 0; A--);
    AA += (A + 1) * 3 + 5 + 5 + 4;
    return A;
  })();
  if ((t = (eA + 3 + 7) >> 3) <= (e = (AA + 3 + 7) >> 3)) {
    e = t;
  }
  if (i + 4 <= e && l >= 0) {
    kA(0 + A, 3);
    JA();
    IA(i);
    IA(~i);
    r = 0;
    for (; r < i; r++) {
      CA(B[l + r]);
    }
  } else if (t === e) {
    kA(2 + A, 3);
    vA(R, G);
  } else {
    kA(4 + A, 3);
    (function (A, e, t) {
      var n;
      kA(A - 257, 5);
      kA(e - 1, 5);
      kA(t - 4, 4);
      n = 0;
      for (; n < t; n++) {
        kA(b[QA[n]].dl, 3);
      }
      bA(T, A - 1);
      bA(x, e - 1);
    })(S.max_code + 1, H.max_code + 1, n + 1);
    vA(T, x);
  }
  UA();
  if (A !== 0) {
    JA();
  }
}
function HA(A, e) {
  g[X++] = e;
  if (A === 0) {
    T[e].fc++;
  } else {
    A--;
    T[O[e] + 256 + 1].fc++;
    x[pA(A)].fc++;
    c[_++] = A;
    q |= $;
  }
  $ <<= 1;
  if ((X & 7) == 0) {
    K[Z++] = q;
    q = 0;
    $ = 1;
  }
  if (N > 2 && (X & 4095) == 0) {
    var t;
    var n = X * 8;
    var i = p - l;
    for (t = 0; t < 30; t++) {
      n += x[t].fc * (5 + gA[t]);
    }
    n >>= 3;
    if (_ < parseInt(X / 2, 10) && n < parseInt(i / 2, 10)) {
      return true;
    }
  }
  return X === 8191 || _ === 8192;
}
function vA(A, e) {
  var t;
  var n;
  var i;
  var r;
  var o = 0;
  var s = 0;
  var a = 0;
  var B = 0;
  if (X !== 0) {
    do {
      if ((o & 7) == 0) {
        B = K[a++];
      }
      n = g[o++] & 255;
      if ((B & 1) == 0) {
        dA(n, A);
      } else {
        dA((i = O[n]) + 256 + 1, A);
        if ((r = cA[i]) !== 0) {
          kA((n -= V[i]), r);
        }
        dA((i = pA((t = c[s++]))), e);
        if ((r = gA[i]) !== 0) {
          kA((t -= W[i]), r);
        }
      }
      B >>= 1;
    } while (o < X);
  }
  dA(256, A);
}
function kA(A, e) {
  if (u > 16 - e) {
    IA((Q |= A << u));
    Q = A >> (16 - u);
    u += e - 16;
  } else {
    Q |= A << u;
    u += e;
  }
}
function jA(A, e) {
  var t = 0;
  do {
    t |= A & 1;
    A >>= 1;
    t <<= 1;
  } while (--e > 0);
  return t >> 1;
}
function JA() {
  if (u > 8) {
    IA(Q);
  } else if (u > 0) {
    CA(Q);
  }
  Q = 0;
  u = 0;
}
module.exports = function (A, e) {
  var o;
  var s;
  tA = A;
  nA = 0;
  if (e === undefined) {
    e = 6;
  }
  (function (A) {
    var e;
    if (A) {
      if (A < 1) {
        A = 1;
      } else if (A > 9) {
        A = 9;
      }
    } else {
      A = 6;
    }
    N = A;
    r = false;
    f = false;
    if (rA === null) {
      t = n = i = null;
      rA = [];
      B = [];
      c = [];
      g = [];
      E = [];
      T = [];
      e = 0;
      for (; e < 573; e++) {
        T[e] = new oA();
      }
      x = [];
      e = 0;
      for (; e < 61; e++) {
        x[e] = new oA();
      }
      R = [];
      e = 0;
      for (; e < 288; e++) {
        R[e] = new oA();
      }
      G = [];
      e = 0;
      for (; e < 30; e++) {
        G[e] = new oA();
      }
      b = [];
      e = 0;
      for (; e < 39; e++) {
        b[e] = new oA();
      }
      S = new sA();
      H = new sA();
      v = new sA();
      k = [];
      j = [];
      L = [];
      O = [];
      P = [];
      V = [];
      W = [];
      K = [];
    }
  })(e);
  s = [];
  do {
    o = NA(s, s.length, 1024);
  } while (o > 0);
  tA = null;
  return s;
};
module.exports.DEFAULT_LEVEL = 6;
