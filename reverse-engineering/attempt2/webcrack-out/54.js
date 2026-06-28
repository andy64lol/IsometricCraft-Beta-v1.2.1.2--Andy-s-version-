var e = require("./14.js");
function n(A, e) {
  var t = Object.keys(A);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(A);
    if (e) {
      n = n.filter(function (e) {
        return Object.getOwnPropertyDescriptor(A, e).enumerable;
      });
    }
    t.push.apply(t, n);
  }
  return t;
}
function i(A) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] ?? {};
    if (e % 2) {
      n(Object(t), true).forEach(function (e) {
        r(A, e, t[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(t));
    } else {
      n(Object(t)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(t, e));
      });
    }
  }
  return A;
}
function r(A, e, t) {
  if (
    (e = (function (A) {
      var e = (function (A, e) {
        if (typeof A != "object" || !A) {
          return A;
        }
        var t = A[Symbol.toPrimitive];
        if (t !== undefined) {
          var n = t.call(A, e || "default");
          if (typeof n != "object") {
            return n;
          }
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (e === "string" ? String : Number)(A);
      })(A, "string");
      if (typeof e == "symbol") {
        return e;
      } else {
        return e + "";
      }
    })(e)) in A
  ) {
    Object.defineProperty(A, e, {
      value: t,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    A[e] = t;
  }
  return A;
}
const o = require("./3.js");
const s = require("./1.js");
const a = require("./15.js");
const B = require("./2.js");
const c = require("./7.js");
const g = require("./8.js");
const E = (A) => {
  try {
    return new URL(A, location.href);
  } catch (A) {
    return null;
  }
};
class Q {
  constructor(A) {
    this.limited = A === true;
  }
  get ArgumentType() {
    return o;
  }
  get BlockType() {
    return s;
  }
  get TargetType() {
    return a;
  }
  get Cast() {
    return B;
  }
  get Clone() {
    return c;
  }
  get Color() {
    return g;
  }
  get vm() {
    return vm;
  }
  get renderer() {
    return Q.vm.runtime.renderer;
  }
  async canFetch(A) {
    if (this.limited) {
      const e = E(A);
      return !!e && (e.protocol === "blob:" || e.protocol, true);
    }
    return true;
  }
  async canOpenWindow(A) {
    if (this.limited) {
      const e = E(A);
      return !!e && e.protocol !== "javascript:";
    }
    return true;
  }
  async canRedirect(A) {
    if (this.limited) {
      const e = E(A);
      return !!e && e.protocol !== "javascript:";
    }
    return true;
  }
  async fetch(A, t) {
    if (this.limited) {
      const n = A instanceof Request ? A.url : A;
      if (!(await e.Scratch.canFetch(n))) {
        throw new Error(`Permission to fetch ${n} rejected.`);
      }
      return fetch(
        A,
        i(
          i({}, t),
          {},
          {
            redirect: "error",
          },
        ),
      );
    }
    return fetch(
      A,
      i(
        i({}, t),
        {},
        {
          redirect: "error",
        },
      ),
    );
  }
  async openWindow(A, t) {
    if (this.limited) {
      if (!(await e.Scratch.canOpenWindow(A))) {
        throw new Error(`Permission to open tab ${A} rejected.`);
      }
      return window.open(A, "_blank", t);
    }
    return window.open(A, "_blank", t);
  }
  async redirect(A) {
    if (this.limited) {
      if (!(await e.Scratch.canRedirect(A))) {
        throw new Error(`Permission to redirect to ${A} rejected.`);
      }
      location.href = A;
    } else {
      location.href = A;
    }
  }
  get extensions() {
    return {
      unsandboxed: true,
      register: () => {
        throw new Error(
          "Register cannot be replicated in custom-ext-api-to-core",
        );
      },
    };
  }
}
module.exports = Q;
