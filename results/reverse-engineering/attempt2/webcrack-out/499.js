function t() {
  this.table = new Uint16Array(16);
  this.trans = new Uint16Array(288);
}
function n(A, e) {
  this.source = A;
  this.sourceIndex = 0;
  this.tag = 0;
  this.bitcount = 0;
  this.dest = e;
  this.destLen = 0;
  this.ltree = new t();
  this.dtree = new t();
}
var i = new t();
var r = new t();
var o = new Uint8Array(30);
var s = new Uint16Array(30);
var a = new Uint8Array(30);
var B = new Uint16Array(30);
var c = new Uint8Array([
  16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
]);
var g = new t();
var E = new Uint8Array(320);
function Q(A, e, t, n) {
  var i;
  var r;
  for (i = 0; i < t; ++i) {
    A[i] = 0;
  }
  for (i = 0; i < 30 - t; ++i) {
    A[i + t] = (i / t) | 0;
  }
  r = n;
  i = 0;
  for (; i < 30; ++i) {
    e[i] = r;
    r += 1 << A[i];
  }
}
var u = new Uint16Array(16);
function l(A, e, t, n) {
  var i;
  var r;
  for (i = 0; i < 16; ++i) {
    A.table[i] = 0;
  }
  for (i = 0; i < n; ++i) {
    A.table[e[t + i]]++;
  }
  A.table[0] = 0;
  r = 0;
  i = 0;
  for (; i < 16; ++i) {
    u[i] = r;
    r += A.table[i];
  }
  for (i = 0; i < n; ++i) {
    if (e[t + i]) {
      A.trans[u[e[t + i]]++] = i;
    }
  }
}
function h(A) {
  if (!A.bitcount--) {
    A.tag = A.source[A.sourceIndex++];
    A.bitcount = 7;
  }
  var e = A.tag & 1;
  A.tag >>>= 1;
  return e;
}
function w(A, e, t) {
  if (!e) {
    return t;
  }
  while (A.bitcount < 24) {
    A.tag |= A.source[A.sourceIndex++] << A.bitcount;
    A.bitcount += 8;
  }
  var n = A.tag & (65535 >>> (16 - e));
  A.tag >>>= e;
  A.bitcount -= e;
  return n + t;
}
function C(A, e) {
  while (A.bitcount < 24) {
    A.tag |= A.source[A.sourceIndex++] << A.bitcount;
    A.bitcount += 8;
  }
  var t = 0;
  var n = 0;
  var i = 0;
  var r = A.tag;
  do {
    n = n * 2 + (r & 1);
    r >>>= 1;
    ++i;
    t += e.table[i];
    n -= e.table[i];
  } while (n >= 0);
  A.tag = r;
  A.bitcount -= i;
  return e.trans[t + n];
}
function I(A, e, t) {
  var n;
  var i;
  var r;
  var o;
  var s;
  var a;
  n = w(A, 5, 257);
  i = w(A, 5, 1);
  r = w(A, 4, 4);
  o = 0;
  for (; o < 19; ++o) {
    E[o] = 0;
  }
  for (o = 0; o < r; ++o) {
    var B = w(A, 3, 0);
    E[c[o]] = B;
  }
  l(g, E, 0, 19);
  s = 0;
  while (s < n + i) {
    var Q = C(A, g);
    switch (Q) {
      case 16:
        var u = E[s - 1];
        for (a = w(A, 2, 3); a; --a) {
          E[s++] = u;
        }
        break;
      case 17:
        for (a = w(A, 3, 3); a; --a) {
          E[s++] = 0;
        }
        break;
      case 18:
        for (a = w(A, 7, 11); a; --a) {
          E[s++] = 0;
        }
        break;
      default:
        E[s++] = Q;
    }
  }
  l(e, E, 0, n);
  l(t, E, n, i);
}
function M(A, e, t) {
  while (true) {
    var n;
    var i;
    var r;
    var c;
    var g = C(A, e);
    if (g === 256) {
      return 0;
    }
    if (g < 256) {
      A.dest[A.destLen++] = g;
    } else {
      n = w(A, o[(g -= 257)], s[g]);
      i = C(A, t);
      c = r = A.destLen - w(A, a[i], B[i]);
      for (; c < r + n; ++c) {
        A.dest[A.destLen++] = A.dest[c];
      }
    }
  }
}
function d(A) {
  var e;
  var t;
  while (A.bitcount > 8) {
    A.sourceIndex--;
    A.bitcount -= 8;
  }
  if (
    (e = (e = A.source[A.sourceIndex + 1]) * 256 + A.source[A.sourceIndex]) !==
    (~(A.source[A.sourceIndex + 3] * 256 + A.source[A.sourceIndex + 2]) & 65535)
  ) {
    return -3;
  }
  A.sourceIndex += 4;
  t = e;
  for (; t; --t) {
    A.dest[A.destLen++] = A.source[A.sourceIndex++];
  }
  A.bitcount = 0;
  return 0;
}
(function (A, e) {
  var t;
  for (t = 0; t < 7; ++t) {
    A.table[t] = 0;
  }
  A.table[7] = 24;
  A.table[8] = 152;
  A.table[9] = 112;
  t = 0;
  for (; t < 24; ++t) {
    A.trans[t] = 256 + t;
  }
  for (t = 0; t < 144; ++t) {
    A.trans[24 + t] = t;
  }
  for (t = 0; t < 8; ++t) {
    A.trans[168 + t] = 280 + t;
  }
  for (t = 0; t < 112; ++t) {
    A.trans[176 + t] = 144 + t;
  }
  for (t = 0; t < 5; ++t) {
    e.table[t] = 0;
  }
  e.table[5] = 32;
  t = 0;
  for (; t < 32; ++t) {
    e.trans[t] = t;
  }
})(i, r);
Q(o, s, 4, 3);
Q(a, B, 2, 1);
o[28] = 0;
s[28] = 258;
module.exports = function (A, e) {
  var t;
  var o;
  var s = new n(A, e);
  do {
    t = h(s);
    switch (w(s, 2, 0)) {
      case 0:
        o = d(s);
        break;
      case 1:
        o = M(s, i, r);
        break;
      case 2:
        I(s, s.ltree, s.dtree);
        o = M(s, s.ltree, s.dtree);
        break;
      default:
        o = -3;
    }
    if (o !== 0) {
      throw new Error("Data error");
    }
  } while (!t);
  if (s.destLen < s.dest.length) {
    if (typeof s.dest.slice == "function") {
      return s.dest.slice(0, s.destLen);
    } else {
      return s.dest.subarray(0, s.destLen);
    }
  } else {
    return s.dest;
  }
};
