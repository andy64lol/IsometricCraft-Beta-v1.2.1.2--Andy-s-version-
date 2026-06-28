var n;
if (typeof globalThis != "undefined") {
  globalThis;
} else if (typeof self != "undefined") {
  self;
}
if (
  (n = function () {
    var A = {};
    (function (A) {
      "use strict";

      Object.defineProperty(A, "__esModule", {
        value: true,
      });
      A.default = undefined;
      /**
       * @license
       * Copyright 2009 The Closure Library Authors
       * Copyright 2020 Daniel Wirtz / The long.js Authors.
       *
       * Licensed under the Apache License, Version 2.0 (the "License");
       * you may not use this file except in compliance with the License.
       * You may obtain a copy of the License at
       *
       *     http://www.apache.org/licenses/LICENSE-2.0
       *
       * Unless required by applicable law or agreed to in writing, software
       * distributed under the License is distributed on an "AS IS" BASIS,
       * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
       * See the License for the specific language governing permissions and
       * limitations under the License.
       *
       * SPDX-License-Identifier: Apache-2.0
       */
      var e = null;
      try {
        e = new WebAssembly.Instance(
          new WebAssembly.Module(
            new Uint8Array([
              0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127,
              127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1,
              65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95,
              115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95,
              115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95,
              104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1,
              1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32,
              3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32,
              4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134,
              132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32,
              135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1,
              173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132,
              128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1,
              126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3,
              173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4,
              167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132,
              32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135,
              167, 36, 0, 32, 4, 167, 11,
            ]),
          ),
          {},
        ).exports;
      } catch (A) {}
      function t(A, e, t) {
        this.low = A | 0;
        this.high = e | 0;
        this.unsigned = !!t;
      }
      function n(A) {
        return (A && A.__isLong__) === true;
      }
      function i(A) {
        var e = Math.clz32(A & -A);
        if (A) {
          return 31 - e;
        } else {
          return e;
        }
      }
      t.prototype.__isLong__;
      Object.defineProperty(t.prototype, "__isLong__", {
        value: true,
      });
      t.isLong = n;
      var r = {};
      var o = {};
      function s(A, e) {
        var t;
        var n;
        var i;
        if (e) {
          if ((i = (A >>>= 0) >= 0 && A < 256) && (n = o[A])) {
            return n;
          } else {
            t = B(A, 0, true);
            if (i) {
              o[A] = t;
            }
            return t;
          }
        } else if ((i = (A |= 0) >= -128 && A < 128) && (n = r[A])) {
          return n;
        } else {
          t = B(A, A < 0 ? -1 : 0, false);
          if (i) {
            r[A] = t;
          }
          return t;
        }
      }
      function a(A, e) {
        if (isNaN(A)) {
          if (e) {
            return C;
          } else {
            return w;
          }
        }
        if (e) {
          if (A < 0) {
            return C;
          }
          if (A >= u) {
            return m;
          }
        } else {
          if (A <= -l) {
            return f;
          }
          if (A + 1 >= l) {
            return p;
          }
        }
        if (A < 0) {
          return a(-A, e).neg();
        } else {
          return B((A % Q) | 0, (A / Q) | 0, e);
        }
      }
      function B(A, e, n) {
        return new t(A, e, n);
      }
      t.fromInt = s;
      t.fromNumber = a;
      t.fromBits = B;
      var c = Math.pow;
      function g(A, e, t) {
        if (A.length === 0) {
          throw Error("empty string");
        }
        if (typeof e == "number") {
          t = e;
          e = false;
        } else {
          e = !!e;
        }
        if (
          A === "NaN" ||
          A === "Infinity" ||
          A === "+Infinity" ||
          A === "-Infinity"
        ) {
          if (e) {
            return C;
          } else {
            return w;
          }
        }
        if ((t = t || 10) < 2 || t > 36) {
          throw RangeError("radix");
        }
        var n;
        if ((n = A.indexOf("-")) > 0) {
          throw Error("interior hyphen");
        }
        if (n === 0) {
          return g(A.substring(1), e, t).neg();
        }
        var i = a(c(t, 8));
        var r = w;
        for (var o = 0; o < A.length; o += 8) {
          var s = Math.min(8, A.length - o);
          var B = parseInt(A.substring(o, o + s), t);
          if (s < 8) {
            var E = a(c(t, s));
            r = r.mul(E).add(a(B));
          } else {
            r = (r = r.mul(i)).add(a(B));
          }
        }
        r.unsigned = e;
        return r;
      }
      function E(A, e) {
        if (typeof A == "number") {
          return a(A, e);
        } else if (typeof A == "string") {
          return g(A, e);
        } else {
          return B(A.low, A.high, typeof e == "boolean" ? e : A.unsigned);
        }
      }
      t.fromString = g;
      t.fromValue = E;
      var Q = 4294967296;
      var u = Q * Q;
      var l = u / 2;
      var h = s(16777216);
      var w = s(0);
      t.ZERO = w;
      var C = s(0, true);
      t.UZERO = C;
      var I = s(1);
      t.ONE = I;
      var M = s(1, true);
      t.UONE = M;
      var d = s(-1);
      t.NEG_ONE = d;
      var p = B(-1, 2147483647, false);
      t.MAX_VALUE = p;
      var m = B(-1, -1, true);
      t.MAX_UNSIGNED_VALUE = m;
      var f = B(0, -2147483648, false);
      t.MIN_VALUE = f;
      var F = t.prototype;
      F.toInt = function () {
        if (this.unsigned) {
          return this.low >>> 0;
        } else {
          return this.low;
        }
      };
      F.toNumber = function () {
        if (this.unsigned) {
          return (this.high >>> 0) * Q + (this.low >>> 0);
        } else {
          return this.high * Q + (this.low >>> 0);
        }
      };
      F.toString = function (A) {
        if ((A = A || 10) < 2 || A > 36) {
          throw RangeError("radix");
        }
        if (this.isZero()) {
          return "0";
        }
        if (this.isNegative()) {
          if (this.eq(f)) {
            var e = a(A);
            var t = this.div(e);
            var n = t.mul(e).sub(this);
            return t.toString(A) + n.toInt().toString(A);
          }
          return "-" + this.neg().toString(A);
        }
        var i = a(c(A, 6), this.unsigned);
        var r = this;
        var o = "";
        while (true) {
          var s = r.div(i);
          var B = (r.sub(s.mul(i)).toInt() >>> 0).toString(A);
          if ((r = s).isZero()) {
            return B + o;
          }
          while (B.length < 6) {
            B = "0" + B;
          }
          o = "" + B + o;
        }
      };
      F.getHighBits = function () {
        return this.high;
      };
      F.getHighBitsUnsigned = function () {
        return this.high >>> 0;
      };
      F.getLowBits = function () {
        return this.low;
      };
      F.getLowBitsUnsigned = function () {
        return this.low >>> 0;
      };
      F.getNumBitsAbs = function () {
        if (this.isNegative()) {
          if (this.eq(f)) {
            return 64;
          } else {
            return this.neg().getNumBitsAbs();
          }
        }
        for (
          var A = this.high != 0 ? this.high : this.low, e = 31;
          e > 0 && (A & (1 << e)) == 0;
          e--
        );
        if (this.high != 0) {
          return e + 33;
        } else {
          return e + 1;
        }
      };
      F.isSafeInteger = function () {
        var A = this.high >> 21;
        return (
          !A ||
          (!this.unsigned &&
            A === -1 &&
            (this.low !== 0 || this.high !== -2097152))
        );
      };
      F.isZero = function () {
        return this.high === 0 && this.low === 0;
      };
      F.eqz = F.isZero;
      F.isNegative = function () {
        return !this.unsigned && this.high < 0;
      };
      F.isPositive = function () {
        return this.unsigned || this.high >= 0;
      };
      F.isOdd = function () {
        return (this.low & 1) == 1;
      };
      F.isEven = function () {
        return (this.low & 1) == 0;
      };
      F.equals = function (A) {
        if (!n(A)) {
          A = E(A);
        }
        return (
          (this.unsigned === A.unsigned ||
            this.high >>> 31 != 1 ||
            A.high >>> 31 != 1) &&
          this.high === A.high &&
          this.low === A.low
        );
      };
      F.eq = F.equals;
      F.notEquals = function (A) {
        return !this.eq(A);
      };
      F.neq = F.notEquals;
      F.ne = F.notEquals;
      F.lessThan = function (A) {
        return this.comp(A) < 0;
      };
      F.lt = F.lessThan;
      F.lessThanOrEqual = function (A) {
        return this.comp(A) <= 0;
      };
      F.lte = F.lessThanOrEqual;
      F.le = F.lessThanOrEqual;
      F.greaterThan = function (A) {
        return this.comp(A) > 0;
      };
      F.gt = F.greaterThan;
      F.greaterThanOrEqual = function (A) {
        return this.comp(A) >= 0;
      };
      F.gte = F.greaterThanOrEqual;
      F.ge = F.greaterThanOrEqual;
      F.compare = function (A) {
        if (!n(A)) {
          A = E(A);
        }
        if (this.eq(A)) {
          return 0;
        }
        var e = this.isNegative();
        var t = A.isNegative();
        if (e && !t) {
          return -1;
        } else if (!e && t) {
          return 1;
        } else if (this.unsigned) {
          if (
            A.high >>> 0 > this.high >>> 0 ||
            (A.high === this.high && A.low >>> 0 > this.low >>> 0)
          ) {
            return -1;
          } else {
            return 1;
          }
        } else if (this.sub(A).isNegative()) {
          return -1;
        } else {
          return 1;
        }
      };
      F.comp = F.compare;
      F.negate = function () {
        if (!this.unsigned && this.eq(f)) {
          return f;
        } else {
          return this.not().add(I);
        }
      };
      F.neg = F.negate;
      F.add = function (A) {
        if (!n(A)) {
          A = E(A);
        }
        var e = this.high >>> 16;
        var t = this.high & 65535;
        var i = this.low >>> 16;
        var r = this.low & 65535;
        var o = A.high >>> 16;
        var s = A.high & 65535;
        var a = A.low >>> 16;
        var c = 0;
        var g = 0;
        var Q = 0;
        var u = 0;
        Q += (u += r + (A.low & 65535)) >>> 16;
        g += (Q += i + a) >>> 16;
        c += (g += t + s) >>> 16;
        c += e + o;
        return B(
          ((Q &= 65535) << 16) | (u &= 65535),
          ((c &= 65535) << 16) | (g &= 65535),
          this.unsigned,
        );
      };
      F.subtract = function (A) {
        if (!n(A)) {
          A = E(A);
        }
        return this.add(A.neg());
      };
      F.sub = F.subtract;
      F.multiply = function (A) {
        if (this.isZero()) {
          return this;
        }
        if (!n(A)) {
          A = E(A);
        }
        if (e) {
          return B(
            e.mul(this.low, this.high, A.low, A.high),
            e.get_high(),
            this.unsigned,
          );
        }
        if (A.isZero()) {
          if (this.unsigned) {
            return C;
          } else {
            return w;
          }
        }
        if (this.eq(f)) {
          if (A.isOdd()) {
            return f;
          } else {
            return w;
          }
        }
        if (A.eq(f)) {
          if (this.isOdd()) {
            return f;
          } else {
            return w;
          }
        }
        if (this.isNegative()) {
          if (A.isNegative()) {
            return this.neg().mul(A.neg());
          } else {
            return this.neg().mul(A).neg();
          }
        }
        if (A.isNegative()) {
          return this.mul(A.neg()).neg();
        }
        if (this.lt(h) && A.lt(h)) {
          return a(this.toNumber() * A.toNumber(), this.unsigned);
        }
        var t = this.high >>> 16;
        var i = this.high & 65535;
        var r = this.low >>> 16;
        var o = this.low & 65535;
        var s = A.high >>> 16;
        var c = A.high & 65535;
        var g = A.low >>> 16;
        var Q = A.low & 65535;
        var u = 0;
        var l = 0;
        var I = 0;
        var M = 0;
        I += (M += o * Q) >>> 16;
        l += (I += r * Q) >>> 16;
        I &= 65535;
        l += (I += o * g) >>> 16;
        u += (l += i * Q) >>> 16;
        l &= 65535;
        u += (l += r * g) >>> 16;
        l &= 65535;
        u += (l += o * c) >>> 16;
        u += t * Q + i * g + r * c + o * s;
        return B(
          ((I &= 65535) << 16) | (M &= 65535),
          ((u &= 65535) << 16) | (l &= 65535),
          this.unsigned,
        );
      };
      F.mul = F.multiply;
      F.divide = function (A) {
        if (!n(A)) {
          A = E(A);
        }
        if (A.isZero()) {
          throw Error("division by zero");
        }
        var t;
        var i;
        var r;
        if (e) {
          if (
            this.unsigned ||
            this.high !== -2147483648 ||
            A.low !== -1 ||
            A.high !== -1
          ) {
            return B(
              (this.unsigned ? e.div_u : e.div_s)(
                this.low,
                this.high,
                A.low,
                A.high,
              ),
              e.get_high(),
              this.unsigned,
            );
          } else {
            return this;
          }
        }
        if (this.isZero()) {
          if (this.unsigned) {
            return C;
          } else {
            return w;
          }
        }
        if (this.unsigned) {
          if (!A.unsigned) {
            A = A.toUnsigned();
          }
          if (A.gt(this)) {
            return C;
          }
          if (A.gt(this.shru(1))) {
            return M;
          }
          r = C;
        } else {
          if (this.eq(f)) {
            if (A.eq(I) || A.eq(d)) {
              return f;
            } else if (A.eq(f)) {
              return I;
            } else if ((t = this.shr(1).div(A).shl(1)).eq(w)) {
              if (A.isNegative()) {
                return I;
              } else {
                return d;
              }
            } else {
              i = this.sub(A.mul(t));
              return (r = t.add(i.div(A)));
            }
          }
          if (A.eq(f)) {
            if (this.unsigned) {
              return C;
            } else {
              return w;
            }
          }
          if (this.isNegative()) {
            if (A.isNegative()) {
              return this.neg().div(A.neg());
            } else {
              return this.neg().div(A).neg();
            }
          }
          if (A.isNegative()) {
            return this.div(A.neg()).neg();
          }
          r = w;
        }
        for (i = this; i.gte(A);) {
          t = Math.max(1, Math.floor(i.toNumber() / A.toNumber()));
          var o = Math.ceil(Math.log(t) / Math.LN2);
          var s = o <= 48 ? 1 : c(2, o - 48);
          var g = a(t);
          for (var Q = g.mul(A); Q.isNegative() || Q.gt(i);) {
            Q = (g = a((t -= s), this.unsigned)).mul(A);
          }
          if (g.isZero()) {
            g = I;
          }
          r = r.add(g);
          i = i.sub(Q);
        }
        return r;
      };
      F.div = F.divide;
      F.modulo = function (A) {
        if (!n(A)) {
          A = E(A);
        }
        if (e) {
          return B(
            (this.unsigned ? e.rem_u : e.rem_s)(
              this.low,
              this.high,
              A.low,
              A.high,
            ),
            e.get_high(),
            this.unsigned,
          );
        } else {
          return this.sub(this.div(A).mul(A));
        }
      };
      F.mod = F.modulo;
      F.rem = F.modulo;
      F.not = function () {
        return B(~this.low, ~this.high, this.unsigned);
      };
      F.countLeadingZeros = function () {
        if (this.high) {
          return Math.clz32(this.high);
        } else {
          return Math.clz32(this.low) + 32;
        }
      };
      F.clz = F.countLeadingZeros;
      F.countTrailingZeros = function () {
        if (this.low) {
          return i(this.low);
        } else {
          return i(this.high) + 32;
        }
      };
      F.ctz = F.countTrailingZeros;
      F.and = function (A) {
        if (!n(A)) {
          A = E(A);
        }
        return B(this.low & A.low, this.high & A.high, this.unsigned);
      };
      F.or = function (A) {
        if (!n(A)) {
          A = E(A);
        }
        return B(this.low | A.low, this.high | A.high, this.unsigned);
      };
      F.xor = function (A) {
        if (!n(A)) {
          A = E(A);
        }
        return B(this.low ^ A.low, this.high ^ A.high, this.unsigned);
      };
      F.shiftLeft = function (A) {
        if (n(A)) {
          A = A.toInt();
        }
        if ((A &= 63) == 0) {
          return this;
        } else if (A < 32) {
          return B(
            this.low << A,
            (this.high << A) | (this.low >>> (32 - A)),
            this.unsigned,
          );
        } else {
          return B(0, this.low << (A - 32), this.unsigned);
        }
      };
      F.shl = F.shiftLeft;
      F.shiftRight = function (A) {
        if (n(A)) {
          A = A.toInt();
        }
        if ((A &= 63) == 0) {
          return this;
        } else if (A < 32) {
          return B(
            (this.low >>> A) | (this.high << (32 - A)),
            this.high >> A,
            this.unsigned,
          );
        } else {
          return B(
            this.high >> (A - 32),
            this.high >= 0 ? 0 : -1,
            this.unsigned,
          );
        }
      };
      F.shr = F.shiftRight;
      F.shiftRightUnsigned = function (A) {
        if (n(A)) {
          A = A.toInt();
        }
        if ((A &= 63) == 0) {
          return this;
        } else if (A < 32) {
          return B(
            (this.low >>> A) | (this.high << (32 - A)),
            this.high >>> A,
            this.unsigned,
          );
        } else {
          return B(
            A === 32 ? this.high : this.high >>> (A - 32),
            0,
            this.unsigned,
          );
        }
      };
      F.shru = F.shiftRightUnsigned;
      F.shr_u = F.shiftRightUnsigned;
      F.rotateLeft = function (A) {
        var e;
        if (n(A)) {
          A = A.toInt();
        }
        if ((A &= 63) == 0) {
          return this;
        } else if (A === 32) {
          return B(this.high, this.low, this.unsigned);
        } else if (A < 32) {
          e = 32 - A;
          return B(
            (this.low << A) | (this.high >>> e),
            (this.high << A) | (this.low >>> e),
            this.unsigned,
          );
        } else {
          e = 32 - (A -= 32);
          return B(
            (this.high << A) | (this.low >>> e),
            (this.low << A) | (this.high >>> e),
            this.unsigned,
          );
        }
      };
      F.rotl = F.rotateLeft;
      F.rotateRight = function (A) {
        var e;
        if (n(A)) {
          A = A.toInt();
        }
        if ((A &= 63) == 0) {
          return this;
        } else if (A === 32) {
          return B(this.high, this.low, this.unsigned);
        } else if (A < 32) {
          e = 32 - A;
          return B(
            (this.high << e) | (this.low >>> A),
            (this.low << e) | (this.high >>> A),
            this.unsigned,
          );
        } else {
          e = 32 - (A -= 32);
          return B(
            (this.low << e) | (this.high >>> A),
            (this.high << e) | (this.low >>> A),
            this.unsigned,
          );
        }
      };
      F.rotr = F.rotateRight;
      F.toSigned = function () {
        if (this.unsigned) {
          return B(this.low, this.high, false);
        } else {
          return this;
        }
      };
      F.toUnsigned = function () {
        if (this.unsigned) {
          return this;
        } else {
          return B(this.low, this.high, true);
        }
      };
      F.toBytes = function (A) {
        if (A) {
          return this.toBytesLE();
        } else {
          return this.toBytesBE();
        }
      };
      F.toBytesLE = function () {
        var A = this.high;
        var e = this.low;
        return [
          e & 255,
          (e >>> 8) & 255,
          (e >>> 16) & 255,
          e >>> 24,
          A & 255,
          (A >>> 8) & 255,
          (A >>> 16) & 255,
          A >>> 24,
        ];
      };
      F.toBytesBE = function () {
        var A = this.high;
        var e = this.low;
        return [
          A >>> 24,
          (A >>> 16) & 255,
          (A >>> 8) & 255,
          A & 255,
          e >>> 24,
          (e >>> 16) & 255,
          (e >>> 8) & 255,
          e & 255,
        ];
      };
      t.fromBytes = function (A, e, n) {
        if (n) {
          return t.fromBytesLE(A, e);
        } else {
          return t.fromBytesBE(A, e);
        }
      };
      t.fromBytesLE = function (A, e) {
        return new t(
          A[0] | (A[1] << 8) | (A[2] << 16) | (A[3] << 24),
          A[4] | (A[5] << 8) | (A[6] << 16) | (A[7] << 24),
          e,
        );
      };
      t.fromBytesBE = function (A, e) {
        return new t(
          (A[4] << 24) | (A[5] << 16) | (A[6] << 8) | A[7],
          (A[0] << 24) | (A[1] << 16) | (A[2] << 8) | A[3],
          e,
        );
      };
      if (typeof BigInt == "function") {
        t.fromBigInt = function (A, e) {
          return B(
            Number(BigInt.asIntN(32, A)),
            Number(BigInt.asIntN(32, A >> BigInt(32))),
            e,
          );
        };
        t.fromValue = function (A, e) {
          if (typeof A == "bigint") {
            return t.fromBigInt(A, e);
          } else {
            return E(A, e);
          }
        };
        F.toBigInt = function () {
          var A = BigInt(this.low >>> 0);
          return (
            (BigInt(this.unsigned ? this.high >>> 0 : this.high) <<
              BigInt(32)) |
            A
          );
        };
      }
      A.default = t;
    })(A);
    return (function (A) {
      return A.default || A;
    })(A);
  }.apply(exports, [])) !== undefined
) {
  module.exports = n;
}
