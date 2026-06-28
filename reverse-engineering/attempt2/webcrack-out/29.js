function t(A) {
  var e = [[A.x, A.y]];
  while (A.parent) {
    A = A.parent;
    e.push([A.x, A.y]);
  }
  return e.reverse();
}
function n(A, e, t, n) {
  var i;
  var r;
  var o;
  var s;
  var a;
  var B;
  var c = Math.abs;
  var g = [];
  i = A < t ? 1 : -1;
  r = e < n ? 1 : -1;
  a = (o = c(t - A)) - (s = c(n - e));
  while ((g.push([A, e]), A !== t || e !== n)) {
    if ((B = a * 2) > -s) {
      a -= s;
      A += i;
    }
    if (B < o) {
      a += o;
      e += r;
    }
  }
  return g;
}
exports.backtrace = t;
exports.biBacktrace = function (A, e) {
  var n = t(A);
  var i = t(e);
  return n.concat(i.reverse());
};
exports.pathLength = function (A) {
  var e;
  var t;
  var n;
  var i;
  var r;
  var o = 0;
  for (e = 1; e < A.length; ++e) {
    t = A[e - 1];
    n = A[e];
    i = t[0] - n[0];
    r = t[1] - n[1];
    o += Math.sqrt(i * i + r * r);
  }
  return o;
};
exports.interpolate = n;
exports.expandPath = function (A) {
  var e;
  var t;
  var i;
  var r;
  var o;
  var s;
  var a = [];
  var B = A.length;
  if (B < 2) {
    return a;
  }
  for (o = 0; o < B - 1; ++o) {
    e = A[o];
    t = A[o + 1];
    r = (i = n(e[0], e[1], t[0], t[1])).length;
    s = 0;
    for (; s < r - 1; ++s) {
      a.push(i[s]);
    }
  }
  a.push(A[B - 1]);
  return a;
};
exports.smoothenPath = function (A, e) {
  var t;
  var i;
  var r;
  var o;
  var s;
  var a;
  var B;
  var c;
  var g;
  var E = e.length;
  var Q = e[0][0];
  var u = e[0][1];
  var l = e[E - 1][0];
  var h = e[E - 1][1];
  r = [[(t = Q), (i = u)]];
  o = 2;
  for (; o < E; ++o) {
    B = n(t, i, (a = e[o])[0], a[1]);
    g = false;
    s = 1;
    for (; s < B.length; ++s) {
      c = B[s];
      if (!A.isWalkableAt(c[0], c[1])) {
        g = true;
        break;
      }
    }
    if (g) {
      lastValidCoord = e[o - 1];
      r.push(lastValidCoord);
      t = lastValidCoord[0];
      i = lastValidCoord[1];
    }
  }
  r.push([l, h]);
  return r;
};
exports.compressPath = function (A) {
  if (A.length < 3) {
    return A;
  }
  var e;
  var t;
  var n;
  var i;
  var r;
  var o;
  var s = [];
  var a = A[0][0];
  var B = A[0][1];
  var c = A[1][0];
  var g = A[1][1];
  var E = c - a;
  var Q = g - B;
  E /= r = Math.sqrt(E * E + Q * Q);
  Q /= r;
  s.push([a, B]);
  o = 2;
  for (; o < A.length; o++) {
    e = c;
    t = g;
    n = E;
    i = Q;
    E = (c = A[o][0]) - e;
    Q = (g = A[o][1]) - t;
    Q /= r = Math.sqrt(E * E + Q * Q);
    if ((E /= r) !== n || Q !== i) {
      s.push([e, t]);
    }
  }
  s.push([c, g]);
  return s;
};
