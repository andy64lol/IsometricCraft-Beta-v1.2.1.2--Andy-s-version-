/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
exports.read = function (A, e, t, n, i) {
  var r;
  var o;
  var s = i * 8 - n - 1;
  var a = (1 << s) - 1;
  var B = a >> 1;
  var c = -7;
  var g = t ? i - 1 : 0;
  var E = t ? -1 : 1;
  var Q = A[e + g];
  g += E;
  r = Q & ((1 << -c) - 1);
  Q >>= -c;
  c += s;
  for (; c > 0; c -= 8) {
    r = r * 256 + A[e + g];
    g += E;
  }
  o = r & ((1 << -c) - 1);
  r >>= -c;
  c += n;
  for (; c > 0; c -= 8) {
    o = o * 256 + A[e + g];
    g += E;
  }
  if (r === 0) {
    r = 1 - B;
  } else {
    if (r === a) {
      if (o) {
        return NaN;
      } else {
        return (Q ? -1 : 1) * Infinity;
      }
    }
    o += Math.pow(2, n);
    r -= B;
  }
  return (Q ? -1 : 1) * o * Math.pow(2, r - n);
};
exports.write = function (A, e, t, n, i, r) {
  var o;
  var s;
  var a;
  var B = r * 8 - i - 1;
  var c = (1 << B) - 1;
  var g = c >> 1;
  var E = i === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
  var Q = n ? 0 : r - 1;
  var u = n ? 1 : -1;
  var l = e < 0 || (e === 0 && 1 / e < 0) ? 1 : 0;
  e = Math.abs(e);
  if (isNaN(e) || e === Infinity) {
    s = isNaN(e) ? 1 : 0;
    o = c;
  } else {
    o = Math.floor(Math.log(e) / Math.LN2);
    if (e * (a = Math.pow(2, -o)) < 1) {
      o--;
      a *= 2;
    }
    if ((e += o + g >= 1 ? E / a : E * Math.pow(2, 1 - g)) * a >= 2) {
      o++;
      a /= 2;
    }
    if (o + g >= c) {
      s = 0;
      o = c;
    } else if (o + g >= 1) {
      s = (e * a - 1) * Math.pow(2, i);
      o += g;
    } else {
      s = e * Math.pow(2, g - 1) * Math.pow(2, i);
      o = 0;
    }
  }
  for (; i >= 8; i -= 8) {
    A[t + Q] = s & 255;
    Q += u;
    s /= 256;
  }
  o = (o << i) | s;
  B += i;
  for (; B > 0; B -= 8) {
    A[t + Q] = o & 255;
    Q += u;
    o /= 256;
  }
  A[t + Q - u] |= l * 128;
};
