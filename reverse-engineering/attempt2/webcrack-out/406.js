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
const B = require("./2.js");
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
  constructor(A = 0n) {
    r(this, "customId", "jwInt");
    r(this, "toMonitorContent", () => c(this.toString()));
    r(this, "toReporterContent", () => c(this.toString()));
    this.number = A;
  }
  static toInt(A) {
    if (A instanceof g) {
      return A;
    }
    A = B.toString(A).replaceAll(/\s+/g, "");
    let e = /([+-])?([0-9]+(?:\.[0-9]*)?)?e([+-])?([0-9]+)/g.exec(A);
    if (e) {
      var n;
      let i;
      let r = e[1] == "-" ? -1n : 1n;
      let o = (e[3] == "-" ? -1n : 1n) * BigInt(e[4]);
      let s = (e[2] ?? "1").split(".");
      if ((n = s[1]) === null || n === undefined) {
        s[1] = "";
      }
      s[0] = s[0].replace(/^0+/g, "");
      s[1].replace(/0+$/g, "");
      i = s[1];
      o -= BigInt(s[1].length);
      if (s[0].length > 0) {
        i = s[0] + i;
      }
      if (o < 0n) {
        i = i.slice(0, -Number(o));
        o = 0n;
      }
      A = r * BigInt(i) * 10n ** o;
      return new g(A);
    }
    try {
      return new g(BigInt(A));
    } catch (A) {}
    try {
      A = Math.round(B.toNumber(A));
      return new g(BigInt(A));
    } catch (A) {}
    return new g();
  }
  jwArrayHandler() {
    if (this.number >= BigInt(1000000)) {
      return this.toExponential(4);
    } else {
      return this.toString();
    }
  }
  toString(A = 10) {
    return this.number.toString(A);
  }
  toExponential(A) {
    let e = this.toString();
    let t = e.length - 1;
    let n = e.replace(/0+$/, "");
    if (A !== undefined) {
      n = n.substring(0, A + 1);
    }
    n = n.length == 1 ? n : n.substring(0, 1) + "." + n.substring(1);
    return n + "e+" + t;
  }
}
const E = {
  Type: g,
  Block: {
    blockType: o.REPORTER,
    blockShape: s.BUMPED,
    forceOutputType: "jwInt",
    disableMonitor: true,
  },
  Argument: {
    type: a.STRING,
    defaultValue: "10",
    exemptFromNormalization: true,
  },
};
module.exports = class {
  constructor() {
    vm.jwInt = E;
    vm.runtime.registerSerializer(
      "jwInt",
      (A) => A.number.toString(),
      (A) => new g(BigInt(A)),
    );
  }
  getInfo() {
    return {
      id: "jwInt",
      name: "Integers",
      color1: "#fc874a",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGVsbGlwc2Ugc3R5bGU9ImZpbGw6IHJnYigyNTIsIDEzNSwgNzQpOyBzdHJva2U6IHJnYigyMDIsIDEwOCwgNTkpOyIgY3g9IjEwIiBjeT0iMTAiIHJ4PSI5LjUiIHJ5PSI5LjUiPjwvZWxsaXBzZT4KICA8cGF0aCBkPSJNIDYuMjY4IDYuMjY4IEwgNi4yNjggNS4zMzYgTCAxMy43MzIgNS4zMzYgTCA5LjA2NyAxNC42NjQgTCA2LjI2OCAxNC42NjQgTCAxMC45MzMgNS4zMzYgTSAxMy43MzIgMTMuNzMyIEwgMTMuNzMyIDE0LjY2NCBMIDYuMjY4IDE0LjY2NCIgc3Ryb2tlPSIjZmZmIiBmaWxsPSJub25lIiBzdHlsZT0ic3Ryb2tlLWxpbmVqb2luOiByb3VuZDsgc3Ryb2tlLWxpbmVjYXA6IHJvdW5kOyBzdHJva2Utd2lkdGg6IDEuNXB4OyI+PC9wYXRoPgo8L3N2Zz4=",
      blocks: [
        i(
          {
            opcode: "parse",
            text: "parse [INPUT] as integer",
            arguments: {
              INPUT: E.Argument,
            },
          },
          E.Block,
        ),
        "---",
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
            opcode: "mod",
            text: "[A] % [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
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
            opcode: "and",
            text: "[A] and [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "or",
            text: "[A] or [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "xor",
            text: "[A] xor [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "shiftLeft",
            text: "[A] << [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "shiftRight",
            text: "[A] >> [B]",
            arguments: {
              A: E.Argument,
              B: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "not",
            text: "~ [INT]",
            arguments: {
              INT: E.Argument,
            },
          },
          E.Block,
        ),
        "---",
        i(
          {
            opcode: "mathop",
            text: "[MATHOP] of [INPUT]",
            arguments: {
              MATHOP: {
                defaultValue: "abs",
                menu: "mathop",
              },
              INPUT: E.Argument,
            },
          },
          E.Block,
        ),
        i(
          {
            opcode: "truncate",
            text: "truncate [INT] to [BITS] bits [SIGN]",
            arguments: {
              INT: E.Argument,
              BITS: {
                type: a.NUMBER,
                defaultValue: 64,
              },
              SIGN: {
                defaultValue: "signed",
                menu: "sign",
              },
            },
          },
          E.Block,
        ),
        "---",
        {
          opcode: "stringify",
          text: "stringify [INPUT] [FORMAT]",
          blockType: o.REPORTER,
          arguments: {
            INPUT: E.Argument,
            FORMAT: {
              defaultValue: "default",
              menu: "stringifyFormat",
            },
          },
        },
      ],
      menus: {
        mathop: {
          acceptReporters: false,
          items: ["abs", "log", "sign"],
        },
        sign: {
          acceptReporters: false,
          items: ["signed", "unsigned"],
        },
        stringifyFormat: {
          acceptReporters: false,
          items: ["default", "scientific", "binary", "hexadecimal", "octal"],
        },
      },
    };
  }
  parse(A) {
    let e = A.INPUT;
    return E.Type.toInt(e);
  }
  add(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return new E.Type(e.number + t.number);
  }
  sub(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return new E.Type(e.number - t.number);
  }
  mul(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return new E.Type(e.number * t.number);
  }
  div(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    if (0n === t.number) {
      return new E.Type();
    } else {
      return new E.Type(e.number / t.number);
    }
  }
  pow(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    if (1n == e.number) {
      return new E.Type(1n);
    } else if (-1n == e.number) {
      return new E.Type(t.number % 2 === 0n ? 1n : -1n);
    } else if (t.number < 0n) {
      return new E.Type();
    } else {
      return new E.Type(e.number ** t.number);
    }
  }
  mod(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    if (0n === t.number) {
      return new E.Type();
    }
    let n = e.number % t.number;
    if (n / t.number < 0n) {
      n += t.number;
    }
    return new E.Type(n);
  }
  eq(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return e.number == t.number;
  }
  gt(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return e.number > t.number;
  }
  gte(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return e.number >= t.number;
  }
  lt(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return e.number < t.number;
  }
  lte(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return e.number <= t.number;
  }
  and(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return new E.Type(e.number & t.number);
  }
  or(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return new E.Type(e.number | t.number);
  }
  xor(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return new E.Type(e.number ^ t.number);
  }
  shiftLeft(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return new E.Type(e.number << t.number);
  }
  shiftRight(A) {
    let e = A.A;
    let t = A.B;
    e = E.Type.toInt(e);
    t = E.Type.toInt(t);
    return new E.Type(e.number >> t.number);
  }
  not(A) {
    let e = A.INT;
    e = E.Type.toInt(e);
    return new E.Type(~e.number);
  }
  mathop(A) {
    let e = A.MATHOP;
    let t = A.INPUT;
    t = E.Type.toInt(t);
    switch (e) {
      case "abs":
        return new E.Type(t.number > 0n ? t.number : -t.number);
      case "log":
        if (t.number < 1n) {
          return new E.Type(-1n);
        } else {
          return new E.Type(t.number.toString().length - 1);
        }
      case "sign":
        if (0n === t.number) {
          return new E.Type();
        } else if (t.number > 0n) {
          return new E.Type(1n);
        } else {
          return new E.Type(-1n);
        }
      default:
        return t;
    }
  }
  truncate(A) {
    let e = A.INT;
    let t = A.BITS;
    let n = A.SIGN;
    e = E.Type.toInt(e);
    t = B.toNumber(t);
    if (t < 0) {
      return new E.Type();
    }
    try {
      switch (n) {
        case "signed":
          return new E.Type(BigInt.asIntN(t, e.number));
        case "unsigned":
          return new E.Type(BigInt.asUintN(t, e.number));
      }
    } catch (A) {}
    return e;
  }
  stringify(A) {
    let e = A.INPUT;
    let t = A.FORMAT;
    e = E.Type.toInt(e);
    switch (t) {
      case "scientific":
        return e.toExponential();
      case "binary":
        return "0b" + e.toString(2);
      case "hexadecimal":
        return "0x" + e.toString(16);
      case "octal":
        return "0o" + e.toString(8);
      default:
        return e.toString();
    }
  }
};
