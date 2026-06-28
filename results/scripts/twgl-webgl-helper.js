/**
 * @file twgl-webgl-helper.js
 * @tier rendering
 * @origin webpack module 19.js (webcrack-extracted)
 *
 * TWGL.js 4.4.0 (Tiny WebGL). Used by scratch-render to simplify shader compilation, uniforms and texture management.
 */

/*!
 * @license twgl.js 4.4.0 Copyright (c) 2015, Gregg Tavares All Rights Reserved.
 * Available via the MIT license.
 * see: http://github.com/greggman/twgl.js for details
 */
var n;
if (typeof self != "undefined") {
  self;
}
n = function () {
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
          configurable: false,
          enumerable: true,
          get: n,
        });
      }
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
    return t((t.s = 9));
  })([
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.copyExistingProperties = function (A, e) {
        Object.keys(e).forEach(function (t) {
          if (e.hasOwnProperty(t) && A.hasOwnProperty(t)) {
            e[t] = A[t];
          }
        });
      };
      e.copyNamedProperties = function (A, e, t) {
        A.forEach(function (A) {
          var n = e[A];
          if (n !== undefined) {
            t[A] = n;
          }
        });
      };
      e.isBuffer = function (A, e) {
        o ||= A.createBuffer();
        return e instanceof o.constructor;
      };
      e.isRenderbuffer = function (A, e) {
        s ||= A.createRenderbuffer();
        return e instanceof s.constructor;
      };
      e.isShader = function (A, e) {
        a ||= A.createShader(A.VERTEX_SHADER);
        return e instanceof a.constructor;
      };
      e.isTexture = function (A, e) {
        B ||= A.createTexture();
        return e instanceof B.constructor;
      };
      e.isSampler = function (A, e) {
        if (!c) {
          if (!A.createSampler) {
            return false;
          }
          c = A.createSampler();
        }
        return e instanceof c.constructor;
      };
      e.warn = e.error = undefined;
      var n;
      var i =
        (n = t(2)) && n.__esModule
          ? n
          : {
              default: n,
            };
      var r =
        i.default.console &&
        i.default.console.error &&
        typeof i.default.console.error == "function"
          ? i.default.console.error.bind(i.default.console)
          : function () {};
      e.error = r;
      var o;
      var s;
      var a;
      var B;
      var c;
      var g =
        i.default.console &&
        i.default.console.warn &&
        typeof i.default.console.warn == "function"
          ? i.default.console.warn.bind(i.default.console)
          : function () {};
      e.warn = g;
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.getGLTypeForTypedArray = function (A) {
        if (A instanceof Int8Array) {
          return 5120;
        }
        if (A instanceof Uint8Array) {
          return 5121;
        }
        if (A instanceof Uint8ClampedArray) {
          return 5121;
        }
        if (A instanceof Int16Array) {
          return 5122;
        }
        if (A instanceof Uint16Array) {
          return 5123;
        }
        if (A instanceof Int32Array) {
          return 5124;
        }
        if (A instanceof Uint32Array) {
          return 5125;
        }
        if (A instanceof Float32Array) {
          return 5126;
        }
        throw "unsupported typed array type";
      };
      e.getGLTypeForTypedArrayType = function (A) {
        if (A === Int8Array) {
          return 5120;
        }
        if (A === Uint8Array) {
          return 5121;
        }
        if (A === Uint8ClampedArray) {
          return 5121;
        }
        if (A === Int16Array) {
          return 5122;
        }
        if (A === Uint16Array) {
          return 5123;
        }
        if (A === Int32Array) {
          return 5124;
        }
        if (A === Uint32Array) {
          return 5125;
        }
        if (A === Float32Array) {
          return 5126;
        }
        throw "unsupported typed array type";
      };
      e.getTypedArrayTypeForGLType = function (A) {
        var e = r[A];
        if (!e) {
          throw "unknown gl type";
        }
        return e;
      };
      e.isArrayBuffer = undefined;
      var n;
      var i =
        (n = t(2)) && n.__esModule
          ? n
          : {
              default: n,
            };
      var r = {};
      var o = r;
      o[5120] = Int8Array;
      o[5121] = Uint8Array;
      o[5122] = Int16Array;
      o[5123] = Uint16Array;
      o[5124] = Int32Array;
      o[5125] = Uint32Array;
      o[5126] = Float32Array;
      o[32819] = Uint16Array;
      o[32820] = Uint16Array;
      o[33635] = Uint16Array;
      o[5131] = Uint16Array;
      o[33640] = Uint32Array;
      o[35899] = Uint32Array;
      o[35902] = Uint32Array;
      o[36269] = Uint32Array;
      o[34042] = Uint32Array;
      var s = i.default.SharedArrayBuffer
        ? function (A) {
            return (
              A &&
              A.buffer &&
              (A.buffer instanceof ArrayBuffer ||
                A.buffer instanceof i.default.SharedArrayBuffer)
            );
          }
        : function (A) {
            return A && A.buffer && A.buffer instanceof ArrayBuffer;
          };
      e.isArrayBuffer = s;
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.default = undefined;
      var n =
        n !== undefined
          ? n
          : typeof self != "undefined"
            ? self
            : typeof window != "undefined"
              ? window
              : {};
      e.default = n;
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.add = function (A, e, t) {
        (t = t || new n(3))[0] = A[0] + e[0];
        t[1] = A[1] + e[1];
        t[2] = A[2] + e[2];
        return t;
      };
      e.copy = function (A, e) {
        (e = e || new n(3))[0] = A[0];
        e[1] = A[1];
        e[2] = A[2];
        return e;
      };
      e.create = function (A, e, t) {
        var i = new n(3);
        if (A) {
          i[0] = A;
        }
        if (e) {
          i[1] = e;
        }
        if (t) {
          i[2] = t;
        }
        return i;
      };
      e.cross = function (A, e, t) {
        t = t || new n(3);
        var i = A[2] * e[0] - A[0] * e[2];
        var r = A[0] * e[1] - A[1] * e[0];
        t[0] = A[1] * e[2] - A[2] * e[1];
        t[1] = i;
        t[2] = r;
        return t;
      };
      e.distance = function (A, e) {
        var t = A[0] - e[0];
        var n = A[1] - e[1];
        var i = A[2] - e[2];
        return Math.sqrt(t * t + n * n + i * i);
      };
      e.distanceSq = function (A, e) {
        var t = A[0] - e[0];
        var n = A[1] - e[1];
        var i = A[2] - e[2];
        return t * t + n * n + i * i;
      };
      e.divide = function (A, e, t) {
        (t = t || new n(3))[0] = A[0] / e[0];
        t[1] = A[1] / e[1];
        t[2] = A[2] / e[2];
        return t;
      };
      e.divScalar = function (A, e, t) {
        (t = t || new n(3))[0] = A[0] / e;
        t[1] = A[1] / e;
        t[2] = A[2] / e;
        return t;
      };
      e.dot = function (A, e) {
        return A[0] * e[0] + A[1] * e[1] + A[2] * e[2];
      };
      e.lerp = function (A, e, t, i) {
        (i = i || new n(3))[0] = (1 - t) * A[0] + t * e[0];
        i[1] = (1 - t) * A[1] + t * e[1];
        i[2] = (1 - t) * A[2] + t * e[2];
        return i;
      };
      e.length = function (A) {
        return Math.sqrt(A[0] * A[0] + A[1] * A[1] + A[2] * A[2]);
      };
      e.lengthSq = function (A) {
        return A[0] * A[0] + A[1] * A[1] + A[2] * A[2];
      };
      e.mulScalar = function (A, e, t) {
        (t = t || new n(3))[0] = A[0] * e;
        t[1] = A[1] * e;
        t[2] = A[2] * e;
        return t;
      };
      e.multiply = function (A, e, t) {
        (t = t || new n(3))[0] = A[0] * e[0];
        t[1] = A[1] * e[1];
        t[2] = A[2] * e[2];
        return t;
      };
      e.negate = function (A, e) {
        (e = e || new n(3))[0] = -A[0];
        e[1] = -A[1];
        e[2] = -A[2];
        return e;
      };
      e.normalize = function (A, e) {
        e = e || new n(3);
        var t = A[0] * A[0] + A[1] * A[1] + A[2] * A[2];
        var i = Math.sqrt(t);
        if (i > 0.00001) {
          e[0] = A[0] / i;
          e[1] = A[1] / i;
          e[2] = A[2] / i;
        } else {
          e[0] = 0;
          e[1] = 0;
          e[2] = 0;
        }
        return e;
      };
      e.setDefaultType = function (A) {
        var e = n;
        n = A;
        return e;
      };
      e.subtract = function (A, e, t) {
        (t = t || new n(3))[0] = A[0] - e[0];
        t[1] = A[1] - e[1];
        t[2] = A[2] - e[2];
        return t;
      };
      var n = Float32Array;
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.isWebGL1 = function (A) {
        return !A.texStorage2D;
      };
      e.isWebGL2 = function (A) {
        return !!A.texStorage2D;
      };
      e.glEnumToString = undefined;
      var n;
      var i;
      n = {};
      i = {};
      function r(A, e) {
        (function (A) {
          var e = A.constructor.name;
          if (!n[e]) {
            for (var t in A) {
              if (typeof A[t] == "number") {
                var r = i[A[t]];
                i[A[t]] = r ? `${r} | ${t}` : t;
              }
            }
            n[e] = true;
          }
        })(A);
        return i[e] || "0x" + e.toString(16);
      }
      e.glEnumToString = r;
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.createAttributeSetters = J;
      e.createProgram = U;
      e.createProgramFromScripts = function (A, e, t, n, i) {
        var r = D(t, n, i);
        var o = [];
        for (var s = 0; s < e.length; ++s) {
          var a = T(A, e[s], A[Y[s]], r.errorCallback);
          if (!a) {
            return null;
          }
          o.push(a);
        }
        return U(A, o, r);
      };
      e.createProgramFromSources = x;
      e.createProgramInfo = function (A, e, t, n, i) {
        var r = D(t, n, i);
        var o = true;
        e = e.map(function (A) {
          if (A.indexOf("\n") < 0) {
            var e = c(A);
            if (e) {
              A = e.text;
            } else {
              r.errorCallback("no element with id: " + A);
              o = false;
            }
          }
          return A;
        });
        if (!o) {
          return null;
        }
        var s = x(A, e, r);
        if (s) {
          return L(A, s);
        } else {
          return null;
        }
      };
      e.createProgramInfoFromProgram = L;
      e.createUniformSetters = G;
      e.createUniformBlockSpecFromProgram = H;
      e.createUniformBlockInfoFromProgram = k;
      e.createUniformBlockInfo = function (A, e, t) {
        return k(A, e.program, e.uniformBlockSpec, t);
      };
      e.createTransformFeedback = function (A, e, t) {
        var n = A.createTransformFeedback();
        A.bindTransformFeedback(A.TRANSFORM_FEEDBACK, n);
        A.useProgram(e.program);
        S(A, e, t);
        A.bindTransformFeedback(A.TRANSFORM_FEEDBACK, null);
        (function (A, e, t) {
          if (e.transformFeedbackInfo) {
            e = e.transformFeedbackInfo;
          }
          if (t.attribs) {
            t = t.attribs;
          }
          for (var n in t) {
            var i = e[n];
            if (i) {
              A.bindBufferBase(A.TRANSFORM_FEEDBACK_BUFFER, i.index, null);
            }
          }
        })(A, e, t);
        return n;
      };
      e.createTransformFeedbackInfo = b;
      e.bindTransformFeedbackInfo = S;
      e.setAttributes = z;
      e.setBuffersAndAttributes = function (A, e, t) {
        if (t.vertexArrayObject) {
          A.bindVertexArray(t.vertexArrayObject);
        } else {
          z(e.attribSetters || e, t.attribs);
          if (t.indices) {
            A.bindBuffer(A.ELEMENT_ARRAY_BUFFER, t.indices);
          }
        }
      };
      e.setUniforms = function A(e, t) {
        var n = e.uniformSetters || e;
        for (var i = arguments.length, r = 1; r < i; ++r) {
          var o = arguments[r];
          if (Array.isArray(o)) {
            for (var s = o.length, a = 0; a < s; ++a) {
              A(n, o[a]);
            }
          } else {
            for (var B in o) {
              var c = n[B];
              if (c) {
                c(o[B]);
              }
            }
          }
        }
      };
      e.setUniformBlock = function (A, e, t) {
        if (j(A, e, t)) {
          A.bufferData(A.UNIFORM_BUFFER, t.array, A.DYNAMIC_DRAW);
        }
      };
      e.setBlockUniforms = function (A, e) {
        var t = A.uniforms;
        for (var n in e) {
          var i = t[n];
          if (i) {
            var r = e[n];
            if (r.length) {
              i.set(r);
            } else {
              i[0] = r;
            }
          }
        }
      };
      e.bindUniformBlock = j;
      var n;
      var i = s(t(4));
      var r = s(t(0));
      var o =
        (n = t(2)) && n.__esModule
          ? n
          : {
              default: n,
            };
      function s(A) {
        if (A && A.__esModule) {
          return A;
        }
        var e = {};
        if (A != null) {
          for (var t in A) {
            if (Object.prototype.hasOwnProperty.call(A, t)) {
              var n =
                Object.defineProperty && Object.getOwnPropertyDescriptor
                  ? Object.getOwnPropertyDescriptor(A, t)
                  : {};
              if (n.get || n.set) {
                Object.defineProperty(e, t, n);
              } else {
                e[t] = A[t];
              }
            }
          }
        }
        e.default = A;
        return e;
      }
      var a = r.error;
      var B = r.warn;
      var c =
        o.default && o.default.document && o.default.document.getElementById
          ? o.default.document.getElementById.bind(o.default.document)
          : function () {
              return null;
            };
      var g = {};
      function E(A, e) {
        return g[e].bindPoint;
      }
      function Q(A, e) {
        return function (t) {
          A.uniform1i(e, t);
        };
      }
      function u(A, e) {
        return function (t) {
          A.uniform1iv(e, t);
        };
      }
      function l(A, e) {
        return function (t) {
          A.uniform2iv(e, t);
        };
      }
      function h(A, e) {
        return function (t) {
          A.uniform3iv(e, t);
        };
      }
      function w(A, e) {
        return function (t) {
          A.uniform4iv(e, t);
        };
      }
      function C(A, e, t, n) {
        var o = E(0, e);
        if (i.isWebGL2(A)) {
          return function (e) {
            var i;
            var s;
            if (r.isTexture(A, e)) {
              i = e;
              s = null;
            } else {
              i = e.texture;
              s = e.sampler;
            }
            A.uniform1i(n, t);
            A.activeTexture(A.TEXTURE0 + t);
            A.bindTexture(o, i);
            A.bindSampler(t, s);
          };
        } else {
          return function (e) {
            A.uniform1i(n, t);
            A.activeTexture(A.TEXTURE0 + t);
            A.bindTexture(o, e);
          };
        }
      }
      function I(A, e, t, n, o) {
        var s = E(0, e);
        var a = new Int32Array(o);
        for (var B = 0; B < o; ++B) {
          a[B] = t + B;
        }
        if (i.isWebGL2(A)) {
          return function (e) {
            A.uniform1iv(n, a);
            e.forEach(function (e, n) {
              var i;
              var o;
              A.activeTexture(A.TEXTURE0 + a[n]);
              if (r.isTexture(A, e)) {
                i = e;
                o = null;
              } else {
                i = e.texture;
                o = e.sampler;
              }
              A.bindSampler(t, o);
              A.bindTexture(s, i);
            });
          };
        } else {
          return function (e) {
            A.uniform1iv(n, a);
            e.forEach(function (e, t) {
              A.activeTexture(A.TEXTURE0 + a[t]);
              A.bindTexture(s, e);
            });
          };
        }
      }
      function M(A, e) {
        return function (t) {
          A.bindBuffer(A.ARRAY_BUFFER, t.buffer);
          A.enableVertexAttribArray(e);
          A.vertexAttribPointer(
            e,
            t.numComponents || t.size,
            t.type || A.FLOAT,
            t.normalize || false,
            t.stride || 0,
            t.offset || 0,
          );
          if (t.divisor !== undefined) {
            A.vertexAttribDivisor(e, t.divisor);
          }
        };
      }
      function d(A, e) {
        return function (t) {
          A.bindBuffer(A.ARRAY_BUFFER, t.buffer);
          A.enableVertexAttribArray(e);
          A.vertexAttribIPointer(
            e,
            t.numComponents || t.size,
            t.type || A.INT,
            t.stride || 0,
            t.offset || 0,
          );
          if (t.divisor !== undefined) {
            A.vertexAttribDivisor(e, t.divisor);
          }
        };
      }
      function p(A, e, t) {
        var n = t.size;
        var i = t.count;
        return function (t) {
          A.bindBuffer(A.ARRAY_BUFFER, t.buffer);
          var r = t.size || t.numComponents || n;
          var o = r / i;
          var s = t.type || A.FLOAT;
          var a = g[s].size * r;
          var B = t.normalize || false;
          var c = t.offset || 0;
          var E = a / i;
          for (var Q = 0; Q < i; ++Q) {
            A.enableVertexAttribArray(e + Q);
            A.vertexAttribPointer(e + Q, o, s, B, a, c + E * Q);
            if (t.divisor !== undefined) {
              A.vertexAttribDivisor(e + Q, t.divisor);
            }
          }
        };
      }
      g[5126] = {
        Type: Float32Array,
        size: 4,
        setter: function (A, e) {
          return function (t) {
            A.uniform1f(e, t);
          };
        },
        arraySetter: function (A, e) {
          return function (t) {
            A.uniform1fv(e, t);
          };
        },
      };
      g[35664] = {
        Type: Float32Array,
        size: 8,
        setter: function (A, e) {
          return function (t) {
            A.uniform2fv(e, t);
          };
        },
      };
      g[35665] = {
        Type: Float32Array,
        size: 12,
        setter: function (A, e) {
          return function (t) {
            A.uniform3fv(e, t);
          };
        },
      };
      g[35666] = {
        Type: Float32Array,
        size: 16,
        setter: function (A, e) {
          return function (t) {
            A.uniform4fv(e, t);
          };
        },
      };
      g[5124] = {
        Type: Int32Array,
        size: 4,
        setter: Q,
        arraySetter: u,
      };
      g[35667] = {
        Type: Int32Array,
        size: 8,
        setter: l,
      };
      g[35668] = {
        Type: Int32Array,
        size: 12,
        setter: h,
      };
      g[35669] = {
        Type: Int32Array,
        size: 16,
        setter: w,
      };
      g[5125] = {
        Type: Uint32Array,
        size: 4,
        setter: function (A, e) {
          return function (t) {
            A.uniform1ui(e, t);
          };
        },
        arraySetter: function (A, e) {
          return function (t) {
            A.uniform1uiv(e, t);
          };
        },
      };
      g[36294] = {
        Type: Uint32Array,
        size: 8,
        setter: function (A, e) {
          return function (t) {
            A.uniform2uiv(e, t);
          };
        },
      };
      g[36295] = {
        Type: Uint32Array,
        size: 12,
        setter: function (A, e) {
          return function (t) {
            A.uniform3uiv(e, t);
          };
        },
      };
      g[36296] = {
        Type: Uint32Array,
        size: 16,
        setter: function (A, e) {
          return function (t) {
            A.uniform4uiv(e, t);
          };
        },
      };
      g[35670] = {
        Type: Uint32Array,
        size: 4,
        setter: Q,
        arraySetter: u,
      };
      g[35671] = {
        Type: Uint32Array,
        size: 8,
        setter: l,
      };
      g[35672] = {
        Type: Uint32Array,
        size: 12,
        setter: h,
      };
      g[35673] = {
        Type: Uint32Array,
        size: 16,
        setter: w,
      };
      g[35674] = {
        Type: Float32Array,
        size: 16,
        setter: function (A, e) {
          return function (t) {
            A.uniformMatrix2fv(e, false, t);
          };
        },
      };
      g[35675] = {
        Type: Float32Array,
        size: 36,
        setter: function (A, e) {
          return function (t) {
            A.uniformMatrix3fv(e, false, t);
          };
        },
      };
      g[35676] = {
        Type: Float32Array,
        size: 64,
        setter: function (A, e) {
          return function (t) {
            A.uniformMatrix4fv(e, false, t);
          };
        },
      };
      g[35685] = {
        Type: Float32Array,
        size: 24,
        setter: function (A, e) {
          return function (t) {
            A.uniformMatrix2x3fv(e, false, t);
          };
        },
      };
      g[35686] = {
        Type: Float32Array,
        size: 32,
        setter: function (A, e) {
          return function (t) {
            A.uniformMatrix2x4fv(e, false, t);
          };
        },
      };
      g[35687] = {
        Type: Float32Array,
        size: 24,
        setter: function (A, e) {
          return function (t) {
            A.uniformMatrix3x2fv(e, false, t);
          };
        },
      };
      g[35688] = {
        Type: Float32Array,
        size: 48,
        setter: function (A, e) {
          return function (t) {
            A.uniformMatrix3x4fv(e, false, t);
          };
        },
      };
      g[35689] = {
        Type: Float32Array,
        size: 32,
        setter: function (A, e) {
          return function (t) {
            A.uniformMatrix4x2fv(e, false, t);
          };
        },
      };
      g[35690] = {
        Type: Float32Array,
        size: 48,
        setter: function (A, e) {
          return function (t) {
            A.uniformMatrix4x3fv(e, false, t);
          };
        },
      };
      g[35678] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 3553,
      };
      g[35680] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 34067,
      };
      g[35679] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 32879,
      };
      g[35682] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 3553,
      };
      g[36289] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 35866,
      };
      g[36292] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 35866,
      };
      g[36293] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 34067,
      };
      g[36298] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 3553,
      };
      g[36299] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 32879,
      };
      g[36300] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 34067,
      };
      g[36303] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 35866,
      };
      g[36306] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 3553,
      };
      g[36307] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 32879,
      };
      g[36308] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 34067,
      };
      g[36311] = {
        Type: null,
        size: 0,
        setter: C,
        arraySetter: I,
        bindPoint: 35866,
      };
      var m = {
        5126: {
          size: 4,
          setter: M,
        },
        35664: {
          size: 8,
          setter: M,
        },
        35665: {
          size: 12,
          setter: M,
        },
        35666: {
          size: 16,
          setter: M,
        },
        5124: {
          size: 4,
          setter: d,
        },
        35667: {
          size: 8,
          setter: d,
        },
        35668: {
          size: 12,
          setter: d,
        },
        35669: {
          size: 16,
          setter: d,
        },
        5125: {
          size: 4,
          setter: d,
        },
        36294: {
          size: 8,
          setter: d,
        },
        36295: {
          size: 12,
          setter: d,
        },
        36296: {
          size: 16,
          setter: d,
        },
        35670: {
          size: 4,
          setter: d,
        },
        35671: {
          size: 8,
          setter: d,
        },
        35672: {
          size: 12,
          setter: d,
        },
        35673: {
          size: 16,
          setter: d,
        },
        35674: {
          size: 4,
          setter: p,
          count: 2,
        },
        35675: {
          size: 9,
          setter: p,
          count: 3,
        },
        35676: {
          size: 16,
          setter: p,
          count: 4,
        },
      };
      var f = /^[ \t]*\n/;
      function F(A, e, t, n) {
        var i = n || a;
        var r = A.createShader(t);
        var o = 0;
        if (f.test(e)) {
          o = 1;
          e = e.replace(f, "");
        }
        A.shaderSource(r, e);
        A.compileShader(r);
        if (!A.getShaderParameter(r, A.COMPILE_STATUS)) {
          var s = A.getShaderInfoLog(r);
          i(
            (function (A, e) {
              e = e || 0;
              ++e;
              return A.split("\n")
                .map(function (A, t) {
                  return t + e + ": " + A;
                })
                .join("\n");
            })(e, o) +
              "\n*** Error compiling shader: " +
              s,
          );
          A.deleteShader(r);
          return null;
        }
        return r;
      }
      function D(A, e, t) {
        var n;
        if (typeof e == "function") {
          t = e;
          e = undefined;
        }
        if (typeof A == "function") {
          t = A;
          A = undefined;
        } else if (A && !Array.isArray(A)) {
          if (A.errorCallback) {
            return A;
          }
          var i = A;
          t = i.errorCallback;
          A = i.attribLocations;
          n = i.transformFeedbackVaryings;
        }
        var r = {
          errorCallback: t || a,
          transformFeedbackVaryings: n,
        };
        if (A) {
          var o = {};
          if (Array.isArray(A)) {
            A.forEach(function (A, t) {
              o[A] = e ? e[t] : t;
            });
          } else {
            o = A;
          }
          r.attribLocations = o;
        }
        return r;
      }
      var Y = ["VERTEX_SHADER", "FRAGMENT_SHADER"];
      function N(A) {
        if (A.indexOf("frag") >= 0) {
          return undefined.FRAGMENT_SHADER;
        } else if (A.indexOf("vert") >= 0) {
          return undefined.VERTEX_SHADER;
        } else {
          return undefined;
        }
      }
      function y(A, e) {
        e.forEach(function (e) {
          A.deleteShader(e);
        });
      }
      function U(A, e, t, n, i) {
        var o = D(t, n, i);
        var s = [];
        var a = [];
        for (var B = 0; B < e.length; ++B) {
          var g = e[B];
          if (typeof g == "string") {
            var E = c(g);
            var Q = E ? E.text : g;
            var u = A[Y[B]];
            if (E && E.type) {
              u = N(E.type) || u;
            }
            g = F(A, Q, u, o.errorCallback);
            a.push(g);
          }
          if (r.isShader(A, g)) {
            s.push(g);
          }
        }
        if (s.length !== e.length) {
          o.errorCallback("not enough shaders for program");
          y(A, a);
          return null;
        }
        var l = A.createProgram();
        s.forEach(function (e) {
          A.attachShader(l, e);
        });
        if (o.attribLocations) {
          Object.keys(o.attribLocations).forEach(function (e) {
            A.bindAttribLocation(l, o.attribLocations[e], e);
          });
        }
        var h = o.transformFeedbackVaryings;
        if (h) {
          if (h.attribs) {
            h = h.attribs;
          }
          if (!Array.isArray(h)) {
            h = Object.keys(h);
          }
          A.transformFeedbackVaryings(
            l,
            h,
            o.transformFeedbackMode || A.SEPARATE_ATTRIBS,
          );
        }
        A.linkProgram(l);
        if (!A.getProgramParameter(l, A.LINK_STATUS)) {
          var w = A.getProgramInfoLog(l);
          o.errorCallback("Error in program linking:" + w);
          A.deleteProgram(l);
          y(A, a);
          return null;
        }
        return l;
      }
      function T(A, e, t, n) {
        var i;
        var r = c(e);
        if (!r) {
          throw "*** Error: unknown script element" + e;
        }
        i = r.text;
        var o = t || N(r.type);
        if (!o) {
          throw "*** Error: unknown shader type";
        }
        return F(A, i, o, n);
      }
      function x(A, e, t, n, i) {
        var r = D(t, n, i);
        var o = [];
        for (var s = 0; s < e.length; ++s) {
          var a = F(A, e[s], A[Y[s]], r.errorCallback);
          if (!a) {
            return null;
          }
          o.push(a);
        }
        return U(A, o, r);
      }
      function R(A) {
        var e = A.name;
        return e.startsWith("gl_") || e.startsWith("webgl_");
      }
      function G(A, e) {
        var t = 0;
        function n(e, n) {
          var i;
          var r = A.getUniformLocation(e, n.name);
          var o = n.size > 1 && n.name.substr(-3) === "[0]";
          var s = n.type;
          var a = g[s];
          if (!a) {
            throw "unknown type: 0x" + s.toString(16);
          }
          if (a.bindPoint) {
            var B = t;
            t += n.size;
            i = o
              ? a.arraySetter(A, s, B, r, n.size)
              : a.setter(A, s, B, r, n.size);
          } else {
            i = a.arraySetter && o ? a.arraySetter(A, r) : a.setter(A, r);
          }
          i.location = r;
          return i;
        }
        var i = {};
        for (
          var r = A.getProgramParameter(e, A.ACTIVE_UNIFORMS), o = 0;
          o < r;
          ++o
        ) {
          var s = A.getActiveUniform(e, o);
          if (!R(s)) {
            var a = s.name;
            if (a.substr(-3) === "[0]") {
              a = a.substr(0, a.length - 3);
            }
            var B = n(e, s);
            i[a] = B;
          }
        }
        return i;
      }
      function b(A, e) {
        var t = {};
        for (
          var n = A.getProgramParameter(e, A.TRANSFORM_FEEDBACK_VARYINGS),
            i = 0;
          i < n;
          ++i
        ) {
          var r = A.getTransformFeedbackVarying(e, i);
          t[r.name] = {
            index: i,
            type: r.type,
            size: r.size,
          };
        }
        return t;
      }
      function S(A, e, t) {
        if (e.transformFeedbackInfo) {
          e = e.transformFeedbackInfo;
        }
        if (t.attribs) {
          t = t.attribs;
        }
        for (var n in t) {
          var i = e[n];
          if (i) {
            var r = t[n];
            if (r.offset) {
              A.bindBufferRange(
                A.TRANSFORM_FEEDBACK_BUFFER,
                i.index,
                r.buffer,
                r.offset,
                r.size,
              );
            } else {
              A.bindBufferBase(A.TRANSFORM_FEEDBACK_BUFFER, i.index, r.buffer);
            }
          }
        }
      }
      function H(A, e) {
        for (
          var t = A.getProgramParameter(e, A.ACTIVE_UNIFORMS),
            n = [],
            i = [],
            r = 0;
          r < t;
          ++r
        ) {
          i.push(r);
          n.push({});
          var o = A.getActiveUniform(e, r);
          if (R(o)) {
            break;
          }
          n[r].name = o.name;
        }
        [
          ["UNIFORM_TYPE", "type"],
          ["UNIFORM_SIZE", "size"],
          ["UNIFORM_BLOCK_INDEX", "blockNdx"],
          ["UNIFORM_OFFSET", "offset"],
        ].forEach(function (t) {
          var r = t[0];
          var o = t[1];
          A.getActiveUniforms(e, i, A[r]).forEach(function (A, e) {
            n[e][o] = A;
          });
        });
        var s = {};
        for (
          var a = A.getProgramParameter(e, A.ACTIVE_UNIFORM_BLOCKS), B = 0;
          B < a;
          ++B
        ) {
          var c = A.getActiveUniformBlockName(e, B);
          var g = {
            index: B,
            usedByVertexShader: A.getActiveUniformBlockParameter(
              e,
              B,
              A.UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER,
            ),
            usedByFragmentShader: A.getActiveUniformBlockParameter(
              e,
              B,
              A.UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER,
            ),
            size: A.getActiveUniformBlockParameter(
              e,
              B,
              A.UNIFORM_BLOCK_DATA_SIZE,
            ),
            uniformIndices: A.getActiveUniformBlockParameter(
              e,
              B,
              A.UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES,
            ),
          };
          g.used = g.usedByVertexSahder || g.usedByFragmentShader;
          s[c] = g;
        }
        return {
          blockSpecs: s,
          uniformData: n,
        };
      }
      var v = /\[\d+\]\.$/;
      function k(A, e, t, n) {
        var i = t.blockSpecs;
        var r = t.uniformData;
        var o = i[n];
        if (!o) {
          B("no uniform block object named:", n);
          return {
            name: n,
            uniforms: {},
          };
        }
        var s = new ArrayBuffer(o.size);
        var a = A.createBuffer();
        var c = o.index;
        A.bindBuffer(A.UNIFORM_BUFFER, a);
        A.uniformBlockBinding(e, o.index, c);
        var E = n + ".";
        if (v.test(E)) {
          E = E.replace(v, ".");
        }
        var Q = {};
        o.uniformIndices.forEach(function (A) {
          var e = r[A];
          var t = g[e.type];
          var n = t.Type;
          var i = e.size * t.size;
          var o = e.name;
          if (o.substr(0, E.length) === E) {
            o = o.substr(E.length);
          }
          Q[o] = new n(s, e.offset, i / n.BYTES_PER_ELEMENT);
        });
        return {
          name: n,
          array: s,
          asFloat: new Float32Array(s),
          buffer: a,
          uniforms: Q,
        };
      }
      function j(A, e, t) {
        var n = (e.uniformBlockSpec || e).blockSpecs[t.name];
        if (n) {
          var i = n.index;
          A.bindBufferRange(
            A.UNIFORM_BUFFER,
            i,
            t.buffer,
            t.offset || 0,
            t.array.byteLength,
          );
          return true;
        }
        return false;
      }
      function J(A, e) {
        var t = {};
        for (
          var n = A.getProgramParameter(e, A.ACTIVE_ATTRIBUTES), i = 0;
          i < n;
          ++i
        ) {
          var r = A.getActiveAttrib(e, i);
          if (!R(r)) {
            var o = A.getAttribLocation(e, r.name);
            var s = m[r.type];
            var a = s.setter(A, o, s);
            a.location = o;
            t[r.name] = a;
          }
        }
        return t;
      }
      function z(A, e) {
        for (var t in e) {
          var n = A[t];
          if (n) {
            n(e[t]);
          }
        }
      }
      function L(A, e) {
        var t = {
          program: e,
          uniformSetters: G(A, e),
          attribSetters: J(A, e),
        };
        if (i.isWebGL2(A)) {
          t.uniformBlockSpec = H(A, e);
          t.transformFeedbackInfo = b(A, e);
        }
        return t;
      }
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.axisRotate = function (A, e, t, n) {
        n = n || new i(16);
        var r = e[0];
        var o = e[1];
        var s = e[2];
        var a = Math.sqrt(r * r + o * o + s * s);
        var B = (r /= a) * r;
        var c = (o /= a) * o;
        var g = (s /= a) * s;
        var E = Math.cos(t);
        var Q = Math.sin(t);
        var u = 1 - E;
        var l = B + (1 - B) * E;
        var h = r * o * u + s * Q;
        var w = r * s * u - o * Q;
        var C = r * o * u - s * Q;
        var I = c + (1 - c) * E;
        var M = o * s * u + r * Q;
        var d = r * s * u + o * Q;
        var p = o * s * u - r * Q;
        var m = g + (1 - g) * E;
        var f = A[0];
        var F = A[1];
        var D = A[2];
        var Y = A[3];
        var N = A[4];
        var y = A[5];
        var U = A[6];
        var T = A[7];
        var x = A[8];
        var R = A[9];
        var G = A[10];
        var b = A[11];
        n[0] = l * f + h * N + w * x;
        n[1] = l * F + h * y + w * R;
        n[2] = l * D + h * U + w * G;
        n[3] = l * Y + h * T + w * b;
        n[4] = C * f + I * N + M * x;
        n[5] = C * F + I * y + M * R;
        n[6] = C * D + I * U + M * G;
        n[7] = C * Y + I * T + M * b;
        n[8] = d * f + p * N + m * x;
        n[9] = d * F + p * y + m * R;
        n[10] = d * D + p * U + m * G;
        n[11] = d * Y + p * T + m * b;
        if (A !== n) {
          n[12] = A[12];
          n[13] = A[13];
          n[14] = A[14];
          n[15] = A[15];
        }
        return n;
      };
      e.axisRotation = function (A, e, t) {
        t = t || new i(16);
        var n = A[0];
        var r = A[1];
        var o = A[2];
        var s = Math.sqrt(n * n + r * r + o * o);
        var a = (n /= s) * n;
        var B = (r /= s) * r;
        var c = (o /= s) * o;
        var g = Math.cos(e);
        var E = Math.sin(e);
        var Q = 1 - g;
        t[0] = a + (1 - a) * g;
        t[1] = n * r * Q + o * E;
        t[2] = n * o * Q - r * E;
        t[3] = 0;
        t[4] = n * r * Q - o * E;
        t[5] = B + (1 - B) * g;
        t[6] = r * o * Q + n * E;
        t[7] = 0;
        t[8] = n * o * Q + r * E;
        t[9] = r * o * Q - n * E;
        t[10] = c + (1 - c) * g;
        t[11] = 0;
        t[12] = 0;
        t[13] = 0;
        t[14] = 0;
        t[15] = 1;
        return t;
      };
      e.copy = a;
      e.frustum = function (A, e, t, n, r, o, s) {
        s = s || new i(16);
        var a = e - A;
        var B = n - t;
        var c = r - o;
        s[0] = (r * 2) / a;
        s[1] = 0;
        s[2] = 0;
        s[3] = 0;
        s[4] = 0;
        s[5] = (r * 2) / B;
        s[6] = 0;
        s[7] = 0;
        s[8] = (A + e) / a;
        s[9] = (n + t) / B;
        s[10] = o / c;
        s[11] = -1;
        s[12] = 0;
        s[13] = 0;
        s[14] = (r * o) / c;
        s[15] = 0;
        return s;
      };
      e.getAxis = function (A, e, t) {
        t = t || n.create();
        var i = e * 4;
        t[0] = A[i + 0];
        t[1] = A[i + 1];
        t[2] = A[i + 2];
        return t;
      };
      e.getTranslation = function (A, e) {
        (e = e || n.create())[0] = A[12];
        e[1] = A[13];
        e[2] = A[14];
        return e;
      };
      e.identity = B;
      e.inverse = c;
      e.lookAt = function (A, e, t, a) {
        a = a || new i(16);
        var B = r;
        var c = o;
        var g = s;
        n.normalize(n.subtract(A, e, g), g);
        n.normalize(n.cross(t, g, B), B);
        n.normalize(n.cross(g, B, c), c);
        a[0] = B[0];
        a[1] = B[1];
        a[2] = B[2];
        a[3] = 0;
        a[4] = c[0];
        a[5] = c[1];
        a[6] = c[2];
        a[7] = 0;
        a[8] = g[0];
        a[9] = g[1];
        a[10] = g[2];
        a[11] = 0;
        a[12] = A[0];
        a[13] = A[1];
        a[14] = A[2];
        a[15] = 1;
        return a;
      };
      e.multiply = function (A, e, t) {
        t = t || new i(16);
        var n = A[0];
        var r = A[1];
        var o = A[2];
        var s = A[3];
        var a = A[4];
        var B = A[5];
        var c = A[6];
        var g = A[7];
        var E = A[8];
        var Q = A[9];
        var u = A[10];
        var l = A[11];
        var h = A[12];
        var w = A[13];
        var C = A[14];
        var I = A[15];
        var M = e[0];
        var d = e[1];
        var p = e[2];
        var m = e[3];
        var f = e[4];
        var F = e[5];
        var D = e[6];
        var Y = e[7];
        var N = e[8];
        var y = e[9];
        var U = e[10];
        var T = e[11];
        var x = e[12];
        var R = e[13];
        var G = e[14];
        var b = e[15];
        t[0] = n * M + a * d + E * p + h * m;
        t[1] = r * M + B * d + Q * p + w * m;
        t[2] = o * M + c * d + u * p + C * m;
        t[3] = s * M + g * d + l * p + I * m;
        t[4] = n * f + a * F + E * D + h * Y;
        t[5] = r * f + B * F + Q * D + w * Y;
        t[6] = o * f + c * F + u * D + C * Y;
        t[7] = s * f + g * F + l * D + I * Y;
        t[8] = n * N + a * y + E * U + h * T;
        t[9] = r * N + B * y + Q * U + w * T;
        t[10] = o * N + c * y + u * U + C * T;
        t[11] = s * N + g * y + l * U + I * T;
        t[12] = n * x + a * R + E * G + h * b;
        t[13] = r * x + B * R + Q * G + w * b;
        t[14] = o * x + c * R + u * G + C * b;
        t[15] = s * x + g * R + l * G + I * b;
        return t;
      };
      e.negate = function (A, e) {
        (e = e || new i(16))[0] = -A[0];
        e[1] = -A[1];
        e[2] = -A[2];
        e[3] = -A[3];
        e[4] = -A[4];
        e[5] = -A[5];
        e[6] = -A[6];
        e[7] = -A[7];
        e[8] = -A[8];
        e[9] = -A[9];
        e[10] = -A[10];
        e[11] = -A[11];
        e[12] = -A[12];
        e[13] = -A[13];
        e[14] = -A[14];
        e[15] = -A[15];
        return e;
      };
      e.ortho = function (A, e, t, n, r, o, s) {
        (s = s || new i(16))[0] = 2 / (e - A);
        s[1] = 0;
        s[2] = 0;
        s[3] = 0;
        s[4] = 0;
        s[5] = 2 / (n - t);
        s[6] = 0;
        s[7] = 0;
        s[8] = 0;
        s[9] = 0;
        s[10] = 2 / (r - o);
        s[11] = 0;
        s[12] = (e + A) / (A - e);
        s[13] = (n + t) / (t - n);
        s[14] = (o + r) / (r - o);
        s[15] = 1;
        return s;
      };
      e.perspective = function (A, e, t, n, r) {
        r = r || new i(16);
        var o = Math.tan(Math.PI * 0.5 - A * 0.5);
        var s = 1 / (t - n);
        r[0] = o / e;
        r[1] = 0;
        r[2] = 0;
        r[3] = 0;
        r[4] = 0;
        r[5] = o;
        r[6] = 0;
        r[7] = 0;
        r[8] = 0;
        r[9] = 0;
        r[10] = (t + n) * s;
        r[11] = -1;
        r[12] = 0;
        r[13] = 0;
        r[14] = t * n * s * 2;
        r[15] = 0;
        return r;
      };
      e.rotateX = function (A, e, t) {
        t = t || new i(16);
        var n = A[4];
        var r = A[5];
        var o = A[6];
        var s = A[7];
        var a = A[8];
        var B = A[9];
        var c = A[10];
        var g = A[11];
        var E = Math.cos(e);
        var Q = Math.sin(e);
        t[4] = E * n + Q * a;
        t[5] = E * r + Q * B;
        t[6] = E * o + Q * c;
        t[7] = E * s + Q * g;
        t[8] = E * a - Q * n;
        t[9] = E * B - Q * r;
        t[10] = E * c - Q * o;
        t[11] = E * g - Q * s;
        if (A !== t) {
          t[0] = A[0];
          t[1] = A[1];
          t[2] = A[2];
          t[3] = A[3];
          t[12] = A[12];
          t[13] = A[13];
          t[14] = A[14];
          t[15] = A[15];
        }
        return t;
      };
      e.rotateY = function (A, e, t) {
        t = t || new i(16);
        var n = A[0];
        var r = A[1];
        var o = A[2];
        var s = A[3];
        var a = A[8];
        var B = A[9];
        var c = A[10];
        var g = A[11];
        var E = Math.cos(e);
        var Q = Math.sin(e);
        t[0] = E * n - Q * a;
        t[1] = E * r - Q * B;
        t[2] = E * o - Q * c;
        t[3] = E * s - Q * g;
        t[8] = E * a + Q * n;
        t[9] = E * B + Q * r;
        t[10] = E * c + Q * o;
        t[11] = E * g + Q * s;
        if (A !== t) {
          t[4] = A[4];
          t[5] = A[5];
          t[6] = A[6];
          t[7] = A[7];
          t[12] = A[12];
          t[13] = A[13];
          t[14] = A[14];
          t[15] = A[15];
        }
        return t;
      };
      e.rotateZ = function (A, e, t) {
        t = t || new i(16);
        var n = A[0];
        var r = A[1];
        var o = A[2];
        var s = A[3];
        var a = A[4];
        var B = A[5];
        var c = A[6];
        var g = A[7];
        var E = Math.cos(e);
        var Q = Math.sin(e);
        t[0] = E * n + Q * a;
        t[1] = E * r + Q * B;
        t[2] = E * o + Q * c;
        t[3] = E * s + Q * g;
        t[4] = E * a - Q * n;
        t[5] = E * B - Q * r;
        t[6] = E * c - Q * o;
        t[7] = E * g - Q * s;
        if (A !== t) {
          t[8] = A[8];
          t[9] = A[9];
          t[10] = A[10];
          t[11] = A[11];
          t[12] = A[12];
          t[13] = A[13];
          t[14] = A[14];
          t[15] = A[15];
        }
        return t;
      };
      e.rotationX = function (A, e) {
        e = e || new i(16);
        var t = Math.cos(A);
        var n = Math.sin(A);
        e[0] = 1;
        e[1] = 0;
        e[2] = 0;
        e[3] = 0;
        e[4] = 0;
        e[5] = t;
        e[6] = n;
        e[7] = 0;
        e[8] = 0;
        e[9] = -n;
        e[10] = t;
        e[11] = 0;
        e[12] = 0;
        e[13] = 0;
        e[14] = 0;
        e[15] = 1;
        return e;
      };
      e.rotationY = function (A, e) {
        e = e || new i(16);
        var t = Math.cos(A);
        var n = Math.sin(A);
        e[0] = t;
        e[1] = 0;
        e[2] = -n;
        e[3] = 0;
        e[4] = 0;
        e[5] = 1;
        e[6] = 0;
        e[7] = 0;
        e[8] = n;
        e[9] = 0;
        e[10] = t;
        e[11] = 0;
        e[12] = 0;
        e[13] = 0;
        e[14] = 0;
        e[15] = 1;
        return e;
      };
      e.rotationZ = function (A, e) {
        e = e || new i(16);
        var t = Math.cos(A);
        var n = Math.sin(A);
        e[0] = t;
        e[1] = n;
        e[2] = 0;
        e[3] = 0;
        e[4] = -n;
        e[5] = t;
        e[6] = 0;
        e[7] = 0;
        e[8] = 0;
        e[9] = 0;
        e[10] = 1;
        e[11] = 0;
        e[12] = 0;
        e[13] = 0;
        e[14] = 0;
        e[15] = 1;
        return e;
      };
      e.scale = function (A, e, t) {
        t = t || new i(16);
        var n = e[0];
        var r = e[1];
        var o = e[2];
        t[0] = n * A[0];
        t[1] = n * A[1];
        t[2] = n * A[2];
        t[3] = n * A[3];
        t[4] = r * A[4];
        t[5] = r * A[5];
        t[6] = r * A[6];
        t[7] = r * A[7];
        t[8] = o * A[8];
        t[9] = o * A[9];
        t[10] = o * A[10];
        t[11] = o * A[11];
        if (A !== t) {
          t[12] = A[12];
          t[13] = A[13];
          t[14] = A[14];
          t[15] = A[15];
        }
        return t;
      };
      e.scaling = function (A, e) {
        (e = e || new i(16))[0] = A[0];
        e[1] = 0;
        e[2] = 0;
        e[3] = 0;
        e[4] = 0;
        e[5] = A[1];
        e[6] = 0;
        e[7] = 0;
        e[8] = 0;
        e[9] = 0;
        e[10] = A[2];
        e[11] = 0;
        e[12] = 0;
        e[13] = 0;
        e[14] = 0;
        e[15] = 1;
        return e;
      };
      e.setAxis = function (A, e, t, n) {
        if (n !== A) {
          n = a(A, n);
        }
        var i = t * 4;
        n[i + 0] = e[0];
        n[i + 1] = e[1];
        n[i + 2] = e[2];
        return n;
      };
      e.setDefaultType = function (A) {
        var e = i;
        i = A;
        return e;
      };
      e.setTranslation = function (A, e, t) {
        t = t || B();
        if (A !== t) {
          t[0] = A[0];
          t[1] = A[1];
          t[2] = A[2];
          t[3] = A[3];
          t[4] = A[4];
          t[5] = A[5];
          t[6] = A[6];
          t[7] = A[7];
          t[8] = A[8];
          t[9] = A[9];
          t[10] = A[10];
          t[11] = A[11];
        }
        t[12] = e[0];
        t[13] = e[1];
        t[14] = e[2];
        t[15] = 1;
        return t;
      };
      e.transformDirection = function (A, e, t) {
        t = t || n.create();
        var i = e[0];
        var r = e[1];
        var o = e[2];
        t[0] = i * A[0] + r * A[4] + o * A[8];
        t[1] = i * A[1] + r * A[5] + o * A[9];
        t[2] = i * A[2] + r * A[6] + o * A[10];
        return t;
      };
      e.transformNormal = function (A, e, t) {
        t = t || n.create();
        var i = c(A);
        var r = e[0];
        var o = e[1];
        var s = e[2];
        t[0] = r * i[0] + o * i[1] + s * i[2];
        t[1] = r * i[4] + o * i[5] + s * i[6];
        t[2] = r * i[8] + o * i[9] + s * i[10];
        return t;
      };
      e.transformPoint = function (A, e, t) {
        t = t || n.create();
        var i = e[0];
        var r = e[1];
        var o = e[2];
        var s = i * A[3] + r * A[7] + o * A[11] + A[15];
        t[0] = (i * A[0] + r * A[4] + o * A[8] + A[12]) / s;
        t[1] = (i * A[1] + r * A[5] + o * A[9] + A[13]) / s;
        t[2] = (i * A[2] + r * A[6] + o * A[10] + A[14]) / s;
        return t;
      };
      e.translate = function (A, e, t) {
        t = t || new i(16);
        var n = e[0];
        var r = e[1];
        var o = e[2];
        var s = A[0];
        var a = A[1];
        var B = A[2];
        var c = A[3];
        var g = A[4];
        var E = A[5];
        var Q = A[6];
        var u = A[7];
        var l = A[8];
        var h = A[9];
        var w = A[10];
        var C = A[11];
        var I = A[12];
        var M = A[13];
        var d = A[14];
        var p = A[15];
        if (A !== t) {
          t[0] = s;
          t[1] = a;
          t[2] = B;
          t[3] = c;
          t[4] = g;
          t[5] = E;
          t[6] = Q;
          t[7] = u;
          t[8] = l;
          t[9] = h;
          t[10] = w;
          t[11] = C;
        }
        t[12] = s * n + g * r + l * o + I;
        t[13] = a * n + E * r + h * o + M;
        t[14] = B * n + Q * r + w * o + d;
        t[15] = c * n + u * r + C * o + p;
        return t;
      };
      e.translation = function (A, e) {
        (e = e || new i(16))[0] = 1;
        e[1] = 0;
        e[2] = 0;
        e[3] = 0;
        e[4] = 0;
        e[5] = 1;
        e[6] = 0;
        e[7] = 0;
        e[8] = 0;
        e[9] = 0;
        e[10] = 1;
        e[11] = 0;
        e[12] = A[0];
        e[13] = A[1];
        e[14] = A[2];
        e[15] = 1;
        return e;
      };
      e.transpose = function (A, e) {
        var t;
        if ((e = e || new i(16)) === A) {
          t = A[1];
          A[1] = A[4];
          A[4] = t;
          t = A[2];
          A[2] = A[8];
          A[8] = t;
          t = A[3];
          A[3] = A[12];
          A[12] = t;
          t = A[6];
          A[6] = A[9];
          A[9] = t;
          t = A[7];
          A[7] = A[13];
          A[13] = t;
          t = A[11];
          A[11] = A[14];
          A[14] = t;
          return e;
        }
        var n = A[0];
        var r = A[1];
        var o = A[2];
        var s = A[3];
        var a = A[4];
        var B = A[5];
        var c = A[6];
        var g = A[7];
        var E = A[8];
        var Q = A[9];
        var u = A[10];
        var l = A[11];
        var h = A[12];
        var w = A[13];
        var C = A[14];
        var I = A[15];
        e[0] = n;
        e[1] = a;
        e[2] = E;
        e[3] = h;
        e[4] = r;
        e[5] = B;
        e[6] = Q;
        e[7] = w;
        e[8] = o;
        e[9] = c;
        e[10] = u;
        e[11] = C;
        e[12] = s;
        e[13] = g;
        e[14] = l;
        e[15] = I;
        return e;
      };
      var n = (function (A) {
        if (A && A.__esModule) {
          return A;
        }
        var e = {};
        if (A != null) {
          for (var t in A) {
            if (Object.prototype.hasOwnProperty.call(A, t)) {
              var n =
                Object.defineProperty && Object.getOwnPropertyDescriptor
                  ? Object.getOwnPropertyDescriptor(A, t)
                  : {};
              if (n.get || n.set) {
                Object.defineProperty(e, t, n);
              } else {
                e[t] = A[t];
              }
            }
          }
        }
        e.default = A;
        return e;
      })(t(3));
      var i = Float32Array;
      var r = n.create();
      var o = n.create();
      var s = n.create();
      function a(A, e) {
        (e = e || new i(16))[0] = A[0];
        e[1] = A[1];
        e[2] = A[2];
        e[3] = A[3];
        e[4] = A[4];
        e[5] = A[5];
        e[6] = A[6];
        e[7] = A[7];
        e[8] = A[8];
        e[9] = A[9];
        e[10] = A[10];
        e[11] = A[11];
        e[12] = A[12];
        e[13] = A[13];
        e[14] = A[14];
        e[15] = A[15];
        return e;
      }
      function B(A) {
        (A = A || new i(16))[0] = 1;
        A[1] = 0;
        A[2] = 0;
        A[3] = 0;
        A[4] = 0;
        A[5] = 1;
        A[6] = 0;
        A[7] = 0;
        A[8] = 0;
        A[9] = 0;
        A[10] = 1;
        A[11] = 0;
        A[12] = 0;
        A[13] = 0;
        A[14] = 0;
        A[15] = 1;
        return A;
      }
      function c(A, e) {
        e = e || new i(16);
        var t = A[0];
        var n = A[1];
        var r = A[2];
        var o = A[3];
        var s = A[4];
        var a = A[5];
        var B = A[6];
        var c = A[7];
        var g = A[8];
        var E = A[9];
        var Q = A[10];
        var u = A[11];
        var l = A[12];
        var h = A[13];
        var w = A[14];
        var C = A[15];
        var I = Q * C;
        var M = w * u;
        var d = B * C;
        var p = w * c;
        var m = B * u;
        var f = Q * c;
        var F = r * C;
        var D = w * o;
        var Y = r * u;
        var N = Q * o;
        var y = r * c;
        var U = B * o;
        var T = g * h;
        var x = l * E;
        var R = s * h;
        var G = l * a;
        var b = s * E;
        var S = g * a;
        var H = t * h;
        var v = l * n;
        var k = t * E;
        var j = g * n;
        var J = t * a;
        var z = s * n;
        var L = I * a + p * E + m * h - (M * a + d * E + f * h);
        var O = M * n + F * E + N * h - (I * n + D * E + Y * h);
        var P = d * n + D * a + y * h - (p * n + F * a + U * h);
        var V = f * n + Y * a + U * E - (m * n + N * a + y * E);
        var W = 1 / (t * L + s * O + g * P + l * V);
        e[0] = W * L;
        e[1] = W * O;
        e[2] = W * P;
        e[3] = W * V;
        e[4] = W * (M * s + d * g + f * l - (I * s + p * g + m * l));
        e[5] = W * (I * t + D * g + Y * l - (M * t + F * g + N * l));
        e[6] = W * (p * t + F * s + U * l - (d * t + D * s + y * l));
        e[7] = W * (m * t + N * s + y * g - (f * t + Y * s + U * g));
        e[8] = W * (T * c + G * u + b * C - (x * c + R * u + S * C));
        e[9] = W * (x * o + H * u + j * C - (T * o + v * u + k * C));
        e[10] = W * (R * o + v * c + J * C - (G * o + H * c + z * C));
        e[11] = W * (S * o + k * c + z * u - (b * o + j * c + J * u));
        e[12] = W * (R * Q + S * w + x * B - (b * w + T * B + G * Q));
        e[13] = W * (k * w + T * r + v * Q - (H * Q + j * w + x * r));
        e[14] = W * (H * B + z * w + G * r - (J * w + R * r + v * B));
        e[15] = W * (J * Q + b * r + j * B - (k * B + z * Q + S * r));
        return e;
      }
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.createAttribsFromArrays = h;
      e.createBuffersFromArrays = function (A, e) {
        var t = {};
        Object.keys(e).forEach(function (n) {
          t[n] = C(A, e[n], n);
        });
        if (e.indices) {
          t.numElements = e.indices.length;
          t.elementType = n.getGLTypeForTypedArray(l(e.indices), "indices");
        } else {
          t.numElements = (function (A) {
            for (var e, t = 0; t < w.length && !((e = w[t]) in A); ++t);
            if (ii === w.length) {
              e = Object.keys(A)[0];
            }
            var n = A[e];
            var i = c(n).length;
            var r = u(n, e);
            var o = i / r;
            if (i % r > 0) {
              throw "numComponents " + r + " not correct for length " + i;
            }
            return o;
          })(e);
        }
        return t;
      };
      e.createBufferFromArray = C;
      e.createBufferFromTypedArray = a;
      e.createBufferInfoFromArrays = function (A, e) {
        var t = {
          attribs: h(A, e),
        };
        var i = e.indices;
        if (i) {
          var r = l(i, "indices");
          t.indices = a(A, r, A.ELEMENT_ARRAY_BUFFER);
          t.numElements = r.length;
          t.elementType = n.getGLTypeForTypedArray(r);
        } else {
          t.numElements = (function (A, e) {
            var t;
            var n;
            for (
              n = 0;
              n < w.length &&
              !((t = w[n]) in e) &&
              !((t = o.attribPrefix + t) in e);
              ++n
            );
            if (n === w.length) {
              t = Object.keys(e)[0];
            }
            var i = e[t];
            A.bindBuffer(A.ARRAY_BUFFER, i.buffer);
            var r = A.getBufferParameter(A.ARRAY_BUFFER, A.BUFFER_SIZE);
            A.bindBuffer(A.ARRAY_BUFFER, null);
            var s = (function (A, e) {
              if (e === A.BYTE || e === A.UNSIGNED_BYTE) {
                return 1;
              } else if (e === A.SHORT || e === A.UNSIGNED_SHORT) {
                return 2;
              } else if (e === A.INT || e === A.UNSIGNED_INT || e === A.FLOAT) {
                return 4;
              } else {
                return 0;
              }
            })(A, i.type);
            var a = r / s;
            var B = i.numComponents || i.size;
            var c = a / B;
            if (c % 1 != 0) {
              throw "numComponents " + B + " not correct for length " + length;
            }
            return c;
          })(A, t.attribs);
        }
        return t;
      };
      e.setAttribInfoBufferFromArray = function (A, e, t, n) {
        t = l(t);
        if (n !== undefined) {
          A.bindBuffer(A.ARRAY_BUFFER, e.buffer);
          A.bufferSubData(A.ARRAY_BUFFER, n, t);
        } else {
          s(A, A.ARRAY_BUFFER, e.buffer, t, e.drawType);
        }
      };
      e.setAttributePrefix = function (A) {
        o.attribPrefix = A;
      };
      e.setAttributeDefaults_ = function (A) {
        i.copyExistingProperties(A, o);
      };
      e.getNumComponents_ = u;
      e.getArray_ = c;
      var n = r(t(1));
      var i = r(t(0));
      function r(A) {
        if (A && A.__esModule) {
          return A;
        }
        var e = {};
        if (A != null) {
          for (var t in A) {
            if (Object.prototype.hasOwnProperty.call(A, t)) {
              var n =
                Object.defineProperty && Object.getOwnPropertyDescriptor
                  ? Object.getOwnPropertyDescriptor(A, t)
                  : {};
              if (n.get || n.set) {
                Object.defineProperty(e, t, n);
              } else {
                e[t] = A[t];
              }
            }
          }
        }
        e.default = A;
        return e;
      }
      var o = {
        attribPrefix: "",
      };
      function s(A, e, t, n, i) {
        A.bindBuffer(e, t);
        A.bufferData(e, n, i || A.STATIC_DRAW);
      }
      function a(A, e, t, n) {
        if (i.isBuffer(A, e)) {
          return e;
        }
        t = t || A.ARRAY_BUFFER;
        var r = A.createBuffer();
        s(A, t, r, e, n);
        return r;
      }
      function B(A) {
        return A === "indices";
      }
      function c(A) {
        if (A.length) {
          return A;
        } else {
          return A.data;
        }
      }
      var g = /coord|texture/i;
      var E = /color|colour/i;
      function Q(A, e) {
        var t;
        if (e % (t = g.test(A) ? 2 : E.test(A) ? 4 : 3) > 0) {
          throw (
            "Can not guess numComponents for attribute '" +
            A +
            "'. Tried " +
            t +
            " but " +
            e +
            " values is not evenly divisible by " +
            t +
            ". You should specify it."
          );
        }
        return t;
      }
      function u(A, e) {
        return A.numComponents || A.size || Q(e, c(A).length);
      }
      function l(A, e) {
        if (n.isArrayBuffer(A)) {
          return A;
        }
        if (n.isArrayBuffer(A.data)) {
          return A.data;
        }
        if (Array.isArray(A)) {
          A = {
            data: A,
          };
        }
        var t = A.type;
        t ||= B(e) ? Uint16Array : Float32Array;
        return new t(A.data);
      }
      function h(A, e) {
        var t = {};
        Object.keys(e).forEach(function (i) {
          if (!B(i)) {
            var r;
            var s;
            var c;
            var g;
            var E;
            var h = e[i];
            var w = h.attrib || h.name || h.attribName || o.attribPrefix + i;
            if (typeof h == "number" || typeof h.data == "number") {
              E = h.data || h;
              var C = h.type || Float32Array;
              var I = E * C.BYTES_PER_ELEMENT;
              s = n.getGLTypeForTypedArrayType(C);
              c =
                h.normalize !== undefined
                  ? h.normalize
                  : (d = C) === Int8Array || d === Uint8Array;
              g = h.numComponents || h.size || Q(i, E);
              r = A.createBuffer();
              A.bindBuffer(A.ARRAY_BUFFER, r);
              A.bufferData(A.ARRAY_BUFFER, I, h.drawType || A.STATIC_DRAW);
            } else {
              var M = l(h, i);
              r = a(A, M, undefined, h.drawType);
              s = n.getGLTypeForTypedArray(M);
              c =
                h.normalize !== undefined
                  ? h.normalize
                  : (function (A) {
                      return A instanceof Int8Array || A instanceof Uint8Array;
                    })(M);
              g = u(h, i);
              E = M.length;
            }
            t[w] = {
              buffer: r,
              numComponents: g,
              type: s,
              normalize: c,
              stride: h.stride || 0,
              offset: h.offset || 0,
              divisor: h.divisor === undefined ? undefined : h.divisor,
              drawType: h.drawType,
            };
          }
          var d;
        });
        A.bindBuffer(A.ARRAY_BUFFER, null);
        return t;
      }
      var w = ["position", "positions", "a_position"];
      function C(A, e, t) {
        var n = t === "indices" ? A.ELEMENT_ARRAY_BUFFER : A.ARRAY_BUFFER;
        return a(A, l(e, t), n);
      }
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.setTextureDefaults_ = function (A) {
        o.copyExistingProperties(A, B);
        if (A.textureColor) {
          m(A.textureColor);
        }
      };
      e.createSampler = x;
      e.createSamplers = function (A, e) {
        var t = {};
        Object.keys(e).forEach(function (n) {
          t[n] = x(A, e[n]);
        });
        return t;
      };
      e.setSamplerParameters = T;
      e.createTexture = W;
      e.setEmptyTexture = V;
      e.setTextureFromArray = P;
      e.loadTextureFromUrl = z;
      e.setTextureFromElement = H;
      e.setTextureFilteringForSize = R;
      e.setTextureParameters = U;
      e.setDefaultTextureColor = m;
      e.createTextures = function (A, e, t) {
        t = t || v;
        var n = 0;
        var i = [];
        var r = {};
        var o = {};
        function s() {
          if (n === 0) {
            setTimeout(function () {
              t(i.length ? i : undefined, r, o);
            }, 0);
          }
        }
        Object.keys(e).forEach(function (t) {
          var a;
          var B;
          var c = e[t];
          if (
            typeof (B = c.src) == "string" ||
            (Array.isArray(B) && typeof B[0] == "string")
          ) {
            a = function (A, e, r) {
              o[t] = r;
              --n;
              if (A) {
                i.push(A);
              }
              s();
            };
            ++n;
          }
          r[t] = W(A, c, a);
        });
        s();
        return r;
      };
      e.resizeTexture = function (A, e, t, n, i) {
        n = n || t.width;
        i = i || t.height;
        var r = t.target || A.TEXTURE_2D;
        A.bindTexture(r, e);
        var o;
        var s = t.level || 0;
        var a = t.internalFormat || t.format || A.RGBA;
        var B = I(a);
        var g = t.format || B.format;
        var E = t.src;
        o =
          E && (c(E) || (Array.isArray(E) && typeof E[0] == "number"))
            ? t.type || d(A, E, B.type)
            : t.type || B.type;
        if (r === A.TEXTURE_CUBE_MAP) {
          for (var Q = 0; Q < 6; ++Q) {
            A.texImage2D(
              A.TEXTURE_CUBE_MAP_POSITIVE_X + Q,
              s,
              a,
              n,
              i,
              0,
              g,
              o,
              null,
            );
          }
        } else {
          A.texImage2D(r, s, a, n, i, 0, g, o, null);
        }
      };
      e.getNumComponentsForFormat = function (A) {
        var e = u[A];
        if (!e) {
          throw "unknown format: " + A;
        }
        return e.numColorComponents;
      };
      e.getBytesPerElementForInternalFormat = C;
      var n;
      var i = a(t(4));
      var r = a(t(1));
      var o = a(t(0));
      var s =
        (n = t(2)) && n.__esModule
          ? n
          : {
              default: n,
            };
      function a(A) {
        if (A && A.__esModule) {
          return A;
        }
        var e = {};
        if (A != null) {
          for (var t in A) {
            if (Object.prototype.hasOwnProperty.call(A, t)) {
              var n =
                Object.defineProperty && Object.getOwnPropertyDescriptor
                  ? Object.getOwnPropertyDescriptor(A, t)
                  : {};
              if (n.get || n.set) {
                Object.defineProperty(e, t, n);
              } else {
                e[t] = A[t];
              }
            }
          }
        }
        e.default = A;
        return e;
      }
      var B = {
        textureColor: new Uint8Array([128, 192, 255, 255]),
        textureOptions: {},
        crossOrigin: undefined,
      };
      var c = r.isArrayBuffer;
      var g =
        s.default.document && s.default.document.createElement
          ? s.default.document.createElement("canvas").getContext("2d")
          : null;
      var E = 6407;
      var Q = 33319;
      var u = {};
      var l = u;
      l[6406] = {
        numColorComponents: 1,
      };
      l[6409] = {
        numColorComponents: 1,
      };
      l[6410] = {
        numColorComponents: 2,
      };
      l[E] = {
        numColorComponents: 3,
      };
      l[6408] = {
        numColorComponents: 4,
      };
      l[6403] = {
        numColorComponents: 1,
      };
      l[36244] = {
        numColorComponents: 1,
      };
      l[Q] = {
        numColorComponents: 2,
      };
      l[33320] = {
        numColorComponents: 2,
      };
      l[E] = {
        numColorComponents: 3,
      };
      l[36248] = {
        numColorComponents: 3,
      };
      l[6408] = {
        numColorComponents: 4,
      };
      l[36249] = {
        numColorComponents: 4,
      };
      l[6402] = {
        numColorComponents: 1,
      };
      l[34041] = {
        numColorComponents: 2,
      };
      var h = {};
      var w = h;
      function C(A, e) {
        var t = h[A];
        if (!t) {
          throw "unknown internal format";
        }
        var n = t.bytesPerElementMap[e];
        if (n === undefined) {
          throw "unknown internal format";
        }
        return n;
      }
      function I(A) {
        var e = h[A];
        if (!e) {
          throw "unknown internal format";
        }
        return {
          format: e.textureFormat,
          type: Array.isArray(e.type) ? e.type[0] : e.type,
        };
      }
      function M(A) {
        return (A & (A - 1)) == 0;
      }
      function d(A, e, t) {
        if (c(e)) {
          return r.getGLTypeForTypedArray(e);
        } else {
          return t || A.UNSIGNED_BYTE;
        }
      }
      function p(A, e, t, n, i) {
        if (i % 1 != 0) {
          throw "can't guess dimensions";
        }
        if (t || n) {
          if (n) {
            if (!t && (t = i / n) % 1) {
              throw "can't guess dimensions";
            }
          } else if ((n = i / t) % 1) {
            throw "can't guess dimensions";
          }
        } else {
          var r = Math.sqrt(i / (e === A.TEXTURE_CUBE_MAP ? 6 : 1));
          if (r % 1 == 0) {
            t = r;
            n = r;
          } else {
            t = i;
            n = 1;
          }
        }
        return {
          width: t,
          height: n,
        };
      }
      function m(A) {
        B.textureColor = new Uint8Array([
          A[0] * 255,
          A[1] * 255,
          A[2] * 255,
          A[3] * 255,
        ]);
      }
      w[6406] = {
        textureFormat: 6406,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: [1, 2, 2, 4],
        type: [5121, 5131, 36193, 5126],
      };
      w[6409] = {
        textureFormat: 6409,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: [1, 2, 2, 4],
        type: [5121, 5131, 36193, 5126],
      };
      w[6410] = {
        textureFormat: 6410,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: [2, 4, 4, 8],
        type: [5121, 5131, 36193, 5126],
      };
      w[E] = {
        textureFormat: E,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: [3, 6, 6, 12, 2],
        type: [5121, 5131, 36193, 5126, 33635],
      };
      w[6408] = {
        textureFormat: 6408,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: [4, 8, 8, 16, 2, 2],
        type: [5121, 5131, 36193, 5126, 32819, 32820],
      };
      w[33321] = {
        textureFormat: 6403,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: 1,
        type: 5121,
      };
      w[36756] = {
        textureFormat: 6403,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: 1,
        type: 5120,
      };
      w[33325] = {
        textureFormat: 6403,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: [4, 2],
        type: [5126, 5131],
      };
      w[33326] = {
        textureFormat: 6403,
        colorRenderable: false,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 5126,
      };
      w[33330] = {
        textureFormat: 36244,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 1,
        type: 5121,
      };
      w[33329] = {
        textureFormat: 36244,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 1,
        type: 5120,
      };
      w[33332] = {
        textureFormat: 36244,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 2,
        type: 5123,
      };
      w[33331] = {
        textureFormat: 36244,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 2,
        type: 5122,
      };
      w[33334] = {
        textureFormat: 36244,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 5125,
      };
      w[33333] = {
        textureFormat: 36244,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 5124,
      };
      w[33323] = {
        textureFormat: Q,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: 2,
        type: 5121,
      };
      w[36757] = {
        textureFormat: Q,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: 2,
        type: 5120,
      };
      w[33327] = {
        textureFormat: Q,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: [8, 4],
        type: [5126, 5131],
      };
      w[33328] = {
        textureFormat: Q,
        colorRenderable: false,
        textureFilterable: false,
        bytesPerElement: 8,
        type: 5126,
      };
      w[33336] = {
        textureFormat: 33320,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 2,
        type: 5121,
      };
      w[33335] = {
        textureFormat: 33320,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 2,
        type: 5120,
      };
      w[33338] = {
        textureFormat: 33320,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 5123,
      };
      w[33337] = {
        textureFormat: 33320,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 5122,
      };
      w[33340] = {
        textureFormat: 33320,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 8,
        type: 5125,
      };
      w[33339] = {
        textureFormat: 33320,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 8,
        type: 5124,
      };
      w[32849] = {
        textureFormat: E,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: 3,
        type: 5121,
      };
      w[35905] = {
        textureFormat: E,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: 3,
        type: 5121,
      };
      w[36194] = {
        textureFormat: E,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: [3, 2],
        type: [5121, 33635],
      };
      w[36758] = {
        textureFormat: E,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: 3,
        type: 5120,
      };
      w[35898] = {
        textureFormat: E,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: [12, 6, 4],
        type: [5126, 5131, 35899],
      };
      w[35901] = {
        textureFormat: E,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: [12, 6, 4],
        type: [5126, 5131, 35902],
      };
      w[34843] = {
        textureFormat: E,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: [12, 6],
        type: [5126, 5131],
      };
      w[34837] = {
        textureFormat: E,
        colorRenderable: false,
        textureFilterable: false,
        bytesPerElement: 12,
        type: 5126,
      };
      w[36221] = {
        textureFormat: 36248,
        colorRenderable: false,
        textureFilterable: false,
        bytesPerElement: 3,
        type: 5121,
      };
      w[36239] = {
        textureFormat: 36248,
        colorRenderable: false,
        textureFilterable: false,
        bytesPerElement: 3,
        type: 5120,
      };
      w[36215] = {
        textureFormat: 36248,
        colorRenderable: false,
        textureFilterable: false,
        bytesPerElement: 6,
        type: 5123,
      };
      w[36233] = {
        textureFormat: 36248,
        colorRenderable: false,
        textureFilterable: false,
        bytesPerElement: 6,
        type: 5122,
      };
      w[36209] = {
        textureFormat: 36248,
        colorRenderable: false,
        textureFilterable: false,
        bytesPerElement: 12,
        type: 5125,
      };
      w[36227] = {
        textureFormat: 36248,
        colorRenderable: false,
        textureFilterable: false,
        bytesPerElement: 12,
        type: 5124,
      };
      w[32856] = {
        textureFormat: 6408,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: 4,
        type: 5121,
      };
      w[35907] = {
        textureFormat: 6408,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: 4,
        type: 5121,
      };
      w[36759] = {
        textureFormat: 6408,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: 4,
        type: 5120,
      };
      w[32855] = {
        textureFormat: 6408,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: [4, 2, 4],
        type: [5121, 32820, 33640],
      };
      w[32854] = {
        textureFormat: 6408,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: [4, 2],
        type: [5121, 32819],
      };
      w[32857] = {
        textureFormat: 6408,
        colorRenderable: true,
        textureFilterable: true,
        bytesPerElement: 4,
        type: 33640,
      };
      w[34842] = {
        textureFormat: 6408,
        colorRenderable: false,
        textureFilterable: true,
        bytesPerElement: [16, 8],
        type: [5126, 5131],
      };
      w[34836] = {
        textureFormat: 6408,
        colorRenderable: false,
        textureFilterable: false,
        bytesPerElement: 16,
        type: 5126,
      };
      w[36220] = {
        textureFormat: 36249,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 5121,
      };
      w[36238] = {
        textureFormat: 36249,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 5120,
      };
      w[36975] = {
        textureFormat: 36249,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 33640,
      };
      w[36214] = {
        textureFormat: 36249,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 8,
        type: 5123,
      };
      w[36232] = {
        textureFormat: 36249,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 8,
        type: 5122,
      };
      w[36226] = {
        textureFormat: 36249,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 16,
        type: 5124,
      };
      w[36208] = {
        textureFormat: 36249,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 16,
        type: 5125,
      };
      w[33189] = {
        textureFormat: 6402,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: [2, 4],
        type: [5123, 5125],
      };
      w[33190] = {
        textureFormat: 6402,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 5125,
      };
      w[36012] = {
        textureFormat: 6402,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 5126,
      };
      w[35056] = {
        textureFormat: 34041,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 34042,
      };
      w[36013] = {
        textureFormat: 34041,
        colorRenderable: true,
        textureFilterable: false,
        bytesPerElement: 4,
        type: 36269,
      };
      Object.keys(w).forEach(function (A) {
        var e = w[A];
        e.bytesPerElementMap = {};
        if (Array.isArray(e.bytesPerElement)) {
          e.bytesPerElement.forEach(function (A, t) {
            var n = e.type[t];
            e.bytesPerElementMap[n] = A;
          });
        } else {
          var t = e.type;
          e.bytesPerElementMap[t] = e.bytesPerElement;
        }
      });
      var f = {};
      function F(A, e) {
        if (e.colorspaceConversion !== undefined) {
          f.colorspaceConversion = A.getParameter(
            A.UNPACK_COLORSPACE_CONVERSION_WEBGL,
          );
          A.pixelStorei(
            A.UNPACK_COLORSPACE_CONVERSION_WEBGL,
            e.colorspaceConversion,
          );
        }
        if (e.premultiplyAlpha !== undefined) {
          f.premultiplyAlpha = A.getParameter(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL);
          A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL, e.premultiplyAlpha);
        }
        if (e.flipY !== undefined) {
          f.flipY = A.getParameter(A.UNPACK_FLIP_Y_WEBGL);
          A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL, e.flipY);
        }
      }
      function D(A, e) {
        if (e.colorspaceConversion !== undefined) {
          A.pixelStorei(
            A.UNPACK_COLORSPACE_CONVERSION_WEBGL,
            f.colorspaceConversion,
          );
        }
        if (e.premultiplyAlpha !== undefined) {
          A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL, f.premultiplyAlpha);
        }
        if (e.flipY !== undefined) {
          A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL, f.flipY);
        }
      }
      function Y(A) {
        f.unpackAlignment = A.getParameter(A.UNPACK_ALIGNMENT);
        if (i.isWebGL2(A)) {
          f.unpackRowLength = A.getParameter(A.UNPACK_ROW_LENGTH);
          f.unpackImageHeight = A.getParameter(A.UNPACK_IMAGE_HEIGHT);
          f.unpackSkipPixels = A.getParameter(A.UNPACK_SKIP_PIXELS);
          f.unpackSkipRows = A.getParameter(A.UNPACK_SKIP_ROWS);
          f.unpackSkipImages = A.getParameter(A.UNPACK_SKIP_IMAGES);
        }
      }
      function N(A) {
        A.pixelStorei(A.UNPACK_ALIGNMENT, f.unpackAlignment);
        if (i.isWebGL2(A)) {
          A.pixelStorei(A.UNPACK_ROW_LENGTH, f.unpackRowLength);
          A.pixelStorei(A.UNPACK_IMAGE_HEIGHT, f.unpackImageHeight);
          A.pixelStorei(A.UNPACK_SKIP_PIXELS, f.unpackSkipPixels);
          A.pixelStorei(A.UNPACK_SKIP_ROWS, f.unpackSkipRows);
          A.pixelStorei(A.UNPACK_SKIP_IMAGES, f.unpackSkipImages);
        }
      }
      function y(A, e, t, n) {
        if (n.minMag) {
          t.call(A, e, A.TEXTURE_MIN_FILTER, n.minMag);
          t.call(A, e, A.TEXTURE_MAG_FILTER, n.minMag);
        }
        if (n.min) {
          t.call(A, e, A.TEXTURE_MIN_FILTER, n.min);
        }
        if (n.mag) {
          t.call(A, e, A.TEXTURE_MAG_FILTER, n.mag);
        }
        if (n.wrap) {
          t.call(A, e, A.TEXTURE_WRAP_S, n.wrap);
          t.call(A, e, A.TEXTURE_WRAP_T, n.wrap);
          if (e === A.TEXTURE_3D || o.isSampler(A, e)) {
            t.call(A, e, A.TEXTURE_WRAP_R, n.wrap);
          }
        }
        if (n.wrapR) {
          t.call(A, e, A.TEXTURE_WRAP_R, n.wrapR);
        }
        if (n.wrapS) {
          t.call(A, e, A.TEXTURE_WRAP_S, n.wrapS);
        }
        if (n.wrapT) {
          t.call(A, e, A.TEXTURE_WRAP_T, n.wrapT);
        }
        if (n.minLod) {
          t.call(A, e, A.TEXTURE_MIN_LOD, n.minLod);
        }
        if (n.maxLod) {
          t.call(A, e, A.TEXTURE_MAX_LOD, n.maxLod);
        }
        if (n.baseLevel) {
          t.call(A, e, A.TEXTURE_BASE_LEVEL, n.baseLevel);
        }
        if (n.maxLevel) {
          t.call(A, e, A.TEXTURE_MAX_LEVEL, n.maxLevel);
        }
      }
      function U(A, e, t) {
        var n = t.target || A.TEXTURE_2D;
        A.bindTexture(n, e);
        y(A, n, A.texParameteri, t);
      }
      function T(A, e, t) {
        y(A, e, A.samplerParameteri, t);
      }
      function x(A, e) {
        var t = A.createSampler();
        T(A, t, e);
        return t;
      }
      function R(A, e, t, n, r, o, s) {
        t = t || B.textureOptions;
        o = o || A.RGBA;
        s = s || A.UNSIGNED_BYTE;
        var a = t.target || A.TEXTURE_2D;
        n = n || t.width;
        r = r || t.height;
        A.bindTexture(a, e);
        if (
          (function (A, e, t, n) {
            if (!i.isWebGL2(A)) {
              return M(e) && M(t);
            }
            var r = h[n];
            if (!r) {
              throw "unknown internal format";
            }
            return r.colorRenderable && r.textureFilterable;
          })(A, n, r, o)
        ) {
          A.generateMipmap(a);
        } else {
          var c = (function (A) {
            var e = h[A];
            if (!e) {
              throw "unknown internal format";
            }
            return e.textureFilterable;
          })(o)
            ? A.LINEAR
            : A.NEAREST;
          A.texParameteri(a, A.TEXTURE_MIN_FILTER, c);
          A.texParameteri(a, A.TEXTURE_MAG_FILTER, c);
          A.texParameteri(a, A.TEXTURE_WRAP_S, A.CLAMP_TO_EDGE);
          A.texParameteri(a, A.TEXTURE_WRAP_T, A.CLAMP_TO_EDGE);
        }
      }
      function G(A) {
        return (
          A.auto === true || (A.auto === undefined && A.level === undefined)
        );
      }
      function b(A, e) {
        return (
          (e = e || {}).cubeFaceOrder || [
            A.TEXTURE_CUBE_MAP_POSITIVE_X,
            A.TEXTURE_CUBE_MAP_NEGATIVE_X,
            A.TEXTURE_CUBE_MAP_POSITIVE_Y,
            A.TEXTURE_CUBE_MAP_NEGATIVE_Y,
            A.TEXTURE_CUBE_MAP_POSITIVE_Z,
            A.TEXTURE_CUBE_MAP_NEGATIVE_Z,
          ]
        );
      }
      function S(A, e) {
        var t = b(A, e).map(function (A, e) {
          return {
            face: A,
            ndx: e,
          };
        });
        t.sort(function (A, e) {
          return A.face - e.face;
        });
        return t;
      }
      function H(A, e, t, n) {
        var i = (n = n || B.textureOptions).target || A.TEXTURE_2D;
        var r = n.level || 0;
        var o = t.width;
        var a = t.height;
        var c = n.internalFormat || n.format || A.RGBA;
        var E = I(c);
        var Q = n.format || E.format;
        var u = n.type || E.type;
        F(A, n);
        A.bindTexture(i, e);
        if (i === A.TEXTURE_CUBE_MAP) {
          var l;
          var h;
          var w = t.width;
          var C = t.height;
          if (w / 6 === C) {
            l = C;
            h = [0, 0, 1, 0, 2, 0, 3, 0, 4, 0, 5, 0];
          } else if (C / 6 === w) {
            l = w;
            h = [0, 0, 0, 1, 0, 2, 0, 3, 0, 4, 0, 5];
          } else if (w / 3 == C / 2) {
            l = w / 3;
            h = [0, 0, 1, 0, 2, 0, 0, 1, 1, 1, 2, 1];
          } else {
            if (w / 2 != C / 3) {
              throw (
                "can't figure out cube map from element: " +
                (t.src ? t.src : t.nodeName)
              );
            }
            l = w / 2;
            h = [0, 0, 1, 0, 0, 1, 1, 1, 0, 2, 1, 2];
          }
          if (g) {
            g.canvas.width = l;
            g.canvas.height = l;
            o = l;
            a = l;
            S(A, n).forEach(function (e) {
              var n = h[e.ndx * 2 + 0] * l;
              var i = h[e.ndx * 2 + 1] * l;
              g.drawImage(t, n, i, l, l, 0, 0, l, l);
              A.texImage2D(e.face, r, c, Q, u, g.canvas);
            });
            g.canvas.width = 1;
            g.canvas.height = 1;
          } else if (s.default.createImageBitmap) {
            o = l;
            a = l;
            S(A, n).forEach(function (B) {
              var g = h[B.ndx * 2 + 0] * l;
              var E = h[B.ndx * 2 + 1] * l;
              A.texImage2D(B.face, r, c, l, l, 0, Q, u, null);
              s.default
                .createImageBitmap(t, g, E, l, l, {
                  premultiplyAlpha: "none",
                  colorSpaceConversion: "none",
                })
                .then(function (t) {
                  F(A, n);
                  A.bindTexture(i, e);
                  A.texImage2D(B.face, r, c, Q, u, t);
                  D(A, n);
                  if (G(n)) {
                    R(A, e, n, o, a, c, u);
                  }
                });
            });
          }
        } else if (i === A.TEXTURE_3D || i === A.TEXTURE_2D_ARRAY) {
          var M = Math.min(t.width, t.height);
          var d = Math.max(t.width, t.height);
          var p = d / M;
          if (p % 1 != 0) {
            throw "can not compute 3D dimensions of element";
          }
          var m = t.width === d ? 1 : 0;
          var f = t.height === d ? 1 : 0;
          Y(A);
          A.pixelStorei(A.UNPACK_ALIGNMENT, 1);
          A.pixelStorei(A.UNPACK_ROW_LENGTH, t.width);
          A.pixelStorei(A.UNPACK_IMAGE_HEIGHT, 0);
          A.pixelStorei(A.UNPACK_SKIP_IMAGES, 0);
          A.texImage3D(i, r, c, M, M, M, 0, Q, u, null);
          for (var y = 0; y < p; ++y) {
            var T = y * M * m;
            var x = y * M * f;
            A.pixelStorei(A.UNPACK_SKIP_PIXELS, T);
            A.pixelStorei(A.UNPACK_SKIP_ROWS, x);
            A.texSubImage3D(i, r, 0, 0, y, M, M, 1, Q, u, t);
          }
          N(A);
        } else {
          A.texImage2D(i, r, c, Q, u, t);
        }
        D(A, n);
        if (G(n)) {
          R(A, e, n, o, a, c, u);
        }
        U(A, e, n);
      }
      function v() {}
      function k(A) {
        return (
          (s.default.ImageBitmap && A instanceof s.default.ImageBitmap) ||
          (s.default.ImageData && A instanceof s.default.ImageData) ||
          (s.default.HTMLElement && A instanceof s.default.HTMLElement)
        );
      }
      function j(A, e, t) {
        if (k(A)) {
          setTimeout(function () {
            t(null, A);
          });
          return A;
        } else {
          return (function (A, e, t) {
            var n;
            t = t || v;
            if (s.default.Image) {
              n = new s.default.Image();
              if ((e = e !== undefined ? e : B.crossOrigin) !== undefined) {
                n.crossOrigin = e;
              }
              function i() {
                n.removeEventListener("error", r);
                n.removeEventListener("load", a);
                n = null;
              }
              function r() {
                var e = "couldn't load image: " + A;
                o.error(e);
                t(e, n);
                i();
              }
              function a() {
                t(null, n);
                i();
              }
              n.addEventListener("error", r);
              n.addEventListener("load", a);
              n.src = A;
              return n;
            }
            if (s.default.ImageBitmap) {
              var c;
              var g;
              function E() {
                t(c, g);
              }
              var Q = {};
              if (e) {
                Q.mode = "cors";
              }
              fetch(A, Q)
                .then(function (A) {
                  if (!A.ok) {
                    throw A;
                  }
                  return A.blob();
                })
                .then(function (A) {
                  return s.default.createImageBitmap(A, {
                    premultiplyAlpha: "none",
                    colorSpaceConversion: "none",
                  });
                })
                .then(function (A) {
                  g = A;
                  setTimeout(E);
                })
                .catch(function (A) {
                  c = A;
                  setTimeout(E);
                });
              n = null;
            }
            return n;
          })(A, e, t);
        }
      }
      function J(A, e, t) {
        var n = (t = t || B.textureOptions).target || A.TEXTURE_2D;
        A.bindTexture(n, e);
        if (t.color !== false) {
          var i = (function (A) {
            A = A || B.textureColor;
            if (c(A)) {
              return A;
            } else {
              return new Uint8Array([
                A[0] * 255,
                A[1] * 255,
                A[2] * 255,
                A[3] * 255,
              ]);
            }
          })(t.color);
          if (n === A.TEXTURE_CUBE_MAP) {
            for (var r = 0; r < 6; ++r) {
              A.texImage2D(
                A.TEXTURE_CUBE_MAP_POSITIVE_X + r,
                0,
                A.RGBA,
                1,
                1,
                0,
                A.RGBA,
                A.UNSIGNED_BYTE,
                i,
              );
            }
          } else if (n === A.TEXTURE_3D || n === A.TEXTURE_2D_ARRAY) {
            A.texImage3D(n, 0, A.RGBA, 1, 1, 1, 0, A.RGBA, A.UNSIGNED_BYTE, i);
          } else {
            A.texImage2D(n, 0, A.RGBA, 1, 1, 0, A.RGBA, A.UNSIGNED_BYTE, i);
          }
        }
      }
      function z(A, e, t, n) {
        n = n || v;
        t = t || B.textureOptions;
        J(A, e, t);
        return j(
          (t = Object.assign({}, t)).src,
          t.crossOrigin,
          function (i, r) {
            if (i) {
              n(i, e, r);
            } else {
              H(A, e, r, t);
              n(null, e, r);
            }
          },
        );
      }
      function L(A, e, t, n) {
        n = n || v;
        var i = t.src;
        if (i.length !== 6) {
          throw "there must be 6 urls for a cubemap";
        }
        var r = t.level || 0;
        var o = t.internalFormat || t.format || A.RGBA;
        var s = I(o);
        var a = t.format || s.format;
        var B = t.type || A.UNSIGNED_BYTE;
        var c = t.target || A.TEXTURE_2D;
        if (c !== A.TEXTURE_CUBE_MAP) {
          throw "target must be TEXTURE_CUBE_MAP";
        }
        J(A, e, t);
        t = Object.assign({}, t);
        var g;
        var E = 6;
        var Q = [];
        var u = b(A, t);
        g = i.map(function (i, s) {
          return j(
            i,
            t.crossOrigin,
            ((l = u[s]),
            function (i, s) {
              --E;
              if (i) {
                Q.push(i);
              } else if (s.width !== s.height) {
                Q.push("cubemap face img is not a square: " + s.src);
              } else {
                F(A, t);
                A.bindTexture(c, e);
                if (E === 5) {
                  b(A).forEach(function (e) {
                    A.texImage2D(e, r, o, a, B, s);
                  });
                } else {
                  A.texImage2D(l, r, o, a, B, s);
                }
                D(A, t);
                if (G(t)) {
                  A.generateMipmap(c);
                }
              }
              if (E === 0) {
                n(Q.length ? Q : undefined, e, g);
              }
            }),
          );
          var l;
        });
      }
      function O(A, e, t, n) {
        n = n || v;
        var i = t.src;
        var r = t.internalFormat || t.format || A.RGBA;
        var o = I(r);
        var s = t.format || o.format;
        var a = t.type || A.UNSIGNED_BYTE;
        var B = t.target || A.TEXTURE_2D_ARRAY;
        if (B !== A.TEXTURE_3D && B !== A.TEXTURE_2D_ARRAY) {
          throw "target must be TEXTURE_3D or TEXTURE_2D_ARRAY";
        }
        J(A, e, t);
        t = Object.assign({}, t);
        var c;
        var E = i.length;
        var Q = [];
        var u = t.level || 0;
        var l = t.width;
        var h = t.height;
        var w = i.length;
        var C = true;
        c = i.map(function (i, o) {
          return j(
            i,
            t.crossOrigin,
            ((I = o),
            function (i, o) {
              --E;
              if (i) {
                Q.push(i);
              } else {
                F(A, t);
                A.bindTexture(B, e);
                if (C) {
                  C = false;
                  l = t.width || o.width;
                  h = t.height || o.height;
                  A.texImage3D(B, u, r, l, h, w, 0, s, a, null);
                  for (var M = 0; M < w; ++M) {
                    A.texSubImage3D(B, u, 0, 0, M, l, h, 1, s, a, o);
                  }
                } else {
                  var d = o;
                  if (o.width !== l || o.height !== h) {
                    d = g.canvas;
                    g.canvas.width = l;
                    g.canvas.height = h;
                    g.drawImage(o, 0, 0, l, h);
                  }
                  A.texSubImage3D(B, u, 0, 0, I, l, h, 1, s, a, d);
                  if (d === g.canvas) {
                    g.canvas.width = 0;
                    g.canvas.height = 0;
                  }
                }
                D(A, t);
                if (G(t)) {
                  A.generateMipmap(B);
                }
              }
              if (E === 0) {
                n(Q.length ? Q : undefined, e, c);
              }
            }),
          );
          var I;
        });
      }
      function P(A, e, t, n) {
        var o = (n = n || B.textureOptions).target || A.TEXTURE_2D;
        A.bindTexture(o, e);
        var s = n.width;
        var a = n.height;
        var g = n.depth;
        var E = n.level || 0;
        var Q = n.internalFormat || n.format || A.RGBA;
        var u = I(Q);
        var l = n.format || u.format;
        var h = n.type || d(A, t, u.type);
        if (c(t)) {
          if (t instanceof Uint8ClampedArray) {
            t = new Uint8Array(t.buffer);
          }
        } else {
          var w = r.getTypedArrayTypeForGLType(h);
          t = new w(t);
        }
        var M;
        var m = C(Q, h);
        var f = t.byteLength / m;
        if (f % 1) {
          throw "length wrong size for format: " + i.glEnumToString(A, l);
        }
        if (o === A.TEXTURE_3D) {
          if (s || a || g) {
            if (!s || (a && g)) {
              if (!a || (s && g)) {
                M = p(A, o, s, a, f / g);
                s = M.width;
                a = M.height;
              } else {
                M = p(A, o, s, g, f / a);
                s = M.width;
                g = M.height;
              }
            } else {
              M = p(A, o, a, g, f / s);
              a = M.width;
              g = M.height;
            }
          } else {
            var y = Math.cbrt(f);
            if (y % 1 != 0) {
              throw "can't guess cube size of array of numElements: " + f;
            }
            s = y;
            a = y;
            g = y;
          }
        } else {
          M = p(A, o, s, a, f);
          s = M.width;
          a = M.height;
        }
        Y(A);
        A.pixelStorei(A.UNPACK_ALIGNMENT, n.unpackAlignment || 1);
        F(A, n);
        if (o === A.TEXTURE_CUBE_MAP) {
          var U = (f / 6) * (m / t.BYTES_PER_ELEMENT);
          S(A, n).forEach(function (e) {
            var n = U * e.ndx;
            var i = t.subarray(n, n + U);
            A.texImage2D(e.face, E, Q, s, a, 0, l, h, i);
          });
        } else if (o === A.TEXTURE_3D) {
          A.texImage3D(o, E, Q, s, a, g, 0, l, h, t);
        } else {
          A.texImage2D(o, E, Q, s, a, 0, l, h, t);
        }
        D(A, n);
        N(A);
        return {
          width: s,
          height: a,
          depth: g,
          type: h,
        };
      }
      function V(A, e, t) {
        var n = t.target || A.TEXTURE_2D;
        A.bindTexture(n, e);
        var i = t.level || 0;
        var r = t.internalFormat || t.format || A.RGBA;
        var o = I(r);
        var s = t.format || o.format;
        var a = t.type || o.type;
        F(A, t);
        if (n === A.TEXTURE_CUBE_MAP) {
          for (var B = 0; B < 6; ++B) {
            A.texImage2D(
              A.TEXTURE_CUBE_MAP_POSITIVE_X + B,
              i,
              r,
              t.width,
              t.height,
              0,
              s,
              a,
              null,
            );
          }
        } else if (n === A.TEXTURE_3D) {
          A.texImage3D(n, i, r, t.width, t.height, t.depth, 0, s, a, null);
        } else {
          A.texImage2D(n, i, r, t.width, t.height, 0, s, a, null);
        }
        D(A, t);
      }
      function W(A, e, t) {
        t = t || v;
        e = e || B.textureOptions;
        var n = A.createTexture();
        var i = e.target || A.TEXTURE_2D;
        var r = e.width || 1;
        var o = e.height || 1;
        var s = e.internalFormat || A.RGBA;
        var a = I(s);
        var g = e.type || a.type;
        A.bindTexture(i, n);
        if (i === A.TEXTURE_CUBE_MAP) {
          A.texParameteri(i, A.TEXTURE_WRAP_S, A.CLAMP_TO_EDGE);
          A.texParameteri(i, A.TEXTURE_WRAP_T, A.CLAMP_TO_EDGE);
        }
        var E = e.src;
        if (E) {
          if (typeof E == "function") {
            E = E(A, e);
          }
          if (typeof E == "string") {
            z(A, n, e, t);
          } else if (
            c(E) ||
            (Array.isArray(E) &&
              (typeof E[0] == "number" || Array.isArray(E[0]) || c(E[0])))
          ) {
            var Q = P(A, n, E, e);
            r = Q.width;
            o = Q.height;
            g = Q.type;
          } else if (Array.isArray(E) && (typeof E[0] == "string" || k(E[0]))) {
            if (i === A.TEXTURE_CUBE_MAP) {
              L(A, n, e, t);
            } else {
              O(A, n, e, t);
            }
          } else {
            if (!k(E)) {
              throw "unsupported src type";
            }
            H(A, n, E, e);
            r = E.width;
            o = E.height;
          }
        } else {
          V(A, n, e);
        }
        if (G(e)) {
          R(A, n, e, r, o, s, g);
        }
        U(A, n, e);
        return n;
      }
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      var n = {
        m4: true,
        v3: true,
        primitives: true,
      };
      e.primitives = e.v3 = e.m4 = undefined;
      var i = a(t(6));
      e.m4 = i;
      var r = a(t(3));
      e.v3 = r;
      var o = a(t(10));
      e.primitives = o;
      var s = t(11);
      function a(A) {
        if (A && A.__esModule) {
          return A;
        }
        var e = {};
        if (A != null) {
          for (var t in A) {
            if (Object.prototype.hasOwnProperty.call(A, t)) {
              var n =
                Object.defineProperty && Object.getOwnPropertyDescriptor
                  ? Object.getOwnPropertyDescriptor(A, t)
                  : {};
              if (n.get || n.set) {
                Object.defineProperty(e, t, n);
              } else {
                e[t] = A[t];
              }
            }
          }
        }
        e.default = A;
        return e;
      }
      Object.keys(s).forEach(function (A) {
        if (A !== "default" && A !== "__esModule") {
          if (!Object.prototype.hasOwnProperty.call(n, A)) {
            e[A] = s[A];
          }
        }
      });
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.create3DFVertices = Y;
      e.createAugmentedTypedArray = E;
      e.createCubeVertices = f;
      e.createPlaneVertices = d;
      e.createSphereVertices = p;
      e.createTruncatedConeVertices = F;
      e.createXYQuadVertices = M;
      e.createCresentVertices = N;
      e.createCylinderVertices = y;
      e.createTorusVertices = U;
      e.createDiscVertices = T;
      e.deindexVertices = function (A) {
        var e = A.indices;
        var t = {};
        var n = e.length;
        Object.keys(A)
          .filter(Q)
          .forEach(function (i) {
            var r = A[i];
            var o = r.numComponents;
            var s = E(o, n, r.constructor);
            for (var a = 0; a < n; ++a) {
              var B = e[a] * o;
              for (var c = 0; c < o; ++c) {
                s.push(r[B + c]);
              }
            }
            t[i] = s;
          });
        return t;
      };
      e.flattenNormals = function (A) {
        if (A.indices) {
          throw "can't flatten normals of indexed vertices. deindex them first";
        }
        var e = A.normal;
        for (var t = e.length, n = 0; n < t; n += 9) {
          var i = e[n + 0];
          var r = e[n + 1];
          var o = e[n + 2];
          var s = e[n + 3];
          var a = e[n + 4];
          var B = e[n + 5];
          var c = e[n + 6];
          var g = e[n + 7];
          var E = e[n + 8];
          var Q = i + s + c;
          var u = r + a + g;
          var l = o + B + E;
          var h = Math.sqrt(Q * Q + u * u + l * l);
          Q /= h;
          u /= h;
          l /= h;
          e[n + 0] = Q;
          e[n + 1] = u;
          e[n + 2] = l;
          e[n + 3] = Q;
          e[n + 4] = u;
          e[n + 5] = l;
          e[n + 6] = Q;
          e[n + 7] = u;
          e[n + 8] = l;
        }
        return A;
      };
      e.makeRandomVertexColors = function (A, e) {
        e = e || {};
        var t = A.position.numElements;
        var n = E(4, t, Uint8Array);
        var i =
          e.rand ||
          function (A, e) {
            if (e < 3) {
              t = 256;
              return (Math.random() * t) | 0;
            } else {
              return 255;
            }
            var t;
          };
        A.color = n;
        if (A.indices) {
          for (var r = 0; r < t; ++r) {
            n.push(i(r, 0), i(r, 1), i(r, 2), i(r, 3));
          }
        } else {
          var o = e.vertsPerColor || 3;
          for (var s = t / o, a = 0; a < s; ++a) {
            var B = [i(a, 0), i(a, 1), i(a, 2), i(a, 3)];
            for (var c = 0; c < o; ++c) {
              n.push(B);
            }
          }
        }
        return A;
      };
      e.reorientDirections = h;
      e.reorientNormals = w;
      e.reorientPositions = C;
      e.reorientVertices = I;
      e.concatVertices = function (A) {
        var e;
        var t = {};
        var n = function (n) {
          var i = A[n];
          Object.keys(i).forEach(function (A) {
            t[A] ||= [];
            if (!e && A !== "indices") {
              e = A;
            }
            var n = i[A];
            var r = c(n, A);
            var o = B(n).length / r;
            t[A].push(o);
          });
        };
        for (var i = 0; i < A.length; ++i) {
          n(i);
        }
        var r = t[e];
        var o = {};
        Object.keys(t).forEach(function (e) {
          var t = (function (e) {
            var t;
            var n = 0;
            for (var i = 0; i < A.length; ++i) {
              var r = A[i][e];
              var o = B(r);
              n += o.length;
              if (!t || !!r.data) {
                t = r;
              }
            }
            return {
              length: n,
              spec: t,
            };
          })(e);
          var n = S(t.spec, t.length);
          (function (e, t, n) {
            var i = 0;
            var r = 0;
            for (var o = 0; o < A.length; ++o) {
              var s = A[o][e];
              var a = B(s);
              if (e === "indices") {
                b(a, n, r, i);
                i += t[o];
              } else {
                b(a, n, r);
              }
              r += a.length;
            }
          })(e, r, B(n));
          o[e] = n;
        });
        return o;
      };
      e.duplicateVertices = function (A) {
        var e = {};
        Object.keys(A).forEach(function (t) {
          var n = A[t];
          var i = B(n);
          var r = S(n, i.length);
          b(i, B(r), 0);
          e[t] = r;
        });
        return e;
      };
      e.createDiscBuffers =
        e.createDiscBufferInfo =
        e.createTorusBuffers =
        e.createTorusBufferInfo =
        e.createCylinderBuffers =
        e.createCylinderBufferInfo =
        e.createCresentBuffers =
        e.createCresentBufferInfo =
        e.createXYQuadBuffers =
        e.createXYQuadBufferInfo =
        e.createTruncatedConeBuffers =
        e.createTruncatedConeBufferInfo =
        e.createSphereBuffers =
        e.createSphereBufferInfo =
        e.createPlaneBuffers =
        e.createPlaneBufferInfo =
        e.createCubeBuffers =
        e.createCubeBufferInfo =
        e.create3DFBuffers =
        e.create3DFBufferInfo =
          undefined;
      var n = a(t(7));
      var i = a(t(0));
      var r = a(t(1));
      var o = a(t(6));
      var s = a(t(3));
      function a(A) {
        if (A && A.__esModule) {
          return A;
        }
        var e = {};
        if (A != null) {
          for (var t in A) {
            if (Object.prototype.hasOwnProperty.call(A, t)) {
              var n =
                Object.defineProperty && Object.getOwnPropertyDescriptor
                  ? Object.getOwnPropertyDescriptor(A, t)
                  : {};
              if (n.get || n.set) {
                Object.defineProperty(e, t, n);
              } else {
                e[t] = A[t];
              }
            }
          }
        }
        e.default = A;
        return e;
      }
      var B = n.getArray_;
      var c = n.getNumComponents_;
      function g(A, e) {
        var t = 0;
        A.push = function () {
          for (var e = 0; e < arguments.length; ++e) {
            var n = arguments[e];
            if (n instanceof Array || r.isArrayBuffer(n)) {
              for (var i = 0; i < n.length; ++i) {
                A[t++] = n[i];
              }
            } else {
              A[t++] = n;
            }
          }
        };
        A.reset = function (A) {
          t = A || 0;
        };
        A.numComponents = e;
        Object.defineProperty(A, "numElements", {
          get: function () {
            return (this.length / this.numComponents) | 0;
          },
        });
        return A;
      }
      function E(A, e, t) {
        return g(new (t || Float32Array)(A * e), A);
      }
      function Q(A) {
        return A !== "indices";
      }
      function u(A, e, t) {
        for (var n = A.length, i = new Float32Array(3), r = 0; r < n; r += 3) {
          t(e, [A[r], A[r + 1], A[r + 2]], i);
          A[r] = i[0];
          A[r + 1] = i[1];
          A[r + 2] = i[2];
        }
      }
      function l(A, e, t) {
        t = t || s.create();
        var n = e[0];
        var i = e[1];
        var r = e[2];
        t[0] = n * A[0] + i * A[1] + r * A[2];
        t[1] = n * A[4] + i * A[5] + r * A[6];
        t[2] = n * A[8] + i * A[9] + r * A[10];
        return t;
      }
      function h(A, e) {
        u(A, e, o.transformDirection);
        return A;
      }
      function w(A, e) {
        u(A, o.inverse(e), l);
        return A;
      }
      function C(A, e) {
        u(A, e, o.transformPoint);
        return A;
      }
      function I(A, e) {
        Object.keys(A).forEach(function (t) {
          var n = A[t];
          if (t.indexOf("pos") >= 0) {
            C(n, e);
          } else if (t.indexOf("tan") >= 0 || t.indexOf("binorm") >= 0) {
            h(n, e);
          } else if (t.indexOf("norm") >= 0) {
            w(n, e);
          }
        });
        return A;
      }
      function M(A, e, t) {
        A = A || 2;
        return {
          position: {
            numComponents: 2,
            data: [
              (e = e || 0) + (A *= 0.5) * -1,
              (t = t || 0) + A * -1,
              e + A * 1,
              t + A * -1,
              e + A * -1,
              t + A * 1,
              e + A * 1,
              t + A * 1,
            ],
          },
          normal: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
          texcoord: [0, 0, 1, 0, 0, 1, 1, 1],
          indices: [0, 1, 2, 2, 1, 3],
        };
      }
      function d(A, e, t, n, i) {
        A = A || 1;
        e = e || 1;
        t = t || 1;
        n = n || 1;
        i = i || o.identity();
        var r = (t + 1) * (n + 1);
        var s = E(3, r);
        var a = E(3, r);
        var B = E(2, r);
        for (var c = 0; c <= n; c++) {
          for (var g = 0; g <= t; g++) {
            var Q = g / t;
            var u = c / n;
            s.push(A * Q - A * 0.5, 0, e * u - e * 0.5);
            a.push(0, 1, 0);
            B.push(Q, u);
          }
        }
        var l = t + 1;
        var h = E(3, t * n * 2, Uint16Array);
        for (var w = 0; w < n; w++) {
          for (var C = 0; C < t; C++) {
            h.push((w + 0) * l + C, (w + 1) * l + C, (w + 0) * l + C + 1);
            h.push((w + 1) * l + C, (w + 1) * l + C + 1, (w + 0) * l + C + 1);
          }
        }
        return I(
          {
            position: s,
            normal: a,
            texcoord: B,
            indices: h,
          },
          i,
        );
      }
      function p(A, e, t, n, i, r, o) {
        if (e <= 0 || t <= 0) {
          throw Error("subdivisionAxis and subdivisionHeight must be > 0");
        }
        n = n || 0;
        r = r || 0;
        var s = (i = i || Math.PI) - n;
        var a = (o = o || Math.PI * 2) - r;
        var B = (e + 1) * (t + 1);
        var c = E(3, B);
        var g = E(3, B);
        var Q = E(2, B);
        for (var u = 0; u <= t; u++) {
          for (var l = 0; l <= e; l++) {
            var h = l / e;
            var w = u / t;
            var C = a * h;
            var I = s * w;
            var M = Math.sin(C);
            var d = Math.cos(C);
            var p = Math.sin(I);
            var m = d * p;
            var f = Math.cos(I);
            var F = M * p;
            c.push(A * m, A * f, A * F);
            g.push(m, f, F);
            Q.push(1 - h, w);
          }
        }
        var D = e + 1;
        var Y = E(3, e * t * 2, Uint16Array);
        for (var N = 0; N < e; N++) {
          for (var y = 0; y < t; y++) {
            Y.push((y + 0) * D + N, (y + 0) * D + N + 1, (y + 1) * D + N);
            Y.push((y + 1) * D + N, (y + 0) * D + N + 1, (y + 1) * D + N + 1);
          }
        }
        return {
          position: c,
          normal: g,
          texcoord: Q,
          indices: Y,
        };
      }
      var m = [
        [3, 7, 5, 1],
        [6, 2, 0, 4],
        [6, 7, 3, 2],
        [0, 1, 5, 4],
        [7, 6, 4, 5],
        [2, 3, 1, 0],
      ];
      function f(A) {
        var e = (A = A || 1) / 2;
        var t = [
          [-e, -e, -e],
          [+e, -e, -e],
          [-e, +e, -e],
          [+e, +e, -e],
          [-e, -e, +e],
          [+e, -e, +e],
          [-e, +e, +e],
          [+e, +e, +e],
        ];
        var n = [
          [1, 0, 0],
          [-1, 0, 0],
          [0, 1, 0],
          [0, -1, 0],
          [0, 0, 1],
          [0, 0, -1],
        ];
        var i = [
          [1, 0],
          [0, 0],
          [0, 1],
          [1, 1],
        ];
        var r = E(3, 24);
        var o = E(3, 24);
        var s = E(2, 24);
        var a = E(3, 12, Uint16Array);
        for (var B = 0; B < 6; ++B) {
          var c = m[B];
          for (var g = 0; g < 4; ++g) {
            var Q = t[c[g]];
            var u = n[B];
            var l = i[g];
            r.push(Q);
            o.push(u);
            s.push(l);
          }
          var h = B * 4;
          a.push(h + 0, h + 1, h + 2);
          a.push(h + 0, h + 2, h + 3);
        }
        return {
          position: r,
          normal: o,
          texcoord: s,
          indices: a,
        };
      }
      function F(A, e, t, n, i, r, o) {
        if (n < 3) {
          throw Error("radialSubdivisions must be 3 or greater");
        }
        if (i < 1) {
          throw Error("verticalSubdivisions must be 1 or greater");
        }
        var s = r === undefined || r;
        var a = o === undefined || o;
        var B = (s ? 2 : 0) + (a ? 2 : 0);
        var c = (n + 1) * (i + 1 + B);
        var g = E(3, c);
        var Q = E(3, c);
        var u = E(2, c);
        var l = E(3, n * (i + B) * 2, Uint16Array);
        var h = n + 1;
        var w = Math.atan2(A - e, t);
        var C = Math.cos(w);
        var I = Math.sin(w);
        for (var M = i + (a ? 2 : 0), d = s ? -2 : 0; d <= M; ++d) {
          var p = d / i;
          var m = t * p;
          var f = undefined;
          if (d < 0) {
            m = 0;
            p = 1;
            f = A;
          } else if (d > i) {
            m = t;
            p = 1;
            f = e;
          } else {
            f = A + (d / i) * (e - A);
          }
          if (d === -2 || d === i + 2) {
            f = 0;
            p = 0;
          }
          m -= t / 2;
          for (var F = 0; F < h; ++F) {
            var D = Math.sin((F * Math.PI * 2) / n);
            var Y = Math.cos((F * Math.PI * 2) / n);
            g.push(D * f, m, Y * f);
            Q.push(
              d < 0 || d > i ? 0 : D * C,
              d < 0 ? -1 : d > i ? 1 : I,
              d < 0 || d > i ? 0 : Y * C,
            );
            u.push(F / n, 1 - p);
          }
        }
        for (var N = 0; N < i + B; ++N) {
          for (var y = 0; y < n; ++y) {
            l.push(
              h * (N + 0) + 0 + y,
              h * (N + 0) + 1 + y,
              h * (N + 1) + 1 + y,
            );
            l.push(
              h * (N + 0) + 0 + y,
              h * (N + 1) + 1 + y,
              h * (N + 1) + 0 + y,
            );
          }
        }
        return {
          position: g,
          normal: Q,
          texcoord: u,
          indices: l,
        };
      }
      function D(A, e) {
        e = e || [];
        var t = [];
        for (var n = 0; n < A.length; n += 4) {
          var i = A[n];
          var r = A.slice(n + 1, n + 4);
          r.push.apply(r, e);
          for (var o = 0; o < i; ++o) {
            t.push.apply(t, r);
          }
        }
        return t;
      }
      function Y() {
        var A = [
          0, 0, 0, 0, 150, 0, 30, 0, 0, 0, 150, 0, 30, 150, 0, 30, 0, 0, 30, 0,
          0, 30, 30, 0, 100, 0, 0, 30, 30, 0, 100, 30, 0, 100, 0, 0, 30, 60, 0,
          30, 90, 0, 67, 60, 0, 30, 90, 0, 67, 90, 0, 67, 60, 0, 0, 0, 30, 30,
          0, 30, 0, 150, 30, 0, 150, 30, 30, 0, 30, 30, 150, 30, 30, 0, 30, 100,
          0, 30, 30, 30, 30, 30, 30, 30, 100, 0, 30, 100, 30, 30, 30, 60, 30,
          67, 60, 30, 30, 90, 30, 30, 90, 30, 67, 60, 30, 67, 90, 30, 0, 0, 0,
          100, 0, 0, 100, 0, 30, 0, 0, 0, 100, 0, 30, 0, 0, 30, 100, 0, 0, 100,
          30, 0, 100, 30, 30, 100, 0, 0, 100, 30, 30, 100, 0, 30, 30, 30, 0, 30,
          30, 30, 100, 30, 30, 30, 30, 0, 100, 30, 30, 100, 30, 0, 30, 30, 0,
          30, 60, 30, 30, 30, 30, 30, 30, 0, 30, 60, 0, 30, 60, 30, 30, 60, 0,
          67, 60, 30, 30, 60, 30, 30, 60, 0, 67, 60, 0, 67, 60, 30, 67, 60, 0,
          67, 90, 30, 67, 60, 30, 67, 60, 0, 67, 90, 0, 67, 90, 30, 30, 90, 0,
          30, 90, 30, 67, 90, 30, 30, 90, 0, 67, 90, 30, 67, 90, 0, 30, 90, 0,
          30, 150, 30, 30, 90, 30, 30, 90, 0, 30, 150, 0, 30, 150, 30, 0, 150,
          0, 0, 150, 30, 30, 150, 30, 0, 150, 0, 30, 150, 30, 30, 150, 0, 0, 0,
          0, 0, 0, 30, 0, 150, 30, 0, 0, 0, 0, 150, 30, 0, 150, 0,
        ];
        var e = D([
          18, 0, 0, 1, 18, 0, 0, -1, 6, 0, 1, 0, 6, 1, 0, 0, 6, 0, -1, 0, 6, 1,
          0, 0, 6, 0, 1, 0, 6, 1, 0, 0, 6, 0, -1, 0, 6, 1, 0, 0, 6, 0, -1, 0, 6,
          -1, 0, 0,
        ]);
        var t = D(
          [
            18, 200, 70, 120, 18, 80, 70, 200, 6, 70, 200, 210, 6, 200, 200, 70,
            6, 210, 100, 70, 6, 210, 160, 70, 6, 70, 180, 210, 6, 100, 70, 210,
            6, 76, 210, 100, 6, 140, 210, 80, 6, 90, 130, 110, 6, 160, 160, 220,
          ],
          [255],
        );
        var n = A.length / 3;
        var i = {
          position: E(3, n),
          texcoord: E(2, n),
          normal: E(3, n),
          color: E(4, n, Uint8Array),
          indices: E(3, n / 3, Uint16Array),
        };
        i.position.push(A);
        i.texcoord.push([
          0.22, 0.19, 0.22, 0.79, 0.34, 0.19, 0.22, 0.79, 0.34, 0.79, 0.34,
          0.19, 0.34, 0.19, 0.34, 0.31, 0.62, 0.19, 0.34, 0.31, 0.62, 0.31,
          0.62, 0.19, 0.34, 0.43, 0.34, 0.55, 0.49, 0.43, 0.34, 0.55, 0.49,
          0.55, 0.49, 0.43, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0,
          1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0,
          1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 0,
          1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0,
          1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0,
          0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1,
          0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1,
          0,
        ]);
        i.normal.push(e);
        i.color.push(t);
        for (var r = 0; r < n; ++r) {
          i.indices.push(r);
        }
        return i;
      }
      function N(A, e, t, n, i, r, o) {
        if (i <= 0) {
          throw Error("subdivisionDown must be > 0");
        }
        var a = (o = o || 1) - (r = r || 0);
        var B = (i + 1) * 2 * 4;
        var c = E(3, B);
        var g = E(3, B);
        var Q = E(2, B);
        function u(A, e, t) {
          return A + (e - A) * t;
        }
        function l(e, t, o, B, E, l) {
          for (var h = 0; h <= i; h++) {
            var w = t / 1;
            var C = h / i;
            var I = (w - 0.5) * 2;
            var M = (r + C * a) * Math.PI;
            var d = Math.sin(M);
            var p = Math.cos(M);
            var m = u(A, e, d);
            var f = I * n;
            var F = p * A;
            var D = d * m;
            c.push(f, F, D);
            var Y = s.add(s.multiply([0, d, p], o), B);
            g.push(Y);
            Q.push(w * E + l, C);
          }
        }
        for (var h = 0; h < 2; h++) {
          var w = (h / 1 - 0.5) * 2;
          l(e, h, [1, 1, 1], [0, 0, 0], 1, 0);
          l(e, h, [0, 0, 0], [w, 0, 0], 0, 0);
          l(t, h, [1, 1, 1], [0, 0, 0], 1, 0);
          l(t, h, [0, 0, 0], [w, 0, 0], 0, 1);
        }
        var C = E(3, i * 2 * 4, Uint16Array);
        function I(A, e) {
          for (var t = 0; t < i; ++t) {
            C.push(A + t + 0, A + t + 1, e + t + 0);
            C.push(A + t + 1, e + t + 1, e + t + 0);
          }
        }
        var M = i + 1;
        I(M * 0, M * 4);
        I(M * 5, M * 7);
        I(M * 6, M * 2);
        I(M * 3, M * 1);
        return {
          position: c,
          normal: g,
          texcoord: Q,
          indices: C,
        };
      }
      function y(A, e, t, n, i, r) {
        return F(A, A, e, t, n, i, r);
      }
      function U(A, e, t, n, i, r) {
        if (t < 3) {
          throw Error("radialSubdivisions must be 3 or greater");
        }
        if (n < 3) {
          throw Error("verticalSubdivisions must be 3 or greater");
        }
        i = i || 0;
        var o = (r = r || Math.PI * 2) - i;
        var s = t + 1;
        for (
          var a = n + 1,
            B = s * a,
            c = E(3, B),
            g = E(3, B),
            Q = E(2, B),
            u = E(3, t * n * 2, Uint16Array),
            l = 0;
          l < a;
          ++l
        ) {
          var h = l / n;
          var w = h * Math.PI * 2;
          var C = Math.sin(w);
          var I = A + C * e;
          var M = Math.cos(w);
          var d = M * e;
          for (var p = 0; p < s; ++p) {
            var m = p / t;
            var f = i + m * o;
            var F = Math.sin(f);
            var D = Math.cos(f);
            var Y = F * I;
            var N = D * I;
            var y = F * C;
            var U = D * C;
            c.push(Y, d, N);
            g.push(y, M, U);
            Q.push(m, 1 - h);
          }
        }
        for (var T = 0; T < n; ++T) {
          for (var x = 0; x < t; ++x) {
            var R = 1 + x;
            var G = 1 + T;
            u.push(s * T + x, s * G + x, s * T + R);
            u.push(s * G + x, s * G + R, s * T + R);
          }
        }
        return {
          position: c,
          normal: g,
          texcoord: Q,
          indices: u,
        };
      }
      function T(A, e, t, n, i) {
        if (e < 3) {
          throw Error("divisions must be at least 3");
        }
        i = i || 1;
        n = n || 0;
        var r = (e + 1) * ((t = t || 1) + 1);
        var o = E(3, r);
        var s = E(3, r);
        var a = E(2, r);
        var B = E(3, t * e * 2, Uint16Array);
        var c = 0;
        var g = A - n;
        var Q = e + 1;
        for (var u = 0; u <= t; ++u) {
          var l = n + g * Math.pow(u / t, i);
          for (var h = 0; h <= e; ++h) {
            var w = (Math.PI * 2 * h) / e;
            var C = l * Math.cos(w);
            var I = l * Math.sin(w);
            o.push(C, 0, I);
            s.push(0, 1, 0);
            a.push(1 - h / e, u / t);
            if (u > 0 && h !== e) {
              var M = c + (h + 1);
              var d = c + h;
              var p = c + h - Q;
              var m = c + (h + 1) - Q;
              B.push(M, d, p);
              B.push(M, p, m);
            }
          }
          c += e + 1;
        }
        return {
          position: o,
          normal: s,
          texcoord: a,
          indices: B,
        };
      }
      function x(A) {
        return function (e) {
          var t = A.apply(this, Array.prototype.slice.call(arguments, 1));
          return n.createBuffersFromArrays(e, t);
        };
      }
      function R(A) {
        return function (e) {
          var t = A.apply(null, Array.prototype.slice.call(arguments, 1));
          return n.createBufferInfoFromArrays(e, t);
        };
      }
      var G = [
        "numComponents",
        "size",
        "type",
        "normalize",
        "stride",
        "offset",
        "attrib",
        "name",
        "attribName",
      ];
      function b(A, e, t, n) {
        n = n || 0;
        for (var i = A.length, r = 0; r < i; ++r) {
          e[t + r] = A[r] + n;
        }
      }
      function S(A, e) {
        var t = B(A);
        var n = new t.constructor(e);
        var r = n;
        if (t.numComponents && t.numElements) {
          g(n, t.numComponents);
        }
        if (A.data) {
          r = {
            data: n,
          };
          i.copyNamedProperties(G, A, r);
        }
        return r;
      }
      var H = R(Y);
      e.create3DFBufferInfo = H;
      var v = x(Y);
      e.create3DFBuffers = v;
      var k = R(f);
      e.createCubeBufferInfo = k;
      var j = x(f);
      e.createCubeBuffers = j;
      var J = R(d);
      e.createPlaneBufferInfo = J;
      var z = x(d);
      e.createPlaneBuffers = z;
      var L = R(p);
      e.createSphereBufferInfo = L;
      var O = x(p);
      e.createSphereBuffers = O;
      var P = R(F);
      e.createTruncatedConeBufferInfo = P;
      var V = x(F);
      e.createTruncatedConeBuffers = V;
      var W = R(M);
      e.createXYQuadBufferInfo = W;
      var K = x(M);
      e.createXYQuadBuffers = K;
      var X = R(N);
      e.createCresentBufferInfo = X;
      var _ = x(N);
      e.createCresentBuffers = _;
      var Z = R(y);
      e.createCylinderBufferInfo = Z;
      var q = x(y);
      e.createCylinderBuffers = q;
      var $ = R(U);
      e.createTorusBufferInfo = $;
      var AA = x(U);
      e.createTorusBuffers = AA;
      var eA = R(T);
      e.createDiscBufferInfo = eA;
      var tA = x(T);
      e.createDiscBuffers = tA;
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      var n = {
        addExtensionsToContext: true,
        getContext: true,
        getWebGLContext: true,
        resizeCanvasToDisplaySize: true,
        setDefaults: true,
      };
      e.addExtensionsToContext = C;
      e.getContext = function (A, e) {
        return (function (A, e) {
          for (
            var t = ["webgl2", "webgl", "experimental-webgl"], n = null, i = 0;
            i < t.length;
            ++i
          ) {
            if ((n = A.getContext(t[i], e))) {
              if (u.addExtensionsToContext) {
                C(n);
              }
              break;
            }
          }
          return n;
        })(A, e);
      };
      e.getWebGLContext = function (A, e) {
        return (function (A, e) {
          for (
            var t = ["webgl", "experimental-webgl"], n = null, i = 0;
            i < t.length;
            ++i
          ) {
            if ((n = A.getContext(t[i], e))) {
              if (u.addExtensionsToContext) {
                C(n);
              }
              break;
            }
          }
          return n;
        })(A, e);
      };
      e.resizeCanvasToDisplaySize = function (A, e) {
        e = e || 1;
        e = Math.max(0, e);
        var t = (A.clientWidth * e) | 0;
        var n = (A.clientHeight * e) | 0;
        return (
          (A.width !== t || A.height !== n) &&
          ((A.width = t), (A.height = n), true)
        );
      };
      e.setDefaults = function (A) {
        o.copyExistingProperties(A, u);
        i.setAttributeDefaults_(A);
        r.setTextureDefaults_(A);
      };
      var i = Q(t(7));
      Object.keys(i).forEach(function (A) {
        if (A !== "default" && A !== "__esModule") {
          if (!Object.prototype.hasOwnProperty.call(n, A)) {
            e[A] = i[A];
          }
        }
      });
      var r = Q(t(8));
      Object.keys(r).forEach(function (A) {
        if (A !== "default" && A !== "__esModule") {
          if (!Object.prototype.hasOwnProperty.call(n, A)) {
            e[A] = r[A];
          }
        }
      });
      var o = Q(t(0));
      var s = Q(t(4));
      Object.keys(s).forEach(function (A) {
        if (A !== "default" && A !== "__esModule") {
          if (!Object.prototype.hasOwnProperty.call(n, A)) {
            e[A] = s[A];
          }
        }
      });
      var a = t(12);
      Object.keys(a).forEach(function (A) {
        if (A !== "default" && A !== "__esModule") {
          if (!Object.prototype.hasOwnProperty.call(n, A)) {
            e[A] = a[A];
          }
        }
      });
      var B = t(13);
      Object.keys(B).forEach(function (A) {
        if (A !== "default" && A !== "__esModule") {
          if (!Object.prototype.hasOwnProperty.call(n, A)) {
            e[A] = B[A];
          }
        }
      });
      var c = t(5);
      Object.keys(c).forEach(function (A) {
        if (A !== "default" && A !== "__esModule") {
          if (!Object.prototype.hasOwnProperty.call(n, A)) {
            e[A] = c[A];
          }
        }
      });
      var g = t(1);
      Object.keys(g).forEach(function (A) {
        if (A !== "default" && A !== "__esModule") {
          if (!Object.prototype.hasOwnProperty.call(n, A)) {
            e[A] = g[A];
          }
        }
      });
      var E = t(14);
      function Q(A) {
        if (A && A.__esModule) {
          return A;
        }
        var e = {};
        if (A != null) {
          for (var t in A) {
            if (Object.prototype.hasOwnProperty.call(A, t)) {
              var n =
                Object.defineProperty && Object.getOwnPropertyDescriptor
                  ? Object.getOwnPropertyDescriptor(A, t)
                  : {};
              if (n.get || n.set) {
                Object.defineProperty(e, t, n);
              } else {
                e[t] = A[t];
              }
            }
          }
        }
        e.default = A;
        return e;
      }
      Object.keys(E).forEach(function (A) {
        if (A !== "default" && A !== "__esModule") {
          if (!Object.prototype.hasOwnProperty.call(n, A)) {
            e[A] = E[A];
          }
        }
      });
      var u = {
        addExtensionsToContext: true,
      };
      var l = /^(.*?)_/;
      function h(A, e) {
        s.glEnumToString(A, 0);
        var t = A.getExtension(e);
        if (t) {
          var n = {};
          var i = l.exec(e)[1];
          var r = "_" + i;
          for (var a in t) {
            var B = t[a];
            var c = typeof B == "function";
            var g = c ? i : r;
            var E = a;
            if (a.endsWith(g)) {
              E = a.substring(0, a.length - g.length);
            }
            if (A[E] !== undefined) {
              if (!c && A[E] !== B) {
                o.warn(E, A[E], B, a);
              }
            } else if (c) {
              A[E] = (function (A) {
                return function () {
                  return A.apply(t, arguments);
                };
              })(B);
            } else {
              A[E] = B;
              n[E] = B;
            }
          }
          n.constructor = {
            name: t.constructor.name,
          };
          s.glEnumToString(n, 0);
        }
        return t;
      }
      var w = [
        "ANGLE_instanced_arrays",
        "EXT_blend_minmax",
        "EXT_color_buffer_float",
        "EXT_color_buffer_half_float",
        "EXT_disjoint_timer_query",
        "EXT_disjoint_timer_query_webgl2",
        "EXT_frag_depth",
        "EXT_sRGB",
        "EXT_shader_texture_lod",
        "EXT_texture_filter_anisotropic",
        "OES_element_index_uint",
        "OES_standard_derivatives",
        "OES_texture_float",
        "OES_texture_float_linear",
        "OES_texture_half_float",
        "OES_texture_half_float_linear",
        "OES_vertex_array_object",
        "WEBGL_color_buffer_float",
        "WEBGL_compressed_texture_atc",
        "WEBGL_compressed_texture_etc1",
        "WEBGL_compressed_texture_pvrtc",
        "WEBGL_compressed_texture_s3tc",
        "WEBGL_compressed_texture_s3tc_srgb",
        "WEBGL_depth_texture",
        "WEBGL_draw_buffers",
      ];
      function C(A) {
        for (var e = 0; e < w.length; ++e) {
          h(A, w[e]);
        }
      }
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.drawBufferInfo = i;
      e.drawObjectList = function (A, e) {
        var t = null;
        var r = null;
        e.forEach(function (e) {
          if (e.active !== false) {
            var o = e.programInfo;
            var s = e.vertexArrayInfo || e.bufferInfo;
            var a = false;
            var B = e.type === undefined ? A.TRIANGLES : e.type;
            if (o !== t) {
              t = o;
              A.useProgram(o.program);
              a = true;
            }
            if (a || s !== r) {
              if (r && r.vertexArrayObject && !s.vertexArrayObject) {
                A.bindVertexArray(null);
              }
              r = s;
              n.setBuffersAndAttributes(A, o, s);
            }
            n.setUniforms(o, e.uniforms);
            i(A, s, B, e.count, e.offset, e.instanceCount);
          }
        });
        if (r.vertexArrayObject) {
          A.bindVertexArray(null);
        }
      };
      var n = (function (A) {
        if (A && A.__esModule) {
          return A;
        }
        var e = {};
        if (A != null) {
          for (var t in A) {
            if (Object.prototype.hasOwnProperty.call(A, t)) {
              var n =
                Object.defineProperty && Object.getOwnPropertyDescriptor
                  ? Object.getOwnPropertyDescriptor(A, t)
                  : {};
              if (n.get || n.set) {
                Object.defineProperty(e, t, n);
              } else {
                e[t] = A[t];
              }
            }
          }
        }
        e.default = A;
        return e;
      })(t(5));
      function i(A, e, t, n, i, r) {
        t = t === undefined ? A.TRIANGLES : t;
        var o = e.indices;
        var s = e.elementType;
        var a = n === undefined ? e.numElements : n;
        i = i === undefined ? 0 : i;
        if (s || o) {
          if (r !== undefined) {
            A.drawElementsInstanced(
              t,
              a,
              s === undefined ? A.UNSIGNED_SHORT : e.elementType,
              i,
              r,
            );
          } else {
            A.drawElements(
              t,
              a,
              s === undefined ? A.UNSIGNED_SHORT : e.elementType,
              i,
            );
          }
        } else if (r !== undefined) {
          A.drawArraysInstanced(t, i, a, r);
        } else {
          A.drawArrays(t, i, a);
        }
      }
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.bindFramebufferInfo = function (A, e, t) {
        t = t || A.FRAMEBUFFER;
        if (e) {
          A.bindFramebuffer(t, e.framebuffer);
          A.viewport(0, 0, e.width, e.height);
        } else {
          A.bindFramebuffer(t, null);
          A.viewport(0, 0, A.drawingBufferWidth, A.drawingBufferHeight);
        }
      };
      e.createFramebufferInfo = function (A, e, t, r) {
        var B = A.FRAMEBUFFER;
        var c = A.createFramebuffer();
        A.bindFramebuffer(B, c);
        t = t || A.drawingBufferWidth;
        r = r || A.drawingBufferHeight;
        var g = 0;
        var E = {
          framebuffer: c,
          attachments: [],
          width: t,
          height: r,
        };
        (e = e || o).forEach(function (e) {
          var o = e.attachment;
          var c = e.format;
          var Q = (function (A) {
            return s[A];
          })(c);
          Q ||= 36064 + g++;
          if (!o) {
            if (
              (function (A) {
                return a[A];
              })(c)
            ) {
              o = A.createRenderbuffer();
              A.bindRenderbuffer(A.RENDERBUFFER, o);
              A.renderbufferStorage(A.RENDERBUFFER, c, t, r);
            } else {
              var u = Object.assign({}, e);
              u.width = t;
              u.height = r;
              if (u.auto === undefined) {
                u.auto = false;
                u.min = u.min || u.minMag || A.LINEAR;
                u.mag = u.mag || u.minMag || A.LINEAR;
                u.wrapS = u.wrapS || u.wrap || A.CLAMP_TO_EDGE;
                u.wrapT = u.wrapT || u.wrap || A.CLAMP_TO_EDGE;
              }
              o = n.createTexture(A, u);
            }
          }
          if (i.isRenderbuffer(A, o)) {
            A.framebufferRenderbuffer(B, Q, A.RENDERBUFFER, o);
          } else {
            if (!i.isTexture(A, o)) {
              throw "unknown attachment type";
            }
            A.framebufferTexture2D(
              B,
              Q,
              e.texTarget || A.TEXTURE_2D,
              o,
              e.level || 0,
            );
          }
          E.attachments.push(o);
        });
        return E;
      };
      e.resizeFramebufferInfo = function (A, e, t, r, s) {
        r = r || A.drawingBufferWidth;
        s = s || A.drawingBufferHeight;
        e.width = r;
        e.height = s;
        (t = t || o).forEach(function (t, o) {
          var a = e.attachments[o];
          var B = t.format;
          if (i.isRenderbuffer(A, a)) {
            A.bindRenderbuffer(A.RENDERBUFFER, a);
            A.renderbufferStorage(A.RENDERBUFFER, B, r, s);
          } else {
            if (!i.isTexture(A, a)) {
              throw "unknown attachment type";
            }
            n.resizeTexture(A, a, t, r, s);
          }
        });
      };
      var n = r(t(8));
      var i = r(t(0));
      function r(A) {
        if (A && A.__esModule) {
          return A;
        }
        var e = {};
        if (A != null) {
          for (var t in A) {
            if (Object.prototype.hasOwnProperty.call(A, t)) {
              var n =
                Object.defineProperty && Object.getOwnPropertyDescriptor
                  ? Object.getOwnPropertyDescriptor(A, t)
                  : {};
              if (n.get || n.set) {
                Object.defineProperty(e, t, n);
              } else {
                e[t] = A[t];
              }
            }
          }
        }
        e.default = A;
        return e;
      }
      var o = [
        {
          format: 6408,
          type: 5121,
          min: 9729,
          wrap: 33071,
        },
        {
          format: 34041,
        },
      ];
      var s = {
        34041: 33306,
        6401: 36128,
        36168: 36128,
        6402: 36096,
        33189: 36096,
      };
      var a = {
        32854: true,
        32855: true,
        36194: true,
        34041: true,
        33189: true,
        6401: true,
        36168: true,
      };
    },
    function (A, e, t) {
      "use strict";

      e.__esModule = true;
      e.createVertexArrayInfo = function (A, e, t) {
        var i = A.createVertexArray();
        A.bindVertexArray(i);
        if (!e.length) {
          e = [e];
        }
        e.forEach(function (e) {
          n.setBuffersAndAttributes(A, e, t);
        });
        A.bindVertexArray(null);
        return {
          numElements: t.numElements,
          elementType: t.elementType,
          vertexArrayObject: i,
        };
      };
      e.createVAOAndSetAttributes = i;
      e.createVAOFromBufferInfo = function (A, e, t) {
        return i(A, e.attribSetters || e, t.attribs, t.indices);
      };
      var n = (function (A) {
        if (A && A.__esModule) {
          return A;
        }
        var e = {};
        if (A != null) {
          for (var t in A) {
            if (Object.prototype.hasOwnProperty.call(A, t)) {
              var n =
                Object.defineProperty && Object.getOwnPropertyDescriptor
                  ? Object.getOwnPropertyDescriptor(A, t)
                  : {};
              if (n.get || n.set) {
                Object.defineProperty(e, t, n);
              } else {
                e[t] = A[t];
              }
            }
          }
        }
        e.default = A;
        return e;
      })(t(5));
      function i(A, e, t, i) {
        var r = A.createVertexArray();
        A.bindVertexArray(r);
        n.setAttributes(e, t);
        if (i) {
          A.bindBuffer(A.ELEMENT_ARRAY_BUFFER, i);
        }
        A.bindVertexArray(null);
        return r;
      }
    },
  ]);
};
module.exports = n();
