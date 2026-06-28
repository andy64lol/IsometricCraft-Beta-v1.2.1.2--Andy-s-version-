/**
 * @file matter-physics-engine.js
 * @tier physics
 * @origin webpack module 395.js (webcrack-extracted)
 *
 * matter-js 0.20.0 (full build). 2D rigid-body physics engine used by a PenguinMod physics extension for Scratch sprites.
 */
import e from "../reverse-engineering/attempt2/webcrack-out/14.js";

/*!
 * matter-js 0.20.0 by @liabru
 * http://brm.io/matter-js/
 * License MIT
 *
 * The MIT License (MIT)
 *
 * Copyright (c) Liam Brummitt and contributors.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
var t;
t = function () {
  return (function (A) {
    var e = {};
    function t(n) {
      if (e[n]) {
        return e[n].exports;
      }
      var i = (e[n] = {
        i: n,
        l: false,
        exports: {},
      });
      A[n].call(i.exports, i, i.exports, t);
      i.l = true;
      return i.exports;
    }
    t.m = A;
    t.c = e;
    t.d = function (A, e, n) {
      if (!t.o(A, e)) {
        Object.defineProperty(A, e, {
          enumerable: true,
          get: n,
        });
      }
    };
    t.r = function (A) {
      if (typeof Symbol != "undefined" && Symbol.toStringTag) {
        Object.defineProperty(A, Symbol.toStringTag, {
          value: "Module",
        });
      }
      Object.defineProperty(A, "__esModule", {
        value: true,
      });
    };
    t.t = function (A, e) {
      if (e & 1) {
        A = t(A);
      }
      if (e & 8) {
        return A;
      }
      if (e & 4 && typeof A == "object" && A && A.__esModule) {
        return A;
      }
      var n = Object.create(null);
      t.r(n);
      Object.defineProperty(n, "default", {
        enumerable: true,
        value: A,
      });
      if (e & 2 && typeof A != "string") {
        for (var i in A) {
          t.d(
            n,
            i,
            function (e) {
              return A[e];
            }.bind(null, i),
          );
        }
      }
      return n;
    };
    t.n = function (A) {
      var e =
        A && A.__esModule
          ? function () {
              return A.default;
            }
          : function () {
              return A;
            };
      t.d(e, "a", e);
      return e;
    };
    t.o = function (A, e) {
      return Object.prototype.hasOwnProperty.call(A, e);
    };
    t.p = "";
    return t((t.s = 20));
  })([
    function (A, t) {
      var n = {};
      A.exports = n;
      (function () {
        n._baseDelta = 1000 / 60;
        n._nextId = 0;
        n._seed = 0;
        n._nowStartTime = +new Date();
        n._warnedOnce = {};
        n._decomp = null;
        n.extend = function (A, e) {
          var t;
          var i;
          if (typeof e == "boolean") {
            t = 2;
            i = e;
          } else {
            t = 1;
            i = true;
          }
          for (var r = t; r < arguments.length; r++) {
            var o = arguments[r];
            if (o) {
              for (var s in o) {
                if (i && o[s] && o[s].constructor === Object) {
                  if (A[s] && A[s].constructor !== Object) {
                    A[s] = o[s];
                  } else {
                    A[s] = A[s] || {};
                    n.extend(A[s], i, o[s]);
                  }
                } else {
                  A[s] = o[s];
                }
              }
            }
          }
          return A;
        };
        n.clone = function (A, e) {
          return n.extend({}, e, A);
        };
        n.keys = function (A) {
          if (Object.keys) {
            return Object.keys(A);
          }
          var e = [];
          for (var t in A) {
            e.push(t);
          }
          return e;
        };
        n.values = function (A) {
          var e = [];
          if (Object.keys) {
            for (var t = Object.keys(A), n = 0; n < t.length; n++) {
              e.push(A[t[n]]);
            }
            return e;
          }
          for (var i in A) {
            e.push(A[i]);
          }
          return e;
        };
        n.get = function (A, e, t, n) {
          e = e.split(".").slice(t, n);
          for (var i = 0; i < e.length; i += 1) {
            A = A[e[i]];
          }
          return A;
        };
        n.set = function (A, e, t, i, r) {
          var o = e.split(".").slice(i, r);
          n.get(A, e, 0, -1)[o[o.length - 1]] = t;
          return t;
        };
        n.shuffle = function (A) {
          for (var e = A.length - 1; e > 0; e--) {
            var t = Math.floor(n.random() * (e + 1));
            var i = A[e];
            A[e] = A[t];
            A[t] = i;
          }
          return A;
        };
        n.choose = function (A) {
          return A[Math.floor(n.random() * A.length)];
        };
        n.isElement = function (A) {
          if (typeof HTMLElement != "undefined") {
            return A instanceof HTMLElement;
          } else {
            return !!A && !!A.nodeType && !!A.nodeName;
          }
        };
        n.isArray = function (A) {
          return Object.prototype.toString.call(A) === "[object Array]";
        };
        n.isFunction = function (A) {
          return typeof A == "function";
        };
        n.isPlainObject = function (A) {
          return typeof A == "object" && A.constructor === Object;
        };
        n.isString = function (A) {
          return toString.call(A) === "[object String]";
        };
        n.clamp = function (A, e, t) {
          if (A < e) {
            return e;
          } else if (A > t) {
            return t;
          } else {
            return A;
          }
        };
        n.sign = function (A) {
          if (A < 0) {
            return -1;
          } else {
            return 1;
          }
        };
        n.now = function () {
          if (typeof window != "undefined" && window.performance) {
            if (window.performance.now) {
              return window.performance.now();
            }
            if (window.performance.webkitNow) {
              return window.performance.webkitNow();
            }
          }
          if (Date.now) {
            return Date.now();
          } else {
            return new Date() - n._nowStartTime;
          }
        };
        n.random = function (e, t) {
          t = t !== undefined ? t : 1;
          return (e = e !== undefined ? e : 0) + A() * (t - e);
        };
        function A() {
          n._seed = (n._seed * 9301 + 49297) % 233280;
          return n._seed / 233280;
        }
        n.colorToNumber = function (A) {
          if ((A = A.replace("#", "")).length == 3) {
            A =
              A.charAt(0) +
              A.charAt(0) +
              A.charAt(1) +
              A.charAt(1) +
              A.charAt(2) +
              A.charAt(2);
          }
          return parseInt(A, 16);
        };
        n.logLevel = 1;
        n.log = function () {
          if (console && n.logLevel > 0 && n.logLevel <= 3) {
            console.log.apply(
              console,
              ["matter-js:"].concat(Array.prototype.slice.call(arguments)),
            );
          }
        };
        n.info = function () {
          if (console && n.logLevel > 0 && n.logLevel <= 2) {
            console.info.apply(
              console,
              ["matter-js:"].concat(Array.prototype.slice.call(arguments)),
            );
          }
        };
        n.warn = function () {
          if (console && n.logLevel > 0 && n.logLevel <= 3) {
            console.warn.apply(
              console,
              ["matter-js:"].concat(Array.prototype.slice.call(arguments)),
            );
          }
        };
        n.warnOnce = function () {
          var A = Array.prototype.slice.call(arguments).join(" ");
          if (!n._warnedOnce[A]) {
            n.warn(A);
            n._warnedOnce[A] = true;
          }
        };
        n.deprecated = function (A, e, t) {
          A[e] = n.chain(function () {
            n.warnOnce("🔅 deprecated 🔅", t);
          }, A[e]);
        };
        n.nextId = function () {
          return n._nextId++;
        };
        n.indexOf = function (A, e) {
          if (A.indexOf) {
            return A.indexOf(e);
          }
          for (var t = 0; t < A.length; t++) {
            if (A[t] === e) {
              return t;
            }
          }
          return -1;
        };
        n.map = function (A, e) {
          if (A.map) {
            return A.map(e);
          }
          var t = [];
          for (var n = 0; n < A.length; n += 1) {
            t.push(e(A[n]));
          }
          return t;
        };
        n.topologicalSort = function (A) {
          var e = [];
          var t = [];
          var i = [];
          for (var r in A) {
            if (!t[r] && !i[r]) {
              n._topologicalSort(r, t, i, A, e);
            }
          }
          return e;
        };
        n._topologicalSort = function (A, e, t, i, r) {
          var o = i[A] || [];
          t[A] = true;
          for (var s = 0; s < o.length; s += 1) {
            var a = o[s];
            if (!t[a] && !e[a]) {
              n._topologicalSort(a, e, t, i, r);
            }
          }
          t[A] = false;
          e[A] = true;
          r.push(A);
        };
        n.chain = function () {
          var A = [];
          for (var e = 0; e < arguments.length; e += 1) {
            var t = arguments[e];
            if (t._chained) {
              A.push.apply(A, t._chained);
            } else {
              A.push(t);
            }
          }
          function n() {
            var e;
            var t = new Array(arguments.length);
            for (var n = 0, i = arguments.length; n < i; n++) {
              t[n] = arguments[n];
            }
            for (n = 0; n < A.length; n += 1) {
              var r = A[n].apply(e, t);
              if (r !== undefined) {
                e = r;
              }
            }
            return e;
          }
          n._chained = A;
          return n;
        };
        n.chainPathBefore = function (A, e, t) {
          return n.set(A, e, n.chain(t, n.get(A, e)));
        };
        n.chainPathAfter = function (A, e, t) {
          return n.set(A, e, n.chain(n.get(A, e), t));
        };
        n.setDecomp = function (A) {
          n._decomp = A;
        };
        n.getDecomp = function () {
          var A = n._decomp;
          try {
            if (!A && typeof window != "undefined") {
              A = window.decomp;
            }
            if (!A && e !== undefined) {
              A = e.decomp;
            }
          } catch (e) {
            A = null;
          }
          return A;
        };
      })();
    },
    function (A, e) {
      var t = {};
      A.exports = t;
      t.create = function (A) {
        var e = {
          min: {
            x: 0,
            y: 0,
          },
          max: {
            x: 0,
            y: 0,
          },
        };
        if (A) {
          t.update(e, A);
        }
        return e;
      };
      t.update = function (A, e, t) {
        A.min.x = Infinity;
        A.max.x = -Infinity;
        A.min.y = Infinity;
        A.max.y = -Infinity;
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          if (i.x > A.max.x) {
            A.max.x = i.x;
          }
          if (i.x < A.min.x) {
            A.min.x = i.x;
          }
          if (i.y > A.max.y) {
            A.max.y = i.y;
          }
          if (i.y < A.min.y) {
            A.min.y = i.y;
          }
        }
        if (t) {
          if (t.x > 0) {
            A.max.x += t.x;
          } else {
            A.min.x += t.x;
          }
          if (t.y > 0) {
            A.max.y += t.y;
          } else {
            A.min.y += t.y;
          }
        }
      };
      t.contains = function (A, e) {
        return (
          e.x >= A.min.x && e.x <= A.max.x && e.y >= A.min.y && e.y <= A.max.y
        );
      };
      t.overlaps = function (A, e) {
        return (
          A.min.x <= e.max.x &&
          A.max.x >= e.min.x &&
          A.max.y >= e.min.y &&
          A.min.y <= e.max.y
        );
      };
      t.translate = function (A, e) {
        A.min.x += e.x;
        A.max.x += e.x;
        A.min.y += e.y;
        A.max.y += e.y;
      };
      t.shift = function (A, e) {
        var t = A.max.x - A.min.x;
        var n = A.max.y - A.min.y;
        A.min.x = e.x;
        A.max.x = e.x + t;
        A.min.y = e.y;
        A.max.y = e.y + n;
      };
    },
    function (A, e) {
      var t = {};
      A.exports = t;
      t.create = function (A, e) {
        return {
          x: A || 0,
          y: e || 0,
        };
      };
      t.clone = function (A) {
        return {
          x: A.x,
          y: A.y,
        };
      };
      t.magnitude = function (A) {
        return Math.sqrt(A.x * A.x + A.y * A.y);
      };
      t.magnitudeSquared = function (A) {
        return A.x * A.x + A.y * A.y;
      };
      t.rotate = function (A, e, t) {
        var n = Math.cos(e);
        var i = Math.sin(e);
        t ||= {};
        var r = A.x * n - A.y * i;
        t.y = A.x * i + A.y * n;
        t.x = r;
        return t;
      };
      t.rotateAbout = function (A, e, t, n) {
        var i = Math.cos(e);
        var r = Math.sin(e);
        n ||= {};
        var o = t.x + ((A.x - t.x) * i - (A.y - t.y) * r);
        n.y = t.y + ((A.x - t.x) * r + (A.y - t.y) * i);
        n.x = o;
        return n;
      };
      t.normalise = function (A) {
        var e = t.magnitude(A);
        if (e === 0) {
          return {
            x: 0,
            y: 0,
          };
        } else {
          return {
            x: A.x / e,
            y: A.y / e,
          };
        }
      };
      t.dot = function (A, e) {
        return A.x * e.x + A.y * e.y;
      };
      t.cross = function (A, e) {
        return A.x * e.y - A.y * e.x;
      };
      t.cross3 = function (A, e, t) {
        return (e.x - A.x) * (t.y - A.y) - (e.y - A.y) * (t.x - A.x);
      };
      t.add = function (A, e, t) {
        t ||= {};
        t.x = A.x + e.x;
        t.y = A.y + e.y;
        return t;
      };
      t.sub = function (A, e, t) {
        t ||= {};
        t.x = A.x - e.x;
        t.y = A.y - e.y;
        return t;
      };
      t.mult = function (A, e) {
        return {
          x: A.x * e,
          y: A.y * e,
        };
      };
      t.div = function (A, e) {
        return {
          x: A.x / e,
          y: A.y / e,
        };
      };
      t.perp = function (A, e) {
        return {
          x: (e = e === true ? -1 : 1) * -A.y,
          y: e * A.x,
        };
      };
      t.neg = function (A) {
        return {
          x: -A.x,
          y: -A.y,
        };
      };
      t.angle = function (A, e) {
        return Math.atan2(e.y - A.y, e.x - A.x);
      };
      t._temp = [
        t.create(),
        t.create(),
        t.create(),
        t.create(),
        t.create(),
        t.create(),
      ];
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(2);
      var r = t(0);
      n.create = function (A, e) {
        var t = [];
        for (var n = 0; n < A.length; n++) {
          var i = A[n];
          var r = {
            x: i.x,
            y: i.y,
            index: n,
            body: e,
            isInternal: false,
          };
          t.push(r);
        }
        return t;
      };
      n.fromPath = function (A, e) {
        var t = [];
        A.replace(/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/gi, function (A, e, n) {
          t.push({
            x: parseFloat(e),
            y: parseFloat(n),
          });
        });
        return n.create(t, e);
      };
      n.centre = function (A) {
        var e;
        var t;
        var r;
        var o = n.area(A, true);
        var s = {
          x: 0,
          y: 0,
        };
        for (var a = 0; a < A.length; a++) {
          r = (a + 1) % A.length;
          e = i.cross(A[a], A[r]);
          t = i.mult(i.add(A[a], A[r]), e);
          s = i.add(s, t);
        }
        return i.div(s, o * 6);
      };
      n.mean = function (A) {
        var e = {
          x: 0,
          y: 0,
        };
        for (var t = 0; t < A.length; t++) {
          e.x += A[t].x;
          e.y += A[t].y;
        }
        return i.div(e, A.length);
      };
      n.area = function (A, e) {
        var t = 0;
        var n = A.length - 1;
        for (var i = 0; i < A.length; i++) {
          t += (A[n].x - A[i].x) * (A[n].y + A[i].y);
          n = i;
        }
        if (e) {
          return t / 2;
        } else {
          return Math.abs(t) / 2;
        }
      };
      n.inertia = function (A, e) {
        var t;
        var n;
        var r = 0;
        var o = 0;
        for (var s = A, a = 0; a < s.length; a++) {
          n = (a + 1) % s.length;
          r +=
            (t = Math.abs(i.cross(s[n], s[a]))) *
            (i.dot(s[n], s[n]) + i.dot(s[n], s[a]) + i.dot(s[a], s[a]));
          o += t;
        }
        return (e / 6) * (r / o);
      };
      n.translate = function (A, e, t) {
        t = t !== undefined ? t : 1;
        var n;
        var i = A.length;
        var r = e.x * t;
        var o = e.y * t;
        for (n = 0; n < i; n++) {
          A[n].x += r;
          A[n].y += o;
        }
        return A;
      };
      n.rotate = function (A, e, t) {
        if (e !== 0) {
          var n;
          var i;
          var r;
          var o;
          var s = Math.cos(e);
          var a = Math.sin(e);
          var B = t.x;
          var c = t.y;
          var g = A.length;
          for (o = 0; o < g; o++) {
            i = (n = A[o]).x - B;
            r = n.y - c;
            n.x = B + (i * s - r * a);
            n.y = c + (i * a + r * s);
          }
          return A;
        }
      };
      n.contains = function (A, e) {
        var t;
        var n = e.x;
        var i = e.y;
        for (var r = A.length, o = A[r - 1], s = 0; s < r; s++) {
          t = A[s];
          if ((n - o.x) * (t.y - o.y) + (i - o.y) * (o.x - t.x) > 0) {
            return false;
          }
          o = t;
        }
        return true;
      };
      n.scale = function (A, e, t, r) {
        if (e === 1 && t === 1) {
          return A;
        }
        var o;
        var s;
        r = r || n.centre(A);
        for (var a = 0; a < A.length; a++) {
          o = A[a];
          s = i.sub(o, r);
          A[a].x = r.x + s.x * e;
          A[a].y = r.y + s.y * t;
        }
        return A;
      };
      n.chamfer = function (A, e, t, n, o) {
        e = typeof e == "number" ? [e] : e || [8];
        t = t !== undefined ? t : -1;
        n = n || 2;
        o = o || 14;
        var s = [];
        for (var a = 0; a < A.length; a++) {
          var B = A[a - 1 >= 0 ? a - 1 : A.length - 1];
          var c = A[a];
          var g = A[(a + 1) % A.length];
          var E = e[a < e.length ? a : e.length - 1];
          if (E !== 0) {
            var Q = i.normalise({
              x: c.y - B.y,
              y: B.x - c.x,
            });
            var u = i.normalise({
              x: g.y - c.y,
              y: c.x - g.x,
            });
            var l = Math.sqrt(Math.pow(E, 2) * 2);
            var h = i.mult(r.clone(Q), E);
            var w = i.normalise(i.mult(i.add(Q, u), 0.5));
            var C = i.sub(c, i.mult(w, l));
            var I = t;
            if (t === -1) {
              I = Math.pow(E, 0.32) * 1.75;
            }
            if ((I = r.clamp(I, n, o)) % 2 == 1) {
              I += 1;
            }
            var M = Math.acos(i.dot(Q, u)) / I;
            for (var d = 0; d < I; d++) {
              s.push(i.add(i.rotate(h, M * d), C));
            }
          } else {
            s.push(c);
          }
        }
        return s;
      };
      n.clockwiseSort = function (A) {
        var e = n.mean(A);
        A.sort(function (A, t) {
          return i.angle(e, A) - i.angle(e, t);
        });
        return A;
      };
      n.isConvex = function (A) {
        var e;
        var t;
        var n;
        var i;
        var r = 0;
        var o = A.length;
        if (o < 3) {
          return null;
        }
        for (e = 0; e < o; e++) {
          n = (e + 2) % o;
          i = (A[(t = (e + 1) % o)].x - A[e].x) * (A[n].y - A[t].y);
          if ((i -= (A[t].y - A[e].y) * (A[n].x - A[t].x)) < 0) {
            r |= 1;
          } else if (i > 0) {
            r |= 2;
          }
          if (r === 3) {
            return false;
          }
        }
        return r !== 0 || null;
      };
      n.hull = function (A) {
        var e;
        var t;
        var n = [];
        var r = [];
        (A = A.slice(0)).sort(function (A, e) {
          var t = A.x - e.x;
          if (t !== 0) {
            return t;
          } else {
            return A.y - e.y;
          }
        });
        t = 0;
        for (; t < A.length; t += 1) {
          for (
            e = A[t];
            r.length >= 2 && i.cross3(r[r.length - 2], r[r.length - 1], e) <= 0;
          ) {
            r.pop();
          }
          r.push(e);
        }
        for (t = A.length - 1; t >= 0; t -= 1) {
          for (
            e = A[t];
            n.length >= 2 && i.cross3(n[n.length - 2], n[n.length - 1], e) <= 0;
          ) {
            n.pop();
          }
          n.push(e);
        }
        n.pop();
        r.pop();
        return n.concat(r);
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(3);
      var r = t(2);
      var o = t(7);
      var s = t(0);
      var a = t(1);
      var B = t(11);
      (function () {
        n._timeCorrection = true;
        n._inertiaScale = 4;
        n._nextCollidingGroupId = 1;
        n._nextNonCollidingGroupId = -1;
        n._nextCategory = 1;
        n._baseDelta = 1000 / 60;
        n.create = function (e) {
          var t = {
            id: s.nextId(),
            type: "body",
            label: "Body",
            parts: [],
            plugin: {},
            angle: 0,
            vertices: i.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),
            position: {
              x: 0,
              y: 0,
            },
            force: {
              x: 0,
              y: 0,
            },
            torque: 0,
            positionImpulse: {
              x: 0,
              y: 0,
            },
            constraintImpulse: {
              x: 0,
              y: 0,
              angle: 0,
            },
            totalContacts: 0,
            speed: 0,
            angularSpeed: 0,
            velocity: {
              x: 0,
              y: 0,
            },
            angularVelocity: 0,
            isSensor: false,
            isStatic: false,
            isSleeping: false,
            motion: 0,
            sleepThreshold: 60,
            density: 0.001,
            restitution: 0,
            friction: 0.1,
            frictionStatic: 0.5,
            frictionAir: 0.01,
            collisionFilter: {
              category: 1,
              mask: 4294967295,
              group: 0,
            },
            slop: 0.05,
            timeScale: 1,
            render: {
              visible: true,
              opacity: 1,
              strokeStyle: null,
              fillStyle: null,
              lineWidth: null,
              sprite: {
                xScale: 1,
                yScale: 1,
                xOffset: 0,
                yOffset: 0,
              },
            },
            events: null,
            bounds: null,
            chamfer: null,
            circleRadius: 0,
            positionPrev: null,
            anglePrev: 0,
            parent: null,
            axes: null,
            area: 0,
            mass: 0,
            inertia: 0,
            deltaTime: 1000 / 60,
            _original: null,
          };
          var n = s.extend(t, e);
          A(n, e);
          return n;
        };
        n.nextGroup = function (A) {
          if (A) {
            return n._nextNonCollidingGroupId--;
          } else {
            return n._nextCollidingGroupId++;
          }
        };
        n.nextCategory = function () {
          n._nextCategory = n._nextCategory << 1;
          return n._nextCategory;
        };
        function A(A, e) {
          e = e || {};
          n.set(A, {
            bounds: A.bounds || a.create(A.vertices),
            positionPrev: A.positionPrev || r.clone(A.position),
            anglePrev: A.anglePrev || A.angle,
            vertices: A.vertices,
            parts: A.parts || [A],
            isStatic: A.isStatic,
            isSleeping: A.isSleeping,
            parent: A.parent || A,
          });
          i.rotate(A.vertices, A.angle, A.position);
          B.rotate(A.axes, A.angle);
          a.update(A.bounds, A.vertices, A.velocity);
          n.set(A, {
            axes: e.axes || A.axes,
            area: e.area || A.area,
            mass: e.mass || A.mass,
            inertia: e.inertia || A.inertia,
          });
          var t = A.isStatic
            ? "#14151f"
            : s.choose(["#f19648", "#f5d259", "#f55a3c", "#063e7b", "#ececd1"]);
          var o = A.isStatic ? "#555" : "#ccc";
          var c = A.isStatic && A.render.fillStyle === null ? 1 : 0;
          A.render.fillStyle = A.render.fillStyle || t;
          A.render.strokeStyle = A.render.strokeStyle || o;
          A.render.lineWidth = A.render.lineWidth || c;
          A.render.sprite.xOffset +=
            -(A.bounds.min.x - A.position.x) /
            (A.bounds.max.x - A.bounds.min.x);
          A.render.sprite.yOffset +=
            -(A.bounds.min.y - A.position.y) /
            (A.bounds.max.y - A.bounds.min.y);
        }
        n.set = function (A, e, t) {
          var i;
          if (typeof e == "string") {
            i = e;
            (e = {})[i] = t;
          }
          for (i in e) {
            if (Object.prototype.hasOwnProperty.call(e, i)) {
              t = e[i];
              switch (i) {
                case "isStatic":
                  n.setStatic(A, t);
                  break;
                case "isSleeping":
                  o.set(A, t);
                  break;
                case "mass":
                  n.setMass(A, t);
                  break;
                case "density":
                  n.setDensity(A, t);
                  break;
                case "inertia":
                  n.setInertia(A, t);
                  break;
                case "vertices":
                  n.setVertices(A, t);
                  break;
                case "position":
                  n.setPosition(A, t);
                  break;
                case "angle":
                  n.setAngle(A, t);
                  break;
                case "velocity":
                  n.setVelocity(A, t);
                  break;
                case "angularVelocity":
                  n.setAngularVelocity(A, t);
                  break;
                case "speed":
                  n.setSpeed(A, t);
                  break;
                case "angularSpeed":
                  n.setAngularSpeed(A, t);
                  break;
                case "parts":
                  n.setParts(A, t);
                  break;
                case "centre":
                  n.setCentre(A, t);
                  break;
                default:
                  A[i] = t;
              }
            }
          }
        };
        n.setStatic = function (A, e) {
          for (var t = 0; t < A.parts.length; t++) {
            var n = A.parts[t];
            if (e) {
              if (!n.isStatic) {
                n._original = {
                  restitution: n.restitution,
                  friction: n.friction,
                  mass: n.mass,
                  inertia: n.inertia,
                  density: n.density,
                  inverseMass: n.inverseMass,
                  inverseInertia: n.inverseInertia,
                };
              }
              n.restitution = 0;
              n.friction = 1;
              n.mass = n.inertia = n.density = Infinity;
              n.inverseMass = n.inverseInertia = 0;
              n.positionPrev.x = n.position.x;
              n.positionPrev.y = n.position.y;
              n.anglePrev = n.angle;
              n.angularVelocity = 0;
              n.speed = 0;
              n.angularSpeed = 0;
              n.motion = 0;
            } else if (n._original) {
              n.restitution = n._original.restitution;
              n.friction = n._original.friction;
              n.mass = n._original.mass;
              n.inertia = n._original.inertia;
              n.density = n._original.density;
              n.inverseMass = n._original.inverseMass;
              n.inverseInertia = n._original.inverseInertia;
              n._original = null;
            }
            n.isStatic = e;
          }
        };
        n.setMass = function (A, e) {
          var t = A.inertia / (A.mass / 6);
          A.inertia = t * (e / 6);
          A.inverseInertia = 1 / A.inertia;
          A.mass = e;
          A.inverseMass = 1 / A.mass;
          A.density = A.mass / A.area;
        };
        n.setDensity = function (A, e) {
          n.setMass(A, e * A.area);
          A.density = e;
        };
        n.setInertia = function (A, e) {
          A.inertia = e;
          A.inverseInertia = 1 / A.inertia;
        };
        n.setVertices = function (A, e) {
          if (e[0].body === A) {
            A.vertices = e;
          } else {
            A.vertices = i.create(e, A);
          }
          A.axes = B.fromVertices(A.vertices);
          A.area = i.area(A.vertices);
          n.setMass(A, A.density * A.area);
          var t = i.centre(A.vertices);
          i.translate(A.vertices, t, -1);
          n.setInertia(A, n._inertiaScale * i.inertia(A.vertices, A.mass));
          i.translate(A.vertices, A.position);
          a.update(A.bounds, A.vertices, A.velocity);
        };
        n.setParts = function (A, e, t) {
          var r;
          e = e.slice(0);
          A.parts.length = 0;
          A.parts.push(A);
          A.parent = A;
          r = 0;
          for (; r < e.length; r++) {
            var o = e[r];
            if (o !== A) {
              o.parent = A;
              A.parts.push(o);
            }
          }
          if (A.parts.length !== 1) {
            if ((t = t === undefined || t)) {
              var s = [];
              for (r = 0; r < e.length; r++) {
                s = s.concat(e[r].vertices);
              }
              i.clockwiseSort(s);
              var a = i.hull(s);
              var B = i.centre(a);
              n.setVertices(A, a);
              i.translate(A.vertices, B);
            }
            var c = n._totalProperties(A);
            A.area = c.area;
            A.parent = A;
            A.position.x = c.centre.x;
            A.position.y = c.centre.y;
            A.positionPrev.x = c.centre.x;
            A.positionPrev.y = c.centre.y;
            n.setMass(A, c.mass);
            n.setInertia(A, c.inertia);
            n.setPosition(A, c.centre);
          }
        };
        n.setCentre = function (A, e, t) {
          if (t) {
            A.positionPrev.x += e.x;
            A.positionPrev.y += e.y;
            A.position.x += e.x;
            A.position.y += e.y;
          } else {
            A.positionPrev.x = e.x - (A.position.x - A.positionPrev.x);
            A.positionPrev.y = e.y - (A.position.y - A.positionPrev.y);
            A.position.x = e.x;
            A.position.y = e.y;
          }
        };
        n.setPosition = function (A, e, t) {
          var n = r.sub(e, A.position);
          if (t) {
            A.positionPrev.x = A.position.x;
            A.positionPrev.y = A.position.y;
            A.velocity.x = n.x;
            A.velocity.y = n.y;
            A.speed = r.magnitude(n);
          } else {
            A.positionPrev.x += n.x;
            A.positionPrev.y += n.y;
          }
          for (var o = 0; o < A.parts.length; o++) {
            var s = A.parts[o];
            s.position.x += n.x;
            s.position.y += n.y;
            i.translate(s.vertices, n);
            a.update(s.bounds, s.vertices, A.velocity);
          }
        };
        n.setAngle = function (A, e, t) {
          var n = e - A.angle;
          if (t) {
            A.anglePrev = A.angle;
            A.angularVelocity = n;
            A.angularSpeed = Math.abs(n);
          } else {
            A.anglePrev += n;
          }
          for (var o = 0; o < A.parts.length; o++) {
            var s = A.parts[o];
            s.angle += n;
            i.rotate(s.vertices, n, A.position);
            B.rotate(s.axes, n);
            a.update(s.bounds, s.vertices, A.velocity);
            if (o > 0) {
              r.rotateAbout(s.position, n, A.position, s.position);
            }
          }
        };
        n.setVelocity = function (A, e) {
          var t = A.deltaTime / n._baseDelta;
          A.positionPrev.x = A.position.x - e.x * t;
          A.positionPrev.y = A.position.y - e.y * t;
          A.velocity.x = (A.position.x - A.positionPrev.x) / t;
          A.velocity.y = (A.position.y - A.positionPrev.y) / t;
          A.speed = r.magnitude(A.velocity);
        };
        n.getVelocity = function (A) {
          var e = n._baseDelta / A.deltaTime;
          return {
            x: (A.position.x - A.positionPrev.x) * e,
            y: (A.position.y - A.positionPrev.y) * e,
          };
        };
        n.getSpeed = function (A) {
          return r.magnitude(n.getVelocity(A));
        };
        n.setSpeed = function (A, e) {
          n.setVelocity(A, r.mult(r.normalise(n.getVelocity(A)), e));
        };
        n.setAngularVelocity = function (A, e) {
          var t = A.deltaTime / n._baseDelta;
          A.anglePrev = A.angle - e * t;
          A.angularVelocity = (A.angle - A.anglePrev) / t;
          A.angularSpeed = Math.abs(A.angularVelocity);
        };
        n.getAngularVelocity = function (A) {
          return ((A.angle - A.anglePrev) * n._baseDelta) / A.deltaTime;
        };
        n.getAngularSpeed = function (A) {
          return Math.abs(n.getAngularVelocity(A));
        };
        n.setAngularSpeed = function (A, e) {
          n.setAngularVelocity(A, s.sign(n.getAngularVelocity(A)) * e);
        };
        n.translate = function (A, e, t) {
          n.setPosition(A, r.add(A.position, e), t);
        };
        n.rotate = function (A, e, t, i) {
          if (t) {
            var r = Math.cos(e);
            var o = Math.sin(e);
            var s = A.position.x - t.x;
            var a = A.position.y - t.y;
            n.setPosition(
              A,
              {
                x: t.x + (s * r - a * o),
                y: t.y + (s * o + a * r),
              },
              i,
            );
            n.setAngle(A, A.angle + e, i);
          } else {
            n.setAngle(A, A.angle + e, i);
          }
        };
        n.scale = function (A, e, t, r) {
          var o = 0;
          var s = 0;
          r = r || A.position;
          for (var c = 0; c < A.parts.length; c++) {
            var g = A.parts[c];
            i.scale(g.vertices, e, t, r);
            g.axes = B.fromVertices(g.vertices);
            g.area = i.area(g.vertices);
            n.setMass(g, A.density * g.area);
            i.translate(g.vertices, {
              x: -g.position.x,
              y: -g.position.y,
            });
            n.setInertia(g, n._inertiaScale * i.inertia(g.vertices, g.mass));
            i.translate(g.vertices, {
              x: g.position.x,
              y: g.position.y,
            });
            if (c > 0) {
              o += g.area;
              s += g.inertia;
            }
            g.position.x = r.x + (g.position.x - r.x) * e;
            g.position.y = r.y + (g.position.y - r.y) * t;
            a.update(g.bounds, g.vertices, A.velocity);
          }
          if (A.parts.length > 1) {
            A.area = o;
            if (!A.isStatic) {
              n.setMass(A, A.density * o);
              n.setInertia(A, s);
            }
          }
          if (A.circleRadius) {
            if (e === t) {
              A.circleRadius *= e;
            } else {
              A.circleRadius = null;
            }
          }
        };
        n.update = function (A, e) {
          var t = (e = (e !== undefined ? e : 1000 / 60) * A.timeScale) * e;
          var o = n._timeCorrection ? e / (A.deltaTime || e) : 1;
          var c = 1 - A.frictionAir * (e / s._baseDelta);
          var g = (A.position.x - A.positionPrev.x) * o;
          var E = (A.position.y - A.positionPrev.y) * o;
          A.velocity.x = g * c + (A.force.x / A.mass) * t;
          A.velocity.y = E * c + (A.force.y / A.mass) * t;
          A.positionPrev.x = A.position.x;
          A.positionPrev.y = A.position.y;
          A.position.x += A.velocity.x;
          A.position.y += A.velocity.y;
          A.deltaTime = e;
          A.angularVelocity =
            (A.angle - A.anglePrev) * c * o + (A.torque / A.inertia) * t;
          A.anglePrev = A.angle;
          A.angle += A.angularVelocity;
          for (var Q = 0; Q < A.parts.length; Q++) {
            var u = A.parts[Q];
            i.translate(u.vertices, A.velocity);
            if (Q > 0) {
              u.position.x += A.velocity.x;
              u.position.y += A.velocity.y;
            }
            if (A.angularVelocity !== 0) {
              i.rotate(u.vertices, A.angularVelocity, A.position);
              B.rotate(u.axes, A.angularVelocity);
              if (Q > 0) {
                r.rotateAbout(
                  u.position,
                  A.angularVelocity,
                  A.position,
                  u.position,
                );
              }
            }
            a.update(u.bounds, u.vertices, A.velocity);
          }
        };
        n.updateVelocities = function (A) {
          var e = n._baseDelta / A.deltaTime;
          var t = A.velocity;
          t.x = (A.position.x - A.positionPrev.x) * e;
          t.y = (A.position.y - A.positionPrev.y) * e;
          A.speed = Math.sqrt(t.x * t.x + t.y * t.y);
          A.angularVelocity = (A.angle - A.anglePrev) * e;
          A.angularSpeed = Math.abs(A.angularVelocity);
        };
        n.applyForce = function (A, e, t) {
          var n = e.x - A.position.x;
          var i = e.y - A.position.y;
          A.force.x += t.x;
          A.force.y += t.y;
          A.torque += n * t.y - i * t.x;
        };
        n._totalProperties = function (A) {
          var e = {
            mass: 0,
            area: 0,
            inertia: 0,
            centre: {
              x: 0,
              y: 0,
            },
          };
          for (var t = A.parts.length === 1 ? 0 : 1; t < A.parts.length; t++) {
            var n = A.parts[t];
            var i = n.mass !== Infinity ? n.mass : 1;
            e.mass += i;
            e.area += n.area;
            e.inertia += n.inertia;
            e.centre = r.add(e.centre, r.mult(n.position, i));
          }
          e.centre = r.div(e.centre, e.mass);
          return e;
        };
      })();
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(0);
      n.on = function (A, e, t) {
        var n;
        for (var i = e.split(" "), r = 0; r < i.length; r++) {
          n = i[r];
          A.events = A.events || {};
          A.events[n] = A.events[n] || [];
          A.events[n].push(t);
        }
        return t;
      };
      n.off = function (A, e, t) {
        if (e) {
          if (typeof e == "function") {
            t = e;
            e = i.keys(A.events).join(" ");
          }
          for (var n = e.split(" "), r = 0; r < n.length; r++) {
            var o = A.events[n[r]];
            var s = [];
            if (t && o) {
              for (var a = 0; a < o.length; a++) {
                if (o[a] !== t) {
                  s.push(o[a]);
                }
              }
            }
            A.events[n[r]] = s;
          }
        } else {
          A.events = {};
        }
      };
      n.trigger = function (A, e, t) {
        var n;
        var r;
        var o;
        var s;
        var a = A.events;
        if (a && i.keys(a).length > 0) {
          t ||= {};
          n = e.split(" ");
          for (var B = 0; B < n.length; B++) {
            if ((o = a[(r = n[B])])) {
              (s = i.clone(t, false)).name = r;
              s.source = A;
              for (var c = 0; c < o.length; c++) {
                o[c].apply(A, [s]);
              }
            }
          }
        }
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(5);
      var r = t(0);
      var o = t(1);
      var s = t(4);
      n.create = function (A) {
        return r.extend(
          {
            id: r.nextId(),
            type: "composite",
            parent: null,
            isModified: false,
            bodies: [],
            constraints: [],
            composites: [],
            label: "Composite",
            plugin: {},
            cache: {
              allBodies: null,
              allConstraints: null,
              allComposites: null,
            },
          },
          A,
        );
      };
      n.setModified = function (A, e, t, i) {
        A.isModified = e;
        if (e && A.cache) {
          A.cache.allBodies = null;
          A.cache.allConstraints = null;
          A.cache.allComposites = null;
        }
        if (t && A.parent) {
          n.setModified(A.parent, e, t, i);
        }
        if (i) {
          for (var r = 0; r < A.composites.length; r++) {
            var o = A.composites[r];
            n.setModified(o, e, t, i);
          }
        }
      };
      n.add = function (A, e) {
        var t = [].concat(e);
        i.trigger(A, "beforeAdd", {
          object: e,
        });
        for (var o = 0; o < t.length; o++) {
          var s = t[o];
          switch (s.type) {
            case "body":
              if (s.parent !== s) {
                r.warn(
                  "Composite.add: skipped adding a compound body part (you must add its parent instead)",
                );
                break;
              }
              n.addBody(A, s);
              break;
            case "constraint":
              n.addConstraint(A, s);
              break;
            case "composite":
              n.addComposite(A, s);
              break;
            case "mouseConstraint":
              n.addConstraint(A, s.constraint);
          }
        }
        i.trigger(A, "afterAdd", {
          object: e,
        });
        return A;
      };
      n.remove = function (A, e, t) {
        var r = [].concat(e);
        i.trigger(A, "beforeRemove", {
          object: e,
        });
        for (var o = 0; o < r.length; o++) {
          var s = r[o];
          switch (s.type) {
            case "body":
              n.removeBody(A, s, t);
              break;
            case "constraint":
              n.removeConstraint(A, s, t);
              break;
            case "composite":
              n.removeComposite(A, s, t);
              break;
            case "mouseConstraint":
              n.removeConstraint(A, s.constraint);
          }
        }
        i.trigger(A, "afterRemove", {
          object: e,
        });
        return A;
      };
      n.addComposite = function (A, e) {
        A.composites.push(e);
        e.parent = A;
        n.setModified(A, true, true, false);
        return A;
      };
      n.removeComposite = function (A, e, t) {
        var i = r.indexOf(A.composites, e);
        if (i !== -1) {
          var o = n.allBodies(e);
          n.removeCompositeAt(A, i);
          for (var s = 0; s < o.length; s++) {
            o[s].sleepCounter = 0;
          }
        }
        if (t) {
          for (s = 0; s < A.composites.length; s++) {
            n.removeComposite(A.composites[s], e, true);
          }
        }
        return A;
      };
      n.removeCompositeAt = function (A, e) {
        A.composites.splice(e, 1);
        n.setModified(A, true, true, false);
        return A;
      };
      n.addBody = function (A, e) {
        A.bodies.push(e);
        n.setModified(A, true, true, false);
        return A;
      };
      n.removeBody = function (A, e, t) {
        var i = r.indexOf(A.bodies, e);
        if (i !== -1) {
          n.removeBodyAt(A, i);
          e.sleepCounter = 0;
        }
        if (t) {
          for (var o = 0; o < A.composites.length; o++) {
            n.removeBody(A.composites[o], e, true);
          }
        }
        return A;
      };
      n.removeBodyAt = function (A, e) {
        A.bodies.splice(e, 1);
        n.setModified(A, true, true, false);
        return A;
      };
      n.addConstraint = function (A, e) {
        A.constraints.push(e);
        n.setModified(A, true, true, false);
        return A;
      };
      n.removeConstraint = function (A, e, t) {
        var i = r.indexOf(A.constraints, e);
        if (i !== -1) {
          n.removeConstraintAt(A, i);
        }
        if (t) {
          for (var o = 0; o < A.composites.length; o++) {
            n.removeConstraint(A.composites[o], e, true);
          }
        }
        return A;
      };
      n.removeConstraintAt = function (A, e) {
        A.constraints.splice(e, 1);
        n.setModified(A, true, true, false);
        return A;
      };
      n.clear = function (A, e, t) {
        if (t) {
          for (var i = 0; i < A.composites.length; i++) {
            n.clear(A.composites[i], e, true);
          }
        }
        if (e) {
          A.bodies = A.bodies.filter(function (A) {
            return A.isStatic;
          });
        } else {
          A.bodies.length = 0;
        }
        A.constraints.length = 0;
        A.composites.length = 0;
        n.setModified(A, true, true, false);
        return A;
      };
      n.allBodies = function (A) {
        if (A.cache && A.cache.allBodies) {
          return A.cache.allBodies;
        }
        var e = [].concat(A.bodies);
        for (var t = 0; t < A.composites.length; t++) {
          e = e.concat(n.allBodies(A.composites[t]));
        }
        if (A.cache) {
          A.cache.allBodies = e;
        }
        return e;
      };
      n.allConstraints = function (A) {
        if (A.cache && A.cache.allConstraints) {
          return A.cache.allConstraints;
        }
        var e = [].concat(A.constraints);
        for (var t = 0; t < A.composites.length; t++) {
          e = e.concat(n.allConstraints(A.composites[t]));
        }
        if (A.cache) {
          A.cache.allConstraints = e;
        }
        return e;
      };
      n.allComposites = function (A) {
        if (A.cache && A.cache.allComposites) {
          return A.cache.allComposites;
        }
        var e = [].concat(A.composites);
        for (var t = 0; t < A.composites.length; t++) {
          e = e.concat(n.allComposites(A.composites[t]));
        }
        if (A.cache) {
          A.cache.allComposites = e;
        }
        return e;
      };
      n.get = function (A, e, t) {
        var i;
        var r;
        switch (t) {
          case "body":
            i = n.allBodies(A);
            break;
          case "constraint":
            i = n.allConstraints(A);
            break;
          case "composite":
            i = n.allComposites(A).concat(A);
        }
        if (i) {
          if (
            (r = i.filter(function (A) {
              return A.id.toString() === e.toString();
            })).length === 0
          ) {
            return null;
          } else {
            return r[0];
          }
        } else {
          return null;
        }
      };
      n.move = function (A, e, t) {
        n.remove(A, e);
        n.add(t, e);
        return A;
      };
      n.rebase = function (A) {
        for (
          var e = n
              .allBodies(A)
              .concat(n.allConstraints(A))
              .concat(n.allComposites(A)),
            t = 0;
          t < e.length;
          t++
        ) {
          e[t].id = r.nextId();
        }
        return A;
      };
      n.translate = function (A, e, t) {
        for (var i = t ? n.allBodies(A) : A.bodies, r = 0; r < i.length; r++) {
          s.translate(i[r], e);
        }
        return A;
      };
      n.rotate = function (A, e, t, i) {
        var r = Math.cos(e);
        var o = Math.sin(e);
        for (var a = i ? n.allBodies(A) : A.bodies, B = 0; B < a.length; B++) {
          var c = a[B];
          var g = c.position.x - t.x;
          var E = c.position.y - t.y;
          s.setPosition(c, {
            x: t.x + (g * r - E * o),
            y: t.y + (g * o + E * r),
          });
          s.rotate(c, e);
        }
        return A;
      };
      n.scale = function (A, e, t, i, r) {
        for (var o = r ? n.allBodies(A) : A.bodies, a = 0; a < o.length; a++) {
          var B = o[a];
          var c = B.position.x - i.x;
          var g = B.position.y - i.y;
          s.setPosition(B, {
            x: i.x + c * e,
            y: i.y + g * t,
          });
          s.scale(B, e, t);
        }
        return A;
      };
      n.bounds = function (A) {
        for (var e = n.allBodies(A), t = [], i = 0; i < e.length; i += 1) {
          var r = e[i];
          t.push(r.bounds.min, r.bounds.max);
        }
        return o.create(t);
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(4);
      var r = t(5);
      var o = t(0);
      n._motionWakeThreshold = 0.18;
      n._motionSleepThreshold = 0.08;
      n._minBias = 0.9;
      n.update = function (A, e) {
        var t = e / o._baseDelta;
        var r = n._motionSleepThreshold;
        for (var s = 0; s < A.length; s++) {
          var a = A[s];
          var B = i.getSpeed(a);
          var c = i.getAngularSpeed(a);
          var g = B * B + c * c;
          if (a.force.x === 0 && a.force.y === 0) {
            var E = Math.min(a.motion, g);
            var Q = Math.max(a.motion, g);
            a.motion = n._minBias * E + (1 - n._minBias) * Q;
            if (a.sleepThreshold > 0 && a.motion < r) {
              a.sleepCounter += 1;
              if (a.sleepCounter >= a.sleepThreshold / t) {
                n.set(a, true);
              }
            } else if (a.sleepCounter > 0) {
              a.sleepCounter -= 1;
            }
          } else {
            n.set(a, false);
          }
        }
      };
      n.afterCollisions = function (A) {
        var e = n._motionSleepThreshold;
        for (var t = 0; t < A.length; t++) {
          var i = A[t];
          if (i.isActive) {
            var r = i.collision;
            var o = r.bodyA.parent;
            var s = r.bodyB.parent;
            if (
              (!o.isSleeping || !s.isSleeping) &&
              !o.isStatic &&
              !s.isStatic &&
              (o.isSleeping || s.isSleeping)
            ) {
              var a = o.isSleeping && !o.isStatic ? o : s;
              var B = a === o ? s : o;
              if (!a.isStatic && B.motion > e) {
                n.set(a, false);
              }
            }
          }
        }
      };
      n.set = function (A, e) {
        var t = A.isSleeping;
        if (e) {
          A.isSleeping = true;
          A.sleepCounter = A.sleepThreshold;
          A.positionImpulse.x = 0;
          A.positionImpulse.y = 0;
          A.positionPrev.x = A.position.x;
          A.positionPrev.y = A.position.y;
          A.anglePrev = A.angle;
          A.speed = 0;
          A.angularSpeed = 0;
          A.motion = 0;
          if (!t) {
            r.trigger(A, "sleepStart");
          }
        } else {
          A.isSleeping = false;
          A.sleepCounter = 0;
          if (t) {
            r.trigger(A, "sleepEnd");
          }
        }
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i;
      var r;
      var o;
      var s = t(3);
      var a = t(9);
      i = [];
      r = {
        overlap: 0,
        axis: null,
      };
      o = {
        overlap: 0,
        axis: null,
      };
      n.create = function (A, e) {
        return {
          pair: null,
          collided: false,
          bodyA: A,
          bodyB: e,
          parentA: A.parent,
          parentB: e.parent,
          depth: 0,
          normal: {
            x: 0,
            y: 0,
          },
          tangent: {
            x: 0,
            y: 0,
          },
          penetration: {
            x: 0,
            y: 0,
          },
          supports: [null, null],
          supportCount: 0,
        };
      };
      n.collides = function (A, e, t) {
        n._overlapAxes(r, A.vertices, e.vertices, A.axes);
        if (r.overlap <= 0) {
          return null;
        }
        n._overlapAxes(o, e.vertices, A.vertices, e.axes);
        if (o.overlap <= 0) {
          return null;
        }
        var i;
        var B;
        var c = t && t.table[a.id(A, e)];
        if (c) {
          i = c.collision;
        } else {
          (i = n.create(A, e)).collided = true;
          i.bodyA = A.id < e.id ? A : e;
          i.bodyB = A.id < e.id ? e : A;
          i.parentA = i.bodyA.parent;
          i.parentB = i.bodyB.parent;
        }
        A = i.bodyA;
        e = i.bodyB;
        B = r.overlap < o.overlap ? r : o;
        var g = i.normal;
        var E = i.tangent;
        var Q = i.penetration;
        var u = i.supports;
        var l = B.overlap;
        var h = B.axis;
        var w = h.x;
        var C = h.y;
        if (
          w * (e.position.x - A.position.x) +
            C * (e.position.y - A.position.y) >=
          0
        ) {
          w = -w;
          C = -C;
        }
        g.x = w;
        g.y = C;
        E.x = -C;
        E.y = w;
        Q.x = w * l;
        Q.y = C * l;
        i.depth = l;
        var I = n._findSupports(A, e, g, 1);
        var M = 0;
        if (s.contains(A.vertices, I[0])) {
          u[M++] = I[0];
        }
        if (s.contains(A.vertices, I[1])) {
          u[M++] = I[1];
        }
        if (M < 2) {
          var d = n._findSupports(e, A, g, -1);
          if (s.contains(e.vertices, d[0])) {
            u[M++] = d[0];
          }
          if (M < 2 && s.contains(e.vertices, d[1])) {
            u[M++] = d[1];
          }
        }
        if (M === 0) {
          u[M++] = I[0];
        }
        i.supportCount = M;
        return i;
      };
      n._overlapAxes = function (A, e, t, n) {
        var i;
        var r;
        var o;
        var s;
        var a;
        var B;
        var c = e.length;
        var g = t.length;
        var E = e[0].x;
        var Q = e[0].y;
        var u = t[0].x;
        var l = t[0].y;
        var h = n.length;
        var w = Number.MAX_VALUE;
        var C = 0;
        for (a = 0; a < h; a++) {
          var I = n[a];
          var M = I.x;
          var d = I.y;
          var p = E * M + Q * d;
          var m = u * M + l * d;
          var f = p;
          var F = m;
          for (B = 1; B < c; B += 1) {
            if ((s = e[B].x * M + e[B].y * d) > f) {
              f = s;
            } else if (s < p) {
              p = s;
            }
          }
          for (B = 1; B < g; B += 1) {
            if ((s = t[B].x * M + t[B].y * d) > F) {
              F = s;
            } else if (s < m) {
              m = s;
            }
          }
          if (
            (i = (r = f - m) < (o = F - p) ? r : o) < w &&
            ((w = i), (C = a), i <= 0)
          ) {
            break;
          }
        }
        A.axis = n[C];
        A.overlap = w;
      };
      n._findSupports = function (A, e, t, n) {
        var r;
        var o;
        var s;
        var a = e.vertices;
        var B = a.length;
        var c = A.position.x;
        var g = A.position.y;
        var E = t.x * n;
        var Q = t.y * n;
        var u = a[0];
        var l = u;
        var h = E * (c - l.x) + Q * (g - l.y);
        for (s = 1; s < B; s += 1) {
          if ((o = E * (c - (l = a[s]).x) + Q * (g - l.y)) < h) {
            h = o;
            u = l;
          }
        }
        h = E * (c - (r = a[(B + u.index - 1) % B]).x) + Q * (g - r.y);
        if (E * (c - (l = a[(u.index + 1) % B]).x) + Q * (g - l.y) < h) {
          i[0] = u;
          i[1] = l;
          return i;
        } else {
          i[0] = u;
          i[1] = r;
          return i;
        }
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(16);
      n.create = function (A, e) {
        var t = A.bodyA;
        var r = A.bodyB;
        var o = {
          id: n.id(t, r),
          bodyA: t,
          bodyB: r,
          collision: A,
          contacts: [i.create(), i.create()],
          contactCount: 0,
          separation: 0,
          isActive: true,
          isSensor: t.isSensor || r.isSensor,
          timeCreated: e,
          timeUpdated: e,
          inverseMass: 0,
          friction: 0,
          frictionStatic: 0,
          restitution: 0,
          slop: 0,
        };
        n.update(o, A, e);
        return o;
      };
      n.update = function (A, e, t) {
        var n = e.supports;
        var i = e.supportCount;
        var r = A.contacts;
        var o = e.parentA;
        var s = e.parentB;
        A.isActive = true;
        A.timeUpdated = t;
        A.collision = e;
        A.separation = e.depth;
        A.inverseMass = o.inverseMass + s.inverseMass;
        A.friction = o.friction < s.friction ? o.friction : s.friction;
        A.frictionStatic =
          o.frictionStatic > s.frictionStatic
            ? o.frictionStatic
            : s.frictionStatic;
        A.restitution =
          o.restitution > s.restitution ? o.restitution : s.restitution;
        A.slop = o.slop > s.slop ? o.slop : s.slop;
        A.contactCount = i;
        e.pair = A;
        var a = n[0];
        var B = r[0];
        var c = n[1];
        var g = r[1];
        if (g.vertex === a || B.vertex === c) {
          r[1] = B;
          r[0] = B = g;
          g = r[1];
        }
        B.vertex = a;
        g.vertex = c;
      };
      n.setActive = function (A, e, t) {
        if (e) {
          A.isActive = true;
          A.timeUpdated = t;
        } else {
          A.isActive = false;
          A.contactCount = 0;
        }
      };
      n.id = function (A, e) {
        if (A.id < e.id) {
          return A.id.toString(36) + ":" + e.id.toString(36);
        } else {
          return e.id.toString(36) + ":" + A.id.toString(36);
        }
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(3);
      var r = t(2);
      var o = t(7);
      var s = t(1);
      var a = t(11);
      var B = t(0);
      n._warming = 0.4;
      n._torqueDampen = 1;
      n._minLength = 0.000001;
      n.create = function (A) {
        var e = A;
        if (e.bodyA && !e.pointA) {
          e.pointA = {
            x: 0,
            y: 0,
          };
        }
        if (e.bodyB && !e.pointB) {
          e.pointB = {
            x: 0,
            y: 0,
          };
        }
        var t = e.bodyA ? r.add(e.bodyA.position, e.pointA) : e.pointA;
        var n = e.bodyB ? r.add(e.bodyB.position, e.pointB) : e.pointB;
        var i = r.magnitude(r.sub(t, n));
        e.length = e.length !== undefined ? e.length : i;
        e.id = e.id || B.nextId();
        e.label = e.label || "Constraint";
        e.type = "constraint";
        e.stiffness = e.stiffness || (e.length > 0 ? 1 : 0.7);
        e.damping = e.damping || 0;
        e.angularStiffness = e.angularStiffness || 0;
        e.angleA = e.bodyA ? e.bodyA.angle : e.angleA;
        e.angleB = e.bodyB ? e.bodyB.angle : e.angleB;
        e.plugin = {};
        var o = {
          visible: true,
          lineWidth: 2,
          strokeStyle: "#ffffff",
          type: "line",
          anchors: true,
        };
        if (e.length === 0 && e.stiffness > 0.1) {
          o.type = "pin";
          o.anchors = false;
        } else if (e.stiffness < 0.9) {
          o.type = "spring";
        }
        e.render = B.extend(o, e.render);
        return e;
      };
      n.preSolveAll = function (A) {
        for (var e = 0; e < A.length; e += 1) {
          var t = A[e];
          var n = t.constraintImpulse;
          if (!t.isStatic && (n.x !== 0 || n.y !== 0 || n.angle !== 0)) {
            t.position.x += n.x;
            t.position.y += n.y;
            t.angle += n.angle;
          }
        }
      };
      n.solveAll = function (A, e) {
        var t = B.clamp(e / B._baseDelta, 0, 1);
        for (var i = 0; i < A.length; i += 1) {
          var r = A[i];
          var o = !r.bodyA || (r.bodyA && r.bodyA.isStatic);
          var s = !r.bodyB || (r.bodyB && r.bodyB.isStatic);
          if (o || s) {
            n.solve(A[i], t);
          }
        }
        for (i = 0; i < A.length; i += 1) {
          o = !(r = A[i]).bodyA || (r.bodyA && r.bodyA.isStatic);
          s = !r.bodyB || (r.bodyB && r.bodyB.isStatic);
          if (!o && !s) {
            n.solve(A[i], t);
          }
        }
      };
      n.solve = function (A, e) {
        var t = A.bodyA;
        var i = A.bodyB;
        var o = A.pointA;
        var s = A.pointB;
        if (t || i) {
          if (t && !t.isStatic) {
            r.rotate(o, t.angle - A.angleA, o);
            A.angleA = t.angle;
          }
          if (i && !i.isStatic) {
            r.rotate(s, i.angle - A.angleB, s);
            A.angleB = i.angle;
          }
          var a = o;
          var B = s;
          if (t) {
            a = r.add(t.position, o);
          }
          if (i) {
            B = r.add(i.position, s);
          }
          if (a && B) {
            var c = r.sub(a, B);
            var g = r.magnitude(c);
            if (g < n._minLength) {
              g = n._minLength;
            }
            var E;
            var Q;
            var u;
            var l;
            var h;
            var w = (g - A.length) / g;
            var C =
              A.stiffness >= 1 || A.length === 0
                ? A.stiffness * e
                : A.stiffness * e * e;
            var I = A.damping * e;
            var M = r.mult(c, w * C);
            var d = (t ? t.inverseMass : 0) + (i ? i.inverseMass : 0);
            var p =
              d + ((t ? t.inverseInertia : 0) + (i ? i.inverseInertia : 0));
            if (I > 0) {
              var m = r.create();
              u = r.div(c, g);
              h = r.sub(
                (i && r.sub(i.position, i.positionPrev)) || m,
                (t && r.sub(t.position, t.positionPrev)) || m,
              );
              l = r.dot(u, h);
            }
            if (t && !t.isStatic) {
              Q = t.inverseMass / d;
              t.constraintImpulse.x -= M.x * Q;
              t.constraintImpulse.y -= M.y * Q;
              t.position.x -= M.x * Q;
              t.position.y -= M.y * Q;
              if (I > 0) {
                t.positionPrev.x -= I * u.x * l * Q;
                t.positionPrev.y -= I * u.y * l * Q;
              }
              E =
                (r.cross(o, M) / p) *
                n._torqueDampen *
                t.inverseInertia *
                (1 - A.angularStiffness);
              t.constraintImpulse.angle -= E;
              t.angle -= E;
            }
            if (i && !i.isStatic) {
              Q = i.inverseMass / d;
              i.constraintImpulse.x += M.x * Q;
              i.constraintImpulse.y += M.y * Q;
              i.position.x += M.x * Q;
              i.position.y += M.y * Q;
              if (I > 0) {
                i.positionPrev.x += I * u.x * l * Q;
                i.positionPrev.y += I * u.y * l * Q;
              }
              E =
                (r.cross(s, M) / p) *
                n._torqueDampen *
                i.inverseInertia *
                (1 - A.angularStiffness);
              i.constraintImpulse.angle += E;
              i.angle += E;
            }
          }
        }
      };
      n.postSolveAll = function (A) {
        for (var e = 0; e < A.length; e++) {
          var t = A[e];
          var B = t.constraintImpulse;
          if (!t.isStatic && (B.x !== 0 || B.y !== 0 || B.angle !== 0)) {
            o.set(t, false);
            for (var c = 0; c < t.parts.length; c++) {
              var g = t.parts[c];
              i.translate(g.vertices, B);
              if (c > 0) {
                g.position.x += B.x;
                g.position.y += B.y;
              }
              if (B.angle !== 0) {
                i.rotate(g.vertices, B.angle, t.position);
                a.rotate(g.axes, B.angle);
                if (c > 0) {
                  r.rotateAbout(g.position, B.angle, t.position, g.position);
                }
              }
              s.update(g.bounds, g.vertices, t.velocity);
            }
            B.angle *= n._warming;
            B.x *= n._warming;
            B.y *= n._warming;
          }
        }
      };
      n.pointAWorld = function (A) {
        return {
          x: (A.bodyA ? A.bodyA.position.x : 0) + (A.pointA ? A.pointA.x : 0),
          y: (A.bodyA ? A.bodyA.position.y : 0) + (A.pointA ? A.pointA.y : 0),
        };
      };
      n.pointBWorld = function (A) {
        return {
          x: (A.bodyB ? A.bodyB.position.x : 0) + (A.pointB ? A.pointB.x : 0),
          y: (A.bodyB ? A.bodyB.position.y : 0) + (A.pointB ? A.pointB.y : 0),
        };
      };
      n.currentLength = function (A) {
        var e =
          (A.bodyA ? A.bodyA.position.x : 0) + (A.pointA ? A.pointA.x : 0);
        var t =
          (A.bodyA ? A.bodyA.position.y : 0) + (A.pointA ? A.pointA.y : 0);
        var n =
          e -
          ((A.bodyB ? A.bodyB.position.x : 0) + (A.pointB ? A.pointB.x : 0));
        var i =
          t -
          ((A.bodyB ? A.bodyB.position.y : 0) + (A.pointB ? A.pointB.y : 0));
        return Math.sqrt(n * n + i * i);
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(2);
      var r = t(0);
      n.fromVertices = function (A) {
        var e = {};
        for (var t = 0; t < A.length; t++) {
          var n = (t + 1) % A.length;
          var o = i.normalise({
            x: A[n].y - A[t].y,
            y: A[t].x - A[n].x,
          });
          var s = o.y === 0 ? Infinity : o.x / o.y;
          e[(s = s.toFixed(3).toString())] = o;
        }
        return r.values(e);
      };
      n.rotate = function (A, e) {
        if (e !== 0) {
          var t = Math.cos(e);
          var n = Math.sin(e);
          for (var i = 0; i < A.length; i++) {
            var r;
            var o = A[i];
            r = o.x * t - o.y * n;
            o.y = o.x * n + o.y * t;
            o.x = r;
          }
        }
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(3);
      var r = t(0);
      var o = t(4);
      var s = t(1);
      var a = t(2);
      n.rectangle = function (A, e, t, n, s) {
        s = s || {};
        var a = {
          label: "Rectangle Body",
          position: {
            x: A,
            y: e,
          },
          vertices: i.fromPath(
            "L 0 0 L " + t + " 0 L " + t + " " + n + " L 0 " + n,
          ),
        };
        if (s.chamfer) {
          var B = s.chamfer;
          a.vertices = i.chamfer(
            a.vertices,
            B.radius,
            B.quality,
            B.qualityMin,
            B.qualityMax,
          );
          delete s.chamfer;
        }
        return o.create(r.extend({}, a, s));
      };
      n.trapezoid = function (A, e, t, n, s, a) {
        a = a || {};
        if (s >= 1) {
          r.warn("Bodies.trapezoid: slope parameter must be < 1.");
        }
        var B;
        var c = t * (s *= 0.5);
        var g = c + (1 - s * 2) * t;
        var E = g + c;
        B =
          s < 0.5
            ? "L 0 0 L " +
              c +
              " " +
              -n +
              " L " +
              g +
              " " +
              -n +
              " L " +
              E +
              " 0"
            : "L 0 0 L " + g + " " + -n + " L " + E + " 0";
        var Q = {
          label: "Trapezoid Body",
          position: {
            x: A,
            y: e,
          },
          vertices: i.fromPath(B),
        };
        if (a.chamfer) {
          var u = a.chamfer;
          Q.vertices = i.chamfer(
            Q.vertices,
            u.radius,
            u.quality,
            u.qualityMin,
            u.qualityMax,
          );
          delete a.chamfer;
        }
        return o.create(r.extend({}, Q, a));
      };
      n.circle = function (A, e, t, i, o) {
        i = i || {};
        var s = {
          label: "Circle Body",
          circleRadius: t,
        };
        o = o || 25;
        var a = Math.ceil(Math.max(10, Math.min(o, t)));
        if (a % 2 == 1) {
          a += 1;
        }
        return n.polygon(A, e, a, t, r.extend({}, s, i));
      };
      n.polygon = function (A, e, t, s, a) {
        a = a || {};
        if (t < 3) {
          return n.circle(A, e, s, a);
        }
        var B = (Math.PI * 2) / t;
        var c = "";
        var g = B * 0.5;
        for (var E = 0; E < t; E += 1) {
          var Q = g + E * B;
          var u = Math.cos(Q) * s;
          var l = Math.sin(Q) * s;
          c += "L " + u.toFixed(3) + " " + l.toFixed(3) + " ";
        }
        var h = {
          label: "Polygon Body",
          position: {
            x: A,
            y: e,
          },
          vertices: i.fromPath(c),
        };
        if (a.chamfer) {
          var w = a.chamfer;
          h.vertices = i.chamfer(
            h.vertices,
            w.radius,
            w.quality,
            w.qualityMin,
            w.qualityMax,
          );
          delete a.chamfer;
        }
        return o.create(r.extend({}, h, a));
      };
      n.fromVertices = function (A, e, t, n, B, c, g, E) {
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
        var m = r.getDecomp();
        Q = Boolean(m && m.quickDecomp);
        n = n || {};
        l = [];
        B = B !== undefined && B;
        c = c !== undefined ? c : 0.01;
        g = g !== undefined ? g : 10;
        E = E !== undefined ? E : 0.01;
        if (!r.isArray(t[0])) {
          t = [t];
        }
        d = 0;
        for (; d < t.length; d += 1) {
          w = t[d];
          if (!(h = i.isConvex(w)) && !Q) {
            r.warnOnce(
              "Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices.",
            );
          }
          if (h || !Q) {
            w = h ? i.clockwiseSort(w) : i.hull(w);
            l.push({
              position: {
                x: A,
                y: e,
              },
              vertices: w,
            });
          } else {
            var f = w.map(function (A) {
              return [A.x, A.y];
            });
            m.makeCCW(f);
            if (c !== false) {
              m.removeCollinearPoints(f, c);
            }
            if (E !== false && m.removeDuplicatePoints) {
              m.removeDuplicatePoints(f, E);
            }
            var F = m.quickDecomp(f);
            for (C = 0; C < F.length; C++) {
              var D = F[C].map(function (A) {
                return {
                  x: A[0],
                  y: A[1],
                };
              });
              if (!(g > 0) || !(i.area(D) < g)) {
                l.push({
                  position: i.centre(D),
                  vertices: D,
                });
              }
            }
          }
        }
        for (C = 0; C < l.length; C++) {
          l[C] = o.create(r.extend(l[C], n));
        }
        if (B) {
          for (C = 0; C < l.length; C++) {
            var Y = l[C];
            for (I = C + 1; I < l.length; I++) {
              var N = l[I];
              if (s.overlaps(Y.bounds, N.bounds)) {
                var y = Y.vertices;
                var U = N.vertices;
                for (M = 0; M < Y.vertices.length; M++) {
                  for (p = 0; p < N.vertices.length; p++) {
                    var T = a.magnitudeSquared(
                      a.sub(y[(M + 1) % y.length], U[p]),
                    );
                    var x = a.magnitudeSquared(
                      a.sub(y[M], U[(p + 1) % U.length]),
                    );
                    if (T < 5 && x < 5) {
                      y[M].isInternal = true;
                      U[p].isInternal = true;
                    }
                  }
                }
              }
            }
          }
        }
        if (l.length > 1) {
          u = o.create(
            r.extend(
              {
                parts: l.slice(0),
              },
              n,
            ),
          );
          o.setPosition(u, {
            x: A,
            y: e,
          });
          return u;
        } else {
          return l[0];
        }
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(0);
      var r = t(8);
      n.create = function (A) {
        return i.extend(
          {
            bodies: [],
            collisions: [],
            pairs: null,
          },
          A,
        );
      };
      n.setBodies = function (A, e) {
        A.bodies = e.slice(0);
      };
      n.clear = function (A) {
        A.bodies = [];
        A.collisions = [];
      };
      n.collisions = function (A) {
        var e;
        var t;
        var i = A.pairs;
        var o = A.bodies;
        var s = o.length;
        var a = n.canCollide;
        var B = r.collides;
        var c = A.collisions;
        var g = 0;
        o.sort(n._compareBoundsX);
        e = 0;
        for (; e < s; e++) {
          var E = o[e];
          var Q = E.bounds;
          var u = E.bounds.max.x;
          var l = E.bounds.max.y;
          var h = E.bounds.min.y;
          var w = E.isStatic || E.isSleeping;
          var C = E.parts.length;
          var I = C === 1;
          for (t = e + 1; t < s; t++) {
            var M = o[t];
            if ((N = M.bounds).min.x > u) {
              break;
            }
            if (
              !(l < N.min.y) &&
              !(h > N.max.y) &&
              (!w || (!M.isStatic && !M.isSleeping)) &&
              a(E.collisionFilter, M.collisionFilter)
            ) {
              var d = M.parts.length;
              if (I && d === 1) {
                if ((D = B(E, M, i))) {
                  c[g++] = D;
                }
              } else {
                var p = d > 1 ? 1 : 0;
                for (var m = C > 1 ? 1 : 0; m < C; m++) {
                  var f = E.parts[m];
                  Q = f.bounds;
                  for (var F = p; F < d; F++) {
                    var D;
                    var Y = M.parts[F];
                    var N = Y.bounds;
                    if (
                      !(Q.min.x > N.max.x) &&
                      !(Q.max.x < N.min.x) &&
                      !(Q.max.y < N.min.y) &&
                      !(Q.min.y > N.max.y)
                    ) {
                      if ((D = B(f, Y, i))) {
                        c[g++] = D;
                      }
                    }
                  }
                }
              }
            }
          }
        }
        if (c.length !== g) {
          c.length = g;
        }
        return c;
      };
      n.canCollide = function (A, e) {
        if (A.group === e.group && A.group !== 0) {
          return A.group > 0;
        } else {
          return (A.mask & e.category) != 0 && (e.mask & A.category) != 0;
        }
      };
      n._compareBoundsX = function (A, e) {
        return A.bounds.min.x - e.bounds.min.x;
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(0);
      n.create = function (A) {
        var e = {};
        if (!A) {
          i.log(
            "Mouse.create: element was undefined, defaulting to document.body",
            "warn",
          );
        }
        e.element = A || document.body;
        e.absolute = {
          x: 0,
          y: 0,
        };
        e.position = {
          x: 0,
          y: 0,
        };
        e.mousedownPosition = {
          x: 0,
          y: 0,
        };
        e.mouseupPosition = {
          x: 0,
          y: 0,
        };
        e.offset = {
          x: 0,
          y: 0,
        };
        e.scale = {
          x: 1,
          y: 1,
        };
        e.wheelDelta = 0;
        e.button = -1;
        e.pixelRatio =
          parseInt(e.element.getAttribute("data-pixel-ratio"), 10) || 1;
        e.sourceEvents = {
          mousemove: null,
          mousedown: null,
          mouseup: null,
          mousewheel: null,
        };
        e.mousemove = function (A) {
          var t = n._getRelativeMousePosition(A, e.element, e.pixelRatio);
          if (A.changedTouches) {
            e.button = 0;
            A.preventDefault();
          }
          e.absolute.x = t.x;
          e.absolute.y = t.y;
          e.position.x = e.absolute.x * e.scale.x + e.offset.x;
          e.position.y = e.absolute.y * e.scale.y + e.offset.y;
          e.sourceEvents.mousemove = A;
        };
        e.mousedown = function (A) {
          var t = n._getRelativeMousePosition(A, e.element, e.pixelRatio);
          if (A.changedTouches) {
            e.button = 0;
            A.preventDefault();
          } else {
            e.button = A.button;
          }
          e.absolute.x = t.x;
          e.absolute.y = t.y;
          e.position.x = e.absolute.x * e.scale.x + e.offset.x;
          e.position.y = e.absolute.y * e.scale.y + e.offset.y;
          e.mousedownPosition.x = e.position.x;
          e.mousedownPosition.y = e.position.y;
          e.sourceEvents.mousedown = A;
        };
        e.mouseup = function (A) {
          var t = n._getRelativeMousePosition(A, e.element, e.pixelRatio);
          if (A.changedTouches) {
            A.preventDefault();
          }
          e.button = -1;
          e.absolute.x = t.x;
          e.absolute.y = t.y;
          e.position.x = e.absolute.x * e.scale.x + e.offset.x;
          e.position.y = e.absolute.y * e.scale.y + e.offset.y;
          e.mouseupPosition.x = e.position.x;
          e.mouseupPosition.y = e.position.y;
          e.sourceEvents.mouseup = A;
        };
        e.mousewheel = function (A) {
          e.wheelDelta = Math.max(-1, Math.min(1, A.wheelDelta || -A.detail));
          A.preventDefault();
          e.sourceEvents.mousewheel = A;
        };
        n.setElement(e, e.element);
        return e;
      };
      n.setElement = function (A, e) {
        A.element = e;
        e.addEventListener("mousemove", A.mousemove, {
          passive: true,
        });
        e.addEventListener("mousedown", A.mousedown, {
          passive: true,
        });
        e.addEventListener("mouseup", A.mouseup, {
          passive: true,
        });
        e.addEventListener("wheel", A.mousewheel, {
          passive: false,
        });
        e.addEventListener("touchmove", A.mousemove, {
          passive: false,
        });
        e.addEventListener("touchstart", A.mousedown, {
          passive: false,
        });
        e.addEventListener("touchend", A.mouseup, {
          passive: false,
        });
      };
      n.clearSourceEvents = function (A) {
        A.sourceEvents.mousemove = null;
        A.sourceEvents.mousedown = null;
        A.sourceEvents.mouseup = null;
        A.sourceEvents.mousewheel = null;
        A.wheelDelta = 0;
      };
      n.setOffset = function (A, e) {
        A.offset.x = e.x;
        A.offset.y = e.y;
        A.position.x = A.absolute.x * A.scale.x + A.offset.x;
        A.position.y = A.absolute.y * A.scale.y + A.offset.y;
      };
      n.setScale = function (A, e) {
        A.scale.x = e.x;
        A.scale.y = e.y;
        A.position.x = A.absolute.x * A.scale.x + A.offset.x;
        A.position.y = A.absolute.y * A.scale.y + A.offset.y;
      };
      n._getRelativeMousePosition = function (A, e, t) {
        var n;
        var i;
        var r = e.getBoundingClientRect();
        var o =
          document.documentElement || document.body.parentNode || document.body;
        var s =
          window.pageXOffset !== undefined ? window.pageXOffset : o.scrollLeft;
        var a =
          window.pageYOffset !== undefined ? window.pageYOffset : o.scrollTop;
        var B = A.changedTouches;
        if (B) {
          n = B[0].pageX - r.left - s;
          i = B[0].pageY - r.top - a;
        } else {
          n = A.pageX - r.left - s;
          i = A.pageY - r.top - a;
        }
        return {
          x: n / ((e.clientWidth / (e.width || e.clientWidth)) * t),
          y: i / ((e.clientHeight / (e.height || e.clientHeight)) * t),
        };
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(0);
      n._registry = {};
      n.register = function (A) {
        if (!n.isPlugin(A)) {
          i.warn(
            "Plugin.register:",
            n.toString(A),
            "does not implement all required fields.",
          );
        }
        if (A.name in n._registry) {
          var e = n._registry[A.name];
          var t = n.versionParse(A.version).number;
          var r = n.versionParse(e.version).number;
          if (t > r) {
            i.warn(
              "Plugin.register:",
              n.toString(e),
              "was upgraded to",
              n.toString(A),
            );
            n._registry[A.name] = A;
          } else if (t < r) {
            i.warn(
              "Plugin.register:",
              n.toString(e),
              "can not be downgraded to",
              n.toString(A),
            );
          } else if (A !== e) {
            i.warn(
              "Plugin.register:",
              n.toString(A),
              "is already registered to different plugin object",
            );
          }
        } else {
          n._registry[A.name] = A;
        }
        return A;
      };
      n.resolve = function (A) {
        return n._registry[n.dependencyParse(A).name];
      };
      n.toString = function (A) {
        if (typeof A == "string") {
          return A;
        } else {
          return (
            (A.name || "anonymous") + "@" + (A.version || A.range || "0.0.0")
          );
        }
      };
      n.isPlugin = function (A) {
        return A && A.name && A.version && A.install;
      };
      n.isUsed = function (A, e) {
        return A.used.indexOf(e) > -1;
      };
      n.isFor = function (A, e) {
        var t = A.for && n.dependencyParse(A.for);
        return (
          !A.for ||
          (e.name === t.name && n.versionSatisfies(e.version, t.range))
        );
      };
      n.use = function (A, e) {
        A.uses = (A.uses || []).concat(e || []);
        if (A.uses.length !== 0) {
          var t = n.dependencies(A);
          for (
            var r = i.topologicalSort(t), o = [], s = 0;
            s < r.length;
            s += 1
          ) {
            if (r[s] !== A.name) {
              var a = n.resolve(r[s]);
              if (a) {
                if (!n.isUsed(A, a.name)) {
                  if (!n.isFor(a, A)) {
                    i.warn(
                      "Plugin.use:",
                      n.toString(a),
                      "is for",
                      a.for,
                      "but installed on",
                      n.toString(A) + ".",
                    );
                    a._warned = true;
                  }
                  if (a.install) {
                    a.install(A);
                  } else {
                    i.warn(
                      "Plugin.use:",
                      n.toString(a),
                      "does not specify an install function.",
                    );
                    a._warned = true;
                  }
                  if (a._warned) {
                    o.push("🔶 " + n.toString(a));
                    delete a._warned;
                  } else {
                    o.push("✅ " + n.toString(a));
                  }
                  A.used.push(a.name);
                }
              } else {
                o.push("❌ " + r[s]);
              }
            }
          }
          if (o.length > 0) {
            i.info(o.join("  "));
          }
        } else {
          i.warn(
            "Plugin.use:",
            n.toString(A),
            "does not specify any dependencies to install.",
          );
        }
      };
      n.dependencies = function (A, e) {
        var t = n.dependencyParse(A);
        var r = t.name;
        if (!(r in (e = e || {}))) {
          A = n.resolve(A) || A;
          e[r] = i.map(A.uses || [], function (e) {
            if (n.isPlugin(e)) {
              n.register(e);
            }
            var r = n.dependencyParse(e);
            var o = n.resolve(e);
            if (o && !n.versionSatisfies(o.version, r.range)) {
              i.warn(
                "Plugin.dependencies:",
                n.toString(o),
                "does not satisfy",
                n.toString(r),
                "used by",
                n.toString(t) + ".",
              );
              o._warned = true;
              A._warned = true;
            } else if (!o) {
              i.warn(
                "Plugin.dependencies:",
                n.toString(e),
                "used by",
                n.toString(t),
                "could not be resolved.",
              );
              A._warned = true;
            }
            return r.name;
          });
          for (var o = 0; o < e[r].length; o += 1) {
            n.dependencies(e[r][o], e);
          }
          return e;
        }
      };
      n.dependencyParse = function (A) {
        if (i.isString(A)) {
          if (
            !/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/.test(A)
          ) {
            i.warn(
              "Plugin.dependencyParse:",
              A,
              "is not a valid dependency string.",
            );
          }
          return {
            name: A.split("@")[0],
            range: A.split("@")[1] || "*",
          };
        } else {
          return {
            name: A.name,
            range: A.range || A.version,
          };
        }
      };
      n.versionParse = function (A) {
        var e = /^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;
        if (!e.test(A)) {
          i.warn("Plugin.versionParse:", A, "is not a valid version or range.");
        }
        var t = e.exec(A);
        var n = Number(t[4]);
        var r = Number(t[5]);
        var o = Number(t[6]);
        return {
          isRange: Boolean(t[1] || t[2]),
          version: t[3],
          range: A,
          operator: t[1] || t[2] || "",
          major: n,
          minor: r,
          patch: o,
          parts: [n, r, o],
          prerelease: t[7],
          number: n * 100000000 + r * 10000 + o,
        };
      };
      n.versionSatisfies = function (A, e) {
        e = e || "*";
        var t = n.versionParse(e);
        var i = n.versionParse(A);
        if (t.isRange) {
          if (t.operator === "*" || A === "*") {
            return true;
          }
          if (t.operator === ">") {
            return i.number > t.number;
          }
          if (t.operator === ">=") {
            return i.number >= t.number;
          }
          if (t.operator === "~") {
            return (
              i.major === t.major && i.minor === t.minor && i.patch >= t.patch
            );
          }
          if (t.operator === "^") {
            if (t.major > 0) {
              return i.major === t.major && i.number >= t.number;
            } else if (t.minor > 0) {
              return i.minor === t.minor && i.patch >= t.patch;
            } else {
              return i.patch === t.patch;
            }
          }
        }
        return A === e || A === "*";
      };
    },
    function (A, e) {
      var t = {};
      A.exports = t;
      t.create = function (A) {
        return {
          vertex: A,
          normalImpulse: 0,
          tangentImpulse: 0,
        };
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(7);
      var r = t(18);
      var o = t(13);
      var s = t(19);
      var a = t(5);
      var B = t(6);
      var c = t(10);
      var g = t(0);
      var E = t(4);
      n._deltaMax = 1000 / 60;
      n.create = function (A) {
        A = A || {};
        var e = g.extend(
          {
            positionIterations: 6,
            velocityIterations: 4,
            constraintIterations: 2,
            enableSleeping: false,
            events: [],
            plugin: {},
            gravity: {
              x: 0,
              y: 1,
              scale: 0.001,
            },
            timing: {
              timestamp: 0,
              timeScale: 1,
              lastDelta: 0,
              lastElapsed: 0,
              lastUpdatesPerFrame: 0,
            },
          },
          A,
        );
        e.world =
          A.world ||
          B.create({
            label: "World",
          });
        e.pairs = A.pairs || s.create();
        e.detector = A.detector || o.create();
        e.detector.pairs = e.pairs;
        e.grid = {
          buckets: [],
        };
        e.world.gravity = e.gravity;
        e.broadphase = e.grid;
        e.metrics = {};
        return e;
      };
      n.update = function (A, e) {
        var t;
        var E = g.now();
        var Q = A.world;
        var u = A.detector;
        var l = A.pairs;
        var h = A.timing;
        var w = h.timestamp;
        if (e > n._deltaMax) {
          g.warnOnce(
            "Matter.Engine.update: delta argument is recommended to be less than or equal to",
            n._deltaMax.toFixed(3),
            "ms.",
          );
        }
        e = e !== undefined ? e : g._baseDelta;
        e *= h.timeScale;
        h.timestamp += e;
        h.lastDelta = e;
        var C = {
          timestamp: h.timestamp,
          delta: e,
        };
        a.trigger(A, "beforeUpdate", C);
        var I = B.allBodies(Q);
        var M = B.allConstraints(Q);
        if (Q.isModified) {
          o.setBodies(u, I);
          B.setModified(Q, false, false, true);
        }
        if (A.enableSleeping) {
          i.update(I, e);
        }
        n._bodiesApplyGravity(I, A.gravity);
        if (e > 0) {
          n._bodiesUpdate(I, e);
        }
        a.trigger(A, "beforeSolve", C);
        c.preSolveAll(I);
        t = 0;
        for (; t < A.constraintIterations; t++) {
          c.solveAll(M, e);
        }
        c.postSolveAll(I);
        var d = o.collisions(u);
        s.update(l, d, w);
        if (A.enableSleeping) {
          i.afterCollisions(l.list);
        }
        if (l.collisionStart.length > 0) {
          a.trigger(A, "collisionStart", {
            pairs: l.collisionStart,
            timestamp: h.timestamp,
            delta: e,
          });
        }
        var p = g.clamp(20 / A.positionIterations, 0, 1);
        r.preSolvePosition(l.list);
        t = 0;
        for (; t < A.positionIterations; t++) {
          r.solvePosition(l.list, e, p);
        }
        r.postSolvePosition(I);
        c.preSolveAll(I);
        t = 0;
        for (; t < A.constraintIterations; t++) {
          c.solveAll(M, e);
        }
        c.postSolveAll(I);
        r.preSolveVelocity(l.list);
        t = 0;
        for (; t < A.velocityIterations; t++) {
          r.solveVelocity(l.list, e);
        }
        n._bodiesUpdateVelocities(I);
        if (l.collisionActive.length > 0) {
          a.trigger(A, "collisionActive", {
            pairs: l.collisionActive,
            timestamp: h.timestamp,
            delta: e,
          });
        }
        if (l.collisionEnd.length > 0) {
          a.trigger(A, "collisionEnd", {
            pairs: l.collisionEnd,
            timestamp: h.timestamp,
            delta: e,
          });
        }
        n._bodiesClearForces(I);
        a.trigger(A, "afterUpdate", C);
        A.timing.lastElapsed = g.now() - E;
        return A;
      };
      n.merge = function (A, e) {
        g.extend(A, e);
        if (e.world) {
          A.world = e.world;
          n.clear(A);
          for (var t = B.allBodies(A.world), r = 0; r < t.length; r++) {
            var o = t[r];
            i.set(o, false);
            o.id = g.nextId();
          }
        }
      };
      n.clear = function (A) {
        s.clear(A.pairs);
        o.clear(A.detector);
      };
      n._bodiesClearForces = function (A) {
        for (var e = A.length, t = 0; t < e; t++) {
          var n = A[t];
          n.force.x = 0;
          n.force.y = 0;
          n.torque = 0;
        }
      };
      n._bodiesApplyGravity = function (A, e) {
        var t = e.scale !== undefined ? e.scale : 0.001;
        var n = A.length;
        if ((e.x !== 0 || e.y !== 0) && t !== 0) {
          for (var i = 0; i < n; i++) {
            var r = A[i];
            if (!r.isStatic && !r.isSleeping) {
              r.force.y += r.mass * e.y * t;
              r.force.x += r.mass * e.x * t;
            }
          }
        }
      };
      n._bodiesUpdate = function (A, e) {
        for (var t = A.length, n = 0; n < t; n++) {
          var i = A[n];
          if (!i.isStatic && !i.isSleeping) {
            E.update(i, e);
          }
        }
      };
      n._bodiesUpdateVelocities = function (A) {
        for (var e = A.length, t = 0; t < e; t++) {
          E.updateVelocities(A[t]);
        }
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(3);
      var r = t(0);
      var o = t(1);
      n._restingThresh = 2;
      n._restingThreshTangent = Math.sqrt(6);
      n._positionDampen = 0.9;
      n._positionWarming = 0.8;
      n._frictionNormalMultiplier = 5;
      n._frictionMaxStatic = Number.MAX_VALUE;
      n.preSolvePosition = function (A) {
        var e;
        var t;
        var n;
        var i = A.length;
        for (e = 0; e < i; e++) {
          if ((t = A[e]).isActive) {
            n = t.contactCount;
            t.collision.parentA.totalContacts += n;
            t.collision.parentB.totalContacts += n;
          }
        }
      };
      n.solvePosition = function (A, e, t) {
        var i;
        var o;
        var s;
        var a;
        var B;
        var c;
        var g;
        var E;
        var Q = n._positionDampen * (t || 1);
        var u = r.clamp(e / r._baseDelta, 0, 1);
        var l = A.length;
        for (i = 0; i < l; i++) {
          if ((o = A[i]).isActive && !o.isSensor) {
            a = (s = o.collision).parentA;
            B = s.parentB;
            c = s.normal;
            o.separation =
              s.depth +
              c.x * (B.positionImpulse.x - a.positionImpulse.x) +
              c.y * (B.positionImpulse.y - a.positionImpulse.y);
          }
        }
        for (i = 0; i < l; i++) {
          if ((o = A[i]).isActive && !o.isSensor) {
            a = (s = o.collision).parentA;
            B = s.parentB;
            c = s.normal;
            E = o.separation - o.slop * u;
            if (a.isStatic || B.isStatic) {
              E *= 2;
            }
            if (!a.isStatic && !a.isSleeping) {
              g = Q / a.totalContacts;
              a.positionImpulse.x += c.x * E * g;
              a.positionImpulse.y += c.y * E * g;
            }
            if (!B.isStatic && !B.isSleeping) {
              g = Q / B.totalContacts;
              B.positionImpulse.x -= c.x * E * g;
              B.positionImpulse.y -= c.y * E * g;
            }
          }
        }
      };
      n.postSolvePosition = function (A) {
        var e = n._positionWarming;
        for (
          var t = A.length, r = i.translate, s = o.update, a = 0;
          a < t;
          a++
        ) {
          var B = A[a];
          var c = B.positionImpulse;
          var g = c.x;
          var E = c.y;
          var Q = B.velocity;
          B.totalContacts = 0;
          if (g !== 0 || E !== 0) {
            for (var u = 0; u < B.parts.length; u++) {
              var l = B.parts[u];
              r(l.vertices, c);
              s(l.bounds, l.vertices, Q);
              l.position.x += g;
              l.position.y += E;
            }
            B.positionPrev.x += g;
            B.positionPrev.y += E;
            if (g * Q.x + E * Q.y < 0) {
              c.x = 0;
              c.y = 0;
            } else {
              c.x *= e;
              c.y *= e;
            }
          }
        }
      };
      n.preSolveVelocity = function (A) {
        var e;
        var t;
        var n = A.length;
        for (e = 0; e < n; e++) {
          var i = A[e];
          if (i.isActive && !i.isSensor) {
            var r = i.contacts;
            var o = i.contactCount;
            var s = i.collision;
            var a = s.parentA;
            var B = s.parentB;
            var c = s.normal;
            var g = s.tangent;
            for (t = 0; t < o; t++) {
              var E = r[t];
              var Q = E.vertex;
              var u = E.normalImpulse;
              var l = E.tangentImpulse;
              if (u !== 0 || l !== 0) {
                var h = c.x * u + g.x * l;
                var w = c.y * u + g.y * l;
                if (!a.isStatic && !a.isSleeping) {
                  a.positionPrev.x += h * a.inverseMass;
                  a.positionPrev.y += w * a.inverseMass;
                  a.anglePrev +=
                    a.inverseInertia *
                    ((Q.x - a.position.x) * w - (Q.y - a.position.y) * h);
                }
                if (!B.isStatic && !B.isSleeping) {
                  B.positionPrev.x -= h * B.inverseMass;
                  B.positionPrev.y -= w * B.inverseMass;
                  B.anglePrev -=
                    B.inverseInertia *
                    ((Q.x - B.position.x) * w - (Q.y - B.position.y) * h);
                }
              }
            }
          }
        }
      };
      n.solveVelocity = function (A, e) {
        var t;
        var i;
        var o;
        var s;
        var a = e / r._baseDelta;
        var B = a * a * a;
        var c = -n._restingThresh * a;
        var g = n._restingThreshTangent;
        var E = n._frictionNormalMultiplier * a;
        var Q = n._frictionMaxStatic;
        var u = A.length;
        for (o = 0; o < u; o++) {
          var l = A[o];
          if (l.isActive && !l.isSensor) {
            var h = l.collision;
            var w = h.parentA;
            var C = h.parentB;
            var I = h.normal.x;
            var M = h.normal.y;
            var d = h.tangent.x;
            var p = h.tangent.y;
            var m = l.inverseMass;
            var f = l.friction * l.frictionStatic * E;
            var F = l.contacts;
            var D = l.contactCount;
            var Y = 1 / D;
            var N = w.position.x - w.positionPrev.x;
            var y = w.position.y - w.positionPrev.y;
            var U = w.angle - w.anglePrev;
            var T = C.position.x - C.positionPrev.x;
            var x = C.position.y - C.positionPrev.y;
            var R = C.angle - C.anglePrev;
            for (s = 0; s < D; s++) {
              var G = F[s];
              var b = G.vertex;
              var S = b.x - w.position.x;
              var H = b.y - w.position.y;
              var v = b.x - C.position.x;
              var k = b.y - C.position.y;
              var j = N - H * U - (T - k * R);
              var J = y + S * U - (x + v * R);
              var z = I * j + M * J;
              var L = d * j + p * J;
              var O = l.separation + z;
              var P = Math.min(O, 1);
              var V = (P = O < 0 ? 0 : P) * f;
              if (L < -V || L > V) {
                i = L > 0 ? L : -L;
                if ((t = l.friction * (L > 0 ? 1 : -1) * B) < -i) {
                  t = -i;
                } else if (t > i) {
                  t = i;
                }
              } else {
                t = L;
                i = Q;
              }
              var W = S * M - H * I;
              var K = v * M - k * I;
              var X =
                Y / (m + w.inverseInertia * W * W + C.inverseInertia * K * K);
              var _ = (1 + l.restitution) * z * X;
              t *= X;
              if (z < c) {
                G.normalImpulse = 0;
              } else {
                var Z = G.normalImpulse;
                G.normalImpulse += _;
                if (G.normalImpulse > 0) {
                  G.normalImpulse = 0;
                }
                _ = G.normalImpulse - Z;
              }
              if (L < -g || L > g) {
                G.tangentImpulse = 0;
              } else {
                var q = G.tangentImpulse;
                G.tangentImpulse += t;
                if (G.tangentImpulse < -i) {
                  G.tangentImpulse = -i;
                }
                if (G.tangentImpulse > i) {
                  G.tangentImpulse = i;
                }
                t = G.tangentImpulse - q;
              }
              var $ = I * _ + d * t;
              var AA = M * _ + p * t;
              if (!w.isStatic && !w.isSleeping) {
                w.positionPrev.x += $ * w.inverseMass;
                w.positionPrev.y += AA * w.inverseMass;
                w.anglePrev += (S * AA - H * $) * w.inverseInertia;
              }
              if (!C.isStatic && !C.isSleeping) {
                C.positionPrev.x -= $ * C.inverseMass;
                C.positionPrev.y -= AA * C.inverseMass;
                C.anglePrev -= (v * AA - k * $) * C.inverseInertia;
              }
            }
          }
        }
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(9);
      var r = t(0);
      n.create = function (A) {
        return r.extend(
          {
            table: {},
            list: [],
            collisionStart: [],
            collisionActive: [],
            collisionEnd: [],
          },
          A,
        );
      };
      n.update = function (A, e, t) {
        var n;
        var r;
        var o;
        var s = i.update;
        var a = i.create;
        var B = i.setActive;
        var c = A.table;
        var g = A.list;
        var E = g.length;
        var Q = E;
        var u = A.collisionStart;
        var l = A.collisionEnd;
        var h = A.collisionActive;
        var w = e.length;
        var C = 0;
        var I = 0;
        var M = 0;
        for (o = 0; o < w; o++) {
          if ((r = (n = e[o]).pair)) {
            if (r.isActive) {
              h[M++] = r;
            }
            s(r, n, t);
          } else {
            c[(r = a(n, t)).id] = r;
            u[C++] = r;
            g[Q++] = r;
          }
        }
        Q = 0;
        E = g.length;
        o = 0;
        for (; o < E; o++) {
          if ((r = g[o]).timeUpdated >= t) {
            g[Q++] = r;
          } else {
            B(r, false, t);
            if (
              r.collision.bodyA.sleepCounter > 0 &&
              r.collision.bodyB.sleepCounter > 0
            ) {
              g[Q++] = r;
            } else {
              l[I++] = r;
              delete c[r.id];
            }
          }
        }
        if (g.length !== Q) {
          g.length = Q;
        }
        if (u.length !== C) {
          u.length = C;
        }
        if (l.length !== I) {
          l.length = I;
        }
        if (h.length !== M) {
          h.length = M;
        }
      };
      n.clear = function (A) {
        A.table = {};
        A.list.length = 0;
        A.collisionStart.length = 0;
        A.collisionActive.length = 0;
        A.collisionEnd.length = 0;
        return A;
      };
    },
    function (A, e, t) {
      var n = (A.exports = t(21));
      n.Axes = t(11);
      n.Bodies = t(12);
      n.Body = t(4);
      n.Bounds = t(1);
      n.Collision = t(8);
      n.Common = t(0);
      n.Composite = t(6);
      n.Composites = t(22);
      n.Constraint = t(10);
      n.Contact = t(16);
      n.Detector = t(13);
      n.Engine = t(17);
      n.Events = t(5);
      n.Grid = t(23);
      n.Mouse = t(14);
      n.MouseConstraint = t(24);
      n.Pair = t(9);
      n.Pairs = t(19);
      n.Plugin = t(15);
      n.Query = t(25);
      n.Render = t(26);
      n.Resolver = t(18);
      n.Runner = t(27);
      n.SAT = t(28);
      n.Sleeping = t(7);
      n.Svg = t(29);
      n.Vector = t(2);
      n.Vertices = t(3);
      n.World = t(30);
      n.Engine.run = n.Runner.run;
      n.Common.deprecated(
        n.Engine,
        "run",
        "Engine.run ➤ use Matter.Runner.run(engine) instead",
      );
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(15);
      var r = t(0);
      n.name = "matter-js";
      n.version = "0.20.0";
      n.uses = [];
      n.used = [];
      n.use = function () {
        i.use(n, Array.prototype.slice.call(arguments));
      };
      n.before = function (A, e) {
        A = A.replace(/^Matter./, "");
        return r.chainPathBefore(n, A, e);
      };
      n.after = function (A, e) {
        A = A.replace(/^Matter./, "");
        return r.chainPathAfter(n, A, e);
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(6);
      var r = t(10);
      var o = t(0);
      var s = t(4);
      var a = t(12);
      var B = o.deprecated;
      n.stack = function (A, e, t, n, r, o, a) {
        var B;
        var c = i.create({
          label: "Stack",
        });
        var g = A;
        var E = e;
        var Q = 0;
        for (var u = 0; u < n; u++) {
          var l = 0;
          for (var h = 0; h < t; h++) {
            var w = a(g, E, h, u, B, Q);
            if (w) {
              var C = w.bounds.max.y - w.bounds.min.y;
              var I = w.bounds.max.x - w.bounds.min.x;
              if (C > l) {
                l = C;
              }
              s.translate(w, {
                x: I * 0.5,
                y: C * 0.5,
              });
              g = w.bounds.max.x + r;
              i.addBody(c, w);
              B = w;
              Q += 1;
            } else {
              g += r;
            }
          }
          E += l + o;
          g = A;
        }
        return c;
      };
      n.chain = function (A, e, t, n, s, a) {
        for (var B = A.bodies, c = 1; c < B.length; c++) {
          var g = B[c - 1];
          var E = B[c];
          var Q = g.bounds.max.y - g.bounds.min.y;
          var u = g.bounds.max.x - g.bounds.min.x;
          var l = E.bounds.max.y - E.bounds.min.y;
          var h = {
            bodyA: g,
            pointA: {
              x: u * e,
              y: Q * t,
            },
            bodyB: E,
            pointB: {
              x: (E.bounds.max.x - E.bounds.min.x) * n,
              y: l * s,
            },
          };
          var w = o.extend(h, a);
          i.addConstraint(A, r.create(w));
        }
        A.label += " Chain";
        return A;
      };
      n.mesh = function (A, e, t, n, s) {
        var a;
        var B;
        var c;
        var g;
        var E;
        var Q = A.bodies;
        for (a = 0; a < t; a++) {
          for (B = 1; B < e; B++) {
            c = Q[B - 1 + a * e];
            g = Q[B + a * e];
            i.addConstraint(
              A,
              r.create(
                o.extend(
                  {
                    bodyA: c,
                    bodyB: g,
                  },
                  s,
                ),
              ),
            );
          }
          if (a > 0) {
            for (B = 0; B < e; B++) {
              c = Q[B + (a - 1) * e];
              g = Q[B + a * e];
              i.addConstraint(
                A,
                r.create(
                  o.extend(
                    {
                      bodyA: c,
                      bodyB: g,
                    },
                    s,
                  ),
                ),
              );
              if (n && B > 0) {
                E = Q[B - 1 + (a - 1) * e];
                i.addConstraint(
                  A,
                  r.create(
                    o.extend(
                      {
                        bodyA: E,
                        bodyB: g,
                      },
                      s,
                    ),
                  ),
                );
              }
              if (n && B < e - 1) {
                E = Q[B + 1 + (a - 1) * e];
                i.addConstraint(
                  A,
                  r.create(
                    o.extend(
                      {
                        bodyA: E,
                        bodyB: g,
                      },
                      s,
                    ),
                  ),
                );
              }
            }
          }
        }
        A.label += " Mesh";
        return A;
      };
      n.pyramid = function (A, e, t, i, r, o, a) {
        return n.stack(A, e, t, i, r, o, function (e, n, o, B, c, g) {
          var E = Math.min(i, Math.ceil(t / 2));
          var Q = c ? c.bounds.max.x - c.bounds.min.x : 0;
          if (!(B > E) && !(o < (B = E - B)) && !(o > t - 1 - B)) {
            if (g === 1) {
              s.translate(c, {
                x: (o + (t % 2 == 1 ? 1 : -1)) * Q,
                y: 0,
              });
            }
            return a(A + (c ? o * Q : 0) + o * r, n, o, B, c, g);
          }
        });
      };
      n.newtonsCradle = function (A, e, t, n, o) {
        var s = i.create({
          label: "Newtons Cradle",
        });
        for (var B = 0; B < t; B++) {
          var c = a.circle(A + B * (n * 1.9), e + o, n, {
            inertia: Infinity,
            restitution: 1,
            friction: 0,
            frictionAir: 0.0001,
            slop: 1,
          });
          var g = r.create({
            pointA: {
              x: A + B * (n * 1.9),
              y: e,
            },
            bodyB: c,
          });
          i.addBody(s, c);
          i.addConstraint(s, g);
        }
        return s;
      };
      B(
        n,
        "newtonsCradle",
        "Composites.newtonsCradle ➤ moved to newtonsCradle example",
      );
      n.car = function (A, e, t, n, o) {
        var B = s.nextGroup(true);
        var c = -t * 0.5 + 20;
        var g = t * 0.5 - 20;
        var E = i.create({
          label: "Car",
        });
        var Q = a.rectangle(A, e, t, n, {
          collisionFilter: {
            group: B,
          },
          chamfer: {
            radius: n * 0.5,
          },
          density: 0.0002,
        });
        var u = a.circle(A + c, e + 0, o, {
          collisionFilter: {
            group: B,
          },
          friction: 0.8,
        });
        var l = a.circle(A + g, e + 0, o, {
          collisionFilter: {
            group: B,
          },
          friction: 0.8,
        });
        var h = r.create({
          bodyB: Q,
          pointB: {
            x: c,
            y: 0,
          },
          bodyA: u,
          stiffness: 1,
          length: 0,
        });
        var w = r.create({
          bodyB: Q,
          pointB: {
            x: g,
            y: 0,
          },
          bodyA: l,
          stiffness: 1,
          length: 0,
        });
        i.addBody(E, Q);
        i.addBody(E, u);
        i.addBody(E, l);
        i.addConstraint(E, h);
        i.addConstraint(E, w);
        return E;
      };
      B(n, "car", "Composites.car ➤ moved to car example");
      n.softBody = function (A, e, t, i, r, s, B, c, g, E) {
        g = o.extend(
          {
            inertia: Infinity,
          },
          g,
        );
        E = o.extend(
          {
            stiffness: 0.2,
            render: {
              type: "line",
              anchors: false,
            },
          },
          E,
        );
        var Q = n.stack(A, e, t, i, r, s, function (A, e) {
          return a.circle(A, e, c, g);
        });
        n.mesh(Q, t, i, B, E);
        Q.label = "Soft Body";
        return Q;
      };
      B(
        n,
        "softBody",
        "Composites.softBody ➤ moved to softBody and cloth examples",
      );
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(9);
      var r = t(0);
      var o = r.deprecated;
      n.create = function (A) {
        return r.extend(
          {
            buckets: {},
            pairs: {},
            pairsList: [],
            bucketWidth: 48,
            bucketHeight: 48,
          },
          A,
        );
      };
      n.update = function (A, e, t, i) {
        var r;
        var o;
        var s;
        var a;
        var B;
        var c = t.world;
        var g = A.buckets;
        var E = false;
        for (r = 0; r < e.length; r++) {
          var Q = e[r];
          if (
            (!Q.isSleeping || i) &&
            (!c.bounds ||
              (!(Q.bounds.max.x < c.bounds.min.x) &&
                !(Q.bounds.min.x > c.bounds.max.x) &&
                !(Q.bounds.max.y < c.bounds.min.y) &&
                !(Q.bounds.min.y > c.bounds.max.y)))
          ) {
            var u = n._getRegion(A, Q);
            if (!Q.region || u.id !== Q.region.id || i) {
              if (!Q.region || !!i) {
                Q.region = u;
              }
              var l = n._regionUnion(u, Q.region);
              for (o = l.startCol; o <= l.endCol; o++) {
                for (s = l.startRow; s <= l.endRow; s++) {
                  a = g[(B = n._getBucketId(o, s))];
                  var h =
                    o >= u.startCol &&
                    o <= u.endCol &&
                    s >= u.startRow &&
                    s <= u.endRow;
                  var w =
                    o >= Q.region.startCol &&
                    o <= Q.region.endCol &&
                    s >= Q.region.startRow &&
                    s <= Q.region.endRow;
                  if (!h && w && w && a) {
                    n._bucketRemoveBody(A, a, Q);
                  }
                  if (Q.region === u || (h && !w) || i) {
                    a ||= n._createBucket(g, B);
                    n._bucketAddBody(A, a, Q);
                  }
                }
              }
              Q.region = u;
              E = true;
            }
          }
        }
        if (E) {
          A.pairsList = n._createActivePairsList(A);
        }
      };
      o(n, "update", "Grid.update ➤ replaced by Matter.Detector");
      n.clear = function (A) {
        A.buckets = {};
        A.pairs = {};
        A.pairsList = [];
      };
      o(n, "clear", "Grid.clear ➤ replaced by Matter.Detector");
      n._regionUnion = function (A, e) {
        var t = Math.min(A.startCol, e.startCol);
        var i = Math.max(A.endCol, e.endCol);
        var r = Math.min(A.startRow, e.startRow);
        var o = Math.max(A.endRow, e.endRow);
        return n._createRegion(t, i, r, o);
      };
      n._getRegion = function (A, e) {
        var t = e.bounds;
        var i = Math.floor(t.min.x / A.bucketWidth);
        var r = Math.floor(t.max.x / A.bucketWidth);
        var o = Math.floor(t.min.y / A.bucketHeight);
        var s = Math.floor(t.max.y / A.bucketHeight);
        return n._createRegion(i, r, o, s);
      };
      n._createRegion = function (A, e, t, n) {
        return {
          id: A + "," + e + "," + t + "," + n,
          startCol: A,
          endCol: e,
          startRow: t,
          endRow: n,
        };
      };
      n._getBucketId = function (A, e) {
        return "C" + A + "R" + e;
      };
      n._createBucket = function (A, e) {
        return (A[e] = []);
      };
      n._bucketAddBody = function (A, e, t) {
        var n;
        var r = A.pairs;
        var o = i.id;
        var s = e.length;
        for (n = 0; n < s; n++) {
          var a = e[n];
          if (t.id !== a.id && (!t.isStatic || !a.isStatic)) {
            var B = o(t, a);
            var c = r[B];
            if (c) {
              c[2] += 1;
            } else {
              r[B] = [t, a, 1];
            }
          }
        }
        e.push(t);
      };
      n._bucketRemoveBody = function (A, e, t) {
        var n;
        var o = A.pairs;
        var s = i.id;
        e.splice(r.indexOf(e, t), 1);
        var a = e.length;
        for (n = 0; n < a; n++) {
          var B = o[s(t, e[n])];
          if (B) {
            B[2] -= 1;
          }
        }
      };
      n._createActivePairsList = function (A) {
        var e;
        var t;
        var n = A.pairs;
        var i = r.keys(n);
        var o = i.length;
        var s = [];
        for (t = 0; t < o; t++) {
          if ((e = n[i[t]])[2] > 0) {
            s.push(e);
          } else {
            delete n[i[t]];
          }
        }
        return s;
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(3);
      var r = t(7);
      var o = t(14);
      var s = t(5);
      var a = t(13);
      var B = t(10);
      var c = t(6);
      var g = t(0);
      var E = t(1);
      n.create = function (A, e) {
        var t = (A ? A.mouse : null) || (e ? e.mouse : null);
        if (!t) {
          if (A && A.render && A.render.canvas) {
            t = o.create(A.render.canvas);
          } else if (e && e.element) {
            t = o.create(e.element);
          } else {
            t = o.create();
            g.warn(
              "MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected",
            );
          }
        }
        var i = {
          type: "mouseConstraint",
          mouse: t,
          element: null,
          body: null,
          constraint: B.create({
            label: "Mouse Constraint",
            pointA: t.position,
            pointB: {
              x: 0,
              y: 0,
            },
            length: 0.01,
            stiffness: 0.1,
            angularStiffness: 1,
            render: {
              strokeStyle: "#90EE90",
              lineWidth: 3,
            },
          }),
          collisionFilter: {
            category: 1,
            mask: 4294967295,
            group: 0,
          },
        };
        var r = g.extend(i, e);
        s.on(A, "beforeUpdate", function () {
          var e = c.allBodies(A.world);
          n.update(r, e);
          n._triggerEvents(r);
        });
        return r;
      };
      n.update = function (A, e) {
        var t = A.mouse;
        var n = A.constraint;
        var o = A.body;
        if (t.button === 0) {
          if (n.bodyB) {
            r.set(n.bodyB, false);
            n.pointA = t.position;
          } else {
            for (var B = 0; B < e.length; B++) {
              o = e[B];
              if (
                E.contains(o.bounds, t.position) &&
                a.canCollide(o.collisionFilter, A.collisionFilter)
              ) {
                for (
                  var c = o.parts.length > 1 ? 1 : 0;
                  c < o.parts.length;
                  c++
                ) {
                  var g = o.parts[c];
                  if (i.contains(g.vertices, t.position)) {
                    n.pointA = t.position;
                    n.bodyB = A.body = o;
                    n.pointB = {
                      x: t.position.x - o.position.x,
                      y: t.position.y - o.position.y,
                    };
                    n.angleB = o.angle;
                    r.set(o, false);
                    s.trigger(A, "startdrag", {
                      mouse: t,
                      body: o,
                    });
                    break;
                  }
                }
              }
            }
          }
        } else {
          n.bodyB = A.body = null;
          n.pointB = null;
          if (o) {
            s.trigger(A, "enddrag", {
              mouse: t,
              body: o,
            });
          }
        }
      };
      n._triggerEvents = function (A) {
        var e = A.mouse;
        var t = e.sourceEvents;
        if (t.mousemove) {
          s.trigger(A, "mousemove", {
            mouse: e,
          });
        }
        if (t.mousedown) {
          s.trigger(A, "mousedown", {
            mouse: e,
          });
        }
        if (t.mouseup) {
          s.trigger(A, "mouseup", {
            mouse: e,
          });
        }
        o.clearSourceEvents(e);
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(2);
      var r = t(8);
      var o = t(1);
      var s = t(12);
      var a = t(3);
      n.collides = function (A, e) {
        var t = [];
        for (
          var n = e.length, i = A.bounds, s = r.collides, a = o.overlaps, B = 0;
          B < n;
          B++
        ) {
          var c = e[B];
          var g = c.parts.length;
          var E = g === 1 ? 0 : 1;
          if (a(c.bounds, i)) {
            for (var Q = E; Q < g; Q++) {
              var u = c.parts[Q];
              if (a(u.bounds, i)) {
                var l = s(u, A);
                if (l) {
                  t.push(l);
                  break;
                }
              }
            }
          }
        }
        return t;
      };
      n.ray = function (A, e, t, r) {
        r = r || 1e-100;
        var o = i.angle(e, t);
        var a = i.magnitude(i.sub(e, t));
        var B = (t.x + e.x) * 0.5;
        var c = (t.y + e.y) * 0.5;
        var g = s.rectangle(B, c, a, r, {
          angle: o,
        });
        for (var E = n.collides(g, A), Q = 0; Q < E.length; Q += 1) {
          var u = E[Q];
          u.body = u.bodyB = u.bodyA;
        }
        return E;
      };
      n.region = function (A, e, t) {
        var n = [];
        for (var i = 0; i < A.length; i++) {
          var r = A[i];
          var s = o.overlaps(r.bounds, e);
          if ((s && !t) || (!s && t)) {
            n.push(r);
          }
        }
        return n;
      };
      n.point = function (A, e) {
        var t = [];
        for (var n = 0; n < A.length; n++) {
          var i = A[n];
          if (o.contains(i.bounds, e)) {
            for (
              var r = i.parts.length === 1 ? 0 : 1;
              r < i.parts.length;
              r++
            ) {
              var s = i.parts[r];
              if (o.contains(s.bounds, e) && a.contains(s.vertices, e)) {
                t.push(i);
                break;
              }
            }
          }
        }
        return t;
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(4);
      var r = t(0);
      var o = t(6);
      var s = t(1);
      var a = t(5);
      var B = t(2);
      var c = t(14);
      (function () {
        var A;
        var e;
        if (typeof window != "undefined") {
          A =
            window.requestAnimationFrame ||
            window.webkitRequestAnimationFrame ||
            window.mozRequestAnimationFrame ||
            window.msRequestAnimationFrame ||
            function (A) {
              window.setTimeout(function () {
                A(r.now());
              }, 1000 / 60);
            };
          e =
            window.cancelAnimationFrame ||
            window.mozCancelAnimationFrame ||
            window.webkitCancelAnimationFrame ||
            window.msCancelAnimationFrame;
        }
        n._goodFps = 30;
        n._goodDelta = 1000 / 60;
        n.create = function (A) {
          var e = {
            engine: null,
            element: null,
            canvas: null,
            mouse: null,
            frameRequestId: null,
            timing: {
              historySize: 60,
              delta: 0,
              deltaHistory: [],
              lastTime: 0,
              lastTimestamp: 0,
              lastElapsed: 0,
              timestampElapsed: 0,
              timestampElapsedHistory: [],
              engineDeltaHistory: [],
              engineElapsedHistory: [],
              engineUpdatesHistory: [],
              elapsedHistory: [],
            },
            options: {
              width: 800,
              height: 600,
              pixelRatio: 1,
              background: "#14151f",
              wireframeBackground: "#14151f",
              wireframeStrokeStyle: "#bbb",
              hasBounds: !!A.bounds,
              enabled: true,
              wireframes: true,
              showSleeping: true,
              showDebug: false,
              showStats: false,
              showPerformance: false,
              showBounds: false,
              showVelocity: false,
              showCollisions: false,
              showSeparations: false,
              showAxes: false,
              showPositions: false,
              showAngleIndicator: false,
              showIds: false,
              showVertexNumbers: false,
              showConvexHulls: false,
              showInternalEdges: false,
              showMousePosition: false,
            },
          };
          var t = r.extend(e, A);
          if (t.canvas) {
            t.canvas.width = t.options.width || t.canvas.width;
            t.canvas.height = t.options.height || t.canvas.height;
          }
          t.mouse = A.mouse;
          t.engine = A.engine;
          t.canvas = t.canvas || E(t.options.width, t.options.height);
          t.context = t.canvas.getContext("2d");
          t.textures = {};
          t.bounds = t.bounds || {
            min: {
              x: 0,
              y: 0,
            },
            max: {
              x: t.canvas.width,
              y: t.canvas.height,
            },
          };
          t.controller = n;
          t.options.showBroadphase = false;
          if (t.options.pixelRatio !== 1) {
            n.setPixelRatio(t, t.options.pixelRatio);
          }
          if (r.isElement(t.element)) {
            t.element.appendChild(t.canvas);
          }
          return t;
        };
        n.run = function (e) {
          (function i(r) {
            e.frameRequestId = A(i);
            t(e, r);
            n.world(e, r);
            e.context.setTransform(
              e.options.pixelRatio,
              0,
              0,
              e.options.pixelRatio,
              0,
              0,
            );
            if (e.options.showStats || e.options.showDebug) {
              n.stats(e, e.context, r);
            }
            if (e.options.showPerformance || e.options.showDebug) {
              n.performance(e, e.context, r);
            }
            e.context.setTransform(1, 0, 0, 1, 0, 0);
          })();
        };
        n.stop = function (A) {
          e(A.frameRequestId);
        };
        n.setPixelRatio = function (A, e) {
          var t = A.options;
          var n = A.canvas;
          if (e === "auto") {
            e = Q(n);
          }
          t.pixelRatio = e;
          n.setAttribute("data-pixel-ratio", e);
          n.width = t.width * e;
          n.height = t.height * e;
          n.style.width = t.width + "px";
          n.style.height = t.height + "px";
        };
        n.setSize = function (A, e, t) {
          A.options.width = e;
          A.options.height = t;
          A.bounds.max.x = A.bounds.min.x + e;
          A.bounds.max.y = A.bounds.min.y + t;
          if (A.options.pixelRatio !== 1) {
            n.setPixelRatio(A, A.options.pixelRatio);
          } else {
            A.canvas.width = e;
            A.canvas.height = t;
          }
        };
        n.lookAt = function (A, e, t, n) {
          n = n === undefined || n;
          e = r.isArray(e) ? e : [e];
          t = t || {
            x: 0,
            y: 0,
          };
          var i = {
            min: {
              x: Infinity,
              y: Infinity,
            },
            max: {
              x: -Infinity,
              y: -Infinity,
            },
          };
          for (var o = 0; o < e.length; o += 1) {
            var s = e[o];
            var a = s.bounds ? s.bounds.min : s.min || s.position || s;
            var B = s.bounds ? s.bounds.max : s.max || s.position || s;
            if (a && B) {
              if (a.x < i.min.x) {
                i.min.x = a.x;
              }
              if (B.x > i.max.x) {
                i.max.x = B.x;
              }
              if (a.y < i.min.y) {
                i.min.y = a.y;
              }
              if (B.y > i.max.y) {
                i.max.y = B.y;
              }
            }
          }
          var g = i.max.x - i.min.x + t.x * 2;
          var E = i.max.y - i.min.y + t.y * 2;
          var Q = A.canvas.height;
          var u = A.canvas.width / Q;
          var l = g / E;
          var h = 1;
          var w = 1;
          if (l > u) {
            w = l / u;
          } else {
            h = u / l;
          }
          A.options.hasBounds = true;
          A.bounds.min.x = i.min.x;
          A.bounds.max.x = i.min.x + g * h;
          A.bounds.min.y = i.min.y;
          A.bounds.max.y = i.min.y + E * w;
          if (n) {
            A.bounds.min.x += g * 0.5 - g * h * 0.5;
            A.bounds.max.x += g * 0.5 - g * h * 0.5;
            A.bounds.min.y += E * 0.5 - E * w * 0.5;
            A.bounds.max.y += E * 0.5 - E * w * 0.5;
          }
          A.bounds.min.x -= t.x;
          A.bounds.max.x -= t.x;
          A.bounds.min.y -= t.y;
          A.bounds.max.y -= t.y;
          if (A.mouse) {
            c.setScale(A.mouse, {
              x: (A.bounds.max.x - A.bounds.min.x) / A.canvas.width,
              y: (A.bounds.max.y - A.bounds.min.y) / A.canvas.height,
            });
            c.setOffset(A.mouse, A.bounds.min);
          }
        };
        n.startViewTransform = function (A) {
          var e = A.bounds.max.x - A.bounds.min.x;
          var t = A.bounds.max.y - A.bounds.min.y;
          var n = e / A.options.width;
          var i = t / A.options.height;
          A.context.setTransform(
            A.options.pixelRatio / n,
            0,
            0,
            A.options.pixelRatio / i,
            0,
            0,
          );
          A.context.translate(-A.bounds.min.x, -A.bounds.min.y);
        };
        n.endViewTransform = function (A) {
          A.context.setTransform(
            A.options.pixelRatio,
            0,
            0,
            A.options.pixelRatio,
            0,
            0,
          );
        };
        n.world = function (A, e) {
          var t;
          var i = r.now();
          var g = A.engine;
          var E = g.world;
          var Q = A.canvas;
          var u = A.context;
          var h = A.options;
          var w = A.timing;
          var C = o.allBodies(E);
          var I = o.allConstraints(E);
          var M = h.wireframes ? h.wireframeBackground : h.background;
          var d = [];
          var p = [];
          var m = {
            timestamp: g.timing.timestamp,
          };
          a.trigger(A, "beforeRender", m);
          if (A.currentBackground !== M) {
            l(A, M);
          }
          u.globalCompositeOperation = "source-in";
          u.fillStyle = "transparent";
          u.fillRect(0, 0, Q.width, Q.height);
          u.globalCompositeOperation = "source-over";
          if (h.hasBounds) {
            for (t = 0; t < C.length; t++) {
              var f = C[t];
              if (s.overlaps(f.bounds, A.bounds)) {
                d.push(f);
              }
            }
            for (t = 0; t < I.length; t++) {
              var F = I[t];
              var D = F.bodyA;
              var Y = F.bodyB;
              var N = F.pointA;
              var y = F.pointB;
              if (D) {
                N = B.add(D.position, F.pointA);
              }
              if (Y) {
                y = B.add(Y.position, F.pointB);
              }
              if (
                N &&
                y &&
                (s.contains(A.bounds, N) || s.contains(A.bounds, y))
              ) {
                p.push(F);
              }
            }
            n.startViewTransform(A);
            if (A.mouse) {
              c.setScale(A.mouse, {
                x: (A.bounds.max.x - A.bounds.min.x) / A.options.width,
                y: (A.bounds.max.y - A.bounds.min.y) / A.options.height,
              });
              c.setOffset(A.mouse, A.bounds.min);
            }
          } else {
            p = I;
            d = C;
            if (A.options.pixelRatio !== 1) {
              A.context.setTransform(
                A.options.pixelRatio,
                0,
                0,
                A.options.pixelRatio,
                0,
                0,
              );
            }
          }
          if (!h.wireframes || (g.enableSleeping && h.showSleeping)) {
            n.bodies(A, d, u);
          } else {
            if (h.showConvexHulls) {
              n.bodyConvexHulls(A, d, u);
            }
            n.bodyWireframes(A, d, u);
          }
          if (h.showBounds) {
            n.bodyBounds(A, d, u);
          }
          if (h.showAxes || h.showAngleIndicator) {
            n.bodyAxes(A, d, u);
          }
          if (h.showPositions) {
            n.bodyPositions(A, d, u);
          }
          if (h.showVelocity) {
            n.bodyVelocity(A, d, u);
          }
          if (h.showIds) {
            n.bodyIds(A, d, u);
          }
          if (h.showSeparations) {
            n.separations(A, g.pairs.list, u);
          }
          if (h.showCollisions) {
            n.collisions(A, g.pairs.list, u);
          }
          if (h.showVertexNumbers) {
            n.vertexNumbers(A, d, u);
          }
          if (h.showMousePosition) {
            n.mousePosition(A, A.mouse, u);
          }
          n.constraints(p, u);
          if (h.hasBounds) {
            n.endViewTransform(A);
          }
          a.trigger(A, "afterRender", m);
          w.lastElapsed = r.now() - i;
        };
        n.stats = function (A, e, t) {
          var n = A.engine;
          var i = n.world;
          for (
            var r = o.allBodies(i), s = 0, a = 0, B = 0;
            B < r.length;
            B += 1
          ) {
            s += r[B].parts.length;
          }
          var c = {
            Part: s,
            Body: r.length,
            Cons: o.allConstraints(i).length,
            Comp: o.allComposites(i).length,
            Pair: n.pairs.list.length,
          };
          e.fillStyle = "#0e0f19";
          e.fillRect(a, 0, 302.5, 44);
          e.font = "12px Arial";
          e.textBaseline = "top";
          e.textAlign = "right";
          for (var g in c) {
            var E = c[g];
            e.fillStyle = "#aaa";
            e.fillText(g, a + 55, 8);
            e.fillStyle = "#eee";
            e.fillText(E, a + 55, 26);
            a += 55;
          }
        };
        n.performance = function (A, e) {
          var t = A.engine;
          var i = A.timing;
          var o = i.deltaHistory;
          var s = i.elapsedHistory;
          var a = i.timestampElapsedHistory;
          var B = i.engineDeltaHistory;
          var c = i.engineUpdatesHistory;
          var E = i.engineElapsedHistory;
          var Q = t.timing.lastUpdatesPerFrame;
          var u = t.timing.lastDelta;
          var l = g(o);
          var h = g(s);
          var w = g(B);
          var C = g(c);
          var I = g(E);
          var M = g(a) / l || 0;
          var d = Math.round(l / u);
          var p = 1000 / l || 0;
          var m = 10;
          var f = 69;
          e.fillStyle = "#0e0f19";
          e.fillRect(0, 50, 442, 34);
          n.status(
            e,
            m,
            f,
            60,
            4,
            o.length,
            Math.round(p) + " fps",
            p / n._goodFps,
            function (A) {
              return o[A] / l - 1;
            },
          );
          n.status(
            e,
            82,
            f,
            60,
            4,
            B.length,
            u.toFixed(2) + " dt",
            n._goodDelta / u,
            function (A) {
              return B[A] / w - 1;
            },
          );
          n.status(
            e,
            154,
            f,
            60,
            4,
            c.length,
            Q + " upf",
            Math.pow(r.clamp(C / d || 1, 0, 1), 4),
            function (A) {
              return c[A] / C - 1;
            },
          );
          n.status(
            e,
            226,
            f,
            60,
            4,
            E.length,
            I.toFixed(2) + " ut",
            1 - (Q * I) / n._goodFps,
            function (A) {
              return E[A] / I - 1;
            },
          );
          n.status(
            e,
            298,
            f,
            60,
            4,
            s.length,
            h.toFixed(2) + " rt",
            1 - h / n._goodFps,
            function (A) {
              return s[A] / h - 1;
            },
          );
          n.status(
            e,
            370,
            f,
            60,
            4,
            a.length,
            M.toFixed(2) + " x",
            M * M * M,
            function (A) {
              return (a[A] / o[A] / M || 0) - 1;
            },
          );
        };
        n.status = function (A, e, t, n, i, o, s, a, B) {
          A.strokeStyle = "#888";
          A.fillStyle = "#444";
          A.lineWidth = 1;
          A.fillRect(e, t + 7, n, 1);
          A.beginPath();
          A.moveTo(e, t + 7 - i * r.clamp(B(0) * 0.4, -2, 2));
          for (var c = 0; c < n; c += 1) {
            A.lineTo(
              e + c,
              t + 7 - (c < o ? i * r.clamp(B(c) * 0.4, -2, 2) : 0),
            );
          }
          A.stroke();
          A.fillStyle = "hsl(" + r.clamp(25 + a * 95, 0, 120) + ",100%,60%)";
          A.fillRect(e, t - 7, 4, 4);
          A.font = "12px Arial";
          A.textBaseline = "middle";
          A.textAlign = "right";
          A.fillStyle = "#eee";
          A.fillText(s, e + n, t - 5);
        };
        n.constraints = function (A, e) {
          var t = e;
          for (var n = 0; n < A.length; n++) {
            var i = A[n];
            if (i.render.visible && i.pointA && i.pointB) {
              var o;
              var s;
              var a = i.bodyA;
              var c = i.bodyB;
              o = a ? B.add(a.position, i.pointA) : i.pointA;
              if (i.render.type === "pin") {
                t.beginPath();
                t.arc(o.x, o.y, 3, 0, Math.PI * 2);
                t.closePath();
              } else {
                s = c ? B.add(c.position, i.pointB) : i.pointB;
                t.beginPath();
                t.moveTo(o.x, o.y);
                if (i.render.type === "spring") {
                  var g;
                  var E = B.sub(s, o);
                  var Q = B.perp(B.normalise(E));
                  for (
                    var u = Math.ceil(r.clamp(i.length / 5, 12, 20)), l = 1;
                    l < u;
                    l += 1
                  ) {
                    g = l % 2 == 0 ? 1 : -1;
                    t.lineTo(
                      o.x + E.x * (l / u) + Q.x * g * 4,
                      o.y + E.y * (l / u) + Q.y * g * 4,
                    );
                  }
                }
                t.lineTo(s.x, s.y);
              }
              if (i.render.lineWidth) {
                t.lineWidth = i.render.lineWidth;
                t.strokeStyle = i.render.strokeStyle;
                t.stroke();
              }
              if (i.render.anchors) {
                t.fillStyle = i.render.strokeStyle;
                t.beginPath();
                t.arc(o.x, o.y, 3, 0, Math.PI * 2);
                t.arc(s.x, s.y, 3, 0, Math.PI * 2);
                t.closePath();
                t.fill();
              }
            }
          }
        };
        n.bodies = function (A, e, t) {
          var n;
          var i;
          var r;
          var o;
          var s = t;
          A.engine;
          var a = A.options;
          var B = a.showInternalEdges || !a.wireframes;
          for (r = 0; r < e.length; r++) {
            if ((n = e[r]).render.visible) {
              for (o = n.parts.length > 1 ? 1 : 0; o < n.parts.length; o++) {
                if ((i = n.parts[o]).render.visible) {
                  if (a.showSleeping && n.isSleeping) {
                    s.globalAlpha = i.render.opacity * 0.5;
                  } else if (i.render.opacity !== 1) {
                    s.globalAlpha = i.render.opacity;
                  }
                  if (
                    i.render.sprite &&
                    i.render.sprite.texture &&
                    !a.wireframes
                  ) {
                    var c = i.render.sprite;
                    var g = u(A, c.texture);
                    s.translate(i.position.x, i.position.y);
                    s.rotate(i.angle);
                    s.drawImage(
                      g,
                      g.width * -c.xOffset * c.xScale,
                      g.height * -c.yOffset * c.yScale,
                      g.width * c.xScale,
                      g.height * c.yScale,
                    );
                    s.rotate(-i.angle);
                    s.translate(-i.position.x, -i.position.y);
                  } else {
                    if (i.circleRadius) {
                      s.beginPath();
                      s.arc(
                        i.position.x,
                        i.position.y,
                        i.circleRadius,
                        0,
                        Math.PI * 2,
                      );
                    } else {
                      s.beginPath();
                      s.moveTo(i.vertices[0].x, i.vertices[0].y);
                      for (var E = 1; E < i.vertices.length; E++) {
                        if (!i.vertices[E - 1].isInternal || B) {
                          s.lineTo(i.vertices[E].x, i.vertices[E].y);
                        } else {
                          s.moveTo(i.vertices[E].x, i.vertices[E].y);
                        }
                        if (i.vertices[E].isInternal && !B) {
                          s.moveTo(
                            i.vertices[(E + 1) % i.vertices.length].x,
                            i.vertices[(E + 1) % i.vertices.length].y,
                          );
                        }
                      }
                      s.lineTo(i.vertices[0].x, i.vertices[0].y);
                      s.closePath();
                    }
                    if (a.wireframes) {
                      s.lineWidth = 1;
                      s.strokeStyle = A.options.wireframeStrokeStyle;
                      s.stroke();
                    } else {
                      s.fillStyle = i.render.fillStyle;
                      if (i.render.lineWidth) {
                        s.lineWidth = i.render.lineWidth;
                        s.strokeStyle = i.render.strokeStyle;
                        s.stroke();
                      }
                      s.fill();
                    }
                  }
                  s.globalAlpha = 1;
                }
              }
            }
          }
        };
        n.bodyWireframes = function (A, e, t) {
          var n;
          var i;
          var r;
          var o;
          var s;
          var a = t;
          var B = A.options.showInternalEdges;
          a.beginPath();
          r = 0;
          for (; r < e.length; r++) {
            if ((n = e[r]).render.visible) {
              for (s = n.parts.length > 1 ? 1 : 0; s < n.parts.length; s++) {
                i = n.parts[s];
                a.moveTo(i.vertices[0].x, i.vertices[0].y);
                o = 1;
                for (; o < i.vertices.length; o++) {
                  if (!i.vertices[o - 1].isInternal || B) {
                    a.lineTo(i.vertices[o].x, i.vertices[o].y);
                  } else {
                    a.moveTo(i.vertices[o].x, i.vertices[o].y);
                  }
                  if (i.vertices[o].isInternal && !B) {
                    a.moveTo(
                      i.vertices[(o + 1) % i.vertices.length].x,
                      i.vertices[(o + 1) % i.vertices.length].y,
                    );
                  }
                }
                a.lineTo(i.vertices[0].x, i.vertices[0].y);
              }
            }
          }
          a.lineWidth = 1;
          a.strokeStyle = A.options.wireframeStrokeStyle;
          a.stroke();
        };
        n.bodyConvexHulls = function (A, e, t) {
          var n;
          var i;
          var r;
          var o = t;
          o.beginPath();
          i = 0;
          for (; i < e.length; i++) {
            if ((n = e[i]).render.visible && n.parts.length !== 1) {
              o.moveTo(n.vertices[0].x, n.vertices[0].y);
              r = 1;
              for (; r < n.vertices.length; r++) {
                o.lineTo(n.vertices[r].x, n.vertices[r].y);
              }
              o.lineTo(n.vertices[0].x, n.vertices[0].y);
            }
          }
          o.lineWidth = 1;
          o.strokeStyle = "rgba(255,255,255,0.2)";
          o.stroke();
        };
        n.vertexNumbers = function (A, e, t) {
          var n;
          var i;
          var r;
          var o = t;
          for (n = 0; n < e.length; n++) {
            var s = e[n].parts;
            for (r = s.length > 1 ? 1 : 0; r < s.length; r++) {
              var a = s[r];
              for (i = 0; i < a.vertices.length; i++) {
                o.fillStyle = "rgba(255,255,255,0.2)";
                o.fillText(
                  n + "_" + i,
                  a.position.x + (a.vertices[i].x - a.position.x) * 0.8,
                  a.position.y + (a.vertices[i].y - a.position.y) * 0.8,
                );
              }
            }
          }
        };
        n.mousePosition = function (A, e, t) {
          var n = t;
          n.fillStyle = "rgba(255,255,255,0.8)";
          n.fillText(
            e.position.x + "  " + e.position.y,
            e.position.x + 5,
            e.position.y - 5,
          );
        };
        n.bodyBounds = function (A, e, t) {
          var n = t;
          A.engine;
          var i = A.options;
          n.beginPath();
          for (var r = 0; r < e.length; r++) {
            if (e[r].render.visible) {
              for (
                var o = e[r].parts, s = o.length > 1 ? 1 : 0;
                s < o.length;
                s++
              ) {
                var a = o[s];
                n.rect(
                  a.bounds.min.x,
                  a.bounds.min.y,
                  a.bounds.max.x - a.bounds.min.x,
                  a.bounds.max.y - a.bounds.min.y,
                );
              }
            }
          }
          if (i.wireframes) {
            n.strokeStyle = "rgba(255,255,255,0.08)";
          } else {
            n.strokeStyle = "rgba(0,0,0,0.1)";
          }
          n.lineWidth = 1;
          n.stroke();
        };
        n.bodyAxes = function (A, e, t) {
          var n;
          var i;
          var r;
          var o;
          var s = t;
          A.engine;
          var a = A.options;
          s.beginPath();
          i = 0;
          for (; i < e.length; i++) {
            var B = e[i];
            var c = B.parts;
            if (B.render.visible) {
              if (a.showAxes) {
                for (r = c.length > 1 ? 1 : 0; r < c.length; r++) {
                  n = c[r];
                  o = 0;
                  for (; o < n.axes.length; o++) {
                    var g = n.axes[o];
                    s.moveTo(n.position.x, n.position.y);
                    s.lineTo(n.position.x + g.x * 20, n.position.y + g.y * 20);
                  }
                }
              } else {
                for (r = c.length > 1 ? 1 : 0; r < c.length; r++) {
                  n = c[r];
                  o = 0;
                  for (; o < n.axes.length; o++) {
                    s.moveTo(n.position.x, n.position.y);
                    s.lineTo(
                      (n.vertices[0].x + n.vertices[n.vertices.length - 1].x) /
                        2,
                      (n.vertices[0].y + n.vertices[n.vertices.length - 1].y) /
                        2,
                    );
                  }
                }
              }
            }
          }
          if (a.wireframes) {
            s.strokeStyle = "indianred";
            s.lineWidth = 1;
          } else {
            s.strokeStyle = "rgba(255, 255, 255, 0.4)";
            s.globalCompositeOperation = "overlay";
            s.lineWidth = 2;
          }
          s.stroke();
          s.globalCompositeOperation = "source-over";
        };
        n.bodyPositions = function (A, e, t) {
          var n;
          var i;
          var r;
          var o;
          var s = t;
          A.engine;
          var a = A.options;
          s.beginPath();
          r = 0;
          for (; r < e.length; r++) {
            if ((n = e[r]).render.visible) {
              for (o = 0; o < n.parts.length; o++) {
                i = n.parts[o];
                s.arc(i.position.x, i.position.y, 3, 0, Math.PI * 2, false);
                s.closePath();
              }
            }
          }
          if (a.wireframes) {
            s.fillStyle = "indianred";
          } else {
            s.fillStyle = "rgba(0,0,0,0.5)";
          }
          s.fill();
          s.beginPath();
          r = 0;
          for (; r < e.length; r++) {
            if ((n = e[r]).render.visible) {
              s.arc(
                n.positionPrev.x,
                n.positionPrev.y,
                2,
                0,
                Math.PI * 2,
                false,
              );
              s.closePath();
            }
          }
          s.fillStyle = "rgba(255,165,0,0.8)";
          s.fill();
        };
        n.bodyVelocity = function (A, e, t) {
          var n = t;
          n.beginPath();
          for (var r = 0; r < e.length; r++) {
            var o = e[r];
            if (o.render.visible) {
              var s = i.getVelocity(o);
              n.moveTo(o.position.x, o.position.y);
              n.lineTo(o.position.x + s.x, o.position.y + s.y);
            }
          }
          n.lineWidth = 3;
          n.strokeStyle = "cornflowerblue";
          n.stroke();
        };
        n.bodyIds = function (A, e, t) {
          var n;
          var i;
          var r = t;
          for (n = 0; n < e.length; n++) {
            if (e[n].render.visible) {
              var o = e[n].parts;
              for (i = o.length > 1 ? 1 : 0; i < o.length; i++) {
                var s = o[i];
                r.font = "12px Arial";
                r.fillStyle = "rgba(255,255,255,0.5)";
                r.fillText(s.id, s.position.x + 10, s.position.y - 10);
              }
            }
          }
        };
        n.collisions = function (A, e, t) {
          var n;
          var i;
          var r;
          var o;
          var s = t;
          var a = A.options;
          s.beginPath();
          r = 0;
          for (; r < e.length; r++) {
            if ((n = e[r]).isActive) {
              i = n.collision;
              o = 0;
              for (; o < n.contactCount; o++) {
                var B = n.contacts[o].vertex;
                s.rect(B.x - 1.5, B.y - 1.5, 3.5, 3.5);
              }
            }
          }
          if (a.wireframes) {
            s.fillStyle = "rgba(255,255,255,0.7)";
          } else {
            s.fillStyle = "orange";
          }
          s.fill();
          s.beginPath();
          r = 0;
          for (; r < e.length; r++) {
            if (
              (n = e[r]).isActive &&
              ((i = n.collision), n.contactCount > 0)
            ) {
              var c = n.contacts[0].vertex.x;
              var g = n.contacts[0].vertex.y;
              if (n.contactCount === 2) {
                c = (n.contacts[0].vertex.x + n.contacts[1].vertex.x) / 2;
                g = (n.contacts[0].vertex.y + n.contacts[1].vertex.y) / 2;
              }
              if (i.bodyB === i.supports[0].body || i.bodyA.isStatic === true) {
                s.moveTo(c - i.normal.x * 8, g - i.normal.y * 8);
              } else {
                s.moveTo(c + i.normal.x * 8, g + i.normal.y * 8);
              }
              s.lineTo(c, g);
            }
          }
          if (a.wireframes) {
            s.strokeStyle = "rgba(255,165,0,0.7)";
          } else {
            s.strokeStyle = "orange";
          }
          s.lineWidth = 1;
          s.stroke();
        };
        n.separations = function (A, e, t) {
          var n;
          var i;
          var r;
          var o;
          var s;
          var a = t;
          var B = A.options;
          a.beginPath();
          s = 0;
          for (; s < e.length; s++) {
            if ((n = e[s]).isActive) {
              r = (i = n.collision).bodyA;
              var c = 1;
              if (!(o = i.bodyB).isStatic && !r.isStatic) {
                c = 0.5;
              }
              if (o.isStatic) {
                c = 0;
              }
              a.moveTo(o.position.x, o.position.y);
              a.lineTo(
                o.position.x - i.penetration.x * c,
                o.position.y - i.penetration.y * c,
              );
              c = 1;
              if (!o.isStatic && !r.isStatic) {
                c = 0.5;
              }
              if (r.isStatic) {
                c = 0;
              }
              a.moveTo(r.position.x, r.position.y);
              a.lineTo(
                r.position.x + i.penetration.x * c,
                r.position.y + i.penetration.y * c,
              );
            }
          }
          if (B.wireframes) {
            a.strokeStyle = "rgba(255,165,0,0.5)";
          } else {
            a.strokeStyle = "orange";
          }
          a.stroke();
        };
        n.inspector = function (A, e) {
          A.engine;
          var t;
          var n = A.selected;
          var i = A.render;
          var r = i.options;
          if (r.hasBounds) {
            var o = i.bounds.max.x - i.bounds.min.x;
            var s = i.bounds.max.y - i.bounds.min.y;
            var a = o / i.options.width;
            var B = s / i.options.height;
            e.scale(1 / a, 1 / B);
            e.translate(-i.bounds.min.x, -i.bounds.min.y);
          }
          for (var c = 0; c < n.length; c++) {
            var g = n[c].data;
            e.translate(0.5, 0.5);
            e.lineWidth = 1;
            e.strokeStyle = "rgba(255,165,0,0.9)";
            e.setLineDash([1, 2]);
            switch (g.type) {
              case "body":
                t = g.bounds;
                e.beginPath();
                e.rect(
                  Math.floor(t.min.x - 3),
                  Math.floor(t.min.y - 3),
                  Math.floor(t.max.x - t.min.x + 6),
                  Math.floor(t.max.y - t.min.y + 6),
                );
                e.closePath();
                e.stroke();
                break;
              case "constraint":
                var E = g.pointA;
                if (g.bodyA) {
                  E = g.pointB;
                }
                e.beginPath();
                e.arc(E.x, E.y, 10, 0, Math.PI * 2);
                e.closePath();
                e.stroke();
            }
            e.setLineDash([]);
            e.translate(-0.5, -0.5);
          }
          if (A.selectStart !== null) {
            e.translate(0.5, 0.5);
            e.lineWidth = 1;
            e.strokeStyle = "rgba(255,165,0,0.6)";
            e.fillStyle = "rgba(255,165,0,0.1)";
            t = A.selectBounds;
            e.beginPath();
            e.rect(
              Math.floor(t.min.x),
              Math.floor(t.min.y),
              Math.floor(t.max.x - t.min.x),
              Math.floor(t.max.y - t.min.y),
            );
            e.closePath();
            e.stroke();
            e.fill();
            e.translate(-0.5, -0.5);
          }
          if (r.hasBounds) {
            e.setTransform(1, 0, 0, 1, 0, 0);
          }
        };
        function t(A, e) {
          var t = A.engine;
          var i = A.timing;
          var r = i.historySize;
          var o = t.timing.timestamp;
          i.delta = e - i.lastTime || n._goodDelta;
          i.lastTime = e;
          i.timestampElapsed = o - i.lastTimestamp || 0;
          i.lastTimestamp = o;
          i.deltaHistory.unshift(i.delta);
          i.deltaHistory.length = Math.min(i.deltaHistory.length, r);
          i.engineDeltaHistory.unshift(t.timing.lastDelta);
          i.engineDeltaHistory.length = Math.min(
            i.engineDeltaHistory.length,
            r,
          );
          i.timestampElapsedHistory.unshift(i.timestampElapsed);
          i.timestampElapsedHistory.length = Math.min(
            i.timestampElapsedHistory.length,
            r,
          );
          i.engineUpdatesHistory.unshift(t.timing.lastUpdatesPerFrame);
          i.engineUpdatesHistory.length = Math.min(
            i.engineUpdatesHistory.length,
            r,
          );
          i.engineElapsedHistory.unshift(t.timing.lastElapsed);
          i.engineElapsedHistory.length = Math.min(
            i.engineElapsedHistory.length,
            r,
          );
          i.elapsedHistory.unshift(i.lastElapsed);
          i.elapsedHistory.length = Math.min(i.elapsedHistory.length, r);
        }
        function g(A) {
          var e = 0;
          for (var t = 0; t < A.length; t += 1) {
            e += A[t];
          }
          return e / A.length || 0;
        }
        function E(A, e) {
          var t = document.createElement("canvas");
          t.width = A;
          t.height = e;
          t.oncontextmenu = function () {
            return false;
          };
          t.onselectstart = function () {
            return false;
          };
          return t;
        }
        function Q(A) {
          var e = A.getContext("2d");
          return (
            (window.devicePixelRatio || 1) /
            (e.webkitBackingStorePixelRatio ||
              e.mozBackingStorePixelRatio ||
              e.msBackingStorePixelRatio ||
              e.oBackingStorePixelRatio ||
              e.backingStorePixelRatio ||
              1)
          );
        }
        function u(A, e) {
          var t = A.textures[e];
          return t || (((t = A.textures[e] = new Image()).src = e), t);
        }
        function l(A, e) {
          var t = e;
          if (/(jpg|gif|png)$/.test(e)) {
            t = "url(" + e + ")";
          }
          A.canvas.style.background = t;
          A.canvas.style.backgroundSize = "contain";
          A.currentBackground = e;
        }
      })();
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(5);
      var r = t(17);
      var o = t(0);
      (function () {
        n._maxFrameDelta = 1000 / 15;
        n._frameDeltaFallback = 1000 / 60;
        n._timeBufferMargin = 1.5;
        n._elapsedNextEstimate = 1;
        n._smoothingLowerBound = 0.1;
        n._smoothingUpperBound = 0.9;
        n.create = function (A) {
          var e = o.extend(
            {
              delta: 1000 / 60,
              frameDelta: null,
              frameDeltaSmoothing: true,
              frameDeltaSnapping: true,
              frameDeltaHistory: [],
              frameDeltaHistorySize: 100,
              frameRequestId: null,
              timeBuffer: 0,
              timeLastTick: null,
              maxUpdates: null,
              maxFrameTime: 1000 / 30,
              lastUpdatesDeferred: 0,
              enabled: true,
            },
            A,
          );
          e.fps = 0;
          return e;
        };
        n.run = function (A, e) {
          A.timeBuffer = n._frameDeltaFallback;
          (function t(i) {
            A.frameRequestId = n._onNextFrame(A, t);
            if (i && A.enabled) {
              n.tick(A, e, i);
            }
          })();
          return A;
        };
        n.tick = function (e, t, s) {
          var a = o.now();
          var B = e.delta;
          var c = 0;
          var g = s - e.timeLastTick;
          if (
            !g ||
            !e.timeLastTick ||
            g > Math.max(n._maxFrameDelta, e.maxFrameTime)
          ) {
            g = e.frameDelta || n._frameDeltaFallback;
          }
          if (e.frameDeltaSmoothing) {
            e.frameDeltaHistory.push(g);
            e.frameDeltaHistory = e.frameDeltaHistory.slice(
              -e.frameDeltaHistorySize,
            );
            var E = e.frameDeltaHistory.slice(0).sort();
            var Q = e.frameDeltaHistory.slice(
              E.length * n._smoothingLowerBound,
              E.length * n._smoothingUpperBound,
            );
            g = A(Q) || g;
          }
          if (e.frameDeltaSnapping) {
            g = 1000 / Math.round(1000 / g);
          }
          e.frameDelta = g;
          e.timeLastTick = s;
          e.timeBuffer += e.frameDelta;
          e.timeBuffer = o.clamp(
            e.timeBuffer,
            0,
            e.frameDelta + B * n._timeBufferMargin,
          );
          e.lastUpdatesDeferred = 0;
          var u = e.maxUpdates || Math.ceil(e.maxFrameTime / B);
          var l = {
            timestamp: t.timing.timestamp,
          };
          i.trigger(e, "beforeTick", l);
          i.trigger(e, "tick", l);
          var h = o.now();
          while (B > 0 && e.timeBuffer >= B * n._timeBufferMargin) {
            i.trigger(e, "beforeUpdate", l);
            r.update(t, B);
            i.trigger(e, "afterUpdate", l);
            e.timeBuffer -= B;
            c += 1;
            var w = o.now() - a;
            var C = o.now() - h;
            var I = w + (n._elapsedNextEstimate * C) / c;
            if (c >= u || I > e.maxFrameTime) {
              e.lastUpdatesDeferred = Math.round(
                Math.max(0, e.timeBuffer / B - n._timeBufferMargin),
              );
              break;
            }
          }
          t.timing.lastUpdatesPerFrame = c;
          i.trigger(e, "afterTick", l);
          if (e.frameDeltaHistory.length >= 100) {
            if (e.lastUpdatesDeferred && Math.round(e.frameDelta / B) > u) {
              o.warnOnce(
                "Matter.Runner: runner reached runner.maxUpdates, see docs.",
              );
            } else if (e.lastUpdatesDeferred) {
              o.warnOnce(
                "Matter.Runner: runner reached runner.maxFrameTime, see docs.",
              );
            }
            if (e.isFixed !== undefined) {
              o.warnOnce(
                "Matter.Runner: runner.isFixed is now redundant, see docs.",
              );
            }
            if (e.deltaMin || e.deltaMax) {
              o.warnOnce(
                "Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs.",
              );
            }
            if (e.fps !== 0) {
              o.warnOnce(
                "Matter.Runner: runner.fps was replaced by runner.delta, see docs.",
              );
            }
          }
        };
        n.stop = function (A) {
          n._cancelNextFrame(A);
        };
        n._onNextFrame = function (A, e) {
          if (typeof window == "undefined" || !window.requestAnimationFrame) {
            throw new Error(
              "Matter.Runner: missing required global window.requestAnimationFrame.",
            );
          }
          A.frameRequestId = window.requestAnimationFrame(e);
          return A.frameRequestId;
        };
        n._cancelNextFrame = function (A) {
          if (typeof window == "undefined" || !window.cancelAnimationFrame) {
            throw new Error(
              "Matter.Runner: missing required global window.cancelAnimationFrame.",
            );
          }
          window.cancelAnimationFrame(A.frameRequestId);
        };
        function A(A) {
          var e = 0;
          for (var t = A.length, n = 0; n < t; n += 1) {
            e += A[n];
          }
          return e / t || 0;
        }
      })();
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(8);
      var r = t(0).deprecated;
      n.collides = function (A, e) {
        return i.collides(A, e);
      };
      r(n, "collides", "SAT.collides ➤ replaced by Collision.collides");
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      t(1);
      var i = t(0);
      n.pathToVertices = function (A, e) {
        if (typeof window != "undefined" && !("SVGPathSeg" in window)) {
          i.warn(
            "Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.",
          );
        }
        var t;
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
        var l = [];
        var h = 0;
        var w = 0;
        var C = 0;
        e = e || 15;
        function I(A, e, t) {
          var n = t % 2 == 1 && t > 1;
          if (!E || A != E.x || e != E.y) {
            if (E && n) {
              Q = E.x;
              u = E.y;
            } else {
              Q = 0;
              u = 0;
            }
            var i = {
              x: Q + A,
              y: u + e,
            };
            if (!!n || !E) {
              E = i;
            }
            l.push(i);
            w = Q + A;
            C = u + e;
          }
        }
        function M(A) {
          var e = A.pathSegTypeAsLetter.toUpperCase();
          if (e !== "Z") {
            switch (e) {
              case "M":
              case "L":
              case "T":
              case "C":
              case "S":
              case "Q":
                w = A.x;
                C = A.y;
                break;
              case "H":
                w = A.x;
                break;
              case "V":
                C = A.y;
            }
            I(w, C, A.pathSegType);
          }
        }
        n._svgPathToAbsolute(A);
        o = A.getTotalLength();
        B = [];
        t = 0;
        for (; t < A.pathSegList.numberOfItems; t += 1) {
          B.push(A.pathSegList.getItem(t));
        }
        for (c = B.concat(); h < o;) {
          if ((a = B[A.getPathSegAtLength(h)]) != g) {
            while (c.length && c[0] != a) {
              M(c.shift());
            }
            g = a;
          }
          switch (a.pathSegTypeAsLetter.toUpperCase()) {
            case "C":
            case "T":
            case "S":
            case "Q":
            case "A":
              s = A.getPointAtLength(h);
              I(s.x, s.y, 0);
          }
          h += e;
        }
        t = 0;
        r = c.length;
        for (; t < r; ++t) {
          M(c[t]);
        }
        return l;
      };
      n._svgPathToAbsolute = function (A) {
        var e;
        var t;
        var n;
        var i;
        var r;
        var o;
        var s = A.pathSegList;
        var a = 0;
        var B = 0;
        for (var c = s.numberOfItems, g = 0; g < c; ++g) {
          var E = s.getItem(g);
          var Q = E.pathSegTypeAsLetter;
          if (/[MLHVCSQTA]/.test(Q)) {
            if ("x" in E) {
              a = E.x;
            }
            if ("y" in E) {
              B = E.y;
            }
          } else {
            if ("x1" in E) {
              n = a + E.x1;
            }
            if ("x2" in E) {
              r = a + E.x2;
            }
            if ("y1" in E) {
              i = B + E.y1;
            }
            if ("y2" in E) {
              o = B + E.y2;
            }
            if ("x" in E) {
              a += E.x;
            }
            if ("y" in E) {
              B += E.y;
            }
            switch (Q) {
              case "m":
                s.replaceItem(A.createSVGPathSegMovetoAbs(a, B), g);
                break;
              case "l":
                s.replaceItem(A.createSVGPathSegLinetoAbs(a, B), g);
                break;
              case "h":
                s.replaceItem(A.createSVGPathSegLinetoHorizontalAbs(a), g);
                break;
              case "v":
                s.replaceItem(A.createSVGPathSegLinetoVerticalAbs(B), g);
                break;
              case "c":
                s.replaceItem(
                  A.createSVGPathSegCurvetoCubicAbs(a, B, n, i, r, o),
                  g,
                );
                break;
              case "s":
                s.replaceItem(
                  A.createSVGPathSegCurvetoCubicSmoothAbs(a, B, r, o),
                  g,
                );
                break;
              case "q":
                s.replaceItem(
                  A.createSVGPathSegCurvetoQuadraticAbs(a, B, n, i),
                  g,
                );
                break;
              case "t":
                s.replaceItem(
                  A.createSVGPathSegCurvetoQuadraticSmoothAbs(a, B),
                  g,
                );
                break;
              case "a":
                s.replaceItem(
                  A.createSVGPathSegArcAbs(
                    a,
                    B,
                    E.r1,
                    E.r2,
                    E.angle,
                    E.largeArcFlag,
                    E.sweepFlag,
                  ),
                  g,
                );
                break;
              case "z":
              case "Z":
                a = e;
                B = t;
            }
          }
          if (Q == "M" || Q == "m") {
            e = a;
            t = B;
          }
        }
      };
    },
    function (A, e, t) {
      var n = {};
      A.exports = n;
      var i = t(6);
      t(0);
      n.create = i.create;
      n.add = i.add;
      n.remove = i.remove;
      n.clear = i.clear;
      n.addComposite = i.addComposite;
      n.addBody = i.addBody;
      n.addConstraint = i.addConstraint;
    },
  ]);
};
export default t();
