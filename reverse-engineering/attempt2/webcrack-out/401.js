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
const o = require("./1.js");
const s = require("./10.js");
const a = require("./3.js");
require("./2.js");
function B(A) {
  let e = document.createElement("span");
  e.innerHTML = A;
  e.style.display = "hidden";
  e.style.whiteSpace = "nowrap";
  e.style.width = "100%";
  e.style.textAlign = "center";
  return e;
}
class c {
  constructor(A = new Date(0)) {
    r(this, "customId", "jwDate");
    r(this, "date", new Date(0));
    r(this, "toMonitorContent", () => B(this.toString()));
    this.date = A;
  }
  static from(A) {
    if (A instanceof c) {
      return new c(A.date);
    } else if (A instanceof Date) {
      return new c(A);
    } else if (typeof A == "number" || Number(A) == A) {
      return new c(new Date(Number(A)));
    } else if (typeof A == "string") {
      return new c(new Date(A));
    } else {
      return new c();
    }
  }
  jwArrayHandler() {
    return this.date.toLocaleDateString();
  }
  toString() {
    return this.date.toLocaleString();
  }
  toReporterContent() {
    let A = document.createElement("div");
    A.style.display = "flex";
    A.style.flexDirection = "column";
    A.style.justifyContent = "center";
    A.appendChild(B(this.date.toLocaleDateString()));
    A.appendChild(B(this.date.toLocaleTimeString()));
    return A;
  }
}
const g = {
  Type: c,
  Block: {
    blockType: o.REPORTER,
    blockShape: s.TICKET,
    forceOutputType: "jwDate",
    disableMonitor: true,
  },
  Argument: {
    shape: s.TICKET,
    check: ["jwDate"],
  },
};
module.exports = class {
  constructor() {
    vm.jwDate = g;
    vm.runtime.registerSerializer(
      "jwDate",
      (A) => A.date.valueOf(),
      (A) => g.Type.from(A),
    );
  }
  getInfo() {
    return {
      id: "jwDate",
      name: "Dates",
      color1: "#ff788a",
      blocks: [
        i(
          {
            opcode: "now",
            text: "now",
          },
          g.Block,
        ),
        i(
          {
            opcode: "epoch",
            text: "unix epoch",
          },
          g.Block,
        ),
        i(
          {
            opcode: "parse",
            text: "parse [INPUT]",
            arguments: {
              INPUT: {
                type: a.String,
                defaultValue: "1/1/1970 01:23",
                exemptFromNormalization: true,
              },
            },
          },
          g.Block,
        ),
      ],
      menus: {},
    };
  }
  now() {
    return g.Type.from(Date.now());
  }
  epoch() {
    return g.Type.from(0);
  }
  parse(A) {
    let e = A.INPUT;
    return g.Type.from(e);
  }
};
