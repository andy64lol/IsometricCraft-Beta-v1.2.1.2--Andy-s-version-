module.exports = (function () {
  "use strict";

  var A = Array.prototype.slice;
  function e(A, e) {
    if (e) {
      A.prototype = Object.create(e.prototype);
    }
    A.prototype.constructor = A;
  }
  function t(A) {
    if (o(A)) {
      return A;
    } else {
      return z(A);
    }
  }
  function n(A) {
    if (s(A)) {
      return A;
    } else {
      return L(A);
    }
  }
  function i(A) {
    if (a(A)) {
      return A;
    } else {
      return O(A);
    }
  }
  function r(A) {
    if (o(A) && !B(A)) {
      return A;
    } else {
      return P(A);
    }
  }
  function o(A) {
    return !!A && !!A[g];
  }
  function s(A) {
    return !!A && !!A[E];
  }
  function a(A) {
    return !!A && !!A[Q];
  }
  function B(A) {
    return s(A) || a(A);
  }
  function c(A) {
    return !!A && !!A[u];
  }
  e(n, t);
  e(i, t);
  e(r, t);
  t.isIterable = o;
  t.isKeyed = s;
  t.isIndexed = a;
  t.isAssociative = B;
  t.isOrdered = c;
  t.Keyed = n;
  t.Indexed = i;
  t.Set = r;
  var g = "@@__IMMUTABLE_ITERABLE__@@";
  var E = "@@__IMMUTABLE_KEYED__@@";
  var Q = "@@__IMMUTABLE_INDEXED__@@";
  var u = "@@__IMMUTABLE_ORDERED__@@";
  var l = {};
  var h = {
    value: false,
  };
  var w = {
    value: false,
  };
  function C(A) {
    A.value = false;
    return A;
  }
  function I(A) {
    if (A) {
      A.value = true;
    }
  }
  function M() {}
  function d(A, e) {
    e = e || 0;
    for (
      var t = Math.max(0, A.length - e), n = new Array(t), i = 0;
      i < t;
      i++
    ) {
      n[i] = A[i + e];
    }
    return n;
  }
  function p(A) {
    if (A.size === undefined) {
      A.size = A.__iterate(f);
    }
    return A.size;
  }
  function m(A, e) {
    if (typeof e != "number") {
      var t = e >>> 0;
      if ("" + t !== e || t === 4294967295) {
        return NaN;
      }
      e = t;
    }
    if (e < 0) {
      return p(A) + e;
    } else {
      return e;
    }
  }
  function f() {
    return true;
  }
  function F(A, e, t) {
    return (
      (A === 0 || (t !== undefined && A <= -t)) &&
      (e === undefined || (t !== undefined && e >= t))
    );
  }
  function D(A, e) {
    return N(A, e, 0);
  }
  function Y(A, e) {
    return N(A, e, e);
  }
  function N(A, e, t) {
    if (A === undefined) {
      return t;
    } else if (A < 0) {
      return Math.max(0, e + A);
    } else if (e === undefined) {
      return A;
    } else {
      return Math.min(e, A);
    }
  }
  var y;
  var U;
  var T;
  var x = typeof Symbol == "function" && Symbol.iterator;
  var R = x || "@@iterator";
  function G(A) {
    this.next = A;
  }
  function b(A, e, t, n) {
    var i = A === 0 ? e : A === 1 ? t : [e, t];
    if (n) {
      n.value = i;
    } else {
      n = {
        value: i,
        done: false,
      };
    }
    return n;
  }
  function S() {
    return {
      value: undefined,
      done: true,
    };
  }
  function H(A) {
    return !!j(A);
  }
  function v(A) {
    return A && typeof A.next == "function";
  }
  function k(A) {
    var e = j(A);
    return e && e.call(A);
  }
  function j(A) {
    var e = A && ((x && A[x]) || A["@@iterator"]);
    if (typeof e == "function") {
      return e;
    }
  }
  function J(A) {
    return A && typeof A.length == "number";
  }
  function z(A) {
    if (A == null) {
      return Z();
    } else if (o(A)) {
      return A.toSeq();
    } else {
      return (function (A) {
        var e = AA(A) || (typeof A == "object" && new W(A));
        if (!e) {
          throw new TypeError(
            "Expected Array or iterable object of values, or keyed object: " +
              A,
          );
        }
        return e;
      })(A);
    }
  }
  function L(A) {
    if (A == null) {
      return Z().toKeyedSeq();
    } else if (o(A)) {
      if (s(A)) {
        return A.toSeq();
      } else {
        return A.fromEntrySeq();
      }
    } else {
      return q(A);
    }
  }
  function O(A) {
    if (A == null) {
      return Z();
    } else if (o(A)) {
      if (s(A)) {
        return A.entrySeq();
      } else {
        return A.toIndexedSeq();
      }
    } else {
      return $(A);
    }
  }
  function P(A) {
    return (
      A == null ? Z() : o(A) ? (s(A) ? A.entrySeq() : A) : $(A)
    ).toSetSeq();
  }
  function V(A) {
    this._array = A;
    this.size = A.length;
  }
  function W(A) {
    var e = Object.keys(A);
    this._object = A;
    this._keys = e;
    this.size = e.length;
  }
  function K(A) {
    this._iterable = A;
    this.size = A.length || A.size;
  }
  function X(A) {
    this._iterator = A;
    this._iteratorCache = [];
  }
  function _(A) {
    return !!A && !!A["@@__IMMUTABLE_SEQ__@@"];
  }
  function Z() {
    return (y ||= new V([]));
  }
  function q(A) {
    var e = Array.isArray(A)
      ? new V(A).fromEntrySeq()
      : v(A)
        ? new X(A).fromEntrySeq()
        : H(A)
          ? new K(A).fromEntrySeq()
          : typeof A == "object"
            ? new W(A)
            : undefined;
    if (!e) {
      throw new TypeError(
        "Expected Array or iterable object of [k, v] entries, or keyed object: " +
          A,
      );
    }
    return e;
  }
  function $(A) {
    var e = AA(A);
    if (!e) {
      throw new TypeError("Expected Array or iterable object of values: " + A);
    }
    return e;
  }
  function AA(A) {
    if (J(A)) {
      return new V(A);
    } else if (v(A)) {
      return new X(A);
    } else if (H(A)) {
      return new K(A);
    } else {
      return undefined;
    }
  }
  function eA(A, e, t, n) {
    var i = A._cache;
    if (i) {
      for (var r = i.length - 1, o = 0; o <= r; o++) {
        var s = i[t ? r - o : o];
        if (e(s[1], n ? s[0] : o, A) === false) {
          return o + 1;
        }
      }
      return o;
    }
    return A.__iterateUncached(e, t);
  }
  function tA(A, e, t, n) {
    var i = A._cache;
    if (i) {
      var r = i.length - 1;
      var o = 0;
      return new G(function () {
        var A = i[t ? r - o : o];
        if (o++ > r) {
          return {
            value: undefined,
            done: true,
          };
        } else {
          return b(e, n ? A[0] : o - 1, A[1]);
        }
      });
    }
    return A.__iteratorUncached(e, t);
  }
  function nA(A, e) {
    if (e) {
      return (function A(e, t, n, i) {
        if (Array.isArray(t)) {
          return e.call(
            i,
            n,
            O(t).map(function (n, i) {
              return A(e, n, i, t);
            }),
          );
        } else if (rA(t)) {
          return e.call(
            i,
            n,
            L(t).map(function (n, i) {
              return A(e, n, i, t);
            }),
          );
        } else {
          return t;
        }
      })(e, A, "", {
        "": A,
      });
    } else {
      return iA(A);
    }
  }
  function iA(A) {
    if (Array.isArray(A)) {
      return O(A).map(iA).toList();
    } else if (rA(A)) {
      return L(A).map(iA).toMap();
    } else {
      return A;
    }
  }
  function rA(A) {
    return A && (A.constructor === Object || A.constructor === undefined);
  }
  function oA(A, e) {
    if (A === e || (A != A && e != e)) {
      return true;
    }
    if (!A || !e) {
      return false;
    }
    if (typeof A.valueOf == "function" && typeof e.valueOf == "function") {
      if ((A = A.valueOf()) === (e = e.valueOf()) || (A != A && e != e)) {
        return true;
      }
      if (!A || !e) {
        return false;
      }
    }
    return (
      typeof A.equals == "function" &&
      typeof e.equals == "function" &&
      !!A.equals(e)
    );
  }
  function sA(A, e) {
    if (A === e) {
      return true;
    }
    if (
      !o(e) ||
      (A.size !== undefined && e.size !== undefined && A.size !== e.size) ||
      (A.__hash !== undefined &&
        e.__hash !== undefined &&
        A.__hash !== e.__hash) ||
      s(A) !== s(e) ||
      a(A) !== a(e) ||
      c(A) !== c(e)
    ) {
      return false;
    }
    if (A.size === 0 && e.size === 0) {
      return true;
    }
    var t = !B(A);
    if (c(A)) {
      var n = A.entries();
      return (
        e.every(function (A, e) {
          var i = n.next().value;
          return i && oA(i[1], A) && (t || oA(i[0], e));
        }) && n.next().done
      );
    }
    var i = false;
    if (A.size === undefined) {
      if (e.size === undefined) {
        if (typeof A.cacheResult == "function") {
          A.cacheResult();
        }
      } else {
        i = true;
        var r = A;
        A = e;
        e = r;
      }
    }
    var g = true;
    var E = e.__iterate(function (e, n) {
      if (t ? !A.has(e) : i ? !oA(e, A.get(n, l)) : !oA(A.get(n, l), e)) {
        g = false;
        return false;
      }
    });
    return g && A.size === E;
  }
  function aA(A, e) {
    if (!(this instanceof aA)) {
      return new aA(A, e);
    }
    this._value = A;
    this.size = e === undefined ? Infinity : Math.max(0, e);
    if (this.size === 0) {
      if (U) {
        return U;
      }
      U = this;
    }
  }
  function BA(A, e) {
    if (!A) {
      throw new Error(e);
    }
  }
  function cA(A, e, t) {
    if (!(this instanceof cA)) {
      return new cA(A, e, t);
    }
    BA(t !== 0, "Cannot step a Range by 0");
    A = A || 0;
    if (e === undefined) {
      e = Infinity;
    }
    t = t === undefined ? 1 : Math.abs(t);
    if (e < A) {
      t = -t;
    }
    this._start = A;
    this._end = e;
    this._step = t;
    this.size = Math.max(0, Math.ceil((e - A) / t - 1) + 1);
    if (this.size === 0) {
      if (T) {
        return T;
      }
      T = this;
    }
  }
  function gA() {
    throw TypeError("Abstract");
  }
  function EA() {}
  function QA() {}
  function uA() {}
  G.prototype.toString = function () {
    return "[Iterator]";
  };
  G.KEYS = 0;
  G.VALUES = 1;
  G.ENTRIES = 2;
  G.prototype.inspect = G.prototype.toSource = function () {
    return this.toString();
  };
  G.prototype[R] = function () {
    return this;
  };
  e(z, t);
  z.of = function () {
    return z(arguments);
  };
  z.prototype.toSeq = function () {
    return this;
  };
  z.prototype.toString = function () {
    return this.__toString("Seq {", "}");
  };
  z.prototype.cacheResult = function () {
    if (!this._cache && this.__iterateUncached) {
      this._cache = this.entrySeq().toArray();
      this.size = this._cache.length;
    }
    return this;
  };
  z.prototype.__iterate = function (A, e) {
    return eA(this, A, e, true);
  };
  z.prototype.__iterator = function (A, e) {
    return tA(this, A, e, true);
  };
  e(L, z);
  L.prototype.toKeyedSeq = function () {
    return this;
  };
  e(O, z);
  O.of = function () {
    return O(arguments);
  };
  O.prototype.toIndexedSeq = function () {
    return this;
  };
  O.prototype.toString = function () {
    return this.__toString("Seq [", "]");
  };
  O.prototype.__iterate = function (A, e) {
    return eA(this, A, e, false);
  };
  O.prototype.__iterator = function (A, e) {
    return tA(this, A, e, false);
  };
  e(P, z);
  P.of = function () {
    return P(arguments);
  };
  P.prototype.toSetSeq = function () {
    return this;
  };
  z.isSeq = _;
  z.Keyed = L;
  z.Set = P;
  z.Indexed = O;
  z.prototype["@@__IMMUTABLE_SEQ__@@"] = true;
  e(V, O);
  V.prototype.get = function (A, e) {
    if (this.has(A)) {
      return this._array[m(this, A)];
    } else {
      return e;
    }
  };
  V.prototype.__iterate = function (A, e) {
    var t = this._array;
    for (var n = t.length - 1, i = 0; i <= n; i++) {
      if (A(t[e ? n - i : i], i, this) === false) {
        return i + 1;
      }
    }
    return i;
  };
  V.prototype.__iterator = function (A, e) {
    var t = this._array;
    var n = t.length - 1;
    var i = 0;
    return new G(function () {
      if (i > n) {
        return {
          value: undefined,
          done: true,
        };
      } else {
        return b(A, i, t[e ? n - i++ : i++]);
      }
    });
  };
  e(W, L);
  W.prototype.get = function (A, e) {
    if (e === undefined || this.has(A)) {
      return this._object[A];
    } else {
      return e;
    }
  };
  W.prototype.has = function (A) {
    return this._object.hasOwnProperty(A);
  };
  W.prototype.__iterate = function (A, e) {
    var t = this._object;
    var n = this._keys;
    for (var i = n.length - 1, r = 0; r <= i; r++) {
      var o = n[e ? i - r : r];
      if (A(t[o], o, this) === false) {
        return r + 1;
      }
    }
    return r;
  };
  W.prototype.__iterator = function (A, e) {
    var t = this._object;
    var n = this._keys;
    var i = n.length - 1;
    var r = 0;
    return new G(function () {
      var o = n[e ? i - r : r];
      if (r++ > i) {
        return {
          value: undefined,
          done: true,
        };
      } else {
        return b(A, o, t[o]);
      }
    });
  };
  W.prototype[u] = true;
  e(K, O);
  K.prototype.__iterateUncached = function (A, e) {
    if (e) {
      return this.cacheResult().__iterate(A, e);
    }
    var t = k(this._iterable);
    var n = 0;
    if (v(t)) {
      for (var i; !(i = t.next()).done && A(i.value, n++, this) !== false;);
    }
    return n;
  };
  K.prototype.__iteratorUncached = function (A, e) {
    if (e) {
      return this.cacheResult().__iterator(A, e);
    }
    var t = k(this._iterable);
    if (!v(t)) {
      return new G(S);
    }
    var n = 0;
    return new G(function () {
      var e = t.next();
      if (e.done) {
        return e;
      } else {
        return b(A, n++, e.value);
      }
    });
  };
  e(X, O);
  X.prototype.__iterateUncached = function (A, e) {
    if (e) {
      return this.cacheResult().__iterate(A, e);
    }
    var t;
    var n = this._iterator;
    for (var i = this._iteratorCache, r = 0; r < i.length;) {
      if (A(i[r], r++, this) === false) {
        return r;
      }
    }
    while (!(t = n.next()).done) {
      var o = t.value;
      i[r] = o;
      if (A(o, r++, this) === false) {
        break;
      }
    }
    return r;
  };
  X.prototype.__iteratorUncached = function (A, e) {
    if (e) {
      return this.cacheResult().__iterator(A, e);
    }
    var t = this._iterator;
    var n = this._iteratorCache;
    var i = 0;
    return new G(function () {
      if (i >= n.length) {
        var e = t.next();
        if (e.done) {
          return e;
        }
        n[i] = e.value;
      }
      return b(A, i, n[i++]);
    });
  };
  e(aA, O);
  aA.prototype.toString = function () {
    if (this.size === 0) {
      return "Repeat []";
    } else {
      return "Repeat [ " + this._value + " " + this.size + " times ]";
    }
  };
  aA.prototype.get = function (A, e) {
    if (this.has(A)) {
      return this._value;
    } else {
      return e;
    }
  };
  aA.prototype.includes = function (A) {
    return oA(this._value, A);
  };
  aA.prototype.slice = function (A, e) {
    var t = this.size;
    if (F(A, e, t)) {
      return this;
    } else {
      return new aA(this._value, Y(e, t) - D(A, t));
    }
  };
  aA.prototype.reverse = function () {
    return this;
  };
  aA.prototype.indexOf = function (A) {
    if (oA(this._value, A)) {
      return 0;
    } else {
      return -1;
    }
  };
  aA.prototype.lastIndexOf = function (A) {
    if (oA(this._value, A)) {
      return this.size;
    } else {
      return -1;
    }
  };
  aA.prototype.__iterate = function (A, e) {
    for (var t = 0; t < this.size; t++) {
      if (A(this._value, t, this) === false) {
        return t + 1;
      }
    }
    return t;
  };
  aA.prototype.__iterator = function (A, e) {
    var t = this;
    var n = 0;
    return new G(function () {
      if (n < t.size) {
        return b(A, n++, t._value);
      } else {
        return {
          value: undefined,
          done: true,
        };
      }
    });
  };
  aA.prototype.equals = function (A) {
    if (A instanceof aA) {
      return oA(this._value, A._value);
    } else {
      return sA(A);
    }
  };
  e(cA, O);
  cA.prototype.toString = function () {
    if (this.size === 0) {
      return "Range []";
    } else {
      return (
        "Range [ " +
        this._start +
        "..." +
        this._end +
        (this._step !== 1 ? " by " + this._step : "") +
        " ]"
      );
    }
  };
  cA.prototype.get = function (A, e) {
    if (this.has(A)) {
      return this._start + m(this, A) * this._step;
    } else {
      return e;
    }
  };
  cA.prototype.includes = function (A) {
    var e = (A - this._start) / this._step;
    return e >= 0 && e < this.size && e === Math.floor(e);
  };
  cA.prototype.slice = function (A, e) {
    if (F(A, e, this.size)) {
      return this;
    } else {
      A = D(A, this.size);
      if ((e = Y(e, this.size)) <= A) {
        return new cA(0, 0);
      } else {
        return new cA(
          this.get(A, this._end),
          this.get(e, this._end),
          this._step,
        );
      }
    }
  };
  cA.prototype.indexOf = function (A) {
    var e = A - this._start;
    if (e % this._step == 0) {
      var t = e / this._step;
      if (t >= 0 && t < this.size) {
        return t;
      }
    }
    return -1;
  };
  cA.prototype.lastIndexOf = function (A) {
    return this.indexOf(A);
  };
  cA.prototype.__iterate = function (A, e) {
    for (
      var t = this.size - 1,
        n = this._step,
        i = e ? this._start + t * n : this._start,
        r = 0;
      r <= t;
      r++
    ) {
      if (A(i, r, this) === false) {
        return r + 1;
      }
      i += e ? -n : n;
    }
    return r;
  };
  cA.prototype.__iterator = function (A, e) {
    var t = this.size - 1;
    var n = this._step;
    var i = e ? this._start + t * n : this._start;
    var r = 0;
    return new G(function () {
      var o = i;
      i += e ? -n : n;
      if (r > t) {
        return {
          value: undefined,
          done: true,
        };
      } else {
        return b(A, r++, o);
      }
    });
  };
  cA.prototype.equals = function (A) {
    if (A instanceof cA) {
      return (
        this._start === A._start &&
        this._end === A._end &&
        this._step === A._step
      );
    } else {
      return sA(this, A);
    }
  };
  e(gA, t);
  e(EA, gA);
  e(QA, gA);
  e(uA, gA);
  gA.Keyed = EA;
  gA.Indexed = QA;
  gA.Set = uA;
  var lA =
    typeof Math.imul == "function" && Math.imul(4294967295, 2) === -2
      ? Math.imul
      : function (A, e) {
          var t = (A |= 0) & 65535;
          var n = (e |= 0) & 65535;
          return (
            (t * n + ((((A >>> 16) * n + t * (e >>> 16)) << 16) >>> 0)) | 0
          );
        };
  function hA(A) {
    return ((A >>> 1) & 1073741824) | (A & 3221225471);
  }
  function wA(A) {
    if (A === false || A == null) {
      return 0;
    }
    if (
      typeof A.valueOf == "function" &&
      ((A = A.valueOf()) === false || A == null)
    ) {
      return 0;
    }
    if (A === true) {
      return 1;
    }
    var e = typeof A;
    if (e === "number") {
      if (A != A || A === Infinity) {
        return 0;
      }
      var t = A | 0;
      for (t !== A && (t ^= A * 4294967295); A > 4294967295;) {
        t ^= A /= 4294967295;
      }
      return hA(t);
    }
    if (e === "string") {
      if (A.length > FA) {
        return (function (A) {
          var e = NA[A];
          if (e === undefined) {
            e = CA(A);
            if (YA === DA) {
              YA = 0;
              NA = {};
            }
            YA++;
            NA[A] = e;
          }
          return e;
        })(A);
      } else {
        return CA(A);
      }
    }
    if (typeof A.hashCode == "function") {
      return A.hashCode();
    }
    if (e === "object") {
      return (function (A) {
        var e;
        if (pA && (e = IA.get(A)) !== undefined) {
          return e;
        }
        if ((e = A[fA]) !== undefined) {
          return e;
        }
        if (!dA) {
          if (
            (e = A.propertyIsEnumerable && A.propertyIsEnumerable[fA]) !==
            undefined
          ) {
            return e;
          }
          if (
            (e = (function (A) {
              if (A && A.nodeType > 0) {
                switch (A.nodeType) {
                  case 1:
                    return A.uniqueID;
                  case 9:
                    return A.documentElement && A.documentElement.uniqueID;
                }
              }
            })(A)) !== undefined
          ) {
            return e;
          }
        }
        e = ++mA;
        if (mA & 1073741824) {
          mA = 0;
        }
        if (pA) {
          IA.set(A, e);
        } else {
          if (MA !== undefined && MA(A) === false) {
            throw new Error("Non-extensible objects are not allowed as keys.");
          }
          if (dA) {
            Object.defineProperty(A, fA, {
              enumerable: false,
              configurable: false,
              writable: false,
              value: e,
            });
          } else if (
            A.propertyIsEnumerable !== undefined &&
            A.propertyIsEnumerable ===
              A.constructor.prototype.propertyIsEnumerable
          ) {
            A.propertyIsEnumerable = function () {
              return this.constructor.prototype.propertyIsEnumerable.apply(
                this,
                arguments,
              );
            };
            A.propertyIsEnumerable[fA] = e;
          } else {
            if (A.nodeType === undefined) {
              throw new Error(
                "Unable to set a non-enumerable property on object.",
              );
            }
            A[fA] = e;
          }
        }
        return e;
      })(A);
    }
    if (typeof A.toString == "function") {
      return CA(A.toString());
    }
    throw new Error("Value type " + e + " cannot be hashed.");
  }
  function CA(A) {
    var e = 0;
    for (var t = 0; t < A.length; t++) {
      e = (e * 31 + A.charCodeAt(t)) | 0;
    }
    return hA(e);
  }
  var IA;
  var MA = Object.isExtensible;
  var dA = (function () {
    try {
      Object.defineProperty({}, "@", {});
      return true;
    } catch (A) {
      return false;
    }
  })();
  var pA = typeof WeakMap == "function";
  if (pA) {
    IA = new WeakMap();
  }
  var mA = 0;
  var fA = "__immutablehash__";
  if (typeof Symbol == "function") {
    fA = Symbol(fA);
  }
  var FA = 16;
  var DA = 255;
  var YA = 0;
  var NA = {};
  function yA(A) {
    BA(A !== Infinity, "Cannot perform this action with an infinite size.");
  }
  function UA(A) {
    if (A == null) {
      return OA();
    } else if (TA(A) && !c(A)) {
      return A;
    } else {
      return OA().withMutations(function (e) {
        var t = n(A);
        yA(t.size);
        t.forEach(function (A, t) {
          return e.set(t, A);
        });
      });
    }
  }
  function TA(A) {
    return !!A && !!A[RA];
  }
  e(UA, EA);
  UA.of = function () {
    var e = A.call(arguments, 0);
    return OA().withMutations(function (A) {
      for (var t = 0; t < e.length; t += 2) {
        if (t + 1 >= e.length) {
          throw new Error("Missing value for key: " + e[t]);
        }
        A.set(e[t], e[t + 1]);
      }
    });
  };
  UA.prototype.toString = function () {
    return this.__toString("Map {", "}");
  };
  UA.prototype.get = function (A, e) {
    if (this._root) {
      return this._root.get(0, undefined, A, e);
    } else {
      return e;
    }
  };
  UA.prototype.set = function (A, e) {
    return PA(this, A, e);
  };
  UA.prototype.setIn = function (A, e) {
    return this.updateIn(A, l, function () {
      return e;
    });
  };
  UA.prototype.remove = function (A) {
    return PA(this, A, l);
  };
  UA.prototype.deleteIn = function (A) {
    return this.updateIn(A, function () {
      return l;
    });
  };
  UA.prototype.update = function (A, e, t) {
    if (arguments.length === 1) {
      return A(this);
    } else {
      return this.updateIn([A], e, t);
    }
  };
  UA.prototype.updateIn = function (A, e, t) {
    if (!t) {
      t = e;
      e = undefined;
    }
    var n = (function A(e, t, n, i) {
      var r = e === l;
      var o = t.next();
      if (o.done) {
        var s = r ? n : e;
        var a = i(s);
        if (a === s) {
          return e;
        } else {
          return a;
        }
      }
      BA(r || (e && e.set), "invalid keyPath");
      var B = o.value;
      var c = r ? l : e.get(B, l);
      var g = A(c, t, n, i);
      if (g === c) {
        return e;
      } else if (g === l) {
        return e.remove(B);
      } else {
        return (r ? OA() : e).set(B, g);
      }
    })(this, Xe(A), e, t);
    if (n === l) {
      return undefined;
    } else {
      return n;
    }
  };
  UA.prototype.clear = function () {
    if (this.size === 0) {
      return this;
    } else if (this.__ownerID) {
      this.size = 0;
      this._root = null;
      this.__hash = undefined;
      this.__altered = true;
      return this;
    } else {
      return OA();
    }
  };
  UA.prototype.merge = function () {
    return XA(this, undefined, arguments);
  };
  UA.prototype.mergeWith = function (e) {
    var t = A.call(arguments, 1);
    return XA(this, e, t);
  };
  UA.prototype.mergeIn = function (e) {
    var t = A.call(arguments, 1);
    return this.updateIn(e, OA(), function (A) {
      if (typeof A.merge == "function") {
        return A.merge.apply(A, t);
      } else {
        return t[t.length - 1];
      }
    });
  };
  UA.prototype.mergeDeep = function () {
    return XA(this, _A, arguments);
  };
  UA.prototype.mergeDeepWith = function (e) {
    var t = A.call(arguments, 1);
    return XA(this, ZA(e), t);
  };
  UA.prototype.mergeDeepIn = function (e) {
    var t = A.call(arguments, 1);
    return this.updateIn(e, OA(), function (A) {
      if (typeof A.mergeDeep == "function") {
        return A.mergeDeep.apply(A, t);
      } else {
        return t[t.length - 1];
      }
    });
  };
  UA.prototype.sort = function (A) {
    return de(ve(this, A));
  };
  UA.prototype.sortBy = function (A, e) {
    return de(ve(this, e, A));
  };
  UA.prototype.withMutations = function (A) {
    var e = this.asMutable();
    A(e);
    if (e.wasAltered()) {
      return e.__ensureOwner(this.__ownerID);
    } else {
      return this;
    }
  };
  UA.prototype.asMutable = function () {
    if (this.__ownerID) {
      return this;
    } else {
      return this.__ensureOwner(new M());
    }
  };
  UA.prototype.asImmutable = function () {
    return this.__ensureOwner();
  };
  UA.prototype.wasAltered = function () {
    return this.__altered;
  };
  UA.prototype.__iterator = function (A, e) {
    return new jA(this, A, e);
  };
  UA.prototype.__iterate = function (A, e) {
    var t = this;
    var n = 0;
    if (this._root) {
      this._root.iterate(function (e) {
        n++;
        return A(e[1], e[0], t);
      }, e);
    }
    return n;
  };
  UA.prototype.__ensureOwner = function (A) {
    if (A === this.__ownerID) {
      return this;
    } else if (A) {
      return LA(this.size, this._root, A, this.__hash);
    } else {
      this.__ownerID = A;
      this.__altered = false;
      return this;
    }
  };
  UA.isMap = TA;
  var xA;
  var RA = "@@__IMMUTABLE_MAP__@@";
  var GA = UA.prototype;
  function bA(A, e) {
    this.ownerID = A;
    this.entries = e;
  }
  function SA(A, e, t) {
    this.ownerID = A;
    this.bitmap = e;
    this.nodes = t;
  }
  function HA(A, e, t) {
    this.ownerID = A;
    this.count = e;
    this.nodes = t;
  }
  function vA(A, e, t) {
    this.ownerID = A;
    this.keyHash = e;
    this.entries = t;
  }
  function kA(A, e, t) {
    this.ownerID = A;
    this.keyHash = e;
    this.entry = t;
  }
  function jA(A, e, t) {
    this._type = e;
    this._reverse = t;
    this._stack = A._root && zA(A._root);
  }
  function JA(A, e) {
    return b(A, e[0], e[1]);
  }
  function zA(A, e) {
    return {
      node: A,
      index: 0,
      __prev: e,
    };
  }
  function LA(A, e, t, n) {
    var i = Object.create(GA);
    i.size = A;
    i._root = e;
    i.__ownerID = t;
    i.__hash = n;
    i.__altered = false;
    return i;
  }
  function OA() {
    return (xA ||= LA(0));
  }
  function PA(A, e, t) {
    var n;
    var i;
    if (A._root) {
      var r = C(h);
      var o = C(w);
      n = VA(A._root, A.__ownerID, 0, undefined, e, t, r, o);
      if (!o.value) {
        return A;
      }
      i = A.size + (r.value ? (t === l ? -1 : 1) : 0);
    } else {
      if (t === l) {
        return A;
      }
      i = 1;
      n = new bA(A.__ownerID, [[e, t]]);
    }
    if (A.__ownerID) {
      A.size = i;
      A._root = n;
      A.__hash = undefined;
      A.__altered = true;
      return A;
    } else if (n) {
      return LA(i, n);
    } else {
      return OA();
    }
  }
  function VA(A, e, t, n, i, r, o, s) {
    if (A) {
      return A.update(e, t, n, i, r, o, s);
    } else if (r === l) {
      return A;
    } else {
      I(s);
      I(o);
      return new kA(e, n, [i, r]);
    }
  }
  function WA(A) {
    return A.constructor === kA || A.constructor === vA;
  }
  function KA(A, e, t, n, i) {
    if (A.keyHash === n) {
      return new vA(e, n, [A.entry, i]);
    }
    var r;
    var o = (t === 0 ? A.keyHash : A.keyHash >>> t) & 31;
    var s = (t === 0 ? n : n >>> t) & 31;
    return new SA(
      e,
      (1 << o) | (1 << s),
      o === s
        ? [KA(A, e, t + 5, n, i)]
        : ((r = new kA(e, n, i)), o < s ? [A, r] : [r, A]),
    );
  }
  function XA(A, e, t) {
    var i = [];
    for (var r = 0; r < t.length; r++) {
      var s = t[r];
      var a = n(s);
      if (!o(s)) {
        a = a.map(function (A) {
          return nA(A);
        });
      }
      i.push(a);
    }
    return qA(A, e, i);
  }
  function _A(A, e, t) {
    if (A && A.mergeDeep && o(e)) {
      return A.mergeDeep(e);
    } else if (oA(A, e)) {
      return A;
    } else {
      return e;
    }
  }
  function ZA(A) {
    return function (e, t, n) {
      if (e && e.mergeDeepWith && o(t)) {
        return e.mergeDeepWith(A, t);
      }
      var i = A(e, t, n);
      if (oA(e, i)) {
        return e;
      } else {
        return i;
      }
    };
  }
  function qA(A, e, t) {
    if (
      (t = t.filter(function (A) {
        return A.size !== 0;
      })).length === 0
    ) {
      return A;
    } else if (A.size !== 0 || A.__ownerID || t.length !== 1) {
      return A.withMutations(function (A) {
        var n = e
          ? function (t, n) {
              A.update(n, l, function (A) {
                if (A === l) {
                  return t;
                } else {
                  return e(A, t, n);
                }
              });
            }
          : function (e, t) {
              A.set(t, e);
            };
        for (var i = 0; i < t.length; i++) {
          t[i].forEach(n);
        }
      });
    } else {
      return A.constructor(t[0]);
    }
  }
  function $A(A) {
    A =
      ((A =
        ((A -= (A >> 1) & 1431655765) & 858993459) + ((A >> 2) & 858993459)) +
        (A >> 4)) &
      252645135;
    A += A >> 8;
    return (A += A >> 16) & 127;
  }
  function Ae(A, e, t, n) {
    var i = n ? A : d(A);
    i[e] = t;
    return i;
  }
  GA[RA] = true;
  GA.delete = GA.remove;
  GA.removeIn = GA.deleteIn;
  bA.prototype.get = function (A, e, t, n) {
    var i = this.entries;
    for (var r = 0, o = i.length; r < o; r++) {
      if (oA(t, i[r][0])) {
        return i[r][1];
      }
    }
    return n;
  };
  bA.prototype.update = function (A, e, t, n, i, r, o) {
    var s = i === l;
    for (
      var a = this.entries, B = 0, c = a.length;
      B < c && !oA(n, a[B][0]);
      B++
    );
    var g = B < c;
    if (g ? a[B][1] === i : s) {
      return this;
    }
    I(o);
    if (s || !g) {
      I(r);
    }
    if (!s || a.length !== 1) {
      if (!g && !s && a.length >= ee) {
        return (function (A, e, t, n) {
          A ||= new M();
          var i = new kA(A, wA(t), [t, n]);
          for (var r = 0; r < e.length; r++) {
            var o = e[r];
            i = i.update(A, 0, undefined, o[0], o[1]);
          }
          return i;
        })(A, a, n, i);
      }
      var E = A && A === this.ownerID;
      var Q = E ? a : d(a);
      if (g) {
        if (s) {
          if (B === c - 1) {
            Q.pop();
          } else {
            Q[B] = Q.pop();
          }
        } else {
          Q[B] = [n, i];
        }
      } else {
        Q.push([n, i]);
      }
      if (E) {
        this.entries = Q;
        return this;
      } else {
        return new bA(A, Q);
      }
    }
  };
  SA.prototype.get = function (A, e = wA(t), t, n) {
    var i = 1 << ((A === 0 ? e : e >>> A) & 31);
    var r = this.bitmap;
    if ((r & i) == 0) {
      return n;
    } else {
      return this.nodes[$A(r & (i - 1))].get(A + 5, e, t, n);
    }
  };
  SA.prototype.update = function (A, e, t = wA(n), n, i, r, o) {
    var s = (e === 0 ? t : t >>> e) & 31;
    var a = 1 << s;
    var B = this.bitmap;
    var c = (B & a) != 0;
    if (!c && i === l) {
      return this;
    }
    var g = $A(B & (a - 1));
    var E = this.nodes;
    var Q = c ? E[g] : undefined;
    var u = VA(Q, A, e + 5, t, n, i, r, o);
    if (u === Q) {
      return this;
    }
    if (!c && u && E.length >= te) {
      return (function (A, e, t, n, i) {
        var r = 0;
        var o = new Array(32);
        for (var s = 0; t !== 0; s++, t >>>= 1) {
          o[s] = t & 1 ? e[r++] : undefined;
        }
        o[n] = i;
        return new HA(A, r + 1, o);
      })(A, E, B, s, u);
    }
    if (c && !u && E.length === 2 && WA(E[g ^ 1])) {
      return E[g ^ 1];
    }
    if (c && u && E.length === 1 && WA(u)) {
      return u;
    }
    var h = A && A === this.ownerID;
    var w = c ? (u ? B : B ^ a) : B | a;
    var C = c
      ? u
        ? Ae(E, g, u, h)
        : (function (A, e, t) {
            var n = A.length - 1;
            if (t && e === n) {
              A.pop();
              return A;
            }
            var i = new Array(n);
            var r = 0;
            for (var o = 0; o < n; o++) {
              if (o === e) {
                r = 1;
              }
              i[o] = A[o + r];
            }
            return i;
          })(E, g, h)
      : (function (A, e, t, n) {
          var i = A.length + 1;
          if (n && e + 1 === i) {
            A[e] = t;
            return A;
          }
          var r = new Array(i);
          var o = 0;
          for (var s = 0; s < i; s++) {
            if (s === e) {
              r[s] = t;
              o = -1;
            } else {
              r[s] = A[s + o];
            }
          }
          return r;
        })(E, g, u, h);
    if (h) {
      this.bitmap = w;
      this.nodes = C;
      return this;
    } else {
      return new SA(A, w, C);
    }
  };
  HA.prototype.get = function (A, e = wA(t), t, n) {
    var i = (A === 0 ? e : e >>> A) & 31;
    var r = this.nodes[i];
    if (r) {
      return r.get(A + 5, e, t, n);
    } else {
      return n;
    }
  };
  HA.prototype.update = function (A, e, t = wA(n), n, i, r, o) {
    var s = (e === 0 ? t : t >>> e) & 31;
    var a = i === l;
    var B = this.nodes;
    var c = B[s];
    if (a && !c) {
      return this;
    }
    var g = VA(c, A, e + 5, t, n, i, r, o);
    if (g === c) {
      return this;
    }
    var E = this.count;
    if (c) {
      if (!g && --E < ne) {
        return (function (A, e, t, n) {
          var i = 0;
          var r = 0;
          var o = new Array(t);
          for (var s = 0, a = 1, B = e.length; s < B; s++, a <<= 1) {
            var c = e[s];
            if (c !== undefined && s !== n) {
              i |= a;
              o[r++] = c;
            }
          }
          return new SA(A, i, o);
        })(A, B, E, s);
      }
    } else {
      E++;
    }
    var Q = A && A === this.ownerID;
    var u = Ae(B, s, g, Q);
    if (Q) {
      this.count = E;
      this.nodes = u;
      return this;
    } else {
      return new HA(A, E, u);
    }
  };
  vA.prototype.get = function (A, e, t, n) {
    var i = this.entries;
    for (var r = 0, o = i.length; r < o; r++) {
      if (oA(t, i[r][0])) {
        return i[r][1];
      }
    }
    return n;
  };
  vA.prototype.update = function (A, e, t = wA(n), n, i, r, o) {
    var s = i === l;
    if (t !== this.keyHash) {
      if (s) {
        return this;
      } else {
        I(o);
        I(r);
        return KA(this, A, e, t, [n, i]);
      }
    }
    for (
      var a = this.entries, B = 0, c = a.length;
      B < c && !oA(n, a[B][0]);
      B++
    );
    var g = B < c;
    if (g ? a[B][1] === i : s) {
      return this;
    }
    I(o);
    if (s || !g) {
      I(r);
    }
    if (s && c === 2) {
      return new kA(A, this.keyHash, a[B ^ 1]);
    }
    var E = A && A === this.ownerID;
    var Q = E ? a : d(a);
    if (g) {
      if (s) {
        if (B === c - 1) {
          Q.pop();
        } else {
          Q[B] = Q.pop();
        }
      } else {
        Q[B] = [n, i];
      }
    } else {
      Q.push([n, i]);
    }
    if (E) {
      this.entries = Q;
      return this;
    } else {
      return new vA(A, this.keyHash, Q);
    }
  };
  kA.prototype.get = function (A, e, t, n) {
    if (oA(t, this.entry[0])) {
      return this.entry[1];
    } else {
      return n;
    }
  };
  kA.prototype.update = function (A, e, t, n, i, r, o) {
    var s = i === l;
    var a = oA(n, this.entry[0]);
    if (a ? i === this.entry[1] : s) {
      return this;
    } else {
      I(o);
      if (s) {
        I(r);
        return;
      } else if (a) {
        if (A && A === this.ownerID) {
          this.entry[1] = i;
          return this;
        } else {
          return new kA(A, this.keyHash, [n, i]);
        }
      } else {
        I(r);
        return KA(this, A, e, wA(n), [n, i]);
      }
    }
  };
  bA.prototype.iterate = vA.prototype.iterate = function (A, e) {
    var t = this.entries;
    for (var n = 0, i = t.length - 1; n <= i; n++) {
      if (A(t[e ? i - n : n]) === false) {
        return false;
      }
    }
  };
  SA.prototype.iterate = HA.prototype.iterate = function (A, e) {
    var t = this.nodes;
    for (var n = 0, i = t.length - 1; n <= i; n++) {
      var r = t[e ? i - n : n];
      if (r && r.iterate(A, e) === false) {
        return false;
      }
    }
  };
  kA.prototype.iterate = function (A, e) {
    return A(this.entry);
  };
  e(jA, G);
  jA.prototype.next = function () {
    var A = this._type;
    for (var e = this._stack; e;) {
      var t;
      var n = e.node;
      var i = e.index++;
      if (n.entry) {
        if (i === 0) {
          return JA(A, n.entry);
        }
      } else if (n.entries) {
        if (i <= (t = n.entries.length - 1)) {
          return JA(A, n.entries[this._reverse ? t - i : i]);
        }
      } else if (i <= (t = n.nodes.length - 1)) {
        var r = n.nodes[this._reverse ? t - i : i];
        if (r) {
          if (r.entry) {
            return JA(A, r.entry);
          }
          e = this._stack = zA(r, e);
        }
        continue;
      }
      e = this._stack = this._stack.__prev;
    }
    return {
      value: undefined,
      done: true,
    };
  };
  var ee = 8;
  var te = 16;
  var ne = 8;
  function ie(A) {
    var e = ue();
    if (A == null) {
      return e;
    }
    if (re(A)) {
      return A;
    }
    var t = i(A);
    var n = t.size;
    if (n === 0) {
      return e;
    } else {
      yA(n);
      if (n > 0 && n < 32) {
        return Qe(0, n, 5, null, new ae(t.toArray()));
      } else {
        return e.withMutations(function (A) {
          A.setSize(n);
          t.forEach(function (e, t) {
            return A.set(t, e);
          });
        });
      }
    }
  }
  function re(A) {
    return !!A && !!A[oe];
  }
  e(ie, QA);
  ie.of = function () {
    return this(arguments);
  };
  ie.prototype.toString = function () {
    return this.__toString("List [", "]");
  };
  ie.prototype.get = function (A, e) {
    if ((A = m(this, A)) >= 0 && A < this.size) {
      var t = we(this, (A += this._origin));
      return t && t.array[A & 31];
    }
    return e;
  };
  ie.prototype.set = function (A, e) {
    return (function (A, e, t) {
      if ((e = m(A, e)) != e) {
        return A;
      }
      if (e >= A.size || e < 0) {
        return A.withMutations(function (A) {
          if (e < 0) {
            Ce(A, e).set(0, t);
          } else {
            Ce(A, 0, e + 1).set(e, t);
          }
        });
      }
      e += A._origin;
      var n = A._tail;
      var i = A._root;
      var r = C(w);
      if (e >= Me(A._capacity)) {
        n = le(n, A.__ownerID, 0, e, t, r);
      } else {
        i = le(i, A.__ownerID, A._level, e, t, r);
      }
      if (r.value) {
        if (A.__ownerID) {
          A._root = i;
          A._tail = n;
          A.__hash = undefined;
          A.__altered = true;
          return A;
        } else {
          return Qe(A._origin, A._capacity, A._level, i, n);
        }
      } else {
        return A;
      }
    })(this, A, e);
  };
  ie.prototype.remove = function (A) {
    if (this.has(A)) {
      if (A === 0) {
        return this.shift();
      } else if (A === this.size - 1) {
        return this.pop();
      } else {
        return this.splice(A, 1);
      }
    } else {
      return this;
    }
  };
  ie.prototype.insert = function (A, e) {
    return this.splice(A, 0, e);
  };
  ie.prototype.clear = function () {
    if (this.size === 0) {
      return this;
    } else if (this.__ownerID) {
      this.size = this._origin = this._capacity = 0;
      this._level = 5;
      this._root = this._tail = null;
      this.__hash = undefined;
      this.__altered = true;
      return this;
    } else {
      return ue();
    }
  };
  ie.prototype.push = function () {
    var A = arguments;
    var e = this.size;
    return this.withMutations(function (t) {
      Ce(t, 0, e + A.length);
      for (var n = 0; n < A.length; n++) {
        t.set(e + n, A[n]);
      }
    });
  };
  ie.prototype.pop = function () {
    return Ce(this, 0, -1);
  };
  ie.prototype.unshift = function () {
    var A = arguments;
    return this.withMutations(function (e) {
      Ce(e, -A.length);
      for (var t = 0; t < A.length; t++) {
        e.set(t, A[t]);
      }
    });
  };
  ie.prototype.shift = function () {
    return Ce(this, 1);
  };
  ie.prototype.merge = function () {
    return Ie(this, undefined, arguments);
  };
  ie.prototype.mergeWith = function (e) {
    var t = A.call(arguments, 1);
    return Ie(this, e, t);
  };
  ie.prototype.mergeDeep = function () {
    return Ie(this, _A, arguments);
  };
  ie.prototype.mergeDeepWith = function (e) {
    var t = A.call(arguments, 1);
    return Ie(this, ZA(e), t);
  };
  ie.prototype.setSize = function (A) {
    return Ce(this, 0, A);
  };
  ie.prototype.slice = function (A, e) {
    var t = this.size;
    if (F(A, e, t)) {
      return this;
    } else {
      return Ce(this, D(A, t), Y(e, t));
    }
  };
  ie.prototype.__iterator = function (A, e) {
    var t = 0;
    var n = Ee(this, e);
    return new G(function () {
      var e = n();
      if (e === ge) {
        return {
          value: undefined,
          done: true,
        };
      } else {
        return b(A, t++, e);
      }
    });
  };
  ie.prototype.__iterate = function (A, e) {
    for (
      var t, n = 0, i = Ee(this, e);
      (t = i()) !== ge && A(t, n++, this) !== false;
    );
    return n;
  };
  ie.prototype.__ensureOwner = function (A) {
    if (A === this.__ownerID) {
      return this;
    } else if (A) {
      return Qe(
        this._origin,
        this._capacity,
        this._level,
        this._root,
        this._tail,
        A,
        this.__hash,
      );
    } else {
      this.__ownerID = A;
      return this;
    }
  };
  ie.isList = re;
  var oe = "@@__IMMUTABLE_LIST__@@";
  var se = ie.prototype;
  function ae(A, e) {
    this.array = A;
    this.ownerID = e;
  }
  se[oe] = true;
  se.delete = se.remove;
  se.setIn = GA.setIn;
  se.deleteIn = se.removeIn = GA.removeIn;
  se.update = GA.update;
  se.updateIn = GA.updateIn;
  se.mergeIn = GA.mergeIn;
  se.mergeDeepIn = GA.mergeDeepIn;
  se.withMutations = GA.withMutations;
  se.asMutable = GA.asMutable;
  se.asImmutable = GA.asImmutable;
  se.wasAltered = GA.wasAltered;
  ae.prototype.removeBefore = function (A, e, t) {
    if (t === e ? 1 << e : this.array.length === 0) {
      return this;
    }
    var n = (t >>> e) & 31;
    if (n >= this.array.length) {
      return new ae([], A);
    }
    var i;
    var r = n === 0;
    if (e > 0) {
      var o = this.array[n];
      if ((i = o && o.removeBefore(A, e - 5, t)) === o && r) {
        return this;
      }
    }
    if (r && !i) {
      return this;
    }
    var s = he(this, A);
    if (!r) {
      for (var a = 0; a < n; a++) {
        s.array[a] = undefined;
      }
    }
    if (i) {
      s.array[n] = i;
    }
    return s;
  };
  ae.prototype.removeAfter = function (A, e, t) {
    if (t === (e ? 1 << e : 0) || this.array.length === 0) {
      return this;
    }
    var n;
    var i = ((t - 1) >>> e) & 31;
    if (i >= this.array.length) {
      return this;
    }
    if (e > 0) {
      var r = this.array[i];
      if (
        (n = r && r.removeAfter(A, e - 5, t)) === r &&
        i === this.array.length - 1
      ) {
        return this;
      }
    }
    var o = he(this, A);
    o.array.splice(i + 1);
    if (n) {
      o.array[i] = n;
    }
    return o;
  };
  var Be;
  var ce;
  var ge = {};
  function Ee(A, e) {
    var t = A._origin;
    var n = A._capacity;
    var i = Me(n);
    var r = A._tail;
    return o(A._root, A._level, 0);
    function o(A, s, a) {
      if (s === 0) {
        return (function (A, o) {
          var s = o === i ? r && r.array : A && A.array;
          var a = o > t ? 0 : t - o;
          var B = n - o;
          if (B > 32) {
            B = 32;
          }
          return function () {
            if (a === B) {
              return ge;
            }
            var A = e ? --B : a++;
            return s && s[A];
          };
        })(A, a);
      } else {
        return (function (A, i, r) {
          var s;
          var a = A && A.array;
          var B = r > t ? 0 : (t - r) >> i;
          var c = 1 + ((n - r) >> i);
          if (c > 32) {
            c = 32;
          }
          return function () {
            while (true) {
              if (s) {
                var A = s();
                if (A !== ge) {
                  return A;
                }
                s = null;
              }
              if (B === c) {
                return ge;
              }
              var t = e ? --c : B++;
              s = o(a && a[t], i - 5, r + (t << i));
            }
          };
        })(A, s, a);
      }
    }
  }
  function Qe(A, e, t, n, i, r, o) {
    var s = Object.create(se);
    s.size = e - A;
    s._origin = A;
    s._capacity = e;
    s._level = t;
    s._root = n;
    s._tail = i;
    s.__ownerID = r;
    s.__hash = o;
    s.__altered = false;
    return s;
  }
  function ue() {
    return (Be ||= Qe(0, 0, 5));
  }
  function le(A, e, t, n, i, r) {
    var o;
    var s = (n >>> t) & 31;
    var a = A && s < A.array.length;
    if (!a && i === undefined) {
      return A;
    }
    if (t > 0) {
      var B = A && A.array[s];
      var c = le(B, e, t - 5, n, i, r);
      if (c === B) {
        return A;
      } else {
        (o = he(A, e)).array[s] = c;
        return o;
      }
    }
    if (a && A.array[s] === i) {
      return A;
    } else {
      I(r);
      o = he(A, e);
      if (i === undefined && s === o.array.length - 1) {
        o.array.pop();
      } else {
        o.array[s] = i;
      }
      return o;
    }
  }
  function he(A, e) {
    if (e && A && e === A.ownerID) {
      return A;
    } else {
      return new ae(A ? A.array.slice() : [], e);
    }
  }
  function we(A, e) {
    if (e >= Me(A._capacity)) {
      return A._tail;
    }
    if (e < 1 << (A._level + 5)) {
      for (var t = A._root, n = A._level; t && n > 0;) {
        t = t.array[(e >>> n) & 31];
        n -= 5;
      }
      return t;
    }
  }
  function Ce(A, e, t) {
    if (e !== undefined) {
      e |= 0;
    }
    if (t !== undefined) {
      t |= 0;
    }
    var n = A.__ownerID || new M();
    var i = A._origin;
    var r = A._capacity;
    var o = i + e;
    var s = t === undefined ? r : t < 0 ? r + t : i + t;
    if (o === i && s === r) {
      return A;
    }
    if (o >= s) {
      return A.clear();
    }
    var a = A._level;
    var B = A._root;
    for (var c = 0; o + c < 0;) {
      B = new ae(B && B.array.length ? [undefined, B] : [], n);
      c += 1 << (a += 5);
    }
    if (c) {
      o += c;
      i += c;
      s += c;
      r += c;
    }
    var g = Me(r);
    for (var E = Me(s); E >= 1 << (a + 5);) {
      B = new ae(B && B.array.length ? [B] : [], n);
      a += 5;
    }
    var Q = A._tail;
    var u = E < g ? we(A, s - 1) : E > g ? new ae([], n) : Q;
    if (Q && E > g && o < r && Q.array.length) {
      var l = (B = he(B, n));
      for (var h = a; h > 5; h -= 5) {
        var w = (g >>> h) & 31;
        l = l.array[w] = he(l.array[w], n);
      }
      l.array[(g >>> 5) & 31] = Q;
    }
    if (s < r) {
      u = u && u.removeAfter(n, 0, s);
    }
    if (o >= E) {
      o -= E;
      s -= E;
      a = 5;
      B = null;
      u = u && u.removeBefore(n, 0, o);
    } else if (o > i || E < g) {
      for (c = 0; B;) {
        var C = (o >>> a) & 31;
        if ((C !== E >>> a) & 31) {
          break;
        }
        if (C) {
          c += (1 << a) * C;
        }
        a -= 5;
        B = B.array[C];
      }
      if (B && o > i) {
        B = B.removeBefore(n, a, o - c);
      }
      if (B && E < g) {
        B = B.removeAfter(n, a, E - c);
      }
      if (c) {
        o -= c;
        s -= c;
      }
    }
    if (A.__ownerID) {
      A.size = s - o;
      A._origin = o;
      A._capacity = s;
      A._level = a;
      A._root = B;
      A._tail = u;
      A.__hash = undefined;
      A.__altered = true;
      return A;
    } else {
      return Qe(o, s, a, B, u);
    }
  }
  function Ie(A, e, t) {
    var n = [];
    var r = 0;
    for (var s = 0; s < t.length; s++) {
      var a = t[s];
      var B = i(a);
      if (B.size > r) {
        r = B.size;
      }
      if (!o(a)) {
        B = B.map(function (A) {
          return nA(A);
        });
      }
      n.push(B);
    }
    if (r > A.size) {
      A = A.setSize(r);
    }
    return qA(A, e, n);
  }
  function Me(A) {
    if (A < 32) {
      return 0;
    } else {
      return ((A - 1) >>> 5) << 5;
    }
  }
  function de(A) {
    if (A == null) {
      return fe();
    } else if (pe(A)) {
      return A;
    } else {
      return fe().withMutations(function (e) {
        var t = n(A);
        yA(t.size);
        t.forEach(function (A, t) {
          return e.set(t, A);
        });
      });
    }
  }
  function pe(A) {
    return TA(A) && c(A);
  }
  function me(A, e, t, n) {
    var i = Object.create(de.prototype);
    i.size = A ? A.size : 0;
    i._map = A;
    i._list = e;
    i.__ownerID = t;
    i.__hash = n;
    return i;
  }
  function fe() {
    return (ce ||= me(OA(), ue()));
  }
  function Fe(A, e, t) {
    var n;
    var i;
    var r = A._map;
    var o = A._list;
    var s = r.get(e);
    var a = s !== undefined;
    if (t === l) {
      if (!a) {
        return A;
      }
      if (o.size >= 32 && o.size >= r.size * 2) {
        n = (i = o.filter(function (A, e) {
          return A !== undefined && s !== e;
        }))
          .toKeyedSeq()
          .map(function (A) {
            return A[0];
          })
          .flip()
          .toMap();
        if (A.__ownerID) {
          n.__ownerID = i.__ownerID = A.__ownerID;
        }
      } else {
        n = r.remove(e);
        i = s === o.size - 1 ? o.pop() : o.set(s, undefined);
      }
    } else if (a) {
      if (t === o.get(s)[1]) {
        return A;
      }
      n = r;
      i = o.set(s, [e, t]);
    } else {
      n = r.set(e, o.size);
      i = o.set(o.size, [e, t]);
    }
    if (A.__ownerID) {
      A.size = n.size;
      A._map = n;
      A._list = i;
      A.__hash = undefined;
      return A;
    } else {
      return me(n, i);
    }
  }
  function De(A, e) {
    this._iter = A;
    this._useKeys = e;
    this.size = A.size;
  }
  function Ye(A) {
    this._iter = A;
    this.size = A.size;
  }
  function Ne(A) {
    this._iter = A;
    this.size = A.size;
  }
  function ye(A) {
    this._iter = A;
    this.size = A.size;
  }
  function Ue(A) {
    var e = Ve(A);
    e._iter = A;
    e.size = A.size;
    e.flip = function () {
      return A;
    };
    e.reverse = function () {
      var e = A.reverse.apply(this);
      e.flip = function () {
        return A.reverse();
      };
      return e;
    };
    e.has = function (e) {
      return A.includes(e);
    };
    e.includes = function (e) {
      return A.has(e);
    };
    e.cacheResult = We;
    e.__iterateUncached = function (e, t) {
      var n = this;
      return A.__iterate(function (A, t) {
        return e(t, A, n) !== false;
      }, t);
    };
    e.__iteratorUncached = function (e, t) {
      if (e === 2) {
        var n = A.__iterator(e, t);
        return new G(function () {
          var A = n.next();
          if (!A.done) {
            var e = A.value[0];
            A.value[0] = A.value[1];
            A.value[1] = e;
          }
          return A;
        });
      }
      return A.__iterator(e === 1 ? 0 : 1, t);
    };
    return e;
  }
  function Te(A, e, t) {
    var n = Ve(A);
    n.size = A.size;
    n.has = function (e) {
      return A.has(e);
    };
    n.get = function (n, i) {
      var r = A.get(n, l);
      if (r === l) {
        return i;
      } else {
        return e.call(t, r, n, A);
      }
    };
    n.__iterateUncached = function (n, i) {
      var r = this;
      return A.__iterate(function (A, i, o) {
        return n(e.call(t, A, i, o), i, r) !== false;
      }, i);
    };
    n.__iteratorUncached = function (n, i) {
      var r = A.__iterator(2, i);
      return new G(function () {
        var i = r.next();
        if (i.done) {
          return i;
        }
        var o = i.value;
        var s = o[0];
        return b(n, s, e.call(t, o[1], s, A), i);
      });
    };
    return n;
  }
  function xe(A, e) {
    var t = Ve(A);
    t._iter = A;
    t.size = A.size;
    t.reverse = function () {
      return A;
    };
    if (A.flip) {
      t.flip = function () {
        var e = Ue(A);
        e.reverse = function () {
          return A.flip();
        };
        return e;
      };
    }
    t.get = function (t, n) {
      return A.get(e ? t : -1 - t, n);
    };
    t.has = function (t) {
      return A.has(e ? t : -1 - t);
    };
    t.includes = function (e) {
      return A.includes(e);
    };
    t.cacheResult = We;
    t.__iterate = function (e, t) {
      var n = this;
      return A.__iterate(function (A, t) {
        return e(A, t, n);
      }, !t);
    };
    t.__iterator = function (e, t) {
      return A.__iterator(e, !t);
    };
    return t;
  }
  function Re(A, e, t, n) {
    var i = Ve(A);
    if (n) {
      i.has = function (n) {
        var i = A.get(n, l);
        return i !== l && !!e.call(t, i, n, A);
      };
      i.get = function (n, i) {
        var r = A.get(n, l);
        if (r !== l && e.call(t, r, n, A)) {
          return r;
        } else {
          return i;
        }
      };
    }
    i.__iterateUncached = function (i, r) {
      var o = this;
      var s = 0;
      A.__iterate(function (A, r, a) {
        if (e.call(t, A, r, a)) {
          s++;
          return i(A, n ? r : s - 1, o);
        }
      }, r);
      return s;
    };
    i.__iteratorUncached = function (i, r) {
      var o = A.__iterator(2, r);
      var s = 0;
      return new G(function () {
        while (true) {
          var r = o.next();
          if (r.done) {
            return r;
          }
          var a = r.value;
          var B = a[0];
          var c = a[1];
          if (e.call(t, c, B, A)) {
            return b(i, n ? B : s++, c, r);
          }
        }
      });
    };
    return i;
  }
  function Ge(A, e, t, n) {
    var i = A.size;
    if (e !== undefined) {
      e |= 0;
    }
    if (t !== undefined) {
      if (t === Infinity) {
        t = i;
      } else {
        t |= 0;
      }
    }
    if (F(e, t, i)) {
      return A;
    }
    var r = D(e, i);
    var o = Y(t, i);
    if (r != r || o != o) {
      return Ge(A.toSeq().cacheResult(), e, t, n);
    }
    var s;
    var a = o - r;
    if (a == a) {
      s = a < 0 ? 0 : a;
    }
    var B = Ve(A);
    B.size = s === 0 ? s : (A.size && s) || undefined;
    if (!n && _(A) && s >= 0) {
      B.get = function (e, t) {
        if ((e = m(this, e)) >= 0 && e < s) {
          return A.get(e + r, t);
        } else {
          return t;
        }
      };
    }
    B.__iterateUncached = function (e, t) {
      var i = this;
      if (s === 0) {
        return 0;
      }
      if (t) {
        return this.cacheResult().__iterate(e, t);
      }
      var o = 0;
      var a = true;
      var B = 0;
      A.__iterate(function (A, t) {
        if (!a || !(a = o++ < r)) {
          B++;
          return e(A, n ? t : B - 1, i) !== false && B !== s;
        }
      });
      return B;
    };
    B.__iteratorUncached = function (e, t) {
      if (s !== 0 && t) {
        return this.cacheResult().__iterator(e, t);
      }
      var i = s !== 0 && A.__iterator(e, t);
      var o = 0;
      var a = 0;
      return new G(function () {
        while (o++ < r) {
          i.next();
        }
        if (++a > s) {
          return {
            value: undefined,
            done: true,
          };
        }
        var A = i.next();
        if (n || e === 1) {
          return A;
        } else {
          return b(e, a - 1, e === 0 ? undefined : A.value[1], A);
        }
      });
    };
    return B;
  }
  function be(A, e, t, n) {
    var i = Ve(A);
    i.__iterateUncached = function (i, r) {
      var o = this;
      if (r) {
        return this.cacheResult().__iterate(i, r);
      }
      var s = true;
      var a = 0;
      A.__iterate(function (A, r, B) {
        if (!s || !(s = e.call(t, A, r, B))) {
          a++;
          return i(A, n ? r : a - 1, o);
        }
      });
      return a;
    };
    i.__iteratorUncached = function (i, r) {
      var o = this;
      if (r) {
        return this.cacheResult().__iterator(i, r);
      }
      var s = A.__iterator(2, r);
      var a = true;
      var B = 0;
      return new G(function () {
        var A;
        var r;
        var c;
        do {
          if ((A = s.next()).done) {
            if (n || i === 1) {
              return A;
            } else {
              return b(i, B++, i === 0 ? undefined : A.value[1], A);
            }
          }
          var g = A.value;
          r = g[0];
          c = g[1];
          a &&= e.call(t, c, r, o);
        } while (a);
        if (i === 2) {
          return A;
        } else {
          return b(i, r, c, A);
        }
      });
    };
    return i;
  }
  function Se(A, e) {
    var t = s(A);
    var i = [A]
      .concat(e)
      .map(function (A) {
        if (o(A)) {
          if (t) {
            A = n(A);
          }
        } else {
          A = t ? q(A) : $(Array.isArray(A) ? A : [A]);
        }
        return A;
      })
      .filter(function (A) {
        return A.size !== 0;
      });
    if (i.length === 0) {
      return A;
    }
    if (i.length === 1) {
      var r = i[0];
      if (r === A || (t && s(r)) || (a(A) && a(r))) {
        return r;
      }
    }
    var B = new V(i);
    if (t) {
      B = B.toKeyedSeq();
    } else if (!a(A)) {
      B = B.toSetSeq();
    }
    (B = B.flatten(true)).size = i.reduce(function (A, e) {
      if (A !== undefined) {
        var t = e.size;
        if (t !== undefined) {
          return A + t;
        }
      }
    }, 0);
    return B;
  }
  function He(A, e, t) {
    var n = Ve(A);
    n.__iterateUncached = function (n, i) {
      var r = 0;
      var s = false;
      (function A(a, B) {
        var c = this;
        a.__iterate(function (i, a) {
          if ((!e || B < e) && o(i)) {
            A(i, B + 1);
          } else if (n(i, t ? a : r++, c) === false) {
            s = true;
          }
          return !s;
        }, i);
      })(A, 0);
      return r;
    };
    n.__iteratorUncached = function (n, i) {
      var r = A.__iterator(n, i);
      var s = [];
      var a = 0;
      return new G(function () {
        while (r) {
          var A = r.next();
          if (A.done === false) {
            var B = A.value;
            if (n === 2) {
              B = B[1];
            }
            if ((e && !(s.length < e)) || !o(B)) {
              if (t) {
                return A;
              } else {
                return b(n, a++, B, A);
              }
            }
            s.push(r);
            r = B.__iterator(n, i);
          } else {
            r = s.pop();
          }
        }
        return {
          value: undefined,
          done: true,
        };
      });
    };
    return n;
  }
  function ve(A, e, t) {
    e ||= Ke;
    var n = s(A);
    var i = 0;
    var r = A.toSeq()
      .map(function (e, n) {
        return [n, e, i++, t ? t(e, n, A) : e];
      })
      .toArray();
    r.sort(function (A, t) {
      return e(A[3], t[3]) || A[2] - t[2];
    }).forEach(
      n
        ? function (A, e) {
            r[e].length = 2;
          }
        : function (A, e) {
            r[e] = A[1];
          },
    );
    if (n) {
      return L(r);
    } else if (a(A)) {
      return O(r);
    } else {
      return P(r);
    }
  }
  function ke(A, e, t) {
    e ||= Ke;
    if (t) {
      var n = A.toSeq()
        .map(function (e, n) {
          return [e, t(e, n, A)];
        })
        .reduce(function (A, t) {
          if (je(e, A[1], t[1])) {
            return t;
          } else {
            return A;
          }
        });
      return n && n[0];
    }
    return A.reduce(function (A, t) {
      if (je(e, A, t)) {
        return t;
      } else {
        return A;
      }
    });
  }
  function je(A, e, t) {
    var n = A(t, e);
    return (n === 0 && t !== e && (t == null || t != t)) || n > 0;
  }
  function Je(A, e, n) {
    var i = Ve(A);
    i.size = new V(n)
      .map(function (A) {
        return A.size;
      })
      .min();
    i.__iterate = function (A, e) {
      for (
        var t, n = this.__iterator(1, e), i = 0;
        !(t = n.next()).done && A(t.value, i++, this) !== false;
      );
      return i;
    };
    i.__iteratorUncached = function (A, i) {
      var r = n.map(function (A) {
        A = t(A);
        return k(i ? A.reverse() : A);
      });
      var o = 0;
      var s = false;
      return new G(function () {
        var t;
        if (!s) {
          t = r.map(function (A) {
            return A.next();
          });
          s = t.some(function (A) {
            return A.done;
          });
        }
        if (s) {
          return {
            value: undefined,
            done: true,
          };
        } else {
          return b(
            A,
            o++,
            e.apply(
              null,
              t.map(function (A) {
                return A.value;
              }),
            ),
          );
        }
      });
    };
    return i;
  }
  function ze(A, e) {
    if (_(A)) {
      return e;
    } else {
      return A.constructor(e);
    }
  }
  function Le(A) {
    if (A !== Object(A)) {
      throw new TypeError("Expected [K, V] tuple: " + A);
    }
  }
  function Oe(A) {
    yA(A.size);
    return p(A);
  }
  function Pe(A) {
    if (s(A)) {
      return n;
    } else if (a(A)) {
      return i;
    } else {
      return r;
    }
  }
  function Ve(A) {
    return Object.create((s(A) ? L : a(A) ? O : P).prototype);
  }
  function We() {
    if (this._iter.cacheResult) {
      this._iter.cacheResult();
      this.size = this._iter.size;
      return this;
    } else {
      return z.prototype.cacheResult.call(this);
    }
  }
  function Ke(A, e) {
    if (A > e) {
      return 1;
    } else if (A < e) {
      return -1;
    } else {
      return 0;
    }
  }
  function Xe(A) {
    var e = k(A);
    if (!e) {
      if (!J(A)) {
        throw new TypeError("Expected iterable or array-like: " + A);
      }
      e = k(t(A));
    }
    return e;
  }
  function _e(A, e) {
    var t;
    function n(r) {
      if (r instanceof n) {
        return r;
      }
      if (!(this instanceof n)) {
        return new n(r);
      }
      if (!t) {
        t = true;
        var o = Object.keys(A);
        (function (A, e) {
          try {
            e.forEach(At.bind(undefined, A));
          } catch (A) {}
        })(i, o);
        i.size = o.length;
        i._name = e;
        i._keys = o;
        i._defaultValues = A;
      }
      this._map = UA(r);
    }
    var i = (n.prototype = Object.create(Ze));
    i.constructor = n;
    return n;
  }
  e(de, UA);
  de.of = function () {
    return this(arguments);
  };
  de.prototype.toString = function () {
    return this.__toString("OrderedMap {", "}");
  };
  de.prototype.get = function (A, e) {
    var t = this._map.get(A);
    if (t !== undefined) {
      return this._list.get(t)[1];
    } else {
      return e;
    }
  };
  de.prototype.clear = function () {
    if (this.size === 0) {
      return this;
    } else if (this.__ownerID) {
      this.size = 0;
      this._map.clear();
      this._list.clear();
      return this;
    } else {
      return fe();
    }
  };
  de.prototype.set = function (A, e) {
    return Fe(this, A, e);
  };
  de.prototype.remove = function (A) {
    return Fe(this, A, l);
  };
  de.prototype.wasAltered = function () {
    return this._map.wasAltered() || this._list.wasAltered();
  };
  de.prototype.__iterate = function (A, e) {
    var t = this;
    return this._list.__iterate(function (e) {
      return e && A(e[1], e[0], t);
    }, e);
  };
  de.prototype.__iterator = function (A, e) {
    return this._list.fromEntrySeq().__iterator(A, e);
  };
  de.prototype.__ensureOwner = function (A) {
    if (A === this.__ownerID) {
      return this;
    }
    var e = this._map.__ensureOwner(A);
    var t = this._list.__ensureOwner(A);
    if (A) {
      return me(e, t, A, this.__hash);
    } else {
      this.__ownerID = A;
      this._map = e;
      this._list = t;
      return this;
    }
  };
  de.isOrderedMap = pe;
  de.prototype[u] = true;
  de.prototype.delete = de.prototype.remove;
  e(De, L);
  De.prototype.get = function (A, e) {
    return this._iter.get(A, e);
  };
  De.prototype.has = function (A) {
    return this._iter.has(A);
  };
  De.prototype.valueSeq = function () {
    return this._iter.valueSeq();
  };
  De.prototype.reverse = function () {
    var A = this;
    var e = xe(this, true);
    if (!this._useKeys) {
      e.valueSeq = function () {
        return A._iter.toSeq().reverse();
      };
    }
    return e;
  };
  De.prototype.map = function (A, e) {
    var t = this;
    var n = Te(this, A, e);
    if (!this._useKeys) {
      n.valueSeq = function () {
        return t._iter.toSeq().map(A, e);
      };
    }
    return n;
  };
  De.prototype.__iterate = function (A, e) {
    var t;
    var n = this;
    return this._iter.__iterate(
      this._useKeys
        ? function (e, t) {
            return A(e, t, n);
          }
        : ((t = e ? Oe(this) : 0),
          function (i) {
            return A(i, e ? --t : t++, n);
          }),
      e,
    );
  };
  De.prototype.__iterator = function (A, e) {
    if (this._useKeys) {
      return this._iter.__iterator(A, e);
    }
    var t = this._iter.__iterator(1, e);
    var n = e ? Oe(this) : 0;
    return new G(function () {
      var i = t.next();
      if (i.done) {
        return i;
      } else {
        return b(A, e ? --n : n++, i.value, i);
      }
    });
  };
  De.prototype[u] = true;
  e(Ye, O);
  Ye.prototype.includes = function (A) {
    return this._iter.includes(A);
  };
  Ye.prototype.__iterate = function (A, e) {
    var t = this;
    var n = 0;
    return this._iter.__iterate(function (e) {
      return A(e, n++, t);
    }, e);
  };
  Ye.prototype.__iterator = function (A, e) {
    var t = this._iter.__iterator(1, e);
    var n = 0;
    return new G(function () {
      var e = t.next();
      if (e.done) {
        return e;
      } else {
        return b(A, n++, e.value, e);
      }
    });
  };
  e(Ne, P);
  Ne.prototype.has = function (A) {
    return this._iter.includes(A);
  };
  Ne.prototype.__iterate = function (A, e) {
    var t = this;
    return this._iter.__iterate(function (e) {
      return A(e, e, t);
    }, e);
  };
  Ne.prototype.__iterator = function (A, e) {
    var t = this._iter.__iterator(1, e);
    return new G(function () {
      var e = t.next();
      if (e.done) {
        return e;
      } else {
        return b(A, e.value, e.value, e);
      }
    });
  };
  e(ye, L);
  ye.prototype.entrySeq = function () {
    return this._iter.toSeq();
  };
  ye.prototype.__iterate = function (A, e) {
    var t = this;
    return this._iter.__iterate(function (e) {
      if (e) {
        Le(e);
        var n = o(e);
        return A(n ? e.get(1) : e[1], n ? e.get(0) : e[0], t);
      }
    }, e);
  };
  ye.prototype.__iterator = function (A, e) {
    var t = this._iter.__iterator(1, e);
    return new G(function () {
      while (true) {
        var e = t.next();
        if (e.done) {
          return e;
        }
        var n = e.value;
        if (n) {
          Le(n);
          var i = o(n);
          return b(A, i ? n.get(0) : n[0], i ? n.get(1) : n[1], e);
        }
      }
    });
  };
  Ye.prototype.cacheResult =
    De.prototype.cacheResult =
    Ne.prototype.cacheResult =
    ye.prototype.cacheResult =
      We;
  e(_e, EA);
  _e.prototype.toString = function () {
    return this.__toString($e(this) + " {", "}");
  };
  _e.prototype.has = function (A) {
    return this._defaultValues.hasOwnProperty(A);
  };
  _e.prototype.get = function (A, e) {
    if (!this.has(A)) {
      return e;
    }
    var t = this._defaultValues[A];
    if (this._map) {
      return this._map.get(A, t);
    } else {
      return t;
    }
  };
  _e.prototype.clear = function () {
    if (this.__ownerID) {
      if (this._map) {
        this._map.clear();
      }
      return this;
    }
    var A = this.constructor;
    return (A._empty ||= qe(this, OA()));
  };
  _e.prototype.set = function (A, e) {
    if (!this.has(A)) {
      throw new Error('Cannot set unknown key "' + A + '" on ' + $e(this));
    }
    if (this._map && !this._map.has(A) && e === this._defaultValues[A]) {
      return this;
    }
    var t = this._map && this._map.set(A, e);
    if (this.__ownerID || t === this._map) {
      return this;
    } else {
      return qe(this, t);
    }
  };
  _e.prototype.remove = function (A) {
    if (!this.has(A)) {
      return this;
    }
    var e = this._map && this._map.remove(A);
    if (this.__ownerID || e === this._map) {
      return this;
    } else {
      return qe(this, e);
    }
  };
  _e.prototype.wasAltered = function () {
    return this._map.wasAltered();
  };
  _e.prototype.__iterator = function (A, e) {
    var t = this;
    return n(this._defaultValues)
      .map(function (A, e) {
        return t.get(e);
      })
      .__iterator(A, e);
  };
  _e.prototype.__iterate = function (A, e) {
    var t = this;
    return n(this._defaultValues)
      .map(function (A, e) {
        return t.get(e);
      })
      .__iterate(A, e);
  };
  _e.prototype.__ensureOwner = function (A) {
    if (A === this.__ownerID) {
      return this;
    }
    var e = this._map && this._map.__ensureOwner(A);
    if (A) {
      return qe(this, e, A);
    } else {
      this.__ownerID = A;
      this._map = e;
      return this;
    }
  };
  var Ze = _e.prototype;
  function qe(A, e, t) {
    var n = Object.create(Object.getPrototypeOf(A));
    n._map = e;
    n.__ownerID = t;
    return n;
  }
  function $e(A) {
    return A._name || A.constructor.name || "Record";
  }
  function At(A, e) {
    Object.defineProperty(A, e, {
      get: function () {
        return this.get(e);
      },
      set: function (A) {
        BA(this.__ownerID, "Cannot set on an immutable record.");
        this.set(e, A);
      },
    });
  }
  function et(A) {
    if (A == null) {
      return at();
    } else if (tt(A) && !c(A)) {
      return A;
    } else {
      return at().withMutations(function (e) {
        var t = r(A);
        yA(t.size);
        t.forEach(function (A) {
          return e.add(A);
        });
      });
    }
  }
  function tt(A) {
    return !!A && !!A[it];
  }
  Ze.delete = Ze.remove;
  Ze.deleteIn = Ze.removeIn = GA.removeIn;
  Ze.merge = GA.merge;
  Ze.mergeWith = GA.mergeWith;
  Ze.mergeIn = GA.mergeIn;
  Ze.mergeDeep = GA.mergeDeep;
  Ze.mergeDeepWith = GA.mergeDeepWith;
  Ze.mergeDeepIn = GA.mergeDeepIn;
  Ze.setIn = GA.setIn;
  Ze.update = GA.update;
  Ze.updateIn = GA.updateIn;
  Ze.withMutations = GA.withMutations;
  Ze.asMutable = GA.asMutable;
  Ze.asImmutable = GA.asImmutable;
  e(et, uA);
  et.of = function () {
    return this(arguments);
  };
  et.fromKeys = function (A) {
    return this(n(A).keySeq());
  };
  et.prototype.toString = function () {
    return this.__toString("Set {", "}");
  };
  et.prototype.has = function (A) {
    return this._map.has(A);
  };
  et.prototype.add = function (A) {
    return ot(this, this._map.set(A, true));
  };
  et.prototype.remove = function (A) {
    return ot(this, this._map.remove(A));
  };
  et.prototype.clear = function () {
    return ot(this, this._map.clear());
  };
  et.prototype.union = function () {
    var e = A.call(arguments, 0);
    if (
      (e = e.filter(function (A) {
        return A.size !== 0;
      })).length === 0
    ) {
      return this;
    } else if (this.size !== 0 || this.__ownerID || e.length !== 1) {
      return this.withMutations(function (A) {
        for (var t = 0; t < e.length; t++) {
          r(e[t]).forEach(function (e) {
            return A.add(e);
          });
        }
      });
    } else {
      return this.constructor(e[0]);
    }
  };
  et.prototype.intersect = function () {
    var e = A.call(arguments, 0);
    if (e.length === 0) {
      return this;
    }
    e = e.map(function (A) {
      return r(A);
    });
    var t = this;
    return this.withMutations(function (A) {
      t.forEach(function (t) {
        if (
          !e.every(function (A) {
            return A.includes(t);
          })
        ) {
          A.remove(t);
        }
      });
    });
  };
  et.prototype.subtract = function () {
    var e = A.call(arguments, 0);
    if (e.length === 0) {
      return this;
    }
    e = e.map(function (A) {
      return r(A);
    });
    var t = this;
    return this.withMutations(function (A) {
      t.forEach(function (t) {
        if (
          e.some(function (A) {
            return A.includes(t);
          })
        ) {
          A.remove(t);
        }
      });
    });
  };
  et.prototype.merge = function () {
    return this.union.apply(this, arguments);
  };
  et.prototype.mergeWith = function (e) {
    var t = A.call(arguments, 1);
    return this.union.apply(this, t);
  };
  et.prototype.sort = function (A) {
    return Bt(ve(this, A));
  };
  et.prototype.sortBy = function (A, e) {
    return Bt(ve(this, e, A));
  };
  et.prototype.wasAltered = function () {
    return this._map.wasAltered();
  };
  et.prototype.__iterate = function (A, e) {
    var t = this;
    return this._map.__iterate(function (e, n) {
      return A(n, n, t);
    }, e);
  };
  et.prototype.__iterator = function (A, e) {
    return this._map
      .map(function (A, e) {
        return e;
      })
      .__iterator(A, e);
  };
  et.prototype.__ensureOwner = function (A) {
    if (A === this.__ownerID) {
      return this;
    }
    var e = this._map.__ensureOwner(A);
    if (A) {
      return this.__make(e, A);
    } else {
      this.__ownerID = A;
      this._map = e;
      return this;
    }
  };
  et.isSet = tt;
  var nt;
  var it = "@@__IMMUTABLE_SET__@@";
  var rt = et.prototype;
  function ot(A, e) {
    if (A.__ownerID) {
      A.size = e.size;
      A._map = e;
      return A;
    } else if (e === A._map) {
      return A;
    } else if (e.size === 0) {
      return A.__empty();
    } else {
      return A.__make(e);
    }
  }
  function st(A, e) {
    var t = Object.create(rt);
    t.size = A ? A.size : 0;
    t._map = A;
    t.__ownerID = e;
    return t;
  }
  function at() {
    return (nt ||= st(OA()));
  }
  function Bt(A) {
    if (A == null) {
      return ut();
    } else if (ct(A)) {
      return A;
    } else {
      return ut().withMutations(function (e) {
        var t = r(A);
        yA(t.size);
        t.forEach(function (A) {
          return e.add(A);
        });
      });
    }
  }
  function ct(A) {
    return tt(A) && c(A);
  }
  rt[it] = true;
  rt.delete = rt.remove;
  rt.mergeDeep = rt.merge;
  rt.mergeDeepWith = rt.mergeWith;
  rt.withMutations = GA.withMutations;
  rt.asMutable = GA.asMutable;
  rt.asImmutable = GA.asImmutable;
  rt.__empty = at;
  rt.__make = st;
  e(Bt, et);
  Bt.of = function () {
    return this(arguments);
  };
  Bt.fromKeys = function (A) {
    return this(n(A).keySeq());
  };
  Bt.prototype.toString = function () {
    return this.__toString("OrderedSet {", "}");
  };
  Bt.isOrderedSet = ct;
  var gt;
  var Et = Bt.prototype;
  function Qt(A, e) {
    var t = Object.create(Et);
    t.size = A ? A.size : 0;
    t._map = A;
    t.__ownerID = e;
    return t;
  }
  function ut() {
    return (gt ||= Qt(fe()));
  }
  function lt(A) {
    if (A == null) {
      return dt();
    } else if (ht(A)) {
      return A;
    } else {
      return dt().unshiftAll(A);
    }
  }
  function ht(A) {
    return !!A && !!A[Ct];
  }
  Et[u] = true;
  Et.__empty = ut;
  Et.__make = Qt;
  e(lt, QA);
  lt.of = function () {
    return this(arguments);
  };
  lt.prototype.toString = function () {
    return this.__toString("Stack [", "]");
  };
  lt.prototype.get = function (A, e) {
    var t = this._head;
    for (A = m(this, A); t && A--;) {
      t = t.next;
    }
    if (t) {
      return t.value;
    } else {
      return e;
    }
  };
  lt.prototype.peek = function () {
    return this._head && this._head.value;
  };
  lt.prototype.push = function () {
    if (arguments.length === 0) {
      return this;
    }
    var A = this.size + arguments.length;
    var e = this._head;
    for (var t = arguments.length - 1; t >= 0; t--) {
      e = {
        value: arguments[t],
        next: e,
      };
    }
    if (this.__ownerID) {
      this.size = A;
      this._head = e;
      this.__hash = undefined;
      this.__altered = true;
      return this;
    } else {
      return Mt(A, e);
    }
  };
  lt.prototype.pushAll = function (A) {
    if ((A = i(A)).size === 0) {
      return this;
    }
    yA(A.size);
    var e = this.size;
    var t = this._head;
    A.reverse().forEach(function (A) {
      e++;
      t = {
        value: A,
        next: t,
      };
    });
    if (this.__ownerID) {
      this.size = e;
      this._head = t;
      this.__hash = undefined;
      this.__altered = true;
      return this;
    } else {
      return Mt(e, t);
    }
  };
  lt.prototype.pop = function () {
    return this.slice(1);
  };
  lt.prototype.unshift = function () {
    return this.push.apply(this, arguments);
  };
  lt.prototype.unshiftAll = function (A) {
    return this.pushAll(A);
  };
  lt.prototype.shift = function () {
    return this.pop.apply(this, arguments);
  };
  lt.prototype.clear = function () {
    if (this.size === 0) {
      return this;
    } else if (this.__ownerID) {
      this.size = 0;
      this._head = undefined;
      this.__hash = undefined;
      this.__altered = true;
      return this;
    } else {
      return dt();
    }
  };
  lt.prototype.slice = function (A, e) {
    if (F(A, e, this.size)) {
      return this;
    }
    var t = D(A, this.size);
    if (Y(e, this.size) !== this.size) {
      return QA.prototype.slice.call(this, A, e);
    }
    var n = this.size - t;
    var i = this._head;
    while (t--) {
      i = i.next;
    }
    if (this.__ownerID) {
      this.size = n;
      this._head = i;
      this.__hash = undefined;
      this.__altered = true;
      return this;
    } else {
      return Mt(n, i);
    }
  };
  lt.prototype.__ensureOwner = function (A) {
    if (A === this.__ownerID) {
      return this;
    } else if (A) {
      return Mt(this.size, this._head, A, this.__hash);
    } else {
      this.__ownerID = A;
      this.__altered = false;
      return this;
    }
  };
  lt.prototype.__iterate = function (A, e) {
    if (e) {
      return this.reverse().__iterate(A);
    }
    for (var t = 0, n = this._head; n && A(n.value, t++, this) !== false;) {
      n = n.next;
    }
    return t;
  };
  lt.prototype.__iterator = function (A, e) {
    if (e) {
      return this.reverse().__iterator(A);
    }
    var t = 0;
    var n = this._head;
    return new G(function () {
      if (n) {
        var e = n.value;
        n = n.next;
        return b(A, t++, e);
      }
      return {
        value: undefined,
        done: true,
      };
    });
  };
  lt.isStack = ht;
  var wt;
  var Ct = "@@__IMMUTABLE_STACK__@@";
  var It = lt.prototype;
  function Mt(A, e, t, n) {
    var i = Object.create(It);
    i.size = A;
    i._head = e;
    i.__ownerID = t;
    i.__hash = n;
    i.__altered = false;
    return i;
  }
  function dt() {
    return (wt ||= Mt(0));
  }
  function pt(A, e) {
    function t(t) {
      A.prototype[t] = e[t];
    }
    Object.keys(e).forEach(t);
    if (Object.getOwnPropertySymbols) {
      Object.getOwnPropertySymbols(e).forEach(t);
    }
    return A;
  }
  It[Ct] = true;
  It.withMutations = GA.withMutations;
  It.asMutable = GA.asMutable;
  It.asImmutable = GA.asImmutable;
  It.wasAltered = GA.wasAltered;
  t.Iterator = G;
  pt(t, {
    toArray: function () {
      yA(this.size);
      var A = new Array(this.size || 0);
      this.valueSeq().__iterate(function (e, t) {
        A[t] = e;
      });
      return A;
    },
    toIndexedSeq: function () {
      return new Ye(this);
    },
    toJS: function () {
      return this.toSeq()
        .map(function (A) {
          if (A && typeof A.toJS == "function") {
            return A.toJS();
          } else {
            return A;
          }
        })
        .__toJS();
    },
    toJSON: function () {
      return this.toSeq()
        .map(function (A) {
          if (A && typeof A.toJSON == "function") {
            return A.toJSON();
          } else {
            return A;
          }
        })
        .__toJS();
    },
    toKeyedSeq: function () {
      return new De(this, true);
    },
    toMap: function () {
      return UA(this.toKeyedSeq());
    },
    toObject: function () {
      yA(this.size);
      var A = {};
      this.__iterate(function (e, t) {
        A[t] = e;
      });
      return A;
    },
    toOrderedMap: function () {
      return de(this.toKeyedSeq());
    },
    toOrderedSet: function () {
      return Bt(s(this) ? this.valueSeq() : this);
    },
    toSet: function () {
      return et(s(this) ? this.valueSeq() : this);
    },
    toSetSeq: function () {
      return new Ne(this);
    },
    toSeq: function () {
      if (a(this)) {
        return this.toIndexedSeq();
      } else if (s(this)) {
        return this.toKeyedSeq();
      } else {
        return this.toSetSeq();
      }
    },
    toStack: function () {
      return lt(s(this) ? this.valueSeq() : this);
    },
    toList: function () {
      return ie(s(this) ? this.valueSeq() : this);
    },
    toString: function () {
      return "[Iterable]";
    },
    __toString: function (A, e) {
      if (this.size === 0) {
        return A + e;
      } else {
        return (
          A + " " + this.toSeq().map(this.__toStringMapper).join(", ") + " " + e
        );
      }
    },
    concat: function () {
      var e = A.call(arguments, 0);
      return ze(this, Se(this, e));
    },
    includes: function (A) {
      return this.some(function (e) {
        return oA(e, A);
      });
    },
    entries: function () {
      return this.__iterator(2);
    },
    every: function (A, e) {
      yA(this.size);
      var t = true;
      this.__iterate(function (n, i, r) {
        if (!A.call(e, n, i, r)) {
          t = false;
          return false;
        }
      });
      return t;
    },
    filter: function (A, e) {
      return ze(this, Re(this, A, e, true));
    },
    find: function (A, e, t) {
      var n = this.findEntry(A, e);
      if (n) {
        return n[1];
      } else {
        return t;
      }
    },
    forEach: function (A, e) {
      yA(this.size);
      return this.__iterate(e ? A.bind(e) : A);
    },
    join: function (A) {
      yA(this.size);
      A = A !== undefined ? "" + A : ",";
      var e = "";
      var t = true;
      this.__iterate(function (n) {
        if (t) {
          t = false;
        } else {
          e += A;
        }
        e += n != null ? n.toString() : "";
      });
      return e;
    },
    keys: function () {
      return this.__iterator(0);
    },
    map: function (A, e) {
      return ze(this, Te(this, A, e));
    },
    reduce: function (A, e, t) {
      var n;
      var i;
      yA(this.size);
      if (arguments.length < 2) {
        i = true;
      } else {
        n = e;
      }
      this.__iterate(function (e, r, o) {
        if (i) {
          i = false;
          n = e;
        } else {
          n = A.call(t, n, e, r, o);
        }
      });
      return n;
    },
    reduceRight: function (A, e, t) {
      var n = this.toKeyedSeq().reverse();
      return n.reduce.apply(n, arguments);
    },
    reverse: function () {
      return ze(this, xe(this, true));
    },
    slice: function (A, e) {
      return ze(this, Ge(this, A, e, true));
    },
    some: function (A, e) {
      return !this.every(Yt(A), e);
    },
    sort: function (A) {
      return ze(this, ve(this, A));
    },
    values: function () {
      return this.__iterator(1);
    },
    butLast: function () {
      return this.slice(0, -1);
    },
    isEmpty: function () {
      if (this.size !== undefined) {
        return this.size === 0;
      } else {
        return !this.some(function () {
          return true;
        });
      }
    },
    count: function (A, e) {
      return p(A ? this.toSeq().filter(A, e) : this);
    },
    countBy: function (A, e) {
      return (function (A, e, t) {
        var n = UA().asMutable();
        A.__iterate(function (i, r) {
          n.update(e.call(t, i, r, A), 0, function (A) {
            return A + 1;
          });
        });
        return n.asImmutable();
      })(this, A, e);
    },
    equals: function (A) {
      return sA(this, A);
    },
    entrySeq: function () {
      var A = this;
      if (A._cache) {
        return new V(A._cache);
      }
      var e = A.toSeq().map(Dt).toIndexedSeq();
      e.fromEntrySeq = function () {
        return A.toSeq();
      };
      return e;
    },
    filterNot: function (A, e) {
      return this.filter(Yt(A), e);
    },
    findEntry: function (A, e, t) {
      var n = t;
      this.__iterate(function (t, i, r) {
        if (A.call(e, t, i, r)) {
          n = [i, t];
          return false;
        }
      });
      return n;
    },
    findKey: function (A, e) {
      var t = this.findEntry(A, e);
      return t && t[0];
    },
    findLast: function (A, e, t) {
      return this.toKeyedSeq().reverse().find(A, e, t);
    },
    findLastEntry: function (A, e, t) {
      return this.toKeyedSeq().reverse().findEntry(A, e, t);
    },
    findLastKey: function (A, e) {
      return this.toKeyedSeq().reverse().findKey(A, e);
    },
    first: function () {
      return this.find(f);
    },
    flatMap: function (A, e) {
      return ze(
        this,
        (function (A, e, t) {
          var n = Pe(A);
          return A.toSeq()
            .map(function (i, r) {
              return n(e.call(t, i, r, A));
            })
            .flatten(true);
        })(this, A, e),
      );
    },
    flatten: function (A) {
      return ze(this, He(this, A, true));
    },
    fromEntrySeq: function () {
      return new ye(this);
    },
    get: function (A, e) {
      return this.find(
        function (e, t) {
          return oA(t, A);
        },
        undefined,
        e,
      );
    },
    getIn: function (A, e) {
      for (var t, n = this, i = Xe(A); !(t = i.next()).done;) {
        var r = t.value;
        if ((n = n && n.get ? n.get(r, l) : l) === l) {
          return e;
        }
      }
      return n;
    },
    groupBy: function (A, e) {
      return (function (A, e, t) {
        var n = s(A);
        var i = (c(A) ? de() : UA()).asMutable();
        A.__iterate(function (r, o) {
          i.update(e.call(t, r, o, A), function (A) {
            (A = A || []).push(n ? [o, r] : r);
            return A;
          });
        });
        var r = Pe(A);
        return i.map(function (e) {
          return ze(A, r(e));
        });
      })(this, A, e);
    },
    has: function (A) {
      return this.get(A, l) !== l;
    },
    hasIn: function (A) {
      return this.getIn(A, l) !== l;
    },
    isSubset: function (A) {
      A = typeof A.includes == "function" ? A : t(A);
      return this.every(function (e) {
        return A.includes(e);
      });
    },
    isSuperset: function (A) {
      return (A = typeof A.isSubset == "function" ? A : t(A)).isSubset(this);
    },
    keyOf: function (A) {
      return this.findKey(function (e) {
        return oA(e, A);
      });
    },
    keySeq: function () {
      return this.toSeq().map(Ft).toIndexedSeq();
    },
    last: function () {
      return this.toSeq().reverse().first();
    },
    lastKeyOf: function (A) {
      return this.toKeyedSeq().reverse().keyOf(A);
    },
    max: function (A) {
      return ke(this, A);
    },
    maxBy: function (A, e) {
      return ke(this, e, A);
    },
    min: function (A) {
      return ke(this, A ? Nt(A) : Tt);
    },
    minBy: function (A, e) {
      return ke(this, e ? Nt(e) : Tt, A);
    },
    rest: function () {
      return this.slice(1);
    },
    skip: function (A) {
      return this.slice(Math.max(0, A));
    },
    skipLast: function (A) {
      return ze(this, this.toSeq().reverse().skip(A).reverse());
    },
    skipWhile: function (A, e) {
      return ze(this, be(this, A, e, true));
    },
    skipUntil: function (A, e) {
      return this.skipWhile(Yt(A), e);
    },
    sortBy: function (A, e) {
      return ze(this, ve(this, e, A));
    },
    take: function (A) {
      return this.slice(0, Math.max(0, A));
    },
    takeLast: function (A) {
      return ze(this, this.toSeq().reverse().take(A).reverse());
    },
    takeWhile: function (A, e) {
      return ze(
        this,
        (function (A, e, t) {
          var n = Ve(A);
          n.__iterateUncached = function (n, i) {
            var r = this;
            if (i) {
              return this.cacheResult().__iterate(n, i);
            }
            var o = 0;
            A.__iterate(function (A, i, s) {
              return e.call(t, A, i, s) && ++o && n(A, i, r);
            });
            return o;
          };
          n.__iteratorUncached = function (n, i) {
            var r = this;
            if (i) {
              return this.cacheResult().__iterator(n, i);
            }
            var o = A.__iterator(2, i);
            var s = true;
            return new G(function () {
              if (!s) {
                return {
                  value: undefined,
                  done: true,
                };
              }
              var A = o.next();
              if (A.done) {
                return A;
              }
              var i = A.value;
              var a = i[0];
              var B = i[1];
              if (e.call(t, B, a, r)) {
                if (n === 2) {
                  return A;
                } else {
                  return b(n, a, B, A);
                }
              } else {
                s = false;
                return {
                  value: undefined,
                  done: true,
                };
              }
            });
          };
          return n;
        })(this, A, e),
      );
    },
    takeUntil: function (A, e) {
      return this.takeWhile(Yt(A), e);
    },
    valueSeq: function () {
      return this.toIndexedSeq();
    },
    hashCode: function () {
      return (this.__hash ||= (function (A) {
        if (A.size === Infinity) {
          return 0;
        }
        var e = c(A);
        var t = s(A);
        var n = e ? 1 : 0;
        return (function (A, e) {
          e = lA(e, 3432918353);
          e = lA((e << 15) | (e >>> -15), 461845907);
          e = lA((e << 13) | (e >>> -13), 5);
          e = lA((e = ((e + 3864292196) | 0) ^ A) ^ (e >>> 16), 2246822507);
          return (e = hA((e = lA(e ^ (e >>> 13), 3266489909)) ^ (e >>> 16)));
        })(
          A.__iterate(
            t
              ? e
                ? function (A, e) {
                    n = (n * 31 + xt(wA(A), wA(e))) | 0;
                  }
                : function (A, e) {
                    n = (n + xt(wA(A), wA(e))) | 0;
                  }
              : e
                ? function (A) {
                    n = (n * 31 + wA(A)) | 0;
                  }
                : function (A) {
                    n = (n + wA(A)) | 0;
                  },
          ),
          n,
        );
      })(this));
    },
  });
  var mt = t.prototype;
  mt[g] = true;
  mt[R] = mt.values;
  mt.__toJS = mt.toArray;
  mt.__toStringMapper = yt;
  mt.inspect = mt.toSource = function () {
    return this.toString();
  };
  mt.chain = mt.flatMap;
  mt.contains = mt.includes;
  pt(n, {
    flip: function () {
      return ze(this, Ue(this));
    },
    mapEntries: function (A, e) {
      var t = this;
      var n = 0;
      return ze(
        this,
        this.toSeq()
          .map(function (i, r) {
            return A.call(e, [r, i], n++, t);
          })
          .fromEntrySeq(),
      );
    },
    mapKeys: function (A, e) {
      var t = this;
      return ze(
        this,
        this.toSeq()
          .flip()
          .map(function (n, i) {
            return A.call(e, n, i, t);
          })
          .flip(),
      );
    },
  });
  var ft = n.prototype;
  function Ft(A, e) {
    return e;
  }
  function Dt(A, e) {
    return [e, A];
  }
  function Yt(A) {
    return function () {
      return !A.apply(this, arguments);
    };
  }
  function Nt(A) {
    return function () {
      return -A.apply(this, arguments);
    };
  }
  function yt(A) {
    if (typeof A == "string") {
      return JSON.stringify(A);
    } else {
      return String(A);
    }
  }
  function Ut() {
    return d(arguments);
  }
  function Tt(A, e) {
    if (A < e) {
      return 1;
    } else if (A > e) {
      return -1;
    } else {
      return 0;
    }
  }
  function xt(A, e) {
    return (A ^ (e + 2654435769 + (A << 6) + (A >> 2))) | 0;
  }
  ft[E] = true;
  ft[R] = mt.entries;
  ft.__toJS = mt.toObject;
  ft.__toStringMapper = function (A, e) {
    return JSON.stringify(e) + ": " + yt(A);
  };
  pt(i, {
    toKeyedSeq: function () {
      return new De(this, false);
    },
    filter: function (A, e) {
      return ze(this, Re(this, A, e, false));
    },
    findIndex: function (A, e) {
      var t = this.findEntry(A, e);
      if (t) {
        return t[0];
      } else {
        return -1;
      }
    },
    indexOf: function (A) {
      var e = this.keyOf(A);
      if (e === undefined) {
        return -1;
      } else {
        return e;
      }
    },
    lastIndexOf: function (A) {
      var e = this.lastKeyOf(A);
      if (e === undefined) {
        return -1;
      } else {
        return e;
      }
    },
    reverse: function () {
      return ze(this, xe(this, false));
    },
    slice: function (A, e) {
      return ze(this, Ge(this, A, e, false));
    },
    splice: function (A, e) {
      var t = arguments.length;
      e = Math.max(e | 0, 0);
      if (t === 0 || (t === 2 && !e)) {
        return this;
      }
      A = D(A, A < 0 ? this.count() : this.size);
      var n = this.slice(0, A);
      return ze(
        this,
        t === 1 ? n : n.concat(d(arguments, 2), this.slice(A + e)),
      );
    },
    findLastIndex: function (A, e) {
      var t = this.findLastEntry(A, e);
      if (t) {
        return t[0];
      } else {
        return -1;
      }
    },
    first: function () {
      return this.get(0);
    },
    flatten: function (A) {
      return ze(this, He(this, A, false));
    },
    get: function (A, e) {
      if (
        (A = m(this, A)) < 0 ||
        this.size === Infinity ||
        (this.size !== undefined && A > this.size)
      ) {
        return e;
      } else {
        return this.find(
          function (e, t) {
            return t === A;
          },
          undefined,
          e,
        );
      }
    },
    has: function (A) {
      return (
        (A = m(this, A)) >= 0 &&
        (this.size !== undefined
          ? this.size === Infinity || A < this.size
          : this.indexOf(A) !== -1)
      );
    },
    interpose: function (A) {
      return ze(
        this,
        (function (A, e) {
          var t = Ve(A);
          t.size = A.size && A.size * 2 - 1;
          t.__iterateUncached = function (t, n) {
            var i = this;
            var r = 0;
            A.__iterate(function (A, n) {
              return (!r || t(e, r++, i) !== false) && t(A, r++, i) !== false;
            }, n);
            return r;
          };
          t.__iteratorUncached = function (t, n) {
            var i;
            var r = A.__iterator(1, n);
            var o = 0;
            return new G(function () {
              if ((!i || o % 2) && (i = r.next()).done) {
                return i;
              } else if (o % 2) {
                return b(t, o++, e);
              } else {
                return b(t, o++, i.value, i);
              }
            });
          };
          return t;
        })(this, A),
      );
    },
    interleave: function () {
      var A = [this].concat(d(arguments));
      var e = Je(this.toSeq(), O.of, A);
      var t = e.flatten(true);
      if (e.size) {
        t.size = e.size * A.length;
      }
      return ze(this, t);
    },
    keySeq: function () {
      return cA(0, this.size);
    },
    last: function () {
      return this.get(-1);
    },
    skipWhile: function (A, e) {
      return ze(this, be(this, A, e, false));
    },
    zip: function () {
      var A = [this].concat(d(arguments));
      return ze(this, Je(this, Ut, A));
    },
    zipWith: function (A) {
      var e = d(arguments);
      e[0] = this;
      return ze(this, Je(this, A, e));
    },
  });
  i.prototype[Q] = true;
  i.prototype[u] = true;
  pt(r, {
    get: function (A, e) {
      if (this.has(A)) {
        return A;
      } else {
        return e;
      }
    },
    includes: function (A) {
      return this.has(A);
    },
    keySeq: function () {
      return this.valueSeq();
    },
  });
  r.prototype.has = mt.includes;
  r.prototype.contains = r.prototype.includes;
  pt(L, n.prototype);
  pt(O, i.prototype);
  pt(P, r.prototype);
  pt(EA, n.prototype);
  pt(QA, i.prototype);
  pt(uA, r.prototype);
  return {
    Iterable: t,
    Seq: z,
    Collection: gA,
    Map: UA,
    OrderedMap: de,
    List: ie,
    Stack: lt,
    Set: et,
    OrderedSet: Bt,
    Record: _e,
    Range: cA,
    Repeat: aA,
    is: oA,
    fromJS: nA,
  };
})();
