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
require("./10.js");
const s = require("./3.js");
const a = require("./2.js");
const B = require("./398.js");
function c(A) {
  let e = document.createElement("span");
  e.innerHTML = A;
  e.style.display = "hidden";
  e.style.whiteSpace = "nowrap";
  e.style.width = "100%";
  e.style.textAlign = "center";
  return e;
}
class g {
  constructor(A) {
    r(this, "customId", "jwNum");
    r(this, "number", B(0));
    r(this, "toMonitorContent", () => c(this.toString()));
    r(this, "toReporterContent", () => c(this.toString()));
    this.number = B(A);
  }
  static toNum(A) {
    if (A instanceof g) {
      return new g(A.number);
    }
    try {
      let e = JSON.parse(A);
      if (typeof e == "object") {
        return new g(e);
      }
    } catch (A) {}
    return new g(A);
  }
  jwArrayHandler() {
    return this.number.toStringWithDecimalPlaces(3);
  }
  toString() {
    return this.number.toStringWithDecimalPlaces(7);
  }
}
const E = {
  Type: g,
  Block: {
    blockType: o.REPORTER,
    forceOutputType: "jwNum",
    disableMonitor: true,
  },
  Argument: {
    type: s.STRING,
    defaultValue: "10",
    exemptFromNormalization: true,
  },
  ExpantaNum: B,
};
module.exports = class {
  constructor() {
    vm.jwNum = E;
    vm.runtime.registerSerializer(
      "jwNum",
      (A) => A.number.toJSON(),
      (A) => {
        let e = new B(0);
        try {
          e = B.fromJSON(A);
        } catch (A) {}
        return new E.Type(e);
      },
    );
  }
  getInfo() {
    return {
      id: "jwNum",
      name: "Infinity",
      color1: "#3bd471",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGVsbGlwc2Ugc3R5bGU9InN0cm9rZS13aWR0aDogMnB4OyBwYWludC1vcmRlcjogc3Ryb2tlOyBmaWxsOiByZ2IoNTksIDIxMiwgMTEzKTsgc3Ryb2tlOiByZ2IoNTMsIDE5MCwgMTAyKTsiIGN4PSIxMCIgY3k9IjEwIiByeD0iOSIgcnk9IjkiPjwvZWxsaXBzZT4KICA8cGF0aCBkPSJNIDEzLjU3OCAxMy42MTMgUSAxMi42NDggMTMuNjEzIDExLjk2NCAxMy4zMzYgUSAxMS4yNzkgMTMuMDU4IDEwLjc5IDEyLjYwMiBRIDEwLjMwMSAxMi4xNDYgOS45MjYgMTEuNjE2IFEgOS41NTEgMTEuMDg2IDkuMjI1IDEwLjUzMiBRIDguODk5IDkuOTc4IDguNTMzIDkuNTI5IFEgOC4xNjYgOS4wODEgNy43MSA4LjgwNCBRIDcuMjUzIDguNTI3IDYuNjE3IDguNTI3IFEgNi4xNDUgOC41MjcgNS43NyA4Ljc0NyBRIDUuMzk1IDguOTY3IDUuMTgzIDkuMzI2IFEgNC45NzEgOS42ODQgNC45NzEgMTAuMTU3IFEgNC45NzEgMTAuNjEzIDUuMTgzIDEwLjk4IFEgNS4zOTUgMTEuMzQ3IDUuNzcgMTEuNTY3IFEgNi4xNDUgMTEuNzg3IDYuNjE3IDExLjc4NyBRIDcuMjUzIDExLjc4NyA3LjcxIDExLjUxIFEgOC4xNjYgMTEuMjMzIDguNTMzIDEwLjc4NSBRIDguODk5IDEwLjMzNiA5LjIyNSA5Ljc5OCBRIDkuNTUxIDkuMjYxIDkuOTI2IDguNzE0IFEgMTAuMzAxIDguMTY4IDEwLjc5IDcuNzEyIFEgMTEuMjc5IDcuMjU2IDExLjk2NCA2Ljk3OSBRIDEyLjY0OCA2LjcwMSAxMy41NzggNi43MDEgUSAxNC41NzIgNi43MDEgMTUuMzU0IDcuMTU4IFEgMTYuMTM3IDcuNjE0IDE2LjU5MyA4LjM4IFEgMTcuMDQ5IDkuMTQ2IDE3LjA0OSAxMC4xNDEgUSAxNy4wNDkgMTEuMTM1IDE2LjU5MyAxMS45MTcgUSAxNi4xMzcgMTIuNyAxNS4zNTQgMTMuMTU2IFEgMTQuNTcyIDEzLjYxMyAxMy41NzggMTMuNjEzIFogTSA2LjQ1NCAxMy42MTMgUSA1LjQ2IDEzLjYxMyA0LjY2MSAxMy4xNTYgUSAzLjg2MyAxMi43IDMuNDA2IDExLjkxNyBRIDIuOTUgMTEuMTM1IDIuOTUgMTAuMTU3IFEgMi45NSA5LjE2MyAzLjQwNiA4LjM4OCBRIDMuODYzIDcuNjE0IDQuNjYxIDcuMTU4IFEgNS40NiA2LjcwMSA2LjQ1NCA2LjcwMSBRIDcuMzY3IDYuNzAxIDguMDUyIDYuOTc5IFEgOC43MzYgNy4yNTYgOS4yMjUgNy43MTIgUSA5LjcxNCA4LjE2OCAxMC4wODkgOC43MDYgUSAxMC40NjQgOS4yNDQgMTAuNzk4IDkuNzkgUSAxMS4xMzMgMTAuMzM2IDExLjQ4MyAxMC43ODUgUSAxMS44MzMgMTEuMjMzIDEyLjI5OCAxMS41MSBRIDEyLjc2MyAxMS43ODcgMTMuMzgyIDExLjc4NyBRIDEzLjg1NSAxMS43ODcgMTQuMjMgMTEuNTc1IFEgMTQuNjA0IDExLjM2MyAxNC44MDggMTAuOTg4IFEgMTUuMDEyIDEwLjYxMyAxNS4wMTIgMTAuMTQxIFEgMTUuMDEyIDkuNjg0IDE0LjgwOCA5LjMxOCBRIDE0LjYwNCA4Ljk1MSAxNC4yMyA4LjczOSBRIDEzLjg1NSA4LjUyNyAxMy4zODIgOC41MjcgUSAxMi43NjMgOC41MjcgMTIuMjk4IDguODA0IFEgMTEuODMzIDkuMDgxIDExLjQ4MyA5LjUyOSBRIDExLjEzMyA5Ljk3OCAxMC43OTggMTAuNTI0IFEgMTAuNDY0IDExLjA3IDEwLjA4OSAxMS42MDggUSA5LjcxNCAxMi4xNDYgOS4yMjUgMTIuNjAyIFEgOC43MzYgMTMuMDU4IDguMDUyIDEzLjMzNiBRIDcuMzY3IDEzLjYxMyA2LjQ1NCAxMy42MTMgWiIgc3R5bGU9ImZpbGw6IHJnYigyNTUsIDI1NSwgMjU1KTsgdGV4dC13cmFwLW1vZGU6IG5vd3JhcDsiPjwvcGF0aD4KPC9zdmc+",
      blocks: [
        i(
          {
            opcode: "add",
            text: "[A] + [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "sub",
            text: "[A] - [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "mul",
            text: "[A] * [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "div",
            text: "[A] / [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "pow",
            text: "[A] ^ [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "fact",
            text: "[A]!",
            arguments: {
              A: E.Argument,
            },
          },
          E.Block,
        ),
        "---",
        {
          opcode: "eq",
          text: "[A] = [B]",
          blockType: o.BOOLEAN,
          arguments: {
            A: E.Argument,
            B: E.Argument,
          },
        },
        {
          opcode: "gt",
          text: "[A] > [B]",
          blockType: o.BOOLEAN,
          arguments: {
            A: E.Argument,
            B: E.Argument,
          },
        },
        {
          opcode: "gte",
          text: "[A] >= [B]",
          blockType: o.BOOLEAN,
          arguments: {
            A: E.Argument,
            B: E.Argument,
          },
        },
        {
          opcode: "lt",
          text: "[A] < [B]",
          blockType: o.BOOLEAN,
          arguments: {
            A: E.Argument,
            B: E.Argument,
          },
        },
        {
          opcode: "lte",
          text: "[A] <= [B]",
          blockType: o.BOOLEAN,
          arguments: {
            A: E.Argument,
            B: E.Argument,
          },
        },
        "---",
        i(
          {
            opcode: "root",
            text: "root [A] [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "ssqrt",
            text: "square super-root [A]",
            arguments: {
              A: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "log",
            text: "log [A] [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "slog",
            text: "super log [A] [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        "---",
        i(
          {
            opcode: "mod",
            text: "[A] % [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "round",
            text: "[A] [B]",
            arguments: {
              A: {
                type: s.STRING,
                menu: "round",
                defaultValue: "round",
              },
              B: E.Argument,
            },
          },
          E.Block,
        ),
        {
          opcode: "isInteger",
          text: "is [A] an integer?",
          blockType: o.BOOLEAN,
          arguments: {
            A: E.Argument,
          },
        },
        "---",
        i(
          {
            opcode: "hyper",
            text: "[A] hyper [B] [C]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
              C: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "arrow",
            text: "[A] arrow [B] [C]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
              C: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "reverseArrow",
            text: "[C] reverse arrow [B] [A]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
              C: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "expansion",
            text: "[A] expansion [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        "---",
        {
          opcode: "toString",
          text: "[A] to string",
          blockType: o.REPORTER,
          arguments: {
            A: E.Argument,
          },
        },
        {
          opcode: "toStringD",
          text: "[A] to string with [B] decimal places",
          blockType: o.REPORTER,
          arguments: {
            A: E.Argument,
            B: {
              type: s.NUMBER,
              defaultValue: 20,
            },
          },
        },
        {
          opcode: "toHyperE",
          text: "[A] to hyper E",
          blockType: o.REPORTER,
          arguments: {
            A: E.Argument,
          },
        },
      ],
      menus: {
        round: {
          acceptReporters: true,
          items: ["ceil", "round", "floor"],
        },
      },
    };
  }
  add(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return new E.Type(e.number.add(t.number));
  }
  sub(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return new E.Type(e.number.sub(t.number));
  }
  mul(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return new E.Type(e.number.mul(t.number));
  }
  div(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return new E.Type(e.number.div(t.number));
  }
  pow(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return new E.Type(e.number.pow(t.number));
  }
  fact(A) {
    let e = A.A;
    e = E.Type.toNum(e);
    return new E.Type(e.number.fact());
  }
  eq(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return e.number.eq(t.number);
  }
  gt(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return e.number.gt(t.number);
  }
  gte(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return e.number.gte(t.number);
  }
  lt(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return e.number.lt(t.number);
  }
  lte(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return e.number.lte(t.number);
  }
  root(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return new E.Type(t.number.root(e.number));
  }
  ssqrt(A) {
    let e = A.A;
    e = E.Type.toNum(e);
    return new E.Type(e.number.ssqrt());
  }
  log(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return new E.Type(t.number.logBase(e.number));
  }
  slog(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return new E.Type(t.number.slog(e.number));
  }
  mod(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return new E.Type(e.number.mod(t.number));
  }
  round(A) {
    let e = A.A;
    let t = A.B;
    e = a.toString(e).toLowerCase();
    t = E.Type.toNum(t);
    switch (e) {
      case "ceiling":
      case "ceil":
        return new E.Type(t.number.ceil());
      case "round":
        return new E.Type(t.number.round());
      case "floor":
        return new E.Type(t.number.floor());
      default:
        return new E.Type(t);
    }
  }
  isInteger(A) {
    let e = A.A;
    e = E.Type.toNum(e);
    return e.number.isint();
  }
  hyper(A) {
    let e = A.A;
    let t = A.B;
    let n = A.C;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    n = E.Type.toNum(n);
    return new E.Type(B.hyper(t.number)(e.number, n.number));
  }
  arrow(A) {
    let e = A.A;
    let t = A.B;
    let n = A.C;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    n = E.Type.toNum(n);
    return new E.Type(e.number.arrow(t.number)(n.number));
  }
  reverseArrow(A) {
    let e = A.A;
    let t = A.B;
    let n = A.C;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    n = E.Type.toNum(n);
    return new E.Type(e.number.arrow_height_inverse(t.number)(n.number));
  }
  expansion(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = E.Type.toNum(t);
    return new E.Type(e.number.expansion(t.number));
  }
  toString(A) {
    let e = A.A;
    e = E.Type.toNum(e);
    return e.number.toString();
  }
  toStringD(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toNum(e);
    t = a.toNumber(t);
    return e.number.toStringWithDecimalPlaces(t);
  }
  toHyperE(A) {
    let e = A.A;
    e = E.Type.toNum(e);
    return e.number.toHyperE();
  }
};
