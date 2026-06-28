/**
 * @file expantanum-bignum.js
 * @tier math
 * @origin webpack module 398.js (webcrack-extracted)
 *
 * ExpantaNum arbitrary-precision number library. Handles numbers beyond JS safe integer range (resource counters, large values).
 */

var n;
(function (i) {
  "use strict";

  var r = {
    maxOps: 1000,
    serializeMode: 0,
    debug: 0,
  };
  var o = "[ExpantaNumError] Invalid argument: ";
  var s =
    /^[-\+]*(Infinity|NaN|(J+|J\^\d+ )?(10(\^+|\{[1-9]\d*\})|\(10(\^+|\{[1-9]\d*\})\)\^[1-9]\d* )*((\d+(\.\d*)?|\d*\.\d+)?([Ee][-\+]*))*(0|\d+(\.\d*)?|\d*\.\d+))$/;
  var a = Math.log10(9007199254740991);
  var B = {};
  var c = {};
  var g = {
    ZERO: 0,
    ONE: 1,
  };
  g.E = Math.E;
  g.LN2 = Math.LN2;
  g.LN10 = Math.LN10;
  g.LOG2E = Math.LOG2E;
  g.LOG10E = Math.LOG10E;
  g.PI = Math.PI;
  g.SQRT1_2 = Math.SQRT1_2;
  g.SQRT2 = Math.SQRT2;
  g.MAX_SAFE_INTEGER = 9007199254740991;
  g.MIN_SAFE_INTEGER = Number.MIN_SAFE_INTEGER;
  g.NaN = Number.NaN;
  g.NEGATIVE_INFINITY = Number.NEGATIVE_INFINITY;
  g.POSITIVE_INFINITY = Number.POSITIVE_INFINITY;
  g.E_MAX_SAFE_INTEGER = "e9007199254740991";
  g.EE_MAX_SAFE_INTEGER = "ee9007199254740991";
  g.TETRATED_MAX_SAFE_INTEGER = "10^^9007199254740991";
  g.GRAHAMS_NUMBER = "J^63 10^^^(10^)^7625597484984 3638334640023.7783";
  B.absoluteValue = B.abs = function () {
    var A = this.clone();
    A.sign = 1;
    return A;
  };
  c.absoluteValue = c.abs = function (A) {
    return new r(A).abs();
  };
  B.negate = B.neg = function () {
    var A = this.clone();
    A.sign = A.sign * -1;
    return A;
  };
  c.negate = c.neg = function (A) {
    return new r(A).neg();
  };
  B.compareTo = B.cmp = function (A) {
    if (!(A instanceof r)) {
      A = new r(A);
    }
    if (isNaN(this.array[0][1]) || isNaN(A.array[0][1])) {
      return NaN;
    }
    if (this.array[0][1] == Infinity && A.array[0][1] != Infinity) {
      return this.sign;
    }
    if (this.array[0][1] != Infinity && A.array[0][1] == Infinity) {
      return -A.sign;
    }
    if (
      this.array.length == 1 &&
      this.array[0][1] === 0 &&
      A.array.length == 1 &&
      A.array[0][1] === 0
    ) {
      return 0;
    }
    if (this.sign != A.sign) {
      return this.sign;
    }
    var e;
    var t = this.sign;
    if (this.layer > A.layer) {
      e = 1;
    } else if (this.layer < A.layer) {
      e = -1;
    } else {
      var n;
      var i;
      for (
        var o = 0, s = Math.min(this.array.length, A.array.length);
        o < s;
        ++o
      ) {
        n = this.array[this.array.length - 1 - o];
        i = A.array[A.array.length - 1 - o];
        if (n[0] > i[0] || (n[0] == i[0] && n[1] > i[1])) {
          e = 1;
          break;
        }
        if (n[0] < i[0] || (n[0] == i[0] && n[1] < i[1])) {
          e = -1;
          break;
        }
      }
      if (e === undefined) {
        e =
          this.array.length == A.array.length
            ? 0
            : this.array.length > A.array.length
              ? (n = this.array[this.array.length - s])[0] >= 1 || n[1] > 10
                ? 1
                : -1
              : (n = A.array[A.array.length - s])[0] >= 1 || n[1] > 10
                ? -1
                : 1;
      }
    }
    return e * t;
  };
  c.compare = c.cmp = function (A, e) {
    return new r(A).cmp(e);
  };
  B.greaterThan = B.gt = function (A) {
    return this.cmp(A) > 0;
  };
  c.greaterThan = c.gt = function (A, e) {
    return new r(A).gt(e);
  };
  B.greaterThanOrEqualTo = B.gte = function (A) {
    return this.cmp(A) >= 0;
  };
  c.greaterThanOrEqualTo = c.gte = function (A, e) {
    return new r(A).gte(e);
  };
  B.lessThan = B.lt = function (A) {
    return this.cmp(A) < 0;
  };
  c.lessThan = c.lt = function (A, e) {
    return new r(A).lt(e);
  };
  B.lessThanOrEqualTo = B.lte = function (A) {
    return this.cmp(A) <= 0;
  };
  c.lessThanOrEqualTo = c.lte = function (A, e) {
    return new r(A).lte(e);
  };
  B.equalsTo =
    B.equal =
    B.eq =
      function (A) {
        return this.cmp(A) === 0;
      };
  c.equalsTo =
    c.equal =
    c.eq =
      function (A, e) {
        return new r(A).eq(e);
      };
  B.notEqualsTo =
    B.notEqual =
    B.neq =
      function (A) {
        return this.cmp(A) !== 0;
      };
  c.notEqualsTo =
    c.notEqual =
    c.neq =
      function (A, e) {
        return new r(A).neq(e);
      };
  B.minimum = B.min = function (A) {
    if (this.lt(A)) {
      return this.clone();
    } else {
      return new r(A);
    }
  };
  c.minimum = c.min = function (A, e) {
    return new r(A).min(e);
  };
  B.maximum = B.max = function (A) {
    if (this.gt(A)) {
      return this.clone();
    } else {
      return new r(A);
    }
  };
  c.maximum = c.max = function (A, e) {
    return new r(A).max(e);
  };
  B.compareTo_tolerance = B.cmp_tolerance = function (A, e) {
    if (!(A instanceof r)) {
      A = new r(A);
    }
    if (this.eq_tolerance(A, e)) {
      return 0;
    } else {
      return this.cmp(A);
    }
  };
  c.compare_tolerance = c.cmp_tolerance = function (A, e, t) {
    return new r(A).cmp_tolerance(e, t);
  };
  B.greaterThan_tolerance = B.gt_tolerance = function (A, e) {
    if (!(A instanceof r)) {
      A = new r(A);
    }
    return !this.eq_tolerance(A, e) && this.gt(A);
  };
  c.greaterThan_tolerance = c.gt_tolerance = function (A, e, t) {
    return new r(A).gt_tolerance(e, t);
  };
  B.greaterThanOrEqualTo_tolerance = B.gte_tolerance = function (A, e) {
    if (!(A instanceof r)) {
      A = new r(A);
    }
    return this.eq_tolerance(A, e) || this.gt(A);
  };
  c.greaterThanOrEqualTo_tolerance = c.gte_tolerance = function (A, e, t) {
    return new r(A).gte_tolerance(e, t);
  };
  B.lessThan_tolerance = B.lt_tolerance = function (A, e) {
    if (!(A instanceof r)) {
      A = new r(A);
    }
    return !this.eq_tolerance(A, e) && this.lt(A);
  };
  c.lessThan_tolerance = c.lt_tolerance = function (A, e, t) {
    return new r(A).lt_tolerance(e, t);
  };
  B.lessThanOrEqualTo_tolerance = B.lte_tolerance = function (A, e) {
    if (!(A instanceof r)) {
      A = new r(A);
    }
    return this.eq_tolerance(A, e) || this.lt(A);
  };
  c.lessThanOrEqualTo_tolerance = c.lte_tolerance = function (A, e, t) {
    return new r(A).lte_tolerance(e, t);
  };
  B.equalsTo_tolerance =
    B.equal_tolerance =
    B.eq_tolerance =
      function (A, e) {
        if (!(A instanceof r)) {
          A = new r(A);
        }
        if (e == null) {
          e = 1e-7;
        }
        if (this.isNaN() || A.isNaN() || this.isFinite() != A.isFinite()) {
          return false;
        }
        if (this.sign != A.sign) {
          return false;
        }
        if (Math.abs(this.layer - A.layer) > 1) {
          return false;
        }
        var t;
        var n;
        if (this.layer != A.layer) {
          if (this.layer > A.layer) {
            o = this;
            s = A;
          } else {
            o = A;
            s = this;
          }
          if (
            o.array.length != 2 ||
            o.array[0][0] !== 0 ||
            o.array[1][0] != 1 ||
            o.array[1][1] != 1
          ) {
            return false;
          }
          t = o.array[0][1];
          n =
            s.array[s.array.length - 1][1] >= 10
              ? Math.log10(s.array[s.array.length - 1][0] + 1)
              : Math.log10(s.array[s.array.length - 1][0]);
        } else {
          if (
            Math.abs(
              this.array[this.array.length - 1][0] -
                A.array[A.array.length - 1][0],
            ) > 1
          ) {
            return false;
          }
          for (
            var i = 1;
            Math.max(this.array.length, A.array.length) - i >= 0;
            ++i
          ) {
            var o;
            var s;
            var a;
            var B;
            var c = this.array[this.array.length - i][0];
            var g = A.array[A.array.length - i][0];
            if (c != g) {
              if (c > g) {
                o = this;
                s = A;
              } else {
                o = A;
                s = this;
                c = g;
              }
              a = o.array[o.array.length - i][1];
              B = 0;
            } else {
              s = A;
              a = (o = this).array[o.array.length - i][1];
              B = s.array[s.array.length - i][1];
              if (o.array.length - i == 0) {
                t = a;
                n = B;
                break;
              }
            }
            if (Math.abs(a - B) > 1) {
              return false;
            }
            if (a != B) {
              if (
                !(o.array.length - i < 2) &&
                (o.array.length - i != 2 ||
                  o.array[0][0] !== 0 ||
                  o.array[1][0] != 1 ||
                  o.array[1][1] != 1)
              ) {
                return false;
              }
              t = o.array[0][1];
              n =
                c == 1
                  ? Math.log10(s.operator(0))
                  : c == 2 && s.operator(0) >= 10000000000
                    ? Math.log10(s.operator(1) + 2)
                    : s.operator(c - 2) >= 10
                      ? Math.log10(s.operator(c - 1) + 1)
                      : Math.log10(s.operator(c - 1));
              break;
            }
          }
        }
        return Math.abs(t - n) <= e * Math.max(Math.abs(t), Math.abs(n));
      };
  c.equalsTo_tolerance =
    c.equal_tolerance =
    c.eq_tolerance =
      function (A, e, t) {
        return new r(A).eq_tolerance(e, t);
      };
  B.notEqualsTo_tolerance =
    B.notEqual_tolerance =
    B.neq_tolerance =
      function (A, e) {
        return !this.eq_tolerance(A, e);
      };
  c.notEqualsTo_tolerance =
    c.notEqual_tolerance =
    c.neq_tolerance =
      function (A, e, t) {
        return new r(A).neq_tolerance(e, t);
      };
  B.isPositive = B.ispos = function () {
    return this.gt(r.ZERO);
  };
  c.isPositive = c.ispos = function (A) {
    return new r(A).ispos();
  };
  B.isNegative = B.isneg = function () {
    return this.lt(r.ZERO);
  };
  c.isNegative = c.isneg = function (A) {
    return new r(A).isneg();
  };
  B.isNaN = function () {
    return isNaN(this.array[0][1]);
  };
  c.isNaN = function (A) {
    return new r(A).isNaN();
  };
  B.isFinite = function () {
    return isFinite(this.array[0][1]);
  };
  c.isFinite = function (A) {
    return new r(A).isFinite();
  };
  B.isInfinite = function () {
    return this.array[0][1] == Infinity;
  };
  c.isInfinite = function (A) {
    return new r(A).isInfinite();
  };
  B.isInteger = B.isint = function () {
    if (this.sign == -1) {
      return this.abs().isint();
    } else {
      return !!this.gt(r.MAX_SAFE_INTEGER) || Number.isInteger(this.toNumber());
    }
  };
  c.isInteger = c.isint = function (A) {
    return new r(A).isint();
  };
  B.floor = function () {
    if (this.isInteger()) {
      return this.clone();
    } else {
      return new r(Math.floor(this.toNumber()));
    }
  };
  c.floor = function (A) {
    return new r(A).floor();
  };
  B.ceiling = B.ceil = function () {
    if (this.isInteger()) {
      return this.clone();
    } else {
      return new r(Math.ceil(this.toNumber()));
    }
  };
  c.ceiling = c.ceil = function (A) {
    return new r(A).ceil();
  };
  B.round = function () {
    if (this.isInteger()) {
      return this.clone();
    } else {
      return new r(Math.round(this.toNumber()));
    }
  };
  c.round = function (A) {
    return new r(A).round();
  };
  var E = false;
  B.plus = B.add = function (A) {
    var e = this.clone();
    A = new r(A);
    if (r.debug >= r.NORMAL) {
      console.log(this + "+" + A);
      if (!E) {
        console.warn(
          "[ExpantaNumError] Debug output via 'debug' is being deprecated and will be removed in the future!",
        );
        E = true;
      }
    }
    if (e.sign == -1) {
      return e.neg().add(A.neg()).neg();
    }
    if (A.sign == -1) {
      return e.sub(A.neg());
    }
    if (e.eq(r.ZERO)) {
      return A;
    }
    if (A.eq(r.ZERO)) {
      return e;
    }
    if (
      e.isNaN() ||
      A.isNaN() ||
      (e.isInfinite() && A.isInfinite() && e.eq(A.neg()))
    ) {
      return r.NaN.clone();
    }
    if (e.isInfinite()) {
      return e;
    }
    if (A.isInfinite()) {
      return A;
    }
    var t;
    var n = e.min(A);
    var i = e.max(A);
    var o = i.operator(0);
    var s = i.operator(1);
    if (i.gt(r.E_MAX_SAFE_INTEGER) || i.div(n).gt(r.MAX_SAFE_INTEGER)) {
      t = i;
    } else if (s) {
      if (s == 1) {
        var a = n.operator(1) ? n.operator(0) : Math.log10(n.operator(0));
        t = new r([a + Math.log10(Math.pow(10, o - a) + 1), 1]);
      }
    } else {
      t = new r(e.toNumber() + A.toNumber());
    }
    n = i = null;
    return t;
  };
  c.plus = c.add = function (A, e) {
    return new r(A).add(e);
  };
  B.minus = B.sub = function (A) {
    var e = this.clone();
    A = new r(A);
    if (r.debug >= r.NORMAL) {
      console.log(e + "-" + A);
    }
    if (e.sign == -1) {
      return e.neg().sub(A.neg()).neg();
    }
    if (A.sign == -1) {
      return e.add(A.neg());
    }
    if (e.eq(A)) {
      return r.ZERO.clone();
    }
    if (A.eq(r.ZERO)) {
      return e;
    }
    if (e.isNaN() || A.isNaN() || (e.isInfinite() && A.isInfinite())) {
      return r.NaN.clone();
    }
    if (e.isInfinite()) {
      return e;
    }
    if (A.isInfinite()) {
      return A.neg();
    }
    var t;
    var n = e.min(A);
    var i = e.max(A);
    var o = A.gt(e);
    var s = i.operator(0);
    var a = i.operator(1);
    if (i.gt(r.E_MAX_SAFE_INTEGER) || i.div(n).gt(r.MAX_SAFE_INTEGER)) {
      t = i;
      t = o ? t.neg() : t;
    } else if (a) {
      if (a == 1) {
        var B = n.operator(1) ? n.operator(0) : Math.log10(n.operator(0));
        t = new r([B + Math.log10(Math.pow(10, s - B) - 1), 1]);
        t = o ? t.neg() : t;
      }
    } else {
      t = new r(e.toNumber() - A.toNumber());
    }
    n = i = null;
    return t;
  };
  c.minus = c.sub = function (A, e) {
    return new r(A).sub(e);
  };
  B.times = B.mul = function (A) {
    var e = this.clone();
    A = new r(A);
    if (r.debug >= r.NORMAL) {
      console.log(e + "*" + A);
    }
    if (e.sign * A.sign == -1) {
      return e.abs().mul(A.abs()).neg();
    }
    if (e.sign == -1) {
      return e.abs().mul(A.abs());
    }
    if (
      e.isNaN() ||
      A.isNaN() ||
      (e.eq(r.ZERO) && A.isInfinite()) ||
      (e.isInfinite() && A.abs().eq(r.ZERO))
    ) {
      return r.NaN.clone();
    }
    if (A.eq(r.ZERO)) {
      return r.ZERO.clone();
    }
    if (A.eq(r.ONE)) {
      return e.clone();
    }
    if (e.isInfinite()) {
      return e;
    }
    if (A.isInfinite()) {
      return A;
    }
    if (e.max(A).gt(r.EE_MAX_SAFE_INTEGER)) {
      return e.max(A);
    }
    var t = e.toNumber() * A.toNumber();
    if (t <= 9007199254740991) {
      return new r(t);
    } else {
      return r.pow(10, e.log10().add(A.log10()));
    }
  };
  c.times = c.mul = function (A, e) {
    return new r(A).mul(e);
  };
  B.divide = B.div = function (A) {
    var e = this.clone();
    A = new r(A);
    if (r.debug >= r.NORMAL) {
      console.log(e + "/" + A);
    }
    if (e.sign * A.sign == -1) {
      return e.abs().div(A.abs()).neg();
    }
    if (e.sign == -1) {
      return e.abs().div(A.abs());
    }
    if (
      e.isNaN() ||
      A.isNaN() ||
      (e.isInfinite() && A.isInfinite()) ||
      (e.eq(r.ZERO) && A.eq(r.ZERO))
    ) {
      return r.NaN.clone();
    }
    if (A.eq(r.ZERO)) {
      return r.POSITIVE_INFINITY.clone();
    }
    if (A.eq(r.ONE)) {
      return e.clone();
    }
    if (e.eq(A)) {
      return r.ONE.clone();
    }
    if (e.isInfinite()) {
      return e;
    }
    if (A.isInfinite()) {
      return r.ZERO.clone();
    }
    if (e.max(A).gt(r.EE_MAX_SAFE_INTEGER)) {
      if (e.gt(A)) {
        return e.clone();
      } else {
        return r.ZERO.clone();
      }
    }
    var t = e.toNumber() / A.toNumber();
    if (t <= 9007199254740991) {
      return new r(t);
    }
    var n = r.pow(10, e.log10().sub(A.log10()));
    var i = n.floor();
    if (n.sub(i).lt(new r(1e-9))) {
      return i;
    } else {
      return n;
    }
  };
  c.divide = c.div = function (A, e) {
    return new r(A).div(e);
  };
  B.reciprocate = B.rec = function () {
    if (r.debug >= r.NORMAL) {
      console.log(this + "^-1");
    }
    if (this.isNaN() || this.eq(r.ZERO)) {
      return r.NaN.clone();
    } else if (this.abs().gt("2e323")) {
      return r.ZERO.clone();
    } else {
      return new r(1 / this);
    }
  };
  c.reciprocate = c.rec = function (A) {
    return new r(A).rec();
  };
  B.modular = B.mod = function (A) {
    if ((A = new r(A)).eq(r.ZERO)) {
      return r.ZERO.clone();
    } else if (this.sign * A.sign == -1) {
      return this.abs().mod(A.abs()).neg();
    } else if (this.sign == -1) {
      return this.abs().mod(A.abs());
    } else {
      return this.sub(this.div(A).floor().mul(A));
    }
  };
  c.modular = c.mod = function (A, e) {
    return new r(A).mod(e);
  };
  B.gamma = function () {
    var A = this.clone();
    if (A.gt(r.TETRATED_MAX_SAFE_INTEGER)) {
      return A;
    }
    if (A.gt(r.E_MAX_SAFE_INTEGER)) {
      return r.exp(A);
    }
    if (A.gt(r.MAX_SAFE_INTEGER)) {
      return r.exp(r.mul(A, r.ln(A).sub(1)));
    }
    var e = A.operator(0);
    if (e > 1) {
      if (e < 24) {
        return new r(
          (function (A) {
            if (!isFinite(A)) {
              return A;
            }
            if (A < -50) {
              if (A == Math.trunc(A)) {
                return Number.NEGATIVE_INFINITY;
              } else {
                return 0;
              }
            }
            var e = 1;
            while (A < 10) {
              e *= A;
              ++A;
            }
            var t = 0.9189385332046727;
            t += ((A -= 1) + 0.5) * Math.log(A);
            t -= A;
            var n = A * A;
            var i = A;
            t += 1 / (i * 12);
            t -= 1 / ((i *= n) * 360);
            t += 1 / ((i *= i * n) * 1260);
            t -= 1 / ((i *= n) * 1680);
            t += 1 / ((i *= n) * 1188);
            t -= 691 / ((i *= n) * 360360);
            t += 7 / ((i *= n) * 1092);
            t -= 3617 / ((i *= n) * 122400);
            return Math.exp(t) / e;
          })(A.sign * e),
        );
      }
      var t = e - 1;
      var n = 0.9189385332046727;
      n += (t + 0.5) * Math.log(t);
      var i = t * t;
      var o = t;
      var s = o * 12;
      var a = 1 / s;
      var B = (n -= t) + a;
      if (B == n) {
        return r.exp(n);
      }
      if ((B = (n = B) - (a = 1 / (s = (o *= i) * 360))) == n) {
        return r.exp(n);
      }
      n = B;
      var c = 1 / (s = (o *= i) * 1260);
      n += c;
      n -= c = 1 / (s = (o *= i) * 1680);
      return r.exp(n);
    }
    return this.rec();
  };
  c.gamma = function (A) {
    return new r(A).gamma();
  };
  c.factorials = [
    1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800, 39916800, 479001600,
    6227020800, 87178291200, 1307674368000, 20922789888000, 355687428096000,
    6402373705728000, 121645100408832000, 2432902008176640000,
    51090942171709440000, 1.1240007277776077e21, 2.585201673888498e22,
    6.204484017332394e23, 1.5511210043330986e25, 4.0329146112660565e26,
    1.0888869450418352e28, 3.0488834461171387e29, 8.841761993739702e30,
    2.6525285981219107e32, 8.222838654177922e33, 2.631308369336935e35,
    8.683317618811886e36, 2.9523279903960416e38, 1.0333147966386145e40,
    3.7199332678990125e41, 1.3763753091226346e43, 5.230226174666011e44,
    2.0397882081197444e46, 8.159152832478977e47, 3.345252661316381e49,
    1.40500611775288e51, 6.041526306337383e52, 2.658271574788449e54,
    1.1962222086548019e56, 5.502622159812089e57, 2.5862324151116818e59,
    1.2413915592536073e61, 6.082818640342675e62, 3.0414093201713376e64,
    1.5511187532873822e66, 8.065817517094388e67, 4.2748832840600255e69,
    2.308436973392414e71, 1.2696403353658276e73, 7.109985878048635e74,
    4.0526919504877214e76, 2.3505613312828785e78, 1.3868311854568984e80,
    8.32098711274139e81, 5.075802138772248e83, 3.146997326038794e85,
    1.98260831540444e87, 1.2688693218588417e89, 8.247650592082472e90,
    5.443449390774431e92, 3.647111091818868e94, 2.4800355424368305e96,
    1.711224524281413e98, 1.1978571669969892e100, 8.504785885678623e101,
    6.1234458376886085e103, 4.4701154615126844e105, 3.307885441519386e107,
    2.48091408113954e109, 1.8854947016660504e111, 1.4518309202828587e113,
    1.1324281178206297e115, 8.946182130782976e116, 7.156945704626381e118,
    5.797126020747368e120, 4.753643337012842e122, 3.945523969720659e124,
    3.314240134565353e126, 2.81710411438055e128, 2.4227095383672734e130,
    2.107757298379528e132, 1.8548264225739844e134, 1.650795516090846e136,
    1.4857159644817615e138, 1.352001527678403e140, 1.2438414054641308e142,
    1.1567725070816416e144, 1.087366156656743e146, 1.032997848823906e148,
    9.916779348709496e149, 9.619275968248212e151, 9.426890448883248e153,
    9.332621544394415e155, 9.332621544394415e157, 9.42594775983836e159,
    9.614466715035127e161, 9.90290071648618e163, 1.0299016745145628e166,
    1.081396758240291e168, 1.1462805637347084e170, 1.226520203196138e172,
    1.324641819451829e174, 1.4438595832024937e176, 1.588245541522743e178,
    1.7629525510902446e180, 1.974506857221074e182, 2.2311927486598138e184,
    2.5435597334721877e186, 2.925093693493016e188, 3.393108684451898e190,
    3.969937160808721e192, 4.684525849754291e194, 5.574585761207606e196,
    6.689502913449127e198, 8.094298525273444e200, 9.875044200833601e202,
    1.214630436702533e205, 1.506141741511141e207, 1.882677176888926e209,
    2.372173242880047e211, 3.0126600184576594e213, 3.856204823625804e215,
    4.974504222477287e217, 6.466855489220474e219, 8.47158069087882e221,
    1.1182486511960043e224, 1.4872707060906857e226, 1.9929427461615188e228,
    2.6904727073180504e230, 3.659042881952549e232, 5.012888748274992e234,
    6.917786472619489e236, 9.615723196941089e238, 1.3462012475717526e241,
    1.898143759076171e243, 2.695364137888163e245, 3.854370717180073e247,
    5.5502938327393044e249, 8.047926057471992e251, 1.1749972043909107e254,
    1.727245890454639e256, 2.5563239178728654e258, 3.80892263763057e260,
    5.713383956445855e262, 8.62720977423324e264, 1.3113358856834524e267,
    2.0063439050956823e269, 3.0897696138473508e271, 4.789142901463394e273,
    7.471062926282894e275, 1.1729568794264145e278, 1.853271869493735e280,
    2.9467022724950384e282, 4.7147236359920616e284, 7.590705053947219e286,
    1.2296942187394494e289, 2.0044015765453026e291, 3.287218585534296e293,
    5.423910666131589e295, 9.003691705778438e297, 1.503616514864999e300,
    2.5260757449731984e302, 4.269068009004705e304, 7.257415615307999e306,
  ];
  B.factorial = B.fact = function () {
    var A = this.clone();
    var e = r.factorials;
    if (A.lt(r.ZERO) || !A.isint()) {
      return A.add(1).gamma();
    }
    if (A.lte(170)) {
      return new r(e[+A]);
    }
    var t = +A;
    if (t < 500) {
      t += (163879 / 209018880) * Math.pow(t, 5);
    }
    if (t < 1000) {
      t += (-571 / 2488320) * Math.pow(t, 4);
    }
    if (t < 50000) {
      t += (-139 / 51840) * Math.pow(t, 3);
    }
    if (t < 10000000) {
      t += (1 / 288) * Math.pow(t, 2);
    }
    if (t < 100000000000000000000) {
      t += (1 / 12) * t;
    }
    return A.div(r.E).pow(A).mul(A.mul(r.PI).mul(2).sqrt()).times(1);
  };
  c.factorial = c.fact = function (A) {
    return new r(A).fact();
  };
  B.toPower = B.pow = function (A) {
    A = new r(A);
    if (r.debug >= r.NORMAL) {
      console.log(this + "^" + A);
    }
    if (A.eq(r.ZERO)) {
      return r.ONE.clone();
    }
    if (A.eq(r.ONE)) {
      return this.clone();
    }
    if (A.lt(r.ZERO)) {
      return this.pow(A.neg()).rec();
    }
    if (this.lt(r.ZERO) && A.isint()) {
      if (A.mod(2).lt(r.ONE)) {
        return this.abs().pow(A);
      } else {
        return this.abs().pow(A).neg();
      }
    }
    if (this.lt(r.ZERO)) {
      return r.NaN.clone();
    }
    if (this.eq(r.ONE)) {
      return r.ONE.clone();
    }
    if (this.eq(r.ZERO)) {
      return r.ZERO.clone();
    }
    if (this.max(A).gt(r.TETRATED_MAX_SAFE_INTEGER)) {
      return this.max(A);
    }
    if (this.eq(10)) {
      if (A.gt(r.ZERO)) {
        A.operator(1, A.operator(1) + 1 || 1);
        A.normalize();
        return A;
      } else {
        return new r(Math.pow(10, A.toNumber()));
      }
    }
    if (A.lt(r.ONE)) {
      return this.root(A.rec());
    }
    var e = Math.pow(this.toNumber(), A.toNumber());
    if (e <= 9007199254740991) {
      return new r(e);
    } else {
      return r.pow(10, this.log10().mul(A));
    }
  };
  c.toPower = c.pow = function (A, e) {
    return new r(A).pow(e);
  };
  B.exponential = B.exp = function () {
    return r.pow(Math.E, this);
  };
  c.exponential = c.exp = function (A) {
    return r.pow(Math.E, A);
  };
  B.squareRoot = B.sqrt = function () {
    return this.root(2);
  };
  c.squareRoot = c.sqrt = function (A) {
    return new r(A).root(2);
  };
  B.cubeRoot = B.cbrt = function () {
    return this.root(3);
  };
  c.cubeRoot = c.cbrt = function (A) {
    return new r(A).root(3);
  };
  B.root = function (A) {
    A = new r(A);
    if (r.debug >= r.NORMAL) {
      console.log(this + "root" + A);
    }
    if (A.eq(r.ONE)) {
      return this.clone();
    } else if (A.lt(r.ZERO)) {
      return this.root(A.neg()).rec();
    } else if (A.lt(r.ONE)) {
      return this.pow(A.rec());
    } else if (this.lt(r.ZERO) && A.isint() && A.mod(2).eq(r.ONE)) {
      return this.neg().root(A).neg();
    } else if (this.lt(r.ZERO)) {
      return r.NaN.clone();
    } else if (this.eq(r.ONE)) {
      return r.ONE.clone();
    } else if (this.eq(r.ZERO)) {
      return r.ZERO.clone();
    } else if (this.max(A).gt(r.TETRATED_MAX_SAFE_INTEGER)) {
      if (this.gt(A)) {
        return this.clone();
      } else {
        return r.ZERO.clone();
      }
    } else {
      return r.pow(10, this.log10().div(A));
    }
  };
  c.root = function (A, e) {
    return new r(A).root(e);
  };
  B.generalLogarithm = B.log10 = function () {
    var A = this.clone();
    if (r.debug >= r.NORMAL) {
      console.log("log" + this);
    }
    if (A.lt(r.ZERO)) {
      return r.NaN.clone();
    } else if (A.eq(r.ZERO)) {
      return r.NEGATIVE_INFINITY.clone();
    } else if (A.lte(r.MAX_SAFE_INTEGER)) {
      return new r(Math.log10(A.toNumber()));
    } else if (A.isFinite()) {
      if (A.gt(r.TETRATED_MAX_SAFE_INTEGER)) {
        return A;
      } else {
        A.operator(1, A.operator(1) - 1);
        return A.normalize();
      }
    } else {
      return A;
    }
  };
  c.generalLogarithm = c.log10 = function (A) {
    return new r(A).log10();
  };
  B.logarithm = B.logBase = function (A = Math.E) {
    return this.log10().div(r.log10(A));
  };
  c.logarithm = c.logBase = function (A, e) {
    return new r(A).logBase(e);
  };
  B.naturalLogarithm =
    B.log =
    B.ln =
      function () {
        return this.logBase(Math.E);
      };
  c.naturalLogarithm =
    c.log =
    c.ln =
      function (A) {
        return new r(A).ln();
      };
  var Q = 0.5671432904097838;
  function u(A, e, t) {
    var n;
    if (e === undefined) {
      e = 1e-10;
    }
    if (t === undefined) {
      t = true;
    }
    if (!Number.isFinite(A)) {
      return A;
    }
    if (t) {
      if (A === 0) {
        return A;
      }
      if (A === 1) {
        return Q;
      }
      n = A < 10 ? 0 : Math.log(A) - Math.log(Math.log(A));
    } else {
      if (A === 0) {
        return -Infinity;
      }
      n = A <= -0.1 ? -2 : Math.log(-A) - Math.log(-Math.log(-A));
    }
    for (var i = 0; i < 100; ++i) {
      var r = (A * Math.exp(-n) + n * n) / (n + 1);
      if (Math.abs(r - n) < e * Math.abs(r)) {
        return r;
      }
      n = r;
    }
    throw Error("Iteration failed to converge: " + A);
  }
  function l(A, e, t) {
    var n;
    if (e === undefined) {
      e = 1e-10;
    }
    if (t === undefined) {
      t = true;
    }
    if (!(A = new r(A)).isFinite()) {
      return A;
    }
    if (t) {
      if (A.eq(r.ZERO)) {
        return A;
      }
      if (A.eq(r.ONE)) {
        return new r(Q);
      }
      n = r.ln(A);
    } else {
      if (A.eq(r.ZERO)) {
        return r.NEGATIVE_INFINITY.clone();
      }
      n = r.ln(A.neg());
    }
    for (var i = 0; i < 100; ++i) {
      var o = n.neg().exp();
      var s = n.sub(A.mul(o));
      var a = n.add(r.ONE).sub(n.add(2).mul(s).div(r.mul(2, n).add(2)));
      if (a.eq(r.ZERO)) {
        return n;
      }
      var B = n.sub(s.div(a));
      if (r.abs(B.sub(n)).lt(r.abs(B).mul(e))) {
        return B;
      }
      n = B;
    }
    throw Error("Iteration failed to converge: " + A);
  }
  B.lambertw = function (A = true) {
    var e = this.clone();
    if (e.isNaN()) {
      return e;
    } else if (e.lt(-0.3678794411710499)) {
      return r.NaN.clone();
    } else if (A) {
      if (e.gt(r.TETRATED_MAX_SAFE_INTEGER)) {
        return e;
      } else if (e.gt(r.EE_MAX_SAFE_INTEGER)) {
        e.operator(1, e.operator(1) - 1);
        return e;
      } else if (e.gt(r.MAX_SAFE_INTEGER)) {
        return l(e);
      } else {
        return new r(u(e.sign * e.operator(0)));
      }
    } else if (e.ispos()) {
      return r.NaN.clone();
    } else if (e.abs().gt(r.EE_MAX_SAFE_INTEGER)) {
      return e.neg().rec().lambertw().neg();
    } else if (e.abs().gt(r.MAX_SAFE_INTEGER)) {
      return l(e, 1e-10, false);
    } else {
      return new r(u(e.sign * e.operator(0), 1e-10, false));
    }
  };
  c.lambertw = function (A, e) {
    return new r(A).lambertw(e);
  };
  B.tetrate = B.tetr = function (A, e = r.ONE) {
    var t;
    var n = this.clone();
    A = new r(A);
    e = new r(e);
    if (n.isNaN() || A.isNaN() || e.isNaN()) {
      return r.NaN.clone();
    }
    if (e.neq(r.ONE)) {
      A = A.add(e.slog(n));
    }
    if (r.debug >= r.NORMAL) {
      console.log(n + "^^" + A);
    }
    if (A.isInfinite() && A.sign > 0) {
      if (n.gte(Math.exp(1 / Math.E))) {
        return r.POSITIVE_INFINITY.clone();
      } else {
        return (t = n.ln().neg()).lambertw().div(t);
      }
    }
    if (A.lte(-2)) {
      return r.NaN.clone();
    }
    if (n.eq(r.ZERO)) {
      if (A.eq(r.ZERO)) {
        return r.NaN.clone();
      } else if (A.mod(2).eq(r.ZERO)) {
        return r.ZERO.clone();
      } else {
        return r.ONE.clone();
      }
    }
    if (n.eq(r.ONE)) {
      if (A.eq(r.ONE.neg())) {
        return r.NaN.clone();
      } else {
        return r.ONE.clone();
      }
    }
    if (A.eq(r.ONE.neg())) {
      return r.ZERO.clone();
    }
    if (A.eq(r.ZERO)) {
      return r.ONE.clone();
    }
    if (A.eq(r.ONE)) {
      return n;
    }
    if (A.eq(2)) {
      return n.pow(n);
    }
    if (n.eq(2)) {
      if (A.eq(3)) {
        return new r(16);
      }
      if (A.eq(4)) {
        return new r(65536);
      }
    }
    var i = n.max(A);
    if (i.gt("10^^^9007199254740991")) {
      return i;
    }
    if (i.gt(r.TETRATED_MAX_SAFE_INTEGER) || A.gt(r.MAX_SAFE_INTEGER)) {
      if (this.lt(Math.exp(1 / Math.E))) {
        return (t = n.ln().neg()).lambertw().div(t);
      }
      var o = n.slog(10).add(A);
      o.operator(2, (o.operator(2) || 0) + 1);
      o.normalize();
      return o;
    }
    var s = A.toNumber();
    for (
      var a = Math.floor(s),
        B = n.pow(s - a),
        c = r.NaN,
        g = 0,
        E = new r(r.E_MAX_SAFE_INTEGER);
      a !== 0 && B.lt(E) && g < 100;
      ++g
    ) {
      if (a > 0) {
        B = n.pow(B);
        if (c.eq(B)) {
          a = 0;
          break;
        }
        c = B;
        --a;
      } else {
        B = B.logBase(n);
        if (c.eq(B)) {
          a = 0;
          break;
        }
        c = B;
        ++a;
      }
    }
    if (g == 100 || this.lt(Math.exp(1 / Math.E))) {
      a = 0;
    }
    B.operator(1, B.operator(1) + a || a);
    B.normalize();
    return B;
  };
  c.tetrate = c.tetr = function (A, e, t) {
    return new r(A).tetr(e, t);
  };
  B.iteratedexp = function (A, e) {
    return this.tetr(A, e);
  };
  c.iteratedexp = function (A, e, t) {
    return new r(A).iteratedexp(e, t);
  };
  B.iteratedlog = function (A = 10, e = r.ONE.clone()) {
    var t = this.clone();
    A = new r(A);
    if ((e = new r(e)).eq(r.ZERO)) {
      return t;
    } else if (e.eq(r.ONE)) {
      return t.logBase(A);
    } else {
      return A.tetr(t.slog(A).sub(e));
    }
  };
  c.iteratedlog = function (A, e, t) {
    return new r(A).iteratedlog(e, t);
  };
  B.layeradd = function (A = r.ONE.clone(), e = 10) {
    var t = this.clone();
    e = new r(e);
    A = new r(A);
    return e.tetr(t.slog(e).add(A));
  };
  c.layeradd = function (A, e, t) {
    return new r(A).layeradd(e, t);
  };
  B.layeradd10 = function (A) {
    return this.layeradd(A);
  };
  c.layeradd10 = function (A, e) {
    return new r(A).layeradd10(e);
  };
  B.ssqrt = B.ssrt = function () {
    var A = this.clone();
    if (A.lt(Math.exp(-1 / Math.E))) {
      return r.NaN.clone();
    }
    if (!A.isFinite()) {
      return A;
    }
    if (A.gt(r.TETRATED_MAX_SAFE_INTEGER)) {
      return A;
    }
    if (A.gt(r.EE_MAX_SAFE_INTEGER)) {
      A.operator(1, A.operator(1) - 1);
      return A;
    }
    var e = A.ln();
    return e.div(e.lambertw());
  };
  c.ssqrt = c.ssrt = function (A) {
    return new r(A).ssqrt();
  };
  B.linear_sroot = function (A) {
    var e = new r(this);
    if ((A = new r(A)).isNaN()) {
      return r.NaN.clone();
    }
    var t = Number(A);
    if (t == 1) {
      return e;
    }
    if (e.eq(r.POSITIVE_INFINITY)) {
      return r.POSITIVE_INFINITY.clone();
    }
    if (!e.isFinite()) {
      return r.NaN.clone();
    }
    if (t > 0 && t < 1) {
      return e.root(A);
    }
    if (t > -2 && t < -1) {
      return A.add(2).pow(e.rec());
    }
    if (t <= 0) {
      return r.NaN.clone();
    }
    if (A.gt(r.MAX_SAFE_INTEGER)) {
      var n = Number(e);
      if (n < Math.E && n > 1 / Math.E) {
        return e.pow(e.rec());
      }
      if (e.gt(r.TETRATED_MAX_SAFE_INTEGER)) {
        var i = e.slog(10).sub(A);
        if (i.lte(r.ZERO)) {
          return new r(Math.exp(1 / Math.E));
        } else {
          return r.tetr(10, i);
        }
      }
      return r.NaN.clone();
    }
    if (e.eq(r.ONE)) {
      return r.ONE.clone();
    }
    if (e.lt(r.ZERO)) {
      return r.NaN.clone();
    }
    if (e.eq(r.ZERO)) {
      return r.ZERO.clone();
    }
    if (e.gt(r.ONE)) {
      w =
        t <= 1
          ? e.root(A)
          : e.gte(r.tetr(10, A))
            ? e.iteratedlog(10, t - 1)
            : new r(10);
      var o = r.ZERO;
      var s = w.array[2] || 0;
      var a = (u = w.iteratedlog(10, s)).div(2);
      while (true) {
        if (r.iteratedexp(10, s, a).tetr(A).gt(e)) {
          u = a;
        } else {
          o = a;
        }
        var B = o.add(u).div(2);
        if (B.eq(a)) {
          break;
        }
        a = B;
      }
      return r.iteratedexp(10, s, a);
    }
    var c = new r("10^^10");
    for (
      var g = 1,
        E = c,
        Q = c,
        u = ((o = c), new r(1e-16)),
        l = r.ZERO,
        h = c,
        w = r.pow(10, u).rec(),
        C = r.ZERO,
        I = w,
        M = w,
        d = Math.ceil(t) % 2 == 0,
        p = 0,
        m = c,
        f = false,
        F = r.ZERO,
        D = false;
      g < 4;
    ) {
      if (g == 2) {
        if (d) {
          break;
        }
        o = c;
        u = E;
        g = 3;
        h = c;
        m = c;
      }
      for (f = false; u.neq(o);) {
        F = u;
        var Y = r.pow(10, u).rec();
        var N = Y.tetr(A);
        if (N.eq(r.ONE) && Y.lt(0.4)) {
          w = Y;
          I = Y;
          M = Y;
          C = r.ZERO;
          p = -1;
          if (g == 3) {
            m = u;
          }
        } else if (N.eq(Y) && !d && Y.lt(0.4)) {
          w = Y;
          I = Y;
          M = Y;
          C = r.ZERO;
          p = 0;
        } else if (N.eq(Y.mul(2).tetr(A))) {
          w = Y;
          I = r.ZERO;
          M = w.mul(2);
          C = w;
          p = d ? -1 : 0;
        } else {
          l = u.mul(1.2e-16);
          w = Y;
          I = r.pow(10, u.add(l)).rec();
          C = w.sub(I);
          M = w.add(C);
          for (
            var y, U, T = w.tetr(A);
            I.gte(w) ||
            M.lte(w) ||
            (y = I.tetr(A)).eq(T) ||
            (U = M.tetr(A)).eq(T);
          ) {
            l = l.mul(2);
            I = r.pow(10, u.add(l)).rec();
            C = w.sub(I);
            M = w.add(C);
          }
          if (
            (g == 1 && U.gt(T) && y.gt(T)) ||
            (g == 3 && U.lt(T) && y.lt(T))
          ) {
            m = u;
          }
          if (U.lt(T)) {
            p = -1;
          } else if (d) {
            p = 1;
          } else if (g == 3 && u.gt_tolerance(E, 1e-8)) {
            p = 0;
          } else {
            while (
              I.gte(w) ||
              M.lte(w) ||
              (y = I.tetr(A)).eq_tolerance(T, 1e-8) ||
              (U = M.tetr(A)).eq_tolerance(T, 1e-8)
            ) {
              l = l.mul(2);
              I = r.pow(10, u.add(l)).rec();
              C = w.sub(I);
              M = w.add(C);
            }
            p = U.sub(T).lt(T.sub(y)) ? 0 : 1;
          }
        }
        if (p == -1) {
          D = true;
        }
        if ((g == 1 && p == 1) || (g == 3 && p != 0)) {
          if (o.eq(c)) {
            u = u.mul(2);
          } else {
            u = u.add(o).div(2);
            if (f && ((p == 1 && g == 1) || (p == -1 && g == 3))) {
              break;
            }
          }
        } else if (o.eq(c)) {
          o = u;
          u = u.div(2);
        } else {
          o = o.sub(h);
          u = u.sub(h);
          if (f && ((p == 1 && g == 1) || (p == -1 && g == 3))) {
            break;
          }
        }
        var x = o.sub(u).div(2).abs();
        if (x.gt(h.mul(1.5))) {
          f = true;
        }
        h = x;
        if (u.gt(1000000000000000000) || u.eq(F)) {
          break;
        }
      }
      if (u.gt(1000000000000000000)) {
        break;
      }
      if (!D) {
        break;
      }
      if (m.eq(c)) {
        break;
      }
      if (g == 1) {
        E = m;
      } else if (g == 3) {
        Q = m;
      }
      g++;
    }
    o = E;
    var R = (u = new r(1e-18));
    a = r.ZERO;
    for (var G = true; G;) {
      a = o.eq(c) ? u.mul(2) : o.add(u).div(2);
      if (r.pow(10, a).rec().tetr(A).gt(e)) {
        u = a;
      } else {
        o = a;
      }
      if (a.eq(R)) {
        G = false;
      } else {
        R = a;
      }
      if (u.gt(1000000000000000000)) {
        return r.NaN.clone();
      }
    }
    if (a.neq_tolerance(E, 1e-15)) {
      return r.pow(10, a).rec();
    }
    if (Q.eq(c)) {
      return r.NaN.clone();
    }
    o = c;
    R = u = Q;
    a = r.ZERO;
    for (G = true; G;) {
      a = o.eq(c) ? u.mul(2) : o.add(u).div(2);
      if (r.pow(10, a).rec().tetr(A).gt(e)) {
        u = a;
      } else {
        o = a;
      }
      if (a.eq(R)) {
        G = false;
      } else {
        R = a;
      }
      if (u.gt(1000000000000000000)) {
        return r.NaN.clone();
      }
    }
    return r.pow(10, a).rec();
  };
  c.linear_sroot = function (A, e) {
    return new r(A).linear_sroot(e);
  };
  B.slog = function (A = 10) {
    var e = this.clone();
    A = new r(A);
    if (e.isNaN() || A.isNaN() || (e.isInfinite() && A.isInfinite())) {
      return r.NaN.clone();
    }
    if (e.isInfinite()) {
      return e;
    }
    if (A.isInfinite()) {
      return r.ZERO.clone();
    }
    if (e.eq(r.ZERO)) {
      return r.ONE.neg();
    }
    if (e.eq(r.ONE)) {
      return r.ZERO.clone();
    }
    if (e.eq(A)) {
      return r.ONE.clone();
    }
    if (A.lt(Math.exp(1 / Math.E))) {
      var t = r.tetr(A, Infinity);
      if (e.eq(t)) {
        return r.POSITIVE_INFINITY.clone();
      }
      if (e.gt(t)) {
        return r.NaN.clone();
      }
    }
    if (e.max(A).gt("10^^^9007199254740991")) {
      if (e.gt(A)) {
        return e;
      } else {
        return r.ZERO.clone();
      }
    }
    if (e.max(A).gt(r.TETRATED_MAX_SAFE_INTEGER)) {
      if (e.gt(A)) {
        e.operator(2, e.operator(2) - 1);
        e.normalize();
        return e.sub(e.operator(1));
      } else {
        return r.ZERO.clone();
      }
    }
    if (e.lt(r.ZERO)) {
      return A.pow(e).sub(2);
    }
    var n = 0;
    var i = (e.operator(1) || 0) - (A.operator(1) || 0);
    if (i > 3) {
      var o = i - 3;
      n += o;
      e.operator(1, e.operator(1) - o);
    }
    for (var s = 0; s < 100; ++s) {
      if (e.lte(r.ONE)) {
        return new r(n + e.toNumber() - 1);
      }
      ++n;
      e = r.logBase(e, A);
    }
    return r.NaN.clone();
  };
  c.slog = function (A, e) {
    return new r(A).slog(e);
  };
  B.pentate = B.pent = function (A) {
    return this.arrow(3)(A);
  };
  c.pentate = c.pent = function (A, e) {
    return r.arrow(A, 3, e);
  };
  B.penta_log = function (A) {
    return this.arrow_height_inverse(3)(A);
  };
  c.penta_log = function (A, e) {
    return r.arrow_height_inverse(A, 3, e);
  };
  B.arrow = function (A) {
    var e = this.clone();
    if (!(A = new r(A)).isint() || A.lt(r.ZERO)) {
      return function (A) {
        return r.NaN.clone();
      };
    } else if (A.eq(r.ZERO)) {
      return function (A) {
        return e.mul(A);
      };
    } else if (A.eq(r.ONE)) {
      return function (A) {
        return e.pow(A);
      };
    } else if (A.eq(2)) {
      return function (A, t) {
        return e.tetr(A, t);
      };
    } else {
      return function (t, n = r.ONE, i = 0) {
        t = new r(t);
        n = new r(n);
        if (e.isNaN() || t.isNaN() || n.isNaN()) {
          return r.NaN.clone();
        }
        if (n.neq(r.ONE)) {
          t = t.add(n.arrow_height_inverse(A)(e));
        }
        if (r.debug >= r.NORMAL) {
          console.log(e + "{" + A + "}" + t);
        }
        if (e.eq(r.ZERO)) {
          if (t.eq(r.ONE)) {
            return r.ZERO.clone();
          } else {
            return r.NaN.clone();
          }
        }
        if (e.eq(r.ONE)) {
          return r.ONE.clone();
        }
        if (t.eq(r.ZERO)) {
          return r.ONE.clone();
        }
        if (t.eq(r.ONE)) {
          return e.clone();
        }
        if (t.gt(r.ZERO) && t.lt(r.ONE)) {
          return e.pow(t);
        }
        if (t.gt(r.ONE) && A.gt(r.MAX_SAFE_INTEGER)) {
          (g = A.clone()).layer++;
          return g;
        }
        var o = A.toNumber();
        if (t.eq(2)) {
          return e.arrow(o - 1)(e, r.ONE, i + 1);
        }
        if (e.max(t).gt("10{" + (o + 1) + "}9007199254740991")) {
          return e.max(t);
        }
        if (e.gt("10{" + o + "}9007199254740991") || t.gt(r.MAX_SAFE_INTEGER)) {
          if (e.gt("10{" + o + "}9007199254740991")) {
            (g = e.clone()).operator(o, g.operator(o) - 1);
            g.normalize();
          } else {
            g = e.gt("10{" + (o - 1) + "}9007199254740991")
              ? new r(e.operator(o - 1))
              : r.ZERO;
          }
          var s = g.add(t);
          s.operator(o, (s.operator(o) || 0) + 1);
          s.normalize();
          return s;
        }
        if (i >= r.maxOps + 10) {
          return new r([
            [0, 10],
            [o, 1],
          ]);
        }
        var a = t.toNumber();
        for (
          var B = Math.floor(a),
            c = A.sub(r.ONE),
            g = e.arrow(c)(a - B, r.ONE, i + 1),
            E = r.NaN,
            Q = 0,
            u = new r("10{" + (o - 1) + "}9007199254740991");
          B !== 0 && g.lt(u) && Q < 100;
          ++Q
        ) {
          if (B > 0) {
            g = e.arrow(c)(g, r.ONE, i + 1);
            if (E.eq(g)) {
              B = 0;
              break;
            }
            E = g;
            --B;
          } else {
            g = g.arrow_height_inverse(c)(e);
            if (E.eq(g)) {
              B = 0;
              break;
            }
            E = g;
            ++B;
          }
        }
        if (Q == 100) {
          B = 0;
        }
        g.operator(o - 1, g.operator(o - 1) + B || B);
        g.normalize();
        return g;
      };
    }
  };
  B.chain = function (A, e) {
    return this.arrow(e)(A);
  };
  c.arrow = function (A, e, t, n) {
    return new r(A).arrow(e)(t, n);
  };
  c.chain = function (A, e, t) {
    return new r(A).arrow(t)(e);
  };
  c.hyper = function (A) {
    if ((A = new r(A)).eq(r.ZERO)) {
      return function (A, e) {
        if (new r(e).eq(r.ZERO)) {
          return new r(A);
        } else {
          return new r(A).add(r.ONE);
        }
      };
    } else if (A.eq(r.ONE)) {
      return function (A, e) {
        return r.add(A, e);
      };
    } else {
      return function (e, t, n) {
        return new r(e).arrow(A.sub(2))(t, n);
      };
    }
  };
  B.arrow_height_inverse = function (A) {
    var e = this.clone();
    if (!(A = new r(A)).isint() || A.lt(r.ONE)) {
      return function (A) {
        return r.NaN.clone();
      };
    } else if (A.eq(r.ONE)) {
      return function (A) {
        return e.logBase(A);
      };
    } else if (A.eq(2)) {
      return function (A) {
        return e.slog(A);
      };
    } else {
      return function (t = 10, n = 0) {
        t = new r(t);
        if (e.isNaN() || t.isNaN() || (e.isInfinite() && t.isInfinite())) {
          return r.NaN.clone();
        }
        if (t.lte(r.ONE)) {
          return r.NaN.clone();
        }
        if (e.isInfinite()) {
          return e;
        }
        if (t.isInfinite()) {
          return r.ZERO.clone();
        }
        if (e.eq(r.ZERO)) {
          return r.ONE.neg();
        }
        if (e.eq(r.ONE)) {
          return r.ZERO.clone();
        }
        if (e.eq(t)) {
          return r.ONE.clone();
        }
        if (e.gt(r.ONE) && e.lt(t)) {
          return e.logBase(t);
        }
        if (e.gt(r.ONE) && A.gt(r.MAX_SAFE_INTEGER)) {
          var i = e.cmp(t.arrow(A)(t));
          if (i == 0) {
            return new r(2);
          } else if (i > 0) {
            return e;
          } else {
            return r.ONE.clone();
          }
        }
        var o = A.toNumber();
        if (o == 2 && e.lt(r.ONE.neg())) {
          if (e.lt(-2)) {
            return r.NaN.clone();
          }
          var s = e.cmp(t.arrow(A.sub(r.ONE))(e));
          if (s == 0) {
            return r.NEGATIVE_INFINITY.clone();
          }
          if (s > 0) {
            return r.NaN.clone();
          }
        }
        if (e.max(t).gt("10{" + (o + 1) + "}9007199254740991")) {
          if (e.gt(t)) {
            return e;
          } else {
            return r.ZERO.clone();
          }
        }
        if (e.max(t).gt("10{" + o + "}9007199254740991")) {
          if (e.gt(t)) {
            e.operator(o, e.operator(o) - 1);
            e.normalize();
            return e.sub(e.operator(o - 1));
          } else {
            return r.ZERO.clone();
          }
        }
        var a = 0;
        var B = (e.operator(o - 1) || 0) - (t.operator(o - 1) || 0);
        if (n >= r.maxOps + 10) {
          return new r(B);
        }
        if (B > 3) {
          var c = B - 3;
          a += c;
          e.operator(o - 1, e.operator(o - 1) - c);
        }
        var g = A.sub(r.ONE);
        for (var E = 0; E < 100; ++E) {
          if (e.lt(r.ZERO)) {
            e = t.arrow(g)(e);
            --a;
          } else {
            if (e.lte(r.ONE)) {
              return new r(a + e.toNumber() - 1);
            }
            ++a;
            e = e.arrow_height_inverse(g)(t, n + 1);
          }
        }
        return r.NaN.clone();
      };
    }
  };
  c.arrow_height_inverse = function (A, e, t) {
    return new r(A).arrow_height_inverse(e)(t);
  };
  B.expansion = function (A) {
    var e;
    var t = this.clone();
    A = new r(A);
    if (r.debug >= r.NORMAL) {
      console.log("{" + t + "," + A + ",1,2}");
    }
    if (A.lte(r.ZERO) || !A.isint()) {
      return r.NaN.clone();
    }
    if (A.eq(r.ONE)) {
      return t.clone();
    }
    if (!t.isint()) {
      return r.NaN.clone();
    }
    if (t.eq(2)) {
      return new r(4);
    }
    if (A.gt(r.MAX_SAFE_INTEGER)) {
      return r.POSITIVE_INFINITY.clone();
    }
    var n = A.toNumber() - 1;
    e = t;
    for (var i = 0; n !== 0 && e.lt(r.MAX_SAFE_INTEGER) && i < 100; ++i) {
      if (n > 0) {
        e = t.arrow(e)(t);
        --n;
      }
    }
    if (i == 100) {
      n = 0;
    }
    e.layer += n;
    e.normalize();
    return e;
  };
  c.expansion = function (A, e) {
    return new r(A).expansion(e);
  };
  c.affordGeometricSeries = function (A, e, t, n) {
    A = new r(A);
    e = new r(e);
    t = new r(t);
    var i = e.mul(t.pow(n));
    return r.floor(
      A.div(i).mul(t.sub(r.ONE)).add(r.ONE).log10().div(t.log10()),
    );
  };
  c.affordArithmeticSeries = function (A, e, t, n) {
    A = new r(A);
    e = new r(e);
    t = new r(t);
    n = new r(n);
    var i = e.add(n.mul(t)).sub(t.div(2));
    var o = i.pow(2);
    return i
      .neg()
      .add(o.add(t.mul(A).mul(2)).sqrt())
      .div(t)
      .floor();
  };
  c.sumGeometricSeries = function (A, e, t, n) {
    e = new r(e);
    t = new r(t);
    return e
      .mul(t.pow(n))
      .mul(r.sub(r.ONE, t.pow(A)))
      .div(r.sub(r.ONE, t));
  };
  c.sumArithmeticSeries = function (A, e, t, n) {
    A = new r(A);
    e = new r(e);
    n = new r(n);
    var i = e.add(n.mul(t));
    return A.div(2).mul(i.mul(2).plus(A.sub(r.ONE).mul(t)));
  };
  c.choose = function (A, e) {
    return new r(A)
      .factorial()
      .div(new r(e).factorial().mul(new r(A).sub(new r(e)).factorial()));
  };
  B.choose = function (A) {
    return r.choose(this, A);
  };
  B.normalize = function () {
    var A;
    var e = this;
    if (r.debug >= r.ALL) {
      console.log(e.toString());
    }
    if (!e.array || !e.array.length) {
      e.array = [[0, 0]];
    }
    if (e.sign != 1 && e.sign != -1) {
      if (typeof e.sign != "number") {
        e.sign = Number(e.sign);
      }
      e.sign = e.sign < 0 ? -1 : 1;
    }
    if (e.layer > 9007199254740991) {
      e.array = [[0, Infinity]];
      e.layer = 0;
      return e;
    }
    if (Number.isInteger(e.layer)) {
      e.layer = Math.floor(e.layer);
    }
    for (var t = 0; t < e.array.length; ++t) {
      var n = e.array[t];
      if (n[0] === null || n[0] === undefined) {
        n[0] = 0;
      }
      if (n[0] === 0 || (n[1] !== 0 && n[1] !== null && n[1] !== undefined)) {
        if (isNaN(n[0]) || isNaN(n[1])) {
          e.array = [[0, NaN]];
          return e;
        }
        if (!isFinite(n[0]) || !isFinite(n[1])) {
          e.array = [[0, Infinity]];
          return e;
        }
        if (!Number.isInteger(n[0])) {
          n[0] = Math.floor(n[0]);
        }
        if (n[0] !== 0 && !Number.isInteger(n[1])) {
          n[1] = Math.floor(n[1]);
        }
      } else {
        e.array.splice(t, 1);
        --t;
      }
    }
    do {
      if (r.debug >= r.ALL) {
        console.log(e.toString());
      }
      A = false;
      e.array.sort(function (A, e) {
        if (A[0] > e[0]) {
          return 1;
        } else if (A[0] < e[0]) {
          return -1;
        } else {
          return 0;
        }
      });
      if (e.array.length > r.maxOps) {
        e.array.splice(0, e.array.length - r.maxOps);
      }
      if (!e.array.length) {
        e.array = [[0, 0]];
      }
      if (e.array[e.array.length - 1][0] > 9007199254740991) {
        e.layer++;
        e.array = [[0, e.array[e.array.length - 1][0]]];
        A = true;
      } else if (e.layer && e.array.length == 1 && e.array[0][0] === 0) {
        e.layer--;
        if (e.array[0][1] === 0) {
          e.array = [[0, 10]];
        } else {
          e.array = [
            [0, 10],
            [Math.round(e.array[0][1]), 1],
          ];
        }
        A = true;
      }
      if (e.array.length < r.maxOps && e.array[0][0] !== 0) {
        e.array.unshift([0, 10]);
      }
      t = 0;
      for (; t < e.array.length - 1; ++t) {
        if (e.array[t][0] == e.array[t + 1][0]) {
          e.array[t][1] += e.array[t + 1][1];
          e.array.splice(t + 1, 1);
          --t;
          A = true;
        }
      }
      for (
        e.array[0][0] === 0 &&
        e.array[0][1] > 9007199254740991 &&
        (e.array.length >= 2 && e.array[1][0] == 1
          ? e.array[1][1]++
          : e.array.splice(1, 0, [1, 1]),
        (e.array[0][1] = Math.log10(e.array[0][1])),
        (A = true));
        e.array.length >= 2 &&
        e.array[0][0] === 0 &&
        e.array[0][1] < a &&
        e.array[1][0] == 1 &&
        e.array[1][1];
      ) {
        e.array[0][1] = Math.pow(10, e.array[0][1]);
        if (e.array[1][1] > 1) {
          e.array[1][1]--;
        } else {
          e.array.splice(1, 1);
        }
        A = true;
      }
      while (
        e.array.length >= 2 &&
        e.array[0][0] === 0 &&
        e.array[0][1] == 1 &&
        e.array[1][1]
      ) {
        if (e.array[1][1] > 1) {
          e.array[1][1]--;
        } else {
          e.array.splice(1, 1);
        }
        e.array[0][1] = 10;
      }
      if (e.array.length >= 2 && e.array[0][0] === 0 && e.array[1][0] != 1) {
        var i = 1;
        if (Math.floor(e.array[0][1])) {
          e.array.splice(1, 0, [e.array[1][0] - 1, Math.floor(e.array[0][1])]);
          i++;
        }
        e.array[0][1] = Math.pow(10, e.array[0][1] - Math.floor(e.array[0][1]));
        if (e.array[i][1] > 1) {
          e.array[i][1]--;
        } else {
          e.array.splice(i, 1);
        }
        A = true;
      }
      for (t = 0; t < e.array.length; ++t) {
        if (e.array[t][1] > 9007199254740991) {
          if (
            t != e.array.length - 1 &&
            e.array[t + 1][0] == e.array[t][0] + 1
          ) {
            e.array[t + 1][1]++;
          } else {
            e.array.splice(t + 1, 0, [e.array[t][0] + 1, 1]);
          }
          e.array.splice(0, t + 1, [0, e.array[t][1] + 1]);
          A = true;
        }
      }
    } while (A);
    if (!e.array.length) {
      e.array = [[0, 0]];
    }
    return e;
  };
  var h = false;
  B.standardize = function () {
    if (!h) {
      console.warn(
        "[ExpantaNumError] 'standardize' method is being deprecated in favor of 'normalize' and will be removed in the future!",
      );
      h = true;
    }
    return this.normalize();
  };
  B.toNumber = function () {
    if (this.sign == -1) {
      return this.abs() * -1;
    } else if (
      this.layer > 0 ||
      (this.array.length >= 2 &&
        (this.array[1][0] >= 2 ||
          this.array[1][1] >= 2 ||
          (this.array[1][1] == 1 &&
            this.array[0][1] > Math.log10(Number.MAX_VALUE))))
    ) {
      return Infinity;
    } else if (this.array.length >= 2 && this.array[1][1] == 1) {
      return Math.pow(10, this.array[0][1]);
    } else {
      return this.array[0][1];
    }
  };
  B.toString = function () {
    if (this.sign == -1) {
      return "-" + this.abs();
    }
    if (isNaN(this.array[0][1])) {
      return "NaN";
    }
    if (!isFinite(this.array[0][1])) {
      return "Infinity";
    }
    var A = "";
    if (this.layer) {
      if (this.layer < 3) {
        A += "J".repeat(this.layer);
      } else {
        A += "J^" + this.layer + " ";
      }
    } else {
      A += "";
    }
    if (
      this.array.length >= 3 ||
      (this.array.length == 2 && this.array[1][0] >= 2)
    ) {
      for (var e = this.array.length - 1; e >= 2; --e) {
        var t = this.array[e];
        var n = t[0] >= 5 ? "{" + t[0] + "}" : "^".repeat(t[0]);
        if (t[1] > 1) {
          A += "(10" + n + ")^" + t[1] + " ";
        } else if (t[1] == 1) {
          A += "10" + n;
        }
      }
    }
    var i = this.operator(0);
    var r = this.operator(1);
    return (A += r
      ? r < 3
        ? "e".repeat(r - 1) +
          Math.pow(10, i - Math.floor(i)) +
          "e" +
          Math.floor(i)
        : r < 8
          ? "e".repeat(r) + i
          : "(10^)^" + r + " " + i
      : String(i));
  };
  function w(A, e) {
    var t = e + 1;
    var n = Math.ceil(Math.log10(Math.abs(A)));
    if (n < 100) {
      n = 0;
    }
    var i = Math.round(A * Math.pow(10, t - n)) * Math.pow(10, n - t);
    return parseFloat(i.toFixed(Math.max(t - n, 0)));
  }
  B.toStringWithDecimalPlaces = function (A, e) {
    if (this.sign == -1) {
      return "-" + this.abs();
    }
    if (isNaN(this.array[0][1])) {
      return "NaN";
    }
    if (!isFinite(this.array[0][1])) {
      return "Infinity";
    }
    var t = 0;
    var n = "";
    var i = Math.pow(10, A);
    if (this.layer) {
      if (this.layer < 3) {
        n += "J".repeat(this.layer);
      } else {
        n += "J^" + this.layer + " ";
      }
    } else {
      n += "";
    }
    if (
      this.array.length >= 3 ||
      (this.array.length == 2 && this.array[1][0] >= 2)
    ) {
      for (var r = this.array.length - 1; !t && r >= 2; --r) {
        var o = this.array[r];
        var s = o[0];
        var a = o[1];
        if (e && a >= i) {
          ++s;
          t = a;
          a = 1;
        } else if (
          e &&
          this.array[r - 1][0] == s - 1 &&
          this.array[r - 1][1] >= i
        ) {
          ++a;
          t = this.array[r - 1][1];
        }
        var B = s >= 5 ? "{" + s + "}" : "^".repeat(s);
        if (a > 1) {
          n += "(10" + B + ")^" + a + " ";
        } else if (a == 1) {
          n += "10" + B;
        }
      }
    }
    var c = this.operator(0);
    var g = this.operator(1);
    if (c > i) {
      c = Math.log10(c);
      ++g;
    }
    return (n += t
      ? w(t, A)
      : g
        ? g < 3
          ? "e".repeat(g - 1) +
            w(Math.pow(10, c - Math.floor(c)), A) +
            "e" +
            w(Math.floor(c), A)
          : g < 8
            ? "e".repeat(g) + w(c, A)
            : e
              ? "(10^)^" + w(g, A) + " " + w(c, A)
              : "(10^)^" + g + " " + w(c, A)
        : String(w(c, A)));
  };
  B.toExponential = function (A, e) {
    if (this.array.length == 1) {
      return (this.sign * this.array[0][1]).toExponential(A);
    } else {
      return this.toStringWithDecimalPlaces(A, e);
    }
  };
  B.toFixed = function (A, e) {
    if (this.array.length == 1) {
      return (this.sign * this.array[0][1]).toFixed(A);
    } else {
      return this.toStringWithDecimalPlaces(A, e);
    }
  };
  B.toPrecision = function (A, e) {
    if (this.array[0][1] === 0) {
      return (this.sign * this.array[0][1]).toFixed(A - 1, e);
    } else if (this.array.length == 1 && this.array[0][1] < 0.000001) {
      return this.toExponential(A - 1, e);
    } else if (this.array.length == 1 && A > Math.log10(this.array[0][1])) {
      return this.toFixed(A - Math.floor(Math.log10(this.array[0][1])) - 1, e);
    } else {
      return this.toExponential(A - 1, e);
    }
  };
  B.valueOf = function () {
    return this.toString();
  };
  B.toJSON = function () {
    if (r.serializeMode == r.JSON) {
      var A = [];
      for (var e = 0; e < this.array.length; ++e) {
        A.push([this.array[e][0], this.array[e][1]]);
      }
      return {
        array: A,
        layer: this.layer,
        sign: this.sign,
      };
    }
    if (r.serializeMode == r.STRING) {
      return this.toString();
    }
  };
  B.toHyperE = function () {
    if (this.layer) {
      throw Error(
        "[ExpantaNumError] Sorry, but this prototype doesn't support correct Hyper-E notation for numbers larger than 10{MSI}10",
      );
    }
    if (this.sign == -1) {
      return "-" + this.abs().toHyperE();
    }
    if (isNaN(this.array[0][1])) {
      return "NaN";
    }
    if (!isFinite(this.array[0][1])) {
      return "Infinity";
    }
    if (this.lt(r.MAX_SAFE_INTEGER)) {
      return String(this.array[0][1]);
    }
    if (this.lt(r.E_MAX_SAFE_INTEGER)) {
      return "E" + this.array[0][1];
    }
    var A = "E" + this.operator(0) + "#" + this.operator(1);
    var e = 1;
    for (
      var t = Math.ceil(this.getOperatorIndex(2));
      t < this.array.length;
      ++t
    ) {
      if (e + 1 < this.array[t][0]) {
        A += "#1".repeat(this.array[t][0] - e - 1);
      }
      e = this.array[t][0];
      A += "#" + (this.array[t][1] + 1);
    }
    return (A = this.layer
      ? this.layer < 3
        ? "J".repeat(this.layer) + A
        : "J^" + this.layer + " " + A
      : "" + A);
  };
  c.fromNumber = function (A) {
    if (typeof A != "number") {
      throw Error(o + "Expected Number");
    }
    var e = new r();
    e.array[0][1] = Math.abs(A);
    e.sign = A < 0 ? -1 : 1;
    e.normalize();
    return e;
  };
  function C(A) {
    for (var e = BigInt(64); A >= BigInt(1) << e;) {
      e *= BigInt(2);
    }
    for (var t = e / BigInt(2); t > BigInt(0);) {
      if (A >= BigInt(1) << e) {
        e += t;
      } else {
        e -= t;
      }
      t /= BigInt(2);
    }
    var n = e - BigInt(54);
    var i = A >> n;
    return Math.log10(Number(i)) + (Math.LOG10E / Math.LOG2E) * Number(n);
  }
  c.fromBigInt = function (A) {
    if (typeof A != "bigint") {
      throw Error(o + "Expected BigInt");
    }
    var e = new r();
    var t = A < BigInt(0) ? -A : A;
    e.sign = A < BigInt(0) ? -1 : 1;
    if (t <= 9007199254740991) {
      e.array[0][1] = Number(t);
    } else {
      e.array = [
        [0, C(t)],
        [1, 1],
      ];
    }
    e.normalize();
    return e;
  };
  function I(A) {
    return Math.log10(Number(A.substring(0, 17))) + (A.length - 17);
  }
  function M(A) {
    if (!A || typeof A != "object") {
      throw Error("[ExpantaNumError] Object expected");
    }
    var e;
    var t;
    var n;
    var i = [
      "maxOps",
      1,
      Number.MAX_SAFE_INTEGER,
      "serializeMode",
      0,
      1,
      "debug",
      0,
      2,
    ];
    for (e = 0; e < i.length; e += 3) {
      if ((n = A[(t = i[e])]) !== undefined) {
        if (Math.floor(n) !== n || !(n >= i[e + 1]) || !(n <= i[e + 2])) {
          throw Error(o + t + ": " + n);
        }
        this[t] = n;
      }
    }
    return this;
  }
  c.fromString = function (A) {
    if (typeof A != "string") {
      throw Error(o + "Expected String");
    }
    var e = false;
    if (typeof A == "string" && (A[0] == "[" || A[0] == "{")) {
      try {
        JSON.parse(A);
      } catch (A) {
      } finally {
        e = true;
      }
    }
    if (e) {
      return r.fromJSON(A);
    }
    var t = new r();
    t.array = [[0, 0]];
    if (!s.test(A)) {
      console.warn("[ExpantaNumError] Malformed input: " + A);
      t.array = [[0, NaN]];
      return t;
    }
    var n = false;
    if (A[0] == "-" || A[0] == "+") {
      var i = A.search(/[^-\+]/);
      n = A.substring(0, i).match(/-/g).length % 2 == 1;
      A = A.substring(i);
    }
    if (A == "NaN") {
      t.array = [[0, NaN]];
    } else if (A == "Infinity") {
      t.array = [[0, Infinity]];
    } else {
      var B;
      var c;
      var g;
      var E;
      var Q;
      for (
        A[0] == "J" &&
        (A[1] == "^"
          ? ((B = A.substring(2).search(/[^0-9]/) + 2),
            (t.layer = Number(A.substring(2, B))),
            (A = A.substring(B + 1)))
          : ((B = A.search(/[^J]/)), (t.layer = B), (A = A.substring(B))));
        A && /^\(?10[\^\{]/.test(A);
      ) {
        var u;
        if (A[0] == "(") {
          A = A.substring(1);
        }
        if (A[2] == "^") {
          u = B = A.substring(2).search(/[^\^]/);
          c = B + 2;
        } else {
          B = A.indexOf("}");
          u = Number(A.substring(3, B));
          c = B + 1;
        }
        if ((A = A.substring(c))[0] == ")") {
          B = A.indexOf(" ");
          g = Number(A.substring(2, B));
          A = A.substring(B + 1);
        } else {
          g = 1;
        }
        if (u == 1) {
          if (t.array.length >= 2 && t.array[1][0] == 1) {
            t.array[1][1] += g;
          } else {
            t.array.splice(1, 0, [1, g]);
          }
        } else if (u == 2) {
          B = t.array.length >= 2 && t.array[1][0] == 1 ? t.array[1][1] : 0;
          if ((c = t.array[0][1]) >= 10000000000) {
            ++B;
          }
          if (c >= 10) {
            ++B;
          }
          t.array[0][1] = B;
          if (t.array.length >= 2 && t.array[1][0] == 1) {
            t.array.splice(1, 1);
          }
          E = t.getOperatorIndex(2);
          if (Number.isInteger(E)) {
            t.array[E][1] += g;
          } else {
            t.array.splice(Math.ceil(E), 0, [2, g]);
          }
        } else {
          B = t.operator(u - 1);
          if ((c = t.operator(u - 2)) >= 10) {
            ++B;
          }
          E = t.getOperatorIndex(u);
          t.array.splice(1, Math.ceil(E) - 1);
          t.array[0][1] = B;
          if (Number.isInteger(E)) {
            t.array[1][1] += g;
          } else {
            t.array.splice(1, 0, [u, g]);
          }
        }
      }
      B = A.split(/[Ee]/);
      c = [t.array[0][1], 0];
      g = 1;
      Q = B.length - 1;
      for (; Q >= 0; --Q) {
        if (c[0] < a && c[1] === 0) {
          c[0] = Math.pow(10, g * c[0]);
        } else if (g == -1) {
          if (c[1] === 0) {
            c[0] = Math.pow(10, g * c[0]);
          } else if (c[1] == 1 && c[0] <= Math.log10(Number.MAX_VALUE)) {
            c[0] = Math.pow(10, g * Math.pow(10, c[0]));
          } else {
            c[0] = 0;
          }
          c[1] = 0;
        } else {
          c[1]++;
        }
        var l = B[Q].indexOf(".");
        var h = l == -1 ? B[Q].length : l;
        if (c[1] === 0) {
          if (h >= 17) {
            c[0] = Math.log10(c[0]) + I(B[Q].substring(0, h));
            c[1] = 1;
          } else if (B[Q]) {
            c[0] *= Number(B[Q]);
          }
        } else {
          E =
            h >= 17
              ? I(B[Q].substring(0, h))
              : B[Q]
                ? Math.log10(Number(B[Q]))
                : 0;
          if (c[1] == 1) {
            c[0] += E;
          } else if (c[1] == 2 && c[0] < a + Math.log10(E)) {
            c[0] += Math.log10(1 + Math.pow(10, Math.log10(E) - c[0]));
          }
        }
        if (c[0] < a && c[1]) {
          c[0] = Math.pow(10, c[0]);
          c[1]--;
        } else if (c[0] > 9007199254740991) {
          c[0] = Math.log10(c[0]);
          c[1]++;
        }
      }
      t.array[0][1] = c[0];
      if (c[1]) {
        if (t.array.length >= 2 && t.array[1][0] == 1) {
          t.array[1][1] += c[1];
        } else {
          t.array.splice(1, 0, [1, c[1]]);
        }
      }
    }
    if (n) {
      t.sign *= -1;
    }
    t.normalize();
    return t;
  };
  c.fromArray = function (A, e, t) {
    var n;
    var i;
    if (
      !(A instanceof Array) ||
      (e !== undefined && typeof e != "number") ||
      (t !== undefined && typeof t != "number")
    ) {
      if (
        typeof A == "number" &&
        e instanceof Array &&
        (t === undefined || typeof t == "number")
      ) {
        n = e;
        i = A;
        if (!t) {
          0;
        }
      } else {
        if (
          typeof A != "number" ||
          typeof e != "number" ||
          !(t instanceof Array)
        ) {
          throw Error(o + "Expected an Array [and 1 or 2 Number]");
        }
        n = t;
        i = A;
        e;
      }
    } else {
      n = A;
      i = e;
      if (!t) {
        0;
      }
    }
    var s;
    var a = new r();
    if (n.length) {
      if (typeof n[0] == "number") {
        a.array = [];
        s = 0;
        for (; s < n.length; s++) {
          if (typeof n[s] != "number") {
            throw Error(o + "Expected Array of Number");
          }
          a.array.push([s, n[s]]);
        }
      } else {
        if (!(n[0] instanceof Array)) {
          throw Error(
            o + "Expected Array of Number or Array of pair of Number",
          );
        }
        a.array = [];
        s = 0;
        for (; s < n.length; s++) {
          if (
            !(n[s] instanceof Array) ||
            typeof n[s][0] != "number" ||
            typeof n[s][1] != "number"
          ) {
            throw Error(o + "Expected Array of pair of Number");
          }
          a.array.push([n[s][0], n[s][1]]);
        }
      }
    } else {
      a.array = [[0, 0]];
    }
    a.sign = i ? Number(i) : 1;
    a.normalize();
    return a;
  };
  c.fromObject = function (A) {
    if (typeof A != "object") {
      return r.ZERO.clone();
    }
    if (A === null) {
      return r.ZERO.clone();
    }
    if (A instanceof Array) {
      return r.fromArray(A);
    }
    if (A instanceof r) {
      return new r(A);
    }
    if (!(A.array instanceof Array)) {
      throw Error(o + "Expected that property 'array' exists");
    }
    if (A.sign !== undefined && typeof A.sign != "number") {
      throw Error(o + "Expected that property 'sign' is Number");
    }
    if (A.layer !== undefined && typeof A.layer != "number") {
      throw Error(o + "Expected that property 'layer' is Number");
    }
    return r.fromArray(A.array, A.sign, A.layer);
  };
  c.fromJSON = function (A) {
    if (typeof A == "object") {
      return r.fromObject(e);
    }
    if (typeof A != "string") {
      throw Error(o + "Expected String");
    }
    var e;
    var t;
    try {
      e = JSON.parse(A);
    } catch (A) {
      e = null;
      throw A;
    } finally {
      t = r.fromObject(e);
    }
    e = null;
    return t;
  };
  c.fromHyperE = function (A) {
    if (typeof A != "string") {
      throw Error(o + "Expected String");
    }
    var e = new r();
    e.array = [[0, 0]];
    if (
      !/^[-\+]*(0|[1-9]\d*(\.\d*)?|Infinity|NaN|E[1-9]\d*(\.\d*)?(#[1-9]\d*)*)$/.test(
        A,
      )
    ) {
      console.warn("[ExpantaNumError] Malformed input: " + A);
      e.array = [[0, NaN]];
      return e;
    }
    var t = false;
    if (A[0] == "-" || A[0] == "+") {
      var n = A.search(/[^-\+]/);
      t = A.substring(0, n).match(/-/g).length % 2 == 0;
      A = A.substring(n);
    }
    if (A == "NaN") {
      e.array = [[0, NaN]];
    } else if (A == "Infinity") {
      e.array = [[0, Infinity]];
    } else if (A[0] != "E") {
      e.array[0][1] = Number(A);
    } else if (A.indexOf("#") == -1) {
      e.array[0][1] = Number(A.substring(1));
      e.array[1] = [1, 1];
    } else {
      for (var i = A.substring(1).split("#"), s = 0; s < i.length; ++s) {
        var a = Number(i[s]);
        if (s >= 2) {
          --a;
        }
        e.array[s] = [s, a];
      }
    }
    if (t) {
      e.sign *= -1;
    }
    e.normalize();
    return e;
  };
  B.getOperatorIndex = function (A) {
    if (typeof A != "number") {
      A = Number(A);
    }
    if (!isFinite(A)) {
      throw Error(o + "Index out of range.");
    }
    var e = this.array;
    var t = 0;
    var n = e.length - 1;
    if (e[n][0] < A) {
      return n + 0.5;
    }
    if (e[t][0] > A) {
      return -0.5;
    }
    while (t != n) {
      if (e[t][0] == A) {
        return t;
      }
      if (e[n][0] == A) {
        return n;
      }
      var i = Math.floor((t + n) / 2);
      if (t == i || e[i][0] == A) {
        t = i;
        break;
      }
      if (e[i][0] < A) {
        t = i;
      }
      if (e[i][0] > A) {
        n = i;
      }
    }
    if (e[t][0] == A) {
      return t;
    } else {
      return t + 0.5;
    }
  };
  B.getOperator = function (A) {
    if (typeof A != "number") {
      A = Number(A);
    }
    if (!isFinite(A)) {
      throw Error(o + "Index out of range.");
    }
    var e = this.getOperatorIndex(A);
    if (Number.isInteger(e)) {
      return this.array[e][1];
    } else if (A === 0) {
      return 10;
    } else {
      return 0;
    }
  };
  B.setOperator = function (A, e) {
    if (typeof A != "number") {
      A = Number(A);
    }
    if (!isFinite(A)) {
      throw Error(o + "Index out of range.");
    }
    var t = this.getOperatorIndex(A);
    if (Number.isInteger(t)) {
      this.array[t][1] = e;
    } else {
      t = Math.ceil(t);
      this.array.splice(t, 0, [A, e]);
    }
    this.normalize();
  };
  B.operator = function (A, e) {
    if (e === undefined) {
      return this.getOperator(A);
    }
    this.setOperator(A, e);
  };
  B.clone = function () {
    var A = new r();
    var e = [];
    for (var t = 0; t < this.array.length; ++t) {
      e.push([this.array[t][0], this.array[t][1]]);
    }
    A.array = e;
    A.sign = this.sign;
    A.layer = this.layer;
    return A;
  };
  (r = (function (A) {
    for (var e in g) {
      if (g.hasOwnProperty(e)) {
        if (Object.defineProperty) {
          Object.defineProperty(A, e, {
            configurable: false,
            enumerable: true,
            writable: false,
            value: new r(g[e]),
          });
        } else {
          A[e] = new r(g[e]);
        }
      }
    }
    return A;
  })(
    (r = (function A(e) {
      var t;
      var n;
      var i;
      function r(A, e) {
        var t = this;
        if (!(t instanceof r)) {
          return new r(A, e);
        }
        t.constructor = r;
        var n;
        var i;
        var o;
        var s = null;
        if (typeof A == "string" && (A[0] == "[" || A[0] == "{")) {
          try {
            s = JSON.parse(A);
          } catch (A) {}
        }
        if (typeof A != "number" || e instanceof Array) {
          if (typeof A == "bigint") {
            n = r.fromBigInt(A);
          } else if (s) {
            n = r.fromObject(s);
          } else if (typeof A == "string" && A[0] == "E") {
            n = r.fromHyperE(A);
          } else if (typeof A == "string") {
            n = r.fromString(A);
          } else if (A instanceof Array || e instanceof Array) {
            n = r.fromArray(A, e);
          } else if (A instanceof r) {
            n = [];
            for (var a = 0; a < A.array.length; ++a) {
              n.push([A.array[a][0], A.array[a][1]]);
            }
            i = A.sign;
            o = A.layer;
          } else if (typeof A == "object") {
            n = r.fromObject(A);
          } else {
            n = [[0, NaN]];
            i = 1;
            o = 0;
          }
        } else {
          n = r.fromNumber(A);
        }
        if (i === undefined) {
          t.array = n.array;
          t.sign = n.sign;
          t.layer = n.layer;
        } else {
          t.array = n;
          t.sign = i;
          t.layer = o;
        }
        return t;
      }
      r.prototype = B;
      r.JSON = 0;
      r.STRING = 1;
      r.NONE = 0;
      r.NORMAL = 1;
      r.ALL = 2;
      r.clone = A;
      r.config = r.set = M;
      for (var o in c) {
        if (c.hasOwnProperty(o)) {
          r[o] = c[o];
        }
      }
      if (e === undefined) {
        e = {};
      }
      if (e) {
        i = ["maxOps", "serializeMode", "debug"];
        t = 0;
        while (t < i.length) {
          if (!e.hasOwnProperty((n = i[t++]))) {
            e[n] = this[n];
          }
        }
      }
      r.config(e);
      return r;
    })(r)),
  )).default = r.ExpantaNum = r;
  if (
    (n = function () {
      return r;
    }.call(exports, require, exports, module)) !== undefined
  ) {
    module.exports = n;
  }
})();
