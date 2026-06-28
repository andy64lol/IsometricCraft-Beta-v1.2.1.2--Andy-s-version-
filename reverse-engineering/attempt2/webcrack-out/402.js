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
require("./15.js");
const B = require("./2.js");
const c = {
  create(A, e) {
    var t;
    var n;
    if ((n = (t = A[A.length - 1])[e]) === null || n === undefined) {
      t[e] = null;
    }
  },
  delete(A, e) {
    for (let t = A.length - 1; t >= 0; t--) {
      if (e in A[t]) {
        delete A[t][e];
        return;
      }
    }
  },
  set(A, e, t) {
    for (let n = A.length - 1; n >= 0; n--) {
      if (e in A[n]) {
        A[n][e] = t;
        return;
      }
    }
    A[A.length - 1][e] = t;
  },
  change(A, e, t) {
    for (let n = A.length - 1; n >= 0; n--) {
      if (e in A[n]) {
        A[n][e] = B.toNumber(A[n][e]) + t;
        return;
      }
    }
    A[A.length - 1][e] = t;
  },
  get(A, e) {
    for (let t = A.length - 1; t >= 0; t--) {
      if (e in A[t]) {
        return A[t][e];
      }
    }
    return null;
  },
  has(A, e) {
    for (let t = A.length - 1; t >= 0; t--) {
      if (e in A[t]) {
        return true;
      }
    }
    return false;
  },
  reset(A) {
    for (let e = A.length - 1; e >= 0; e--) {
      A[e] = Object.create(null);
    }
  },
  depth: (A) => A.length,
  current(A) {
    let e = new Set();
    for (let t = 0; t < A.length; t++) {
      Object.keys(A[t]).forEach((A) => {
        e.delete(A);
        e.add(A);
      });
    }
    return new vm.jwArray.Type(Array.from(e));
  },
  all: (A) =>
    new vm.jwArray.Type(
      A.map((A) => Object.keys(A))
        .filter((A) => A.length > 0)
        .map((A) => new vm.jwArray.Type(A)),
    ),
};
module.exports = class {
  constructor() {
    if (!vm.jwScope) {
      const A = vm.exports.JSGenerator.prototype.compile;
      vm.exports.JSGenerator.prototype.compile = function () {
        this.source += "let jwScope = [];\n";
        return A.call(this);
      };
      const e = vm.exports.JSGenerator.prototype.descendStack;
      vm.exports.JSGenerator.prototype.descendStack = function (A, t) {
        if (t.parent == "control.switch") {
          return e.call(this, A, t);
        }
        this.source += "var jwScopeT = [...jwScope, Object.create(null)];\n";
        this.source += "{\n";
        this.source += "let jwScope = jwScopeT;\n";
        const n = e.call(this, A, t);
        this.source += "};\n";
        return n;
      };
    }
    vm.jwScope = c;
    vm.runtime.registerCompiledExtensionBlocks(
      "jwScope",
      this.getCompileInfo(),
    );
  }
  getInfo() {
    return {
      id: "jwScope",
      name: "Scope",
      color1: "#4f85f3",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGVsbGlwc2Ugc3R5bGU9InN0cm9rZS1saW5lam9pbjogcm91bmQ7IHBhaW50LW9yZGVyOiBmaWxsOyBzdHJva2U6IHJnYig3MSwgMTE5LCAyMTkpOyBmaWxsOiByZ2IoNzksIDEzMywgMjQzKTsiIGN4PSIxMCIgY3k9IjEwIiByeD0iOS41IiByeT0iOS41Ij48L2VsbGlwc2U+CiAgPHJlY3Qgc3R5bGU9InBhaW50LW9yZGVyOiBzdHJva2U7IGZpbGw6IG5vbmU7IHN0cm9rZTogcmdiKDI1NSwgMjU1LCAyNTUpOyBzdHJva2UtbGluZWpvaW46IHJvdW5kOyBzdHJva2Utd2lkdGg6IDJweDsiIHg9IjUiIHk9IjUiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgcng9IjMiIHJ5PSIzIj48L3JlY3Q+Cjwvc3ZnPg==",
      docsURI: "https://docs.penguinmod.com/extensions/jwScope/",
      blocks: [
        {
          opcode: "set",
          blockType: o.COMMAND,
          text: "set [NAME] to [VALUE]",
          arguments: {
            NAME: {
              type: a.STRING,
              defaultValue: "var",
            },
            VALUE: {
              type: a.STRING,
              defaultValue: "apple",
              exemptFromNormalization: true,
            },
          },
        },
        {
          opcode: "change",
          blockType: o.COMMAND,
          text: "change [NAME] by [VALUE]",
          arguments: {
            NAME: {
              type: a.STRING,
              defaultValue: "var",
            },
            VALUE: {
              type: a.NUMBER,
              defaultValue: "1",
            },
          },
        },
        "---",
        {
          opcode: "get",
          blockType: o.REPORTER,
          text: "get [NAME]",
          allowDropAnywhere: true,
          arguments: {
            NAME: {
              type: a.STRING,
              defaultValue: "var",
            },
          },
        },
        {
          opcode: "has",
          blockType: o.BOOLEAN,
          text: "is [NAME] defined?",
          arguments: {
            NAME: {
              type: a.STRING,
              defaultValue: "var",
            },
          },
        },
        "---",
        {
          opcode: "create",
          blockType: o.COMMAND,
          text: "init [NAME]",
          arguments: {
            NAME: {
              type: a.STRING,
              defaultValue: "var",
            },
          },
        },
        {
          opcode: "delete",
          blockType: o.COMMAND,
          text: "remove [NAME]",
          arguments: {
            NAME: {
              type: a.STRING,
              defaultValue: "var",
            },
          },
        },
        {
          opcode: "reset",
          blockType: o.COMMAND,
          text: "reset scope",
        },
        "---",
        {
          opcode: "depth",
          blockType: o.REPORTER,
          text: "depth of scope",
          disableMonitor: true,
        },
        "---",
        i(
          {
            opcode: "current",
            text: "current scope",
            hideFromPalette: !vm.runtime.ext_jwArray,
            blockType: o.REPORTER,
            blockShape: s.SQUARE,
          },
          vm.jwArray ? vm.jwArray.Block : {},
        ),
        i(
          {
            opcode: "all",
            text: "all scopes",
            hideFromPalette: !vm.runtime.ext_jwArray,
            blockType: o.REPORTER,
            blockShape: s.SQUARE,
          },
          vm.jwArray ? vm.jwArray.Block : {},
        ),
      ],
    };
  }
  getCompileInfo() {
    return {
      ir: {
        create: (A, e) => ({
          kind: "stack",
          name: A.descendInputOfBlock(e, "NAME"),
        }),
        delete: (A, e) => ({
          kind: "stack",
          name: A.descendInputOfBlock(e, "NAME"),
        }),
        set: (A, e) => ({
          kind: "stack",
          name: A.descendInputOfBlock(e, "NAME"),
          value: A.descendInputOfBlock(e, "VALUE"),
        }),
        change: (A, e) => ({
          kind: "stack",
          name: A.descendInputOfBlock(e, "NAME"),
          value: A.descendInputOfBlock(e, "VALUE"),
        }),
        get: (A, e) => ({
          kind: "input",
          name: A.descendInputOfBlock(e, "NAME"),
        }),
        has: (A, e) => ({
          kind: "input",
          name: A.descendInputOfBlock(e, "NAME"),
        }),
        reset: (A, e) => ({
          kind: "stack",
        }),
        depth: (A, e) => ({
          kind: "input",
        }),
        current: (A, e) => ({
          kind: "input",
        }),
        all: (A, e) => ({
          kind: "input",
        }),
      },
      js: {
        create: (A, e, t) => {
          e.source += `vm.jwScope.create(jwScope, ${e.descendInput(A.name).asString()});
`;
        },
        delete: (A, e, t) => {
          e.source += `vm.jwScope.delete(jwScope, ${e.descendInput(A.name).asString()});
`;
        },
        set: (A, e, t) => {
          e.source += `vm.jwScope.set(jwScope, ${e.descendInput(A.name).asString()}, ${e.descendInput(A.value).asUnknown()});
`;
        },
        change: (A, e, t) => {
          e.source += `vm.jwScope.change(jwScope, ${e.descendInput(A.name).asString()}, ${e.descendInput(A.value).asNumber()});
`;
        },
        get: (A, e, t) =>
          new t.TypedInput(
            `vm.jwScope.get(jwScope, ${e.descendInput(A.name).asString()})`,
            t.TYPE_UNKNOWN,
          ),
        has: (A, e, t) =>
          new t.TypedInput(
            `vm.jwScope.has(jwScope, ${e.descendInput(A.name).asString()})`,
            t.TYPE_BOOLEAN,
          ),
        reset: (A, e, t) => {
          e.source += "vm.jwScope.reset(jwScope);\n";
        },
        depth: (A, e, t) =>
          new t.TypedInput("vm.jwScope.depth(jwScope)", t.TYPE_NUMBER),
        current: (A, e, t) =>
          new t.TypedInput(
            vm.jwArray ? "vm.jwScope.current(jwScope)" : "0",
            t.TYPE_UNKNOWN,
          ),
        all: (A, e, t) =>
          new t.TypedInput(
            vm.jwArray ? "vm.jwScope.all(jwScope)" : "0",
            t.TYPE_UNKNOWN,
          ),
      },
    };
  }
  create() {
    return "noop";
  }
  delete() {
    return "noop";
  }
  set() {
    return "noop";
  }
  get() {
    return "noop";
  }
  has() {
    return "noop";
  }
  reset() {
    return "noop";
  }
  depth() {
    return "noop";
  }
  current() {
    return "noop";
  }
  all() {
    return "noop";
  }
};
