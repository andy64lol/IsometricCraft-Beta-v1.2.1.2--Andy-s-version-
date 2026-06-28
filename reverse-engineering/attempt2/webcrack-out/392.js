function n(A) {
  if (A == null) {
    throw new TypeError("Cannot destructure " + A);
  }
}
function i(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return r(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return r(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function r(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
function o(A, e) {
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
function s(A) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] ?? {};
    if (e % 2) {
      o(Object(t), true).forEach(function (e) {
        a(A, e, t[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(t));
    } else {
      o(Object(t)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(t, e));
      });
    }
  }
  return A;
}
function a(A, e, t) {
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
const B = require("./1.js");
const c = require("./10.js");
const g = require("./3.js");
const E = require("./2.js");
function Q(A) {
  if (A >= 1000000) {
    return A.toExponential(4);
  } else {
    return (A = Math.floor(A * 1000) / 1000).toFixed(
      Math.min(3, (String(A).split(".")[1] || "").length),
    );
  }
}
const u = (A) =>
  A.replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
function l(A) {
  return Math.min(Math.max(Math.floor(A), 0), 4294967295);
}
function h(A) {
  let e = document.createElement("span");
  e.innerHTML = A;
  e.style.display = "hidden";
  e.style.whiteSpace = "nowrap";
  e.style.width = "100%";
  e.style.textAlign = "center";
  return e;
}
function w(A) {
  return (
    A !== null &&
    typeof A == "object" &&
    [null, Object.prototype].includes(Object.getPrototypeOf(A))
  );
}
class C {
  constructor(A = [], e = false) {
    a(this, "customId", "jwArray");
    a(this, "array", []);
    this.array = e
      ? A
      : A.map((A) =>
          A instanceof Array
            ? new C([...A])
            : vm.dogeiscutObject && w(A)
              ? new vm.dogeiscutObject.Type(s({}, A))
              : A,
        );
  }
  static toArray(A, e = false) {
    if (A instanceof C) {
      if (e) {
        return A;
      } else {
        return new C([...A.array], true);
      }
    }
    if (A instanceof Array) {
      return new C(e ? A : [...A]);
    }
    if (A === "" || A == null) {
      return new C([], true);
    }
    if (typeof A == "object" && typeof A.toJSON == "function") {
      let e = A.toJSON();
      if (e instanceof Array) {
        return new C(e);
      } else if (w(e)) {
        return new C(Object.values(e));
      } else {
        return new C([e]);
      }
    }
    try {
      let e = JSON.parse(A);
      if (e instanceof Array) {
        return new C(e);
      }
    } catch (A) {}
    return new C([A], true);
  }
  static validArray(A) {
    if (A instanceof C) {
      return true;
    }
    if (A instanceof Array) {
      return true;
    }
    if (typeof A == "object" && typeof A.toJSON == "function") {
      return true;
    }
    try {
      if (JSON.parse(E.toString(A)) instanceof Array) {
        return true;
      }
    } catch (A) {}
    return false;
  }
  static forArray(A) {
    if (A instanceof C) {
      return new C([...A.array]);
    } else if (A instanceof Array) {
      return new C([...A]);
    } else if (vm.dogeiscutObject && w(A)) {
      return new vm.dogeiscutObject.Type(s({}, A));
    } else {
      return A;
    }
  }
  static display(A) {
    try {
      switch (typeof A) {
        case "object":
          if (A === null) {
            return "null";
          } else if (typeof A.jwArrayHandler == "function") {
            return A.jwArrayHandler();
          } else {
            return "Object";
          }
        case "undefined":
          return "null";
        case "number":
          return Q(A);
        case "boolean":
          if (A) {
            return "true";
          } else {
            return "false";
          }
        case "string":
          return `"${u(E.toString(A))}"`;
      }
    } catch (A) {}
    return "?";
  }
  jwArrayHandler() {
    return `Array<${Q(this.array.length)}>`;
  }
  toString(A = false) {
    return JSON.stringify(this.toJSON(), null, A ? "\t" : null);
  }
  toJSON() {
    return this.array.map((A) =>
      typeof A == "object" && A !== null
        ? A.toJSON && typeof A.toJSON == "function"
          ? A.toJSON()
          : A.toString && typeof A.toString == "function"
            ? A.toString()
            : JSON.stringify(A)
        : A,
    );
  }
  toMonitorContent() {
    return h(u(this.toString()));
  }
  toReporterContent() {
    let A = document.createElement("div");
    A.style.display = "flex";
    A.style.flexDirection = "column";
    A.style.justifyContent = "center";
    let e = h(
      `[${this.array
        .slice(0, 50)
        .map((A) => C.display(A))
        .join(", ")}]`,
    );
    e.style.overflow = "hidden";
    e.style.whiteSpace = "nowrap";
    e.style.textOverflow = "ellipsis";
    e.style.maxWidth = "256px";
    A.appendChild(e);
    A.appendChild(h(`Length: ${this.array.length}`));
    return A;
  }
  flat(A = 1) {
    A = Math.floor(A);
    if (A < 1) {
      return this;
    } else {
      return new C(
        this.array.reduce(
          (e, t) =>
            t instanceof C ? [...e, ...t.flat(A - 1).array] : [...e, t],
          [],
        ),
        true,
      );
    }
  }
  get length() {
    return this.array.length;
  }
}
const I = {
  Type: C,
  Block: {
    blockType: B.REPORTER,
    blockShape: c.SQUARE,
    forceOutputType: "Array",
    disableMonitor: true,
  },
  Argument: {
    shape: c.SQUARE,
    exemptFromNormalization: true,
    check: ["Array"],
    compilerInfo: {
      jwArrayUnmodified: true,
    },
  },
  compilerModification: function* (A, e) {
    e = s({}, e);
    return yield* (function* t(n) {
      for (let o of Object.entries(n)) {
        var r = i(o, 2);
        let s = r[0];
        let a = r[1];
        if (a instanceof I.Type) {
          const t = a.array;
          let i = [];
          for (let r of t) {
            n[s] = r;
            i.push(yield* I.compilerModification(A, e));
          }
          return I.Type.toArray(i);
        }
        if (a instanceof Array) {
          return yield* t(a);
        }
      }
      return yield* A(e);
    })(e);
  },
};
module.exports = class {
  constructor() {
    vm.jwArray = I;
    vm.runtime.registerSerializer(
      "jwArray",
      (A) =>
        A.array.map((A) =>
          typeof A == "object" && A != null && A.customId
            ? {
                customType: true,
                typeId: A.customId,
                serialized: vm.runtime.serializers[A.customId].serialize(A),
              }
            : A,
        ),
      (A) =>
        new I.Type(
          A.map((A) =>
            typeof A == "object" && A != null && A.customType
              ? vm.runtime.serializers[A.typeId].deserialize(A.serialized)
              : A,
          ),
          true,
        ),
    );
    vm.runtime.registerCompiledExtensionBlocks(
      "jwArray",
      this.getCompileInfo(),
    );
    if (vm.flags && vm.flags.jwArrayCompilerModifications == 1) {
      const n = (A) =>
        typeof A == "object" &&
        A !== null &&
        !(A instanceof Array) &&
        A.kind &&
        typeof A.kind == "string" &&
        (!A.compilerInfo || !A.compilerInfo.jwArrayUnmodified);
      function A(A, n, i = []) {
        if (A instanceof Array) {
          return t(A, n, i);
        } else {
          return e(A, n, i);
        }
      }
      function e(e, t, i) {
        const r = function () {
          try {
            for (
              var A = arguments.length, e = new Array(A), n = 0;
              n < A;
              n++
            ) {
              e[n] = arguments[n];
            }
            return vm.exports.JSGenerator.prototype.descendInput
              .call(t, ...e)
              .asUnknown();
          } catch (A) {}
        };
        const o = Object.fromEntries(
          Object.entries(e)
            .filter((A) => typeof A[1] == "object" && A[1] !== null)
            .map((A) => [A[0], n(A[1]) && r(A[1])]),
        );
        return [
          "{" +
            Object.entries(e)
              .filter((A) => typeof A[1] == "object" && A[1] !== null)
              .map((r) => {
                let s;
                if (o[r[0]]) {
                  s = o[r[0]];
                } else if (!n(r[1])) {
                  let n = A(r[1], t, [...i, r[0]]);
                  s = n[0];
                  e[r[0]] = n[1];
                }
                return `${JSON.stringify(r[0])}: ${s}`;
              })
              .join(", ") +
            "}",
          Object.fromEntries(
            Object.entries(e).map((A) => [
              A[0],
              o[A[0]] ? ["node", ...i, A[0]].join(".") : A[1],
            ]),
          ),
        ];
      }
      function t(A, e, t) {
        const i = function () {
          try {
            for (
              var A = arguments.length, t = new Array(A), n = 0;
              n < A;
              n++
            ) {
              t[n] = arguments[n];
            }
            return vm.exports.JSGenerator.prototype.descendInput
              .call(e, ...t)
              .asUnknown();
          } catch (A) {}
        };
        const r = A.filter((A) => n(A));
        const o = Object.fromEntries(r.map((A, e) => [e, i(A)]));
        return [
          "[" +
            r
              .map((A, e) => {
                return o[e] ?? "null";
              })
              .join(", ") +
            "]",
          r.map((A, e) => (o[e] ? `${["node", ...t].join(".")}[${e}]` : A)),
        ];
      }
      const i = vm.exports.JSGenerator.prototype.descendInput;
      vm.exports.JSGenerator.prototype.descendInput = function (e, t) {
        const n = vm.exports.JSGenerator.getExtensionImports().TypedInput;
        if (typeof e == "string" && e.startsWith("node.")) {
          return new n(
            e,
            vm.exports.JSGenerator.getExtensionImports().TYPE_UNKNOWN,
          );
        }
        if (e.compilerInfo && e.compilerInfo.jwArrayUnmodified === true) {
          return i.call(this, e, t);
        }
        let r = A(structuredClone(e), this);
        let o = r[0];
        let s = i.call(this, r[1], t);
        if (s instanceof n) {
          return new n(
            `(yield* vm.jwArray.compilerModification(function*(node){return ${s.source}}, ${o}))`,
            s.type,
          );
        } else {
          return s;
        }
      };
      const r = vm.exports.JSGenerator.prototype.descendStackedBlock;
      vm.exports.JSGenerator.prototype.descendStackedBlock = function (e) {
        if (e.kind === "visualReport") {
          return r.call(this, e);
        }
        if (e.compilerInfo && e.compilerInfo.jwArrayUnmodified === true) {
          return r.call(this, e);
        }
        const t = this.source;
        this.source = "";
        let n = A(structuredClone(e), this);
        let i = n[0];
        r.call(this, n[1]);
        this.source = `${t}yield* vm.jwArray.compilerModification(function*(node){${this.source}}, ${i});
`;
      };
    }
  }
  getInfo() {
    return {
      id: "jwArray",
      name: "Arrays",
      color1: "#ff513d",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM6Yng9Imh0dHBzOi8vYm94eS1zdmcuY29tIj4KICA8Y2lyY2xlIHN0eWxlPSJzdHJva2Utd2lkdGg6IDJweDsgcGFpbnQtb3JkZXI6IHN0cm9rZTsgZmlsbDogcmdiKDI1NSwgODEsIDYxKTsgc3Ryb2tlOiByZ2IoMjA1LCA1OSwgNDQpOyIgY3g9IjEwIiBjeT0iMTAiIHI9IjkiPjwvY2lyY2xlPgogIDxwYXRoIGQ9Ik0gOC4wNzMgNC4yMiBMIDYuMTQ3IDQuMjIgQyA1LjA4MyA0LjIyIDQuMjIgNS4wODMgNC4yMiA2LjE0NyBMIDQuMjIgMTMuODUzIEMgNC4yMiAxNC45MTkgNS4wODMgMTUuNzggNi4xNDcgMTUuNzggTCA4LjA3MyAxNS43OCBMIDguMDczIDEzLjg1MyBMIDYuMTQ3IDEzLjg1MyBMIDYuMTQ3IDYuMTQ3IEwgOC4wNzMgNi4xNDcgTCA4LjA3MyA0LjIyIFogTSAxMS45MjcgMTMuODUzIEwgMTMuODUzIDEzLjg1MyBMIDEzLjg1MyA2LjE0NyBMIDExLjkyNyA2LjE0NyBMIDExLjkyNyA0LjIyIEwgMTMuODUzIDQuMjIgQyAxNC45MTcgNC4yMiAxNS43OCA1LjA4MyAxNS43OCA2LjE0NyBMIDE1Ljc4IDEzLjg1MyBDIDE1Ljc4IDE0LjkxOSAxNC45MTcgMTUuNzggMTMuODUzIDE1Ljc4IEwgMTEuOTI3IDE1Ljc4IEwgMTEuOTI3IDEzLjg1MyBaIiBmaWxsPSIjZmZmIiBzdHlsZT0iIj48L3BhdGg+Cjwvc3ZnPg==",
      blocks: [
        s(
          {
            opcode: "blank",
            text: "blank array",
          },
          I.Block,
        ),
        s(
          {
            opcode: "blankLength",
            text: "blank array of length [LENGTH]",
            arguments: {
              LENGTH: {
                type: g.NUMBER,
                defaultValue: 1,
              },
            },
          },
          I.Block,
        ),
        s(
          {
            opcode: "fromList",
            text: "array from list [LIST]",
            arguments: {
              LIST: {
                menu: "list",
              },
            },
            hideFromPalette: true,
          },
          I.Block,
        ),
        s(
          {
            opcode: "parse",
            text: "parse [INPUT] as array",
            arguments: {
              INPUT: {
                type: g.STRING,
                defaultValue: '["a", "b", "c"]',
                exemptFromNormalization: true,
                compilerInfo: {
                  jwArrayUnmodified: true,
                },
              },
            },
          },
          I.Block,
        ),
        s(
          {
            opcode: "split",
            text: "split [STRING] by [DIVIDER]",
            arguments: {
              STRING: {
                type: g.STRING,
                defaultValue: "foo",
              },
              DIVIDER: {
                type: g.STRING,
              },
            },
          },
          I.Block,
        ),
        "---",
        s(
          {
            opcode: "builder",
            text: "array builder [SHADOW]",
            branches: [{}],
            arguments: {
              SHADOW: {
                fillIn: "builderCurrent",
              },
            },
          },
          I.Block,
        ),
        s(
          {
            opcode: "builderCurrent",
            text: "current array",
            hideFromPalette: true,
            canDragDuplicate: true,
          },
          I.Block,
        ),
        {
          opcode: "builderAppend",
          text: "append [VALUE] to builder",
          blockType: B.COMMAND,
          arguments: {
            VALUE: {
              type: g.STRING,
              defaultValue: "foo",
              exemptFromNormalization: true,
              compilerInfo: {
                jwArrayUnmodified: true,
              },
            },
          },
        },
        {
          opcode: "builderSet",
          text: "set builder to [ARRAY]",
          blockType: B.COMMAND,
          arguments: {
            ARRAY: I.Argument,
          },
        },
        "---",
        {
          opcode: "get",
          text: "get [INDEX] in [ARRAY]",
          blockType: B.REPORTER,
          allowDropAnywhere: true,
          arguments: {
            ARRAY: I.Argument,
            INDEX: {
              type: g.NUMBER,
              defaultValue: 1,
            },
          },
        },
        s(
          {
            opcode: "items",
            text: "items [X] to [Y] in [ARRAY]",
            arguments: {
              ARRAY: I.Argument,
              X: {
                type: g.NUMBER,
                defaultValue: 1,
              },
              Y: {
                type: g.NUMBER,
                defaultValue: 3,
              },
            },
          },
          I.Block,
        ),
        {
          opcode: "index",
          text: "index of [VALUE] in [ARRAY]",
          blockType: B.REPORTER,
          arguments: {
            ARRAY: I.Argument,
            VALUE: {
              type: g.STRING,
              defaultValue: "foo",
              exemptFromNormalization: true,
              compilerInfo: {
                jwArrayUnmodified: true,
              },
            },
          },
        },
        {
          opcode: "has",
          text: "[ARRAY] has [VALUE]",
          blockType: B.BOOLEAN,
          arguments: {
            ARRAY: I.Argument,
            VALUE: {
              type: g.STRING,
              exemptFromNormalization: true,
              compilerInfo: {
                jwArrayUnmodified: true,
              },
            },
          },
        },
        {
          opcode: "length",
          text: "length of [ARRAY]",
          blockType: B.REPORTER,
          arguments: {
            ARRAY: I.Argument,
          },
        },
        "---",
        s(
          {
            opcode: "set",
            text: "set [INDEX] in [ARRAY] to [VALUE]",
            arguments: {
              ARRAY: I.Argument,
              INDEX: {
                type: g.NUMBER,
                defaultValue: 1,
              },
              VALUE: {
                type: g.STRING,
                defaultValue: "foo",
                exemptFromNormalization: true,
                compilerInfo: {
                  jwArrayUnmodified: true,
                },
              },
            },
          },
          I.Block,
        ),
        s(
          {
            opcode: "append",
            text: "append [VALUE] to [ARRAY]",
            arguments: {
              ARRAY: I.Argument,
              VALUE: {
                type: g.STRING,
                defaultValue: "foo",
                exemptFromNormalization: true,
                compilerInfo: {
                  jwArrayUnmodified: true,
                },
              },
            },
          },
          I.Block,
        ),
        s(
          {
            opcode: "concat",
            text: "merge [ONE] with [TWO]",
            arguments: {
              ONE: I.Argument,
              TWO: I.Argument,
            },
          },
          I.Block,
        ),
        s(
          {
            opcode: "fill",
            text: "fill [ARRAY] with [VALUE]",
            arguments: {
              ARRAY: I.Argument,
              VALUE: {
                type: g.STRING,
                defaultValue: "foo",
                exemptFromNormalization: true,
                compilerInfo: {
                  jwArrayUnmodified: true,
                },
              },
            },
          },
          I.Block,
        ),
        "---",
        s(
          {
            opcode: "reverse",
            text: "reverse [ARRAY]",
            arguments: {
              ARRAY: I.Argument,
            },
          },
          I.Block,
        ),
        s(
          {
            opcode: "splice",
            text: "splice [ARRAY] at [INDEX] with [ITEMS] items",
            arguments: {
              ARRAY: I.Argument,
              INDEX: {
                type: g.NUMBER,
                defaultValue: 1,
              },
              ITEMS: {
                type: g.NUMBER,
                defaultValue: 1,
              },
            },
          },
          I.Block,
        ),
        s(
          {
            opcode: "repeat",
            text: "repeat [ARRAY] [TIMES] times",
            arguments: {
              ARRAY: I.Argument,
              TIMES: {
                type: g.NUMBER,
                defaultValue: 2,
              },
            },
          },
          I.Block,
        ),
        s(
          {
            opcode: "flat",
            text: "flat [ARRAY] with depth [DEPTH]",
            arguments: {
              ARRAY: I.Argument,
              DEPTH: {
                type: g.NUMBER,
                defaultValue: 1,
              },
            },
          },
          I.Block,
        ),
        "---",
        {
          opcode: "toString",
          text: "stringify [ARRAY] [FORMAT]",
          blockType: B.REPORTER,
          arguments: {
            ARRAY: I.Argument,
            FORMAT: {
              menu: "stringifyFormat",
              defaultValue: "compact",
            },
          },
        },
        {
          opcode: "join",
          text: "join [ARRAY] with [DIVIDER]",
          blockType: B.REPORTER,
          arguments: {
            ARRAY: I.Argument,
            DIVIDER: {
              type: g.STRING,
              defaultValue: "",
            },
          },
        },
        {
          opcode: "sum",
          text: "sum of [ARRAY]",
          blockType: B.REPORTER,
          arguments: {
            ARRAY: I.Argument,
          },
        },
        "---",
        {
          opcode: "forEachI",
          text: "index",
          blockType: B.REPORTER,
          hideFromPalette: true,
          canDragDuplicate: true,
        },
        {
          opcode: "forEachV",
          text: "value",
          blockType: B.REPORTER,
          hideFromPalette: true,
          allowDropAnywhere: true,
          canDragDuplicate: true,
        },
        {
          opcode: "forEach",
          text: "for [I] [V] of [ARRAY]",
          blockType: B.LOOP,
          arguments: {
            ARRAY: I.Argument,
            I: {
              fillIn: "forEachI",
            },
            V: {
              fillIn: "forEachV",
            },
          },
        },
        s(
          {
            opcode: "basicSort",
            text: "sort [ARRAY] [I] [V] > [VALUE]",
            arguments: {
              ARRAY: I.Argument,
              I: {
                fillIn: "forEachI",
              },
              V: {
                fillIn: "forEachV",
              },
              VALUE: {
                type: g.NUMBER,
                defaultValue: 1,
              },
            },
          },
          I.Block,
        ),
        "---",
        {
          opcode: "validate",
          text: "is [INPUT] a valid array?",
          blockType: B.BOOLEAN,
          arguments: {
            INPUT: {
              type: g.STRING,
              defaultValue: '["a", "b", "c"]',
              exemptFromNormalization: true,
            },
          },
        },
      ],
      menus: {
        list: {
          acceptReporters: false,
          variableType: "list",
        },
        stringifyFormat: {
          acceptReporters: false,
          items: ["compact", "pretty"],
        },
      },
    };
  }
  getCompileInfo() {
    return {
      ir: {
        builder: (A, e) => {
          A.script.yields = true;
          return {
            kind: "input",
            substack: A.descendSubstack(e, "SUBSTACK"),
          };
        },
        forEach: (A, e) => {
          A.script.yields = true;
          return {
            kind: "stack",
            substack: A.descendSubstack(e, "SUBSTACK"),
            array: A.descendInputOfBlock(e, "ARRAY"),
          };
        },
        basicSort: (A, e) => {
          A.script.yields = true;
          return {
            kind: "input",
            array: A.descendInputOfBlock(e, "ARRAY"),
            value: A.descendInputOfBlock(e, "VALUE"),
          };
        },
      },
      js: {
        builder: (A, e, t) => {
          const n = e.source;
          e.source = "vm.jwArray.Type.toArray(yield* (function*() {";
          e.source += "thread._jwArrayBuilderIndex ??= [];";
          e.source += "thread._jwArrayBuilderIndex.push([]);";
          e.descendStack(A.substack, new t.Frame(false, undefined, true));
          e.source += "return thread._jwArrayBuilderIndex.pop();";
          e.source += "})())";
          const i = e.source;
          e.source = n;
          return new t.TypedInput(i, t.TYPE_UNKNOWN);
        },
        forEach: (A, e, t) => {
          const n = e.localVariables.next();
          e.source += `let ${n} = vm.jwArray.Type.toArray(${e.descendInput(A.array).asUnknown()}, true).array;
`;
          e.source += "thread._jwArrayForEach ??= [];\n";
          const i = e.localVariables.next();
          e.source += `let ${i} = thread._jwArrayForEach.push([]) - 1;
`;
          const r = e.localVariables.next();
          const o = e.localVariables.next();
          e.source += `let ${o} = yield* (function* () {for (let ${r} in ${n}) {
`;
          e.source += `thread._jwArrayForEach[${i}] = [Number(${r}) + 1, ${n}[${r}]];
`;
          e.descendStack(A.substack, new t.Frame(true, undefined, true));
          e.yieldLoop();
          e.source += "}})();\n";
          e.source += "thread._jwArrayForEach.pop();\n";
          e.source += `if (${o} !== undefined) {
`;
          e.source += `return ${o};
`;
          e.source += "};\n";
        },
        basicSort: (A, e, t) => {
          const n = e.source;
          e.source = "(yield* (function*() {";
          e.source += "thread._jwArrayForEach ??= [];\n";
          const i = e.localVariables.next();
          e.source += `let ${i} = thread._jwArrayForEach.push([]) - 1;
`;
          const r = e.localVariables.next();
          const o = e.localVariables.next();
          e.source += `let ${r} = vm.jwArray.Type.toArray(${e.descendInput(A.array).asUnknown()}, true).array;
`;
          e.source += `let ${o} = [];
`;
          const s = e.localVariables.next();
          e.source += `for (let ${s} = 0; ${s} < ${r}.length; ${s}++) {
`;
          e.source += `thread._jwArrayForEach[${i}] = [${s} + 1, ${r}[${s}]];
`;
          e.source += `${o}.push([${s}, ${e.descendInput(A.value).asNumber()}]);
`;
          e.source += "};\n";
          e.source += "thread._jwArrayForEach.pop();\n";
          e.source += `${o}.sort((a, b) => a[1] - b[1]);
`;
          e.source += `return new vm.jwArray.Type(${o}.map(v => ${r}[v[0]]));
`;
          e.source += "})())";
          const a = e.source;
          e.source = n;
          return new t.TypedInput(a, t.TYPE_UNKNOWN);
        },
      },
    };
  }
  blank() {
    return new I.Type([], true);
  }
  blankLength(A) {
    let e = A.LENGTH;
    e = l(E.toNumber(e));
    return new I.Type(Array(e).fill(null), true);
  }
  fromList(A) {
    let e = A.LIST;
    return I.Type.toArray(e);
  }
  parse(A) {
    let e = A.INPUT;
    return I.Type.toArray(e);
  }
  split(A) {
    let e = A.STRING;
    let t = A.DIVIDER;
    e = E.toString(e);
    t = E.toString(t);
    return new I.Type(e.split(t), true);
  }
  builder() {
    return "noop";
  }
  builderCurrent(A, e) {
    n(A);
    let i = e.thread._jwArrayBuilderIndex ?? [];
    if (i[i.length - 1]) {
      return new I.Type(i[i.length - 1]);
    } else {
      return new I.Type([], true);
    }
  }
  builderAppend(A, e) {
    let n = A.VALUE;
    let i = e.thread._jwArrayBuilderIndex ?? [];
    if (i[i.length - 1]) {
      i[i.length - 1].push(n);
    }
  }
  builderSet(A, e) {
    let n = A.ARRAY;
    n = I.Type.toArray(n);
    let i = e.thread._jwArrayBuilderIndex ?? [];
    i[i.length - 1] &&= [...n.array];
  }
  get(A) {
    let e = A.ARRAY;
    let t = A.INDEX;
    e = I.Type.toArray(e, true);
    return I.Type.forArray(
      e.array[E.toNumber(t) - 1] === undefined
        ? ""
        : e.array[E.toNumber(t) - 1],
    );
  }
  index(A) {
    let e = A.ARRAY;
    let t = A.VALUE;
    e = I.Type.toArray(e, true);
    return e.array.map((A) => E.toString(A)).indexOf(E.toString(t)) + 1;
  }
  has(A) {
    let e = A.ARRAY;
    let t = A.VALUE;
    e = I.Type.toArray(e, true);
    return e.array.map((A) => E.toString(A)).includes(E.toString(t));
  }
  length(A) {
    let e = A.ARRAY;
    e = I.Type.toArray(e, true);
    return e.length;
  }
  set(A) {
    let e = A.ARRAY;
    let t = A.INDEX;
    let n = A.VALUE;
    e = I.Type.toArray(e);
    t = E.toNumber(t);
    e.array[l(E.toNumber(t) - 1)] = I.Type.forArray(n);
    e.array = [...e.array];
    return e;
  }
  append(A) {
    let e = A.ARRAY;
    let t = A.VALUE;
    e = I.Type.toArray(e);
    e.array.push(I.Type.forArray(t));
    return e;
  }
  concat(A) {
    let e = A.ONE;
    let t = A.TWO;
    e = I.Type.toArray(e);
    t = I.Type.toArray(t);
    return new I.Type(e.array.concat(t.array), true);
  }
  fill(A) {
    let e = A.ARRAY;
    let t = A.VALUE;
    e = I.Type.toArray(e);
    e.array.fill(I.Type.forArray(t));
    return e;
  }
  items(A) {
    let e = A.ARRAY;
    let t = A.X;
    let n = A.Y;
    e = I.Type.toArray(e, true);
    t = l(E.toNumber(t));
    n = l(E.toNumber(n));
    return new I.Type(e.array.slice(t - 1, n), true);
  }
  splice(A) {
    let e = A.ARRAY;
    let t = A.INDEX;
    let n = A.ITEMS;
    e = I.Type.toArray(e);
    t = E.toNumber(t);
    n = E.toNumber(n);
    e.array.splice(t - 1, n);
    return e;
  }
  repeat(A) {
    let e = A.ARRAY;
    let t = A.TIMES;
    t = l(E.toNumber(t));
    if (t === 0) {
      return new I.Type([], true);
    } else {
      e = I.Type.toArray(e, true);
      if (t === 1 || e.array.length == 0) {
        return e;
      } else {
        return new I.Type(Array(t).fill(e.array).flat(), true);
      }
    }
  }
  reverse(A) {
    let e = A.ARRAY;
    e = I.Type.toArray(e);
    e.array.reverse();
    return e;
  }
  flat(A) {
    let e = A.ARRAY;
    let t = A.DEPTH;
    e = I.Type.toArray(e, true);
    t = E.toNumber(t);
    return e.flat(t);
  }
  toString(A) {
    let e = A.ARRAY;
    let t = A.FORMAT;
    e = I.Type.toArray(e, true);
    return e.toString(t === "pretty");
  }
  join(A) {
    let e = A.ARRAY;
    let t = A.DIVIDER;
    e = I.Type.toArray(e, true);
    t = E.toString(t);
    return e.array.map((A) => E.toString(A)).join(t);
  }
  sum(A) {
    let e = A.ARRAY;
    e = I.Type.toArray(e, true);
    return e.array.reduce((A, e) => A + E.toNumber(e), 0);
  }
  forEachI(A, e) {
    n(A);
    if (
      e.thread._jwArrayForEach &&
      e.thread._jwArrayForEach[e.thread._jwArrayForEach.length - 1]
    ) {
      return e.thread._jwArrayForEach[e.thread._jwArrayForEach.length - 1][0];
    } else {
      return 0;
    }
  }
  forEachV(A, e) {
    n(A);
    if (
      e.thread._jwArrayForEach &&
      e.thread._jwArrayForEach[e.thread._jwArrayForEach.length - 1]
    ) {
      return e.thread._jwArrayForEach[e.thread._jwArrayForEach.length - 1][1];
    } else {
      return "";
    }
  }
  forEach() {
    return "noop";
  }
  forEachBreak(A, e) {
    n(A);
    e.stackFrame.entry = [];
  }
  basicSort() {
    return "noop";
  }
  validate(A) {
    let e = A.INPUT;
    return I.Type.validArray(e);
  }
};
