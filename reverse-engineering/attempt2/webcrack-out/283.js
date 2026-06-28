module.exports = (function () {
  "use strict";

  function e(A, e, t, n, i, r, o) {
    try {
      var s = A[r](o);
      var a = s.value;
    } catch (A) {
      t(A);
      return;
    }
    if (s.done) {
      e(a);
    } else {
      Promise.resolve(a).then(n, i);
    }
  }
  function n(A) {
    return function () {
      var t = this;
      var n = arguments;
      return new Promise(function (i, r) {
        var o = A.apply(t, n);
        function s(A) {
          e(o, i, r, s, a, "next", A);
        }
        function a(A) {
          e(o, i, r, s, a, "throw", A);
        }
        s(undefined);
      });
    };
  }
  function i(A, e) {
    if (!(A instanceof e)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function r(A, e) {
    for (var t = 0; t < e.length; t++) {
      var n = e[t];
      n.enumerable = n.enumerable || false;
      n.configurable = true;
      if ("value" in n) {
        n.writable = true;
      }
      Object.defineProperty(A, n.key, n);
    }
  }
  function o(A, e, t) {
    if (e) {
      r(A.prototype, e);
    }
    if (t) {
      r(A, t);
    }
    return A;
  }
  function s(A, e) {
    if (typeof e != "function" && e !== null) {
      throw new TypeError("Super expression must either be null or a function");
    }
    A.prototype = Object.create(e && e.prototype, {
      constructor: {
        value: A,
        writable: true,
        configurable: true,
      },
    });
    if (e) {
      (function (A, e) {
        (
          Object.setPrototypeOf ||
          function (A, e) {
            A.__proto__ = e;
            return A;
          }
        )(A, e);
      })(A, e);
    }
  }
  function a(A) {
    return (a = Object.setPrototypeOf
      ? Object.getPrototypeOf
      : function (A) {
          return A.__proto__ || Object.getPrototypeOf(A);
        })(A);
  }
  function B(A, e) {
    if (!e || (typeof e != "object" && typeof e != "function")) {
      return (function (A) {
        if (A === undefined) {
          throw new ReferenceError(
            "this hasn't been initialised - super() hasn't been called",
          );
        }
        return A;
      })(A);
    } else {
      return e;
    }
  }
  (function (e) {
    var t;
    var n = Object.prototype;
    var i = n.hasOwnProperty;
    var r = typeof Symbol == "function" ? Symbol : {};
    var o = r.iterator || "@@iterator";
    var s = r.asyncIterator || "@@asyncIterator";
    var a = r.toStringTag || "@@toStringTag";
    var B = typeof module == "object";
    var c = e.regeneratorRuntime;
    if (c) {
      if (B) {
        module.exports = c;
      }
    } else {
      (c = e.regeneratorRuntime = B ? module.exports : {}).wrap = M;
      var g = "suspendedStart";
      var E = "suspendedYield";
      var Q = "executing";
      var u = "completed";
      var l = {};
      var h = {
        [o]: function () {
          return this;
        },
      };
      var w = Object.getPrototypeOf;
      var C = w && w(w(T([])));
      if (C && C !== n && i.call(C, o)) {
        h = C;
      }
      var I = (f.prototype = p.prototype = Object.create(h));
      m.prototype = I.constructor = f;
      f.constructor = m;
      f[a] = m.displayName = "GeneratorFunction";
      c.isGeneratorFunction = function (A) {
        var e = typeof A == "function" && A.constructor;
        return (
          !!e && (e === m || (e.displayName || e.name) === "GeneratorFunction")
        );
      };
      c.mark = function (A) {
        if (Object.setPrototypeOf) {
          Object.setPrototypeOf(A, f);
        } else {
          A.__proto__ = f;
          if (!(a in A)) {
            A[a] = "GeneratorFunction";
          }
        }
        A.prototype = Object.create(I);
        return A;
      };
      c.awrap = function (A) {
        return {
          __await: A,
        };
      };
      F(D.prototype);
      D.prototype[s] = function () {
        return this;
      };
      c.AsyncIterator = D;
      c.async = function (A, e, t, n) {
        var i = new D(M(A, e, t, n));
        if (c.isGeneratorFunction(e)) {
          return i;
        } else {
          return i.next().then(function (A) {
            if (A.done) {
              return A.value;
            } else {
              return i.next();
            }
          });
        }
      };
      F(I);
      I[a] = "Generator";
      I[o] = function () {
        return this;
      };
      I.toString = function () {
        return "[object Generator]";
      };
      c.keys = function (A) {
        var e = [];
        for (var t in A) {
          e.push(t);
        }
        e.reverse();
        return function t() {
          while (e.length) {
            var n = e.pop();
            if (n in A) {
              t.value = n;
              t.done = false;
              return t;
            }
          }
          t.done = true;
          return t;
        };
      };
      c.values = T;
      U.prototype = {
        constructor: U,
        reset: function (A) {
          this.prev = 0;
          this.next = 0;
          this.sent = this._sent = t;
          this.done = false;
          this.delegate = null;
          this.method = "next";
          this.arg = t;
          this.tryEntries.forEach(y);
          if (!A) {
            for (var e in this) {
              if (
                e.charAt(0) === "t" &&
                i.call(this, e) &&
                !isNaN(+e.slice(1))
              ) {
                this[e] = t;
              }
            }
          }
        },
        stop: function () {
          this.done = true;
          var A = this.tryEntries[0].completion;
          if (A.type === "throw") {
            throw A.arg;
          }
          return this.rval;
        },
        dispatchException: function (A) {
          if (this.done) {
            throw A;
          }
          var e = this;
          function n(n, i) {
            s.type = "throw";
            s.arg = A;
            e.next = n;
            if (i) {
              e.method = "next";
              e.arg = t;
            }
            return !!i;
          }
          for (var r = this.tryEntries.length - 1; r >= 0; --r) {
            var o = this.tryEntries[r];
            var s = o.completion;
            if (o.tryLoc === "root") {
              return n("end");
            }
            if (o.tryLoc <= this.prev) {
              var a = i.call(o, "catchLoc");
              var B = i.call(o, "finallyLoc");
              if (a && B) {
                if (this.prev < o.catchLoc) {
                  return n(o.catchLoc, true);
                }
                if (this.prev < o.finallyLoc) {
                  return n(o.finallyLoc);
                }
              } else if (a) {
                if (this.prev < o.catchLoc) {
                  return n(o.catchLoc, true);
                }
              } else {
                if (!B) {
                  throw new Error("try statement without catch or finally");
                }
                if (this.prev < o.finallyLoc) {
                  return n(o.finallyLoc);
                }
              }
            }
          }
        },
        abrupt: function (A, e) {
          for (var t = this.tryEntries.length - 1; t >= 0; --t) {
            var n = this.tryEntries[t];
            if (
              n.tryLoc <= this.prev &&
              i.call(n, "finallyLoc") &&
              this.prev < n.finallyLoc
            ) {
              var r = n;
              break;
            }
          }
          if (
            r &&
            (A === "break" || A === "continue") &&
            r.tryLoc <= e &&
            e <= r.finallyLoc
          ) {
            r = null;
          }
          var o = r ? r.completion : {};
          o.type = A;
          o.arg = e;
          if (r) {
            this.method = "next";
            this.next = r.finallyLoc;
            return l;
          } else {
            return this.complete(o);
          }
        },
        complete: function (A, e) {
          if (A.type === "throw") {
            throw A.arg;
          }
          if (A.type === "break" || A.type === "continue") {
            this.next = A.arg;
          } else if (A.type === "return") {
            this.rval = this.arg = A.arg;
            this.method = "return";
            this.next = "end";
          } else if (A.type === "normal" && e) {
            this.next = e;
          }
          return l;
        },
        finish: function (A) {
          for (var e = this.tryEntries.length - 1; e >= 0; --e) {
            var t = this.tryEntries[e];
            if (t.finallyLoc === A) {
              this.complete(t.completion, t.afterLoc);
              y(t);
              return l;
            }
          }
        },
        catch: function (A) {
          for (var e = this.tryEntries.length - 1; e >= 0; --e) {
            var t = this.tryEntries[e];
            if (t.tryLoc === A) {
              var n = t.completion;
              if (n.type === "throw") {
                var i = n.arg;
                y(t);
              }
              return i;
            }
          }
          throw new Error("illegal catch attempt");
        },
        delegateYield: function (A, e, n) {
          this.delegate = {
            iterator: T(A),
            resultName: e,
            nextLoc: n,
          };
          if (this.method === "next") {
            this.arg = t;
          }
          return l;
        },
      };
    }
    function M(A, e, t, n) {
      var i = e && e.prototype instanceof p ? e : p;
      var r = Object.create(i.prototype);
      var o = new U(n || []);
      r._invoke = (function (A, e, t) {
        var n = g;
        return function (i, r) {
          if (n === Q) {
            throw new Error("Generator is already running");
          }
          if (n === u) {
            if (i === "throw") {
              throw r;
            }
            return x();
          }
          t.method = i;
          t.arg = r;
          while (true) {
            var o = t.delegate;
            if (o) {
              var s = Y(o, t);
              if (s) {
                if (s === l) {
                  continue;
                }
                return s;
              }
            }
            if (t.method === "next") {
              t.sent = t._sent = t.arg;
            } else if (t.method === "throw") {
              if (n === g) {
                n = u;
                throw t.arg;
              }
              t.dispatchException(t.arg);
            } else if (t.method === "return") {
              t.abrupt("return", t.arg);
            }
            n = Q;
            var a = d(A, e, t);
            if (a.type === "normal") {
              n = t.done ? u : E;
              if (a.arg === l) {
                continue;
              }
              return {
                value: a.arg,
                done: t.done,
              };
            }
            if (a.type === "throw") {
              n = u;
              t.method = "throw";
              t.arg = a.arg;
            }
          }
        };
      })(A, t, o);
      return r;
    }
    function d(A, e, t) {
      try {
        return {
          type: "normal",
          arg: A.call(e, t),
        };
      } catch (A) {
        return {
          type: "throw",
          arg: A,
        };
      }
    }
    function p() {}
    function m() {}
    function f() {}
    function F(A) {
      ["next", "throw", "return"].forEach(function (e) {
        A[e] = function (A) {
          return this._invoke(e, A);
        };
      });
    }
    function D(A) {
      var e;
      this._invoke = function (t, n) {
        function r() {
          return new Promise(function (e, r) {
            (function e(t, n, r, o) {
              var s = d(A[t], A, n);
              if (s.type !== "throw") {
                var a = s.arg;
                var B = a.value;
                if (B && typeof B == "object" && i.call(B, "__await")) {
                  return Promise.resolve(B.__await).then(
                    function (A) {
                      e("next", A, r, o);
                    },
                    function (A) {
                      e("throw", A, r, o);
                    },
                  );
                } else {
                  return Promise.resolve(B).then(
                    function (A) {
                      a.value = A;
                      r(a);
                    },
                    function (A) {
                      return e("throw", A, r, o);
                    },
                  );
                }
              }
              o(s.arg);
            })(t, n, e, r);
          });
        }
        return (e = e ? e.then(r, r) : r());
      };
    }
    function Y(A, e) {
      var n = A.iterator[e.method];
      if (n === t) {
        e.delegate = null;
        if (e.method === "throw") {
          if (
            A.iterator.return &&
            ((e.method = "return"), (e.arg = t), Y(A, e), e.method === "throw")
          ) {
            return l;
          }
          e.method = "throw";
          e.arg = new TypeError(
            "The iterator does not provide a 'throw' method",
          );
        }
        return l;
      }
      var i = d(n, A.iterator, e.arg);
      if (i.type === "throw") {
        e.method = "throw";
        e.arg = i.arg;
        e.delegate = null;
        return l;
      }
      var r = i.arg;
      if (r) {
        if (r.done) {
          e[A.resultName] = r.value;
          e.next = A.nextLoc;
          if (e.method !== "return") {
            e.method = "next";
            e.arg = t;
          }
          e.delegate = null;
          return l;
        } else {
          return r;
        }
      } else {
        e.method = "throw";
        e.arg = new TypeError("iterator result is not an object");
        e.delegate = null;
        return l;
      }
    }
    function N(A) {
      var e = {
        tryLoc: A[0],
      };
      if (1 in A) {
        e.catchLoc = A[1];
      }
      if (2 in A) {
        e.finallyLoc = A[2];
        e.afterLoc = A[3];
      }
      this.tryEntries.push(e);
    }
    function y(A) {
      var e = A.completion || {};
      e.type = "normal";
      delete e.arg;
      A.completion = e;
    }
    function U(A) {
      this.tryEntries = [
        {
          tryLoc: "root",
        },
      ];
      A.forEach(N, this);
      this.reset(true);
    }
    function T(A) {
      if (A) {
        var e = A[o];
        if (e) {
          return e.call(A);
        }
        if (typeof A.next == "function") {
          return A;
        }
        if (!isNaN(A.length)) {
          var n = -1;
          var r = function e() {
            while (++n < A.length) {
              if (i.call(A, n)) {
                e.value = A[n];
                e.done = false;
                return e;
              }
            }
            e.value = t;
            e.done = true;
            return e;
          };
          return (r.next = r);
        }
      }
      return {
        next: x,
      };
    }
    function x() {
      return {
        value: t,
        done: true,
      };
    }
  })(
    (function () {
      return this || (typeof self == "object" && self);
    })() || Function("return this")(),
  );
  var c = new Uint8Array([88, 0, 0, 0]);
  var g = new Uint8Array([
    26, 165, 74, 6, 73, 7, 72, 8, 71, 9, 70, 10, 69, 11, 68, 12, 67, 13, 66, 14,
    65,
  ]);
  var E = new Uint8Array([24, 255, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
  var Q = new Uint8Array([25, 255, 0, 255, 255, 255, 255]);
  var u = new Uint8Array([27, 255, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
  var l = {
    HEADER: c,
    INIT: g,
    DISCONNECT: new Uint8Array([84]),
    START_MEASUREMENTS: E,
    STOP_MEASUREMENTS: Q,
    SET_MEASUREMENT_PERIOD: u,
    GET_INFO: new Uint8Array([85]),
    GET_STATUS: new Uint8Array([16]),
    GET_SENSOR_IDS: new Uint8Array([81]),
    GET_SENSOR_INFO: new Uint8Array([80, 0]),
    GET_DEFAULT_SENSORS_MASK: new Uint8Array([86]),
  };
  function h(A) {
    return A !== 0;
  }
  var w = (function () {
    function A() {
      i(this, A);
      this._listenerMap = new Map();
    }
    o(A, [
      {
        key: "on",
        value: function (A, e) {
          if (!this._listenerMap.has(A)) {
            this._listenerMap.set(A, []);
          }
          this._listenerMap.get(A).push(e);
        },
      },
      {
        key: "off",
        value: function (A, e) {
          var t = this._listenerMap.get(A);
          if (t && t.length) {
            var n = t.reduce(function (A, t, n) {
              if (typeof t == "function" && t === e) {
                return (A = n);
              } else {
                return A;
              }
            }, -1);
            if (n > -1) {
              t.splice(n, 1);
              this._listenerMap.set(A, t);
              return true;
            }
          }
          return false;
        },
      },
      {
        key: "unbind",
        value: function () {
          this._listenerMap.clear();
        },
      },
      {
        key: "emit",
        value: function (A) {
          for (
            var e = arguments.length, t = new Array(e > 1 ? e - 1 : 0), n = 1;
            n < e;
            n++
          ) {
            t[n - 1] = arguments[n];
          }
          var i = this._listenerMap.get(A);
          return (
            !!i &&
            !!i.length &&
            !(i.forEach(function (A) {
              A.apply(undefined, t);
            }),
            0)
          );
        },
      },
    ]);
    return A;
  })();
  function C(A) {
    return Array.from(new Uint8Array(A))
      .map(function (A) {
        return A.toString(16).padStart(2, "0");
      })
      .join(" ");
  }
  var I;
  var M = function A(e = {}) {
    i(this, A);
    this.type = e.type;
    this.mode = e.mode;
    this.minValue = e.minValue;
    this.maxValue = e.maxValue;
    this.uncertainty = e.uncertainty;
    this.minPeriod = e.minPeriod;
    this.maxPeriod = e.maxPeriod;
    this.typicalPeriod = e.typicalPeriod;
    this.granularity = e.granularity;
  };
  var d = function A(e = {}) {
    i(this, A);
    this.number = e.number;
    this.name = e.name;
    this.unit = e.unit;
    this.id = e.id;
    this.mutalExclusionMask = e.mutalExclusionMask;
    this.measurementInfo = e.measurementInfo;
  };
  var p = (function (A) {
    function e(A) {
      var t;
      i(this, e);
      (t = B(this, a(e).call(this))).number = A.number;
      t.name = A.name;
      t.unit = A.unit;
      t.specs = A;
      t.enabled = false;
      t.values = [];
      t.value = null;
      return t;
    }
    s(e, w);
    o(e, [
      {
        key: "clear",
        value: function () {
          this.value = null;
          this.values = [];
        },
      },
      {
        key: "setValue",
        value: function (A, e) {
          this.value = A;
          if (e) {
            this.values.push(this.value);
          }
          this.emit("value-changed", this);
        },
      },
      {
        key: "setEnabled",
        value: function (A) {
          if (this.enabled !== A) {
            this.enabled = A;
            this.emit("state-changed", this);
          }
        },
      },
    ]);
    return e;
  })();
  var m = (function (A) {
    function e(A) {
      var n;
      i(this, e);
      n = B(this, a(e).call(this));
      if (typeof TextDecoder == "undefined") {
        var r = require("./38.js");
        I = r.TextDecoder;
      } else {
        I = TextDecoder;
      }
      n.device = A;
      n.sensors = [];
      n.opened = false;
      n.rollingCounter = 0;
      n.collecting = false;
      n.measurementPeriod = 10;
      n.response = null;
      n.remainingResponseLength = 0;
      n.defaultSensorsMask = 0;
      n.keepValues = true;
      n.minMeasurementPeriod = 10;
      n.serialNumber = "";
      n.orderCode = "";
      n.name = "";
      return n;
    }
    s(e, w);
    o(e, [
      {
        key: "getBatteryLevel",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A() {
              var e;
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        A.next = 2;
                        return this._getStatus();
                      case 2:
                        e = A.sent;
                        return A.abrupt("return", e.battery);
                      case 4:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
              );
            }),
          );
          return function () {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "getChargingState",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A() {
              var e;
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        A.next = 2;
                        return this._getStatus();
                      case 2:
                        e = A.sent;
                        return A.abrupt("return", e.chargingStatus);
                      case 4:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
              );
            }),
          );
          return function () {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "open",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A() {
              var e;
              var t = arguments;
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        e = t.length > 0 && t[0] !== undefined && t[0];
                        A.prev = 1;
                        A.next = 4;
                        return this._connect();
                      case 4:
                        A.next = 6;
                        return this._init();
                      case 6:
                        A.next = 8;
                        return this._getStatus();
                      case 8:
                        A.next = 10;
                        return this._getDeviceInfo();
                      case 10:
                        A.next = 12;
                        return this._getDefaultSensorsMask();
                      case 12:
                        A.next = 14;
                        return this._getAvailableSensors();
                      case 14:
                        this._onOpened();
                        if (e) {
                          this.start();
                        }
                        A.next = 21;
                        break;
                      case 18:
                        A.prev = 18;
                        A.t0 = A.catch(1);
                        console.error(A.t0);
                      case 21:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
                [[1, 18]],
              );
            }),
          );
          return function () {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "close",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A() {
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        A.next = 2;
                        return this._stopMeasurements();
                      case 2:
                        A.next = 4;
                        return this._sendCommand(l.DISCONNECT);
                      case 4:
                        return A.abrupt("return", this._disconnect());
                      case 5:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
              );
            }),
          );
          return function () {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "enableDefaultSensors",
        value: function () {
          var A = 1;
          for (var e = 0; e < 32; ++e) {
            if ((this.defaultSensorsMask & A) === A) {
              var t = this.getSensor(e);
              if (t) {
                t.setEnabled(true);
              }
            }
            A <<= 1;
          }
        },
      },
      {
        key: "start",
        value: function (A = null) {
          var e = this.sensors.filter(function (A) {
            return A.enabled;
          });
          if (e.length === 0) {
            this.enableDefaultSensors();
            e = this.sensors.filter(function (A) {
              return A.enabled;
            });
          }
          e.forEach(function (A) {
            return A.clear();
          });
          if (A) {
            this.measurementPeriod = A;
          }
          this._startMeasurements();
        },
      },
      {
        key: "stop",
        value: function () {
          this._stopMeasurements();
        },
      },
      {
        key: "getSensor",
        value: function (A) {
          return this.sensors.find(function (e) {
            return e.number === A;
          });
        },
      },
      {
        key: "_connect",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A() {
              var e = this;
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        return A.abrupt(
                          "return",
                          this.device.setup({
                            onClosed: function () {
                              return e._onClosed();
                            },
                            onResponse: function (A) {
                              return e._handleResponse(A);
                            },
                          }),
                        );
                      case 1:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
              );
            }),
          );
          return function () {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "_disconnect",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A() {
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        return A.abrupt("return", this.device.close());
                      case 1:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
              );
            }),
          );
          return function () {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "_init",
        value: function () {
          this.collecting = false;
          this.rollingCounter = 255;
          this.writeQueue = [];
          return this._sendCommand(l.INIT);
        },
      },
      {
        key: "_handleResponse",
        value: function (A) {
          `command notified: ${C(A.buffer)}`;
          if (this.remainingResponseLegnth > 0) {
            this.remainingResponseLegnth -= A.buffer.byteLength;
            this.response = new DataView(
              ((e = this.response.buffer),
              (t = A.buffer.slice(0)),
              (n = new Uint8Array(e.byteLength + t.byteLength)).set(
                new Uint8Array(e),
                0,
              ),
              n.set(new Uint8Array(t), e.byteLength),
              n.buffer),
            );
            if (this.remainingResponseLegnth > 0) {
              return;
            }
          } else {
            this.response = A;
          }
          var e;
          var t;
          var n;
          var i = this.response.getUint8(1);
          if (i > this.response.buffer.byteLength) {
            this.remainingResponseLegnth = i - this.response.buffer.byteLength;
          } else {
            `handle command: ${C(this.response.buffer)}`;
            switch (this.response.getUint8(0)) {
              case 32:
                this._processMeasurements(this.response);
                break;
              default:
                var r = this.response.getUint8(4);
                var o = this.response.getUint8(5);
                var s = new DataView(this.response.buffer, 6);
                this._resolveWriteCommand(r, o, s);
                this.remainingResponseLegnth = 0;
                this.response = null;
            }
          }
        },
      },
      {
        key: "_getSensorsWithMask",
        value: function (A) {
          var e = [];
          var t = 1;
          for (var n = 0; n < 32; ++n) {
            if ((A & t) === t) {
              var i = this.getSensor(n);
              if (i) {
                e.push(i);
                `available: [${A}] ${e[e.length - 1].number}`;
              }
            }
            t <<= 1;
          }
          return e;
        },
      },
      {
        key: "_processMeasurements",
        value: function (A) {
          var e = [];
          var t = true;
          var n = 0;
          var i = 0;
          var r = A.getUint8(4);
          switch (r) {
            case 6:
              e = this._getSensorsWithMask(A.getUint16(5, true));
              n = A.getUint8(7, true);
              i = 9;
              break;
            case 7:
              e = this._getSensorsWithMask(A.getUint32(5, true));
              n = A.getUint8(9, true);
              i = 11;
              break;
            case 10:
            case 8:
              e[0] = this.getSensor(A.getUint8(6));
              n = A.getUint8(7, true);
              i = 8;
              break;
            case 11:
            case 9:
              e[0] = this.getSensor(A.getUint8(6));
              n = A.getUint8(7, true);
              i = 8;
              t = false;
              break;
            case 12:
            case 13:
            case 14:
              `Purposely Ignoring packet type: ${r}`;
              break;
            default:
              `Unknown packet type: ${r}`;
          }
          for (var o = 0; o < n; ++o) {
            for (var s = 0; s < e.length; ++s) {
              if (t) {
                e[s].setValue(A.getFloat32(i, true), this.keepValues);
              } else {
                e[s].setValue(A.getInt32(i, true), this.keepValues);
              }
              i += 4;
            }
          }
        },
      },
      {
        key: "_resolveWriteCommand",
        value: function (A, e, t) {
          var n = this.writeQueue.find(function (t) {
            return t.command === A && t.rollingCounter === e;
          });
          if (n) {
            n.resolve(t);
            this.writeQueue = this.writeQueue.filter(function (A) {
              return A !== n;
            });
          }
        },
      },
      {
        key: "_onOpened",
        value: function () {
          this.opened = true;
          this.emit("device-opened");
        },
      },
      {
        key: "_onClosed",
        value: function () {
          this.opened = false;
          this.emit("device-closed");
        },
      },
      {
        key: "_decRollingCounter",
        value: function () {
          this.rollingCounter -= 1;
          return this.rollingCounter;
        },
      },
      {
        key: "_calculateChecksum",
        value: function (A) {
          for (var e = A[1], t = A[3] * -1, n = 0; n < e; ++n) {
            t += A[n];
            t &= 255;
          }
          if (t < 0 || t > 255) {
            return 0;
          } else {
            return t;
          }
        },
      },
      {
        key: "_sendCommand",
        value: function (A) {
          var e = new Uint8Array(l.HEADER.byteLength + A.byteLength);
          e.set(new Uint8Array(l.HEADER), 0);
          e.set(new Uint8Array(A), l.HEADER.byteLength);
          e[1] = e.length;
          e[2] = this._decRollingCounter();
          e[3] = this._calculateChecksum(e);
          return this._queueWriteCommand(e, 0, e.length);
        },
      },
      {
        key: "_writeCommand",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A(e, t, n) {
              var i;
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        if (!(n > 0)) {
                          A.next = 12;
                          break;
                        }
                        A.prev = 1;
                        if (n > 20) {
                          i = e.subarray(t, t + 20);
                          n -= 20;
                          t += 20;
                        } else {
                          i = e.subarray(t, t + n);
                          n = 0;
                        }
                        A.next = 5;
                        return this.device.writeCommand(i);
                      case 5:
                        A.next = 10;
                        break;
                      case 7:
                        A.prev = 7;
                        A.t0 = A.catch(1);
                        `Write Failure: ${A.t0}`;
                      case 10:
                        A.next = 0;
                        break;
                      case 12:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
                [[1, 7]],
              );
            }),
          );
          return function (e, t, n) {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "_queueWriteCommand",
        value: function (A, e, t) {
          var n = this;
          `command queued: ${C(A)}`;
          var i = new Promise(function (e, t) {
            n.writeQueue.push({
              command: A[4],
              rollingCounter: A[2],
              resolve: e,
              reject: t,
            });
            setTimeout(function () {
              n.writeQueue = n.writeQueue.filter(function (e) {
                return e.command === A[4] && e.rollingCounter !== A[2];
              });
              t(
                new Error(
                  `write command timed out after 5s. Command: ${A[4].toString(16)} Rolling Counter: ${A[2].toString(16)}`,
                ),
              );
            }, 10000);
          });
          this._writeCommand(A, e, t);
          return i;
        },
      },
      {
        key: "_getStatus",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A() {
              var e;
              var t;
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        A.next = 2;
                        return this._sendCommand(l.GET_STATUS);
                      case 2:
                        e = A.sent;
                        t = {
                          masterFirmwareVersion: `${e.getUint8(2)}.${e.getUint8(3)}`,
                          bleFirmwareVersion: `${e.getUint8(6)}.${e.getUint8(9)}`,
                          battery: e.getUint8(10),
                          chargingStatus: `${e.getUint8(11)}`,
                        };
                        return A.abrupt("return", t);
                      case 5:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
              );
            }),
          );
          return function () {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "_getAvailableSensors",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A() {
              var e;
              var t;
              var n = this;
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        A.next = 2;
                        return this._sendCommand(l.GET_SENSOR_IDS).then(
                          function (A) {
                            n.availableSensors = A.getUint32(0, true);
                            `Get Available Sensors Returned ${n.availableSensors}`;
                          },
                        );
                      case 2:
                        e = 1;
                        t = 0;
                      case 4:
                        if (!(t < 31)) {
                          A.next = 12;
                          break;
                        }
                        if ((this.availableSensors & e) !== e) {
                          A.next = 8;
                          break;
                        }
                        A.next = 8;
                        return this._getSensorInfo(t);
                      case 8:
                        e <<= 1;
                      case 9:
                        ++t;
                        A.next = 4;
                        break;
                      case 12:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
              );
            }),
          );
          return function () {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "_getDefaultSensorsMask",
        value: function () {
          var A = this;
          return this._sendCommand(l.GET_DEFAULT_SENSORS_MASK).then(
            function (e) {
              A.defaultSensorsMask = e.getUint32(0, true);
            },
          );
        },
      },
      {
        key: "_getDeviceInfo",
        value: function () {
          var A = this;
          return this._sendCommand(l.GET_INFO).then(function (e) {
            var t = new I("utf-8");
            A.orderCode = t.decode(new Uint8Array(e.buffer, 6, 16).filter(h));
            A.serialNumber = t.decode(
              new Uint8Array(e.buffer, 22, 16).filter(h),
            );
            A.name = t.decode(new Uint8Array(e.buffer, 38, 32).filter(h));
          });
        },
      },
      {
        key: "_getSensorInfo",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A(e) {
              var t;
              var n = this;
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        (t = new Uint8Array(l.GET_SENSOR_INFO))[1] = e;
                        return A.abrupt(
                          "return",
                          this._sendCommand(t).then(function (A) {
                            var e = A.getUint32(2, true);
                            if (e > 0) {
                              var t = new I("utf-8");
                              var i = new M({
                                type: A.getUint8(6),
                                mode: A.getUint8(7),
                                minValue: A.getFloat64(108, true),
                                maxValue: A.getFloat64(116, true),
                                uncertainty: A.getFloat64(100, true),
                                minPeriod: A.getUint32(124, true) / 1000,
                                maxPeriod:
                                  ((A.getUint32(132, true) << 32) +
                                    A.getUint32(128, true)) /
                                  1000,
                                typicalPeriod: A.getUint32(136, true) / 1000,
                                granularity: A.getUint32(140, true) / 1000,
                              });
                              var r = new d({
                                number: A.getUint8(0),
                                name: t.decode(
                                  new Uint8Array(A.buffer, 14, 60).filter(h),
                                ),
                                unit: t.decode(
                                  new Uint8Array(A.buffer, 74, 32).filter(h),
                                ),
                                mutalExclusiveMask: A.getUint32(144, true),
                                measurementInfo: i,
                                sensorId: e,
                              });
                              var o = new p(r);
                              n.sensors.push(o);
                              o.on("state-changed", function () {
                                `Sensor Restart: ${o.number}`;
                                if (o.enabled) {
                                  n.measurementPeriod =
                                    o.specs.measurementInfo.typicalPeriod;
                                  n.sensors.forEach(function (A) {
                                    if (o.number !== A.number && A.enabled) {
                                      var e = 1 << A.number;
                                      if (
                                        (e & o.specs.mutalExclusiveMask) ===
                                        e
                                      ) {
                                        A.enabled = false;
                                      } else if (
                                        A.specs.measurementInfo.typicalPeriod >
                                        n.measurementPeriod
                                      ) {
                                        n.measurementPeriod =
                                          A.specs.measurementInfo.typicalPeriod;
                                      }
                                    }
                                  });
                                }
                                n._restartMeasurements();
                              });
                            }
                          }),
                        );
                      case 3:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
              );
            }),
          );
          return function (e) {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "_restartMeasurements",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A() {
              var e;
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        e = this.collecting;
                        if (!this.collecting) {
                          A.next = 10;
                          break;
                        }
                        A.prev = 2;
                        A.next = 5;
                        return this._stopMeasurements();
                      case 5:
                        A.next = 10;
                        break;
                      case 7:
                        A.prev = 7;
                        A.t0 = A.catch(2);
                        console.error(A.t0);
                      case 10:
                        if (this.collecting || !e) {
                          A.next = 19;
                          break;
                        }
                        A.prev = 11;
                        A.next = 14;
                        return this._startMeasurements();
                      case 14:
                        A.next = 19;
                        break;
                      case 16:
                        A.prev = 16;
                        A.t1 = A.catch(11);
                        console.error(A.t1);
                      case 19:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
                [
                  [2, 7],
                  [11, 16],
                ],
              );
            }),
          );
          return function () {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "_setMeasurementPeriod",
        value: function (A) {
          var e = new Uint8Array(l.SET_MEASUREMENT_PERIOD);
          var t = this.minMeasurementPeriod * 1000;
          if (A < t) {
            A = t;
          }
          `MeasurementPeriod: ${A}`;
          e[3] = (A >> 0) & 255;
          e[4] = (A >> 8) & 255;
          e[5] = (A >> 16) & 255;
          e[6] = (A >> 24) & 255;
          return this._sendCommand(e);
        },
      },
      {
        key: "_getEnabledChannelMask",
        value: function () {
          var A = 0;
          this.sensors
            .filter(function (A) {
              return A.enabled;
            })
            .forEach(function (e) {
              A += 1 << e.number;
            });
          return A;
        },
      },
      {
        key: "_startMeasurements",
        value: function () {
          var A = this;
          return this._setMeasurementPeriod(this.measurementPeriod * 1000).then(
            function () {
              var e = A._getEnabledChannelMask();
              `ChannelMask: ${e}`;
              var t = new Uint8Array(l.START_MEASUREMENTS);
              t[3] = (e >> 0) & 255;
              t[4] = (e >> 8) & 255;
              t[5] = (e >> 16) & 255;
              t[6] = (e >> 24) & 255;
              return A._sendCommand(t).then(function (e) {
                if (e.getUint8(0) === 0) {
                  A.collecting = true;
                  A.emit("measurements-started");
                }
              });
            },
          );
        },
      },
      {
        key: "_stopMeasurements",
        value: function () {
          var A = this;
          return this._sendCommand(l.STOP_MEASUREMENTS).then(function (e) {
            if (e.getUint8(0) === 0) {
              A.collecting = false;
              A.emit("measurements-stopped");
            }
          });
        },
      },
    ]);
    return e;
  })();
  var f = (function () {
    function A(e) {
      i(this, A);
      this.webBluetoothNativeDevice = e;
      this.deviceCommand = null;
      this.deviceResponse = null;
    }
    o(A, [
      {
        key: "writeCommand",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A(e) {
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        return A.abrupt(
                          "return",
                          this.deviceCommand.writeValue(e),
                        );
                      case 1:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
              );
            }),
          );
          return function (e) {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "setup",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A(e) {
              var t;
              var n;
              var i;
              var r;
              var o = this;
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        t = e.onClosed;
                        n = e.onResponse;
                        this.webBluetoothNativeDevice.addEventListener(
                          "gattserverdisconnected",
                          t,
                        );
                        A.prev = 2;
                        A.next = 5;
                        return this.webBluetoothNativeDevice.gatt.connect();
                      case 5:
                        i = A.sent;
                        A.next = 8;
                        return i.getPrimaryService(
                          "d91714ef-28b9-4f91-ba16-f0d9a604f112",
                        );
                      case 8:
                        r = A.sent;
                        A.next = 11;
                        return r.getCharacteristics();
                      case 11:
                        A.sent.forEach(function (A) {
                          switch (A.uuid) {
                            case "f4bf14a6-c7d5-4b6d-8aa8-df1a7c83adcb":
                              o.deviceCommand = A;
                              break;
                            case "b41e6675-a329-40e0-aa01-44d2f444babe":
                              o.deviceResponse = A;
                              o.deviceResponse.addEventListener(
                                "characteristicvaluechanged",
                                function (A) {
                                  var e = A.target.value;
                                  n(e);
                                },
                              );
                              o.deviceResponse.startNotifications();
                              break;
                            default:
                              `No case found for ${A.uuid}`;
                          }
                        });
                        A.next = 18;
                        break;
                      case 15:
                        A.prev = 15;
                        A.t0 = A.catch(2);
                        console.error(A.t0);
                      case 18:
                        if (this.deviceCommand && this.deviceResponse) {
                          A.next = 20;
                          break;
                        }
                        throw new Error(
                          "Expected command and response characteristics not found.",
                        );
                      case 20:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
                [[2, 15]],
              );
            }),
          );
          return function (e) {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "close",
        value: (function () {
          var A = n(
            regeneratorRuntime.mark(function A() {
              return regeneratorRuntime.wrap(
                function (A) {
                  while (true) {
                    switch ((A.prev = A.next)) {
                      case 0:
                        return A.abrupt(
                          "return",
                          this.webBluetoothNativeDevice.gatt.disconnect(),
                        );
                      case 1:
                      case "end":
                        return A.stop();
                    }
                  }
                },
                A,
                this,
              );
            }),
          );
          return function () {
            return A.apply(this, arguments);
          };
        })(),
      },
      {
        key: "godirectAdapter",
        get: function () {
          return true;
        },
      },
    ]);
    return A;
  })();
  var F = {
    createDevice: (function () {
      var A = n(
        regeneratorRuntime.mark(function A(e) {
          var t;
          var n;
          var i;
          var r;
          var o;
          var s;
          var a;
          var B = arguments;
          return regeneratorRuntime.wrap(
            function (A) {
              while (true) {
                switch ((A.prev = A.next)) {
                  case 0:
                    t = B.length > 1 && B[1] !== undefined ? B[1] : {};
                    n = t.open;
                    i = n === undefined || n;
                    r = t.startMeasurements;
                    o = r === undefined || r;
                    if (!(s = e).godirectAdapter) {
                      s = new f(e);
                    }
                    a = new m(s);
                    if (!i) {
                      A.next = 14;
                      break;
                    }
                    A.prev = 5;
                    A.next = 8;
                    return a.open(o);
                  case 8:
                    A.next = 14;
                    break;
                  case 10:
                    A.prev = 10;
                    A.t0 = A.catch(5);
                    console.error(A.t0);
                    throw A.t0;
                  case 14:
                    return A.abrupt("return", a);
                  case 15:
                  case "end":
                    return A.stop();
                }
              }
            },
            A,
            this,
            [[5, 10]],
          );
        }),
      );
      return function (e) {
        return A.apply(this, arguments);
      };
    })(),
    selectDevice: (function () {
      var A = n(
        regeneratorRuntime.mark(function A() {
          var e;
          return regeneratorRuntime.wrap(
            function (A) {
              while (true) {
                switch ((A.prev = A.next)) {
                  case 0:
                    if (navigator.bluetooth) {
                      A.next = 2;
                      break;
                    }
                    return A.abrupt(
                      "return",
                      Promise.reject(new Error("No Web Bluetooth support.")),
                    );
                  case 2:
                    A.next = 4;
                    return navigator.bluetooth.requestDevice({
                      filters: [
                        {
                          namePrefix: "GDX",
                        },
                      ],
                      optionalServices: [
                        "d91714ef-28b9-4f91-ba16-f0d9a604f112",
                      ],
                    });
                  case 4:
                    e = A.sent;
                    return A.abrupt("return", F.createDevice(e));
                  case 6:
                  case "end":
                    return A.stop();
                }
              }
            },
            A,
            this,
          );
        }),
      );
      return function () {
        return A.apply(this, arguments);
      };
    })(),
  };
  return F;
})();
