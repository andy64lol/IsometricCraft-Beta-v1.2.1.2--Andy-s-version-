var A = require("./14.js");
var e = require("./48.js");
(function (A, t) {
  "use strict";

  if (!A.setImmediate) {
    var n;
    var i;
    var r;
    var o;
    var s;
    var a = 1;
    var B = {};
    var c = false;
    var g = A.document;
    var E = Object.getPrototypeOf && Object.getPrototypeOf(A);
    E = E && E.setTimeout ? E : A;
    if ({}.toString.call(A.process) === "[object process]") {
      n = function (A) {
        e.nextTick(function () {
          u(A);
        });
      };
    } else if (
      !(function () {
        if (A.postMessage && !A.importScripts) {
          var e = true;
          var t = A.onmessage;
          A.onmessage = function () {
            e = false;
          };
          A.postMessage("", "*");
          A.onmessage = t;
          return e;
        }
      })()
    ) {
      if (A.MessageChannel) {
        (r = new MessageChannel()).port1.onmessage = function (A) {
          u(A.data);
        };
        n = function (A) {
          r.port2.postMessage(A);
        };
      } else if (g && "onreadystatechange" in g.createElement("script")) {
        i = g.documentElement;
        n = function (A) {
          var e = g.createElement("script");
          e.onreadystatechange = function () {
            u(A);
            e.onreadystatechange = null;
            i.removeChild(e);
            e = null;
          };
          i.appendChild(e);
        };
      } else {
        n = function (A) {
          setTimeout(u, 0, A);
        };
      }
    } else {
      o = "setImmediate$" + Math.random() + "$";
      s = function (e) {
        if (
          e.source === A &&
          typeof e.data == "string" &&
          e.data.indexOf(o) === 0
        ) {
          u(+e.data.slice(o.length));
        }
      };
      if (A.addEventListener) {
        A.addEventListener("message", s, false);
      } else {
        A.attachEvent("onmessage", s);
      }
      n = function (e) {
        A.postMessage(o + e, "*");
      };
    }
    E.setImmediate = function (A) {
      if (typeof A != "function") {
        A = new Function("" + A);
      }
      for (var e = new Array(arguments.length - 1), t = 0; t < e.length; t++) {
        e[t] = arguments[t + 1];
      }
      var i = {
        callback: A,
        args: e,
      };
      B[a] = i;
      n(a);
      return a++;
    };
    E.clearImmediate = Q;
  }
  function Q(A) {
    delete B[A];
  }
  function u(A) {
    if (c) {
      setTimeout(u, 0, A);
    } else {
      var e = B[A];
      if (e) {
        c = true;
        try {
          (function (A) {
            var e = A.callback;
            var t = A.args;
            switch (t.length) {
              case 0:
                e();
                break;
              case 1:
                e(t[0]);
                break;
              case 2:
                e(t[0], t[1]);
                break;
              case 3:
                e(t[0], t[1], t[2]);
                break;
              default:
                e.apply(undefined, t);
            }
          })(e);
        } finally {
          Q(A);
          c = false;
        }
      }
    }
  }
})(typeof self == "undefined" ? (A === undefined ? this : A) : self);
