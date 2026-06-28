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
class c {
  constructor(A = function* () {}, e) {
    r(this, "customId", "jwLambda");
    r(this, "execute", function* (A, e, t, n, r) {
      var o;
      if ((o = e._jwLambdaArgument) === null || o === undefined) {
        e._jwLambdaArgument = [];
      }
      e._jwLambdaArgument.push(A);
      if (this.proc) {
        e.procedures = i(i({}, this.proc), e.procedures);
      }
      this.timesExecuted++;
      let a = yield* this.func(A, e, t, n, r, this) ?? "";
      e._jwLambdaArgument.pop();
      return a;
    });
    this.func = A;
    this.proc = e ? e.procedures : {};
    this.timesExecuted = 0;
  }
  static toLambda(A) {
    if (A instanceof c) {
      return A;
    } else {
      return new c();
    }
  }
  jwArrayHandler() {
    return "Lambda";
  }
  toString() {
    return this.func.toString();
  }
  toReporterContent() {
    let A = (function (A) {
      let e = document.createElement("span");
      e.innerText = A;
      e.style.display = "hidden";
      e.style.width = "100%";
      e.style.boxSizing = "border-box";
      e.style.textAlign = "center";
      return e;
    })(this.toString());
    A.style.display = "block";
    A.style.textAlign = "left";
    A.style.fontFamily = "monospace";
    A.style.fontSize = "14px";
    return A;
  }
}
const g = {
  Type: c,
  Block: {
    blockType: o.REPORTER,
    blockShape: s.SQUARE,
    forceOutputType: "Lambda",
    disableMonitor: true,
  },
  Argument: {
    shape: s.SQUARE,
    check: ["Lambda"],
  },
};
module.exports = class {
  constructor() {
    if (!vm.jwLambda) {
      const A = Object.getPrototypeOf(vm.runtime.sequencer).retireThread;
      Object.getPrototypeOf(vm.runtime.sequencer).retireThread = function (e) {
        const t = e.isCompiled;
        e.isCompiled = false;
        A.call(this, e);
        e.isCompiled = t;
      };
    }
    vm.jwLambda = g;
    vm.runtime.registerSerializer(
      "jwLambda",
      (A) => null,
      (A) => new g.Type(),
    );
    vm.runtime.registerCompiledExtensionBlocks(
      "jwLambda",
      this.getCompileInfo(),
    );
  }
  get rawLambdaAvailable() {
    return vm.runtime.ext_SPjavascriptV2?.isEditorUnsandboxed;
  }
  getInfo() {
    return {
      id: "jwLambda",
      name: "Lambda",
      color1: "#c71a4b",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGVsbGlwc2Ugc3R5bGU9ImZpbGw6IHJnYigxOTksIDI2LCA3NSk7IHN0cm9rZTogcmdiKDE1OSwgMjAsIDYwKTsiIGN4PSIxMCIgY3k9IjEwIiByeT0iOS41IiByeD0iOS41Ij48L2VsbGlwc2U+CiAgPHBhdGggZD0iTSA3LjIzNyA1LjI2NCBDIDEwLjM5NSA1LjI2NCAxMC4zOTUgMTQuNzM2IDEzLjU1MSAxNC43MzYgTSAxMC4wNzkgOS4wNTMgTCA2LjQ0OSAxNC43MzYiIHN0eWxlPSJmaWxsOiBub25lOyBzdHJva2U6IHJnYigyNTUsIDI1NSwgMjU1KTsgc3Ryb2tlLWxpbmVjYXA6IHJvdW5kOyBzdHJva2Utd2lkdGg6IDJweDsiPjwvcGF0aD4KPC9zdmc+",
      blocks: [
        {
          opcode: "arg",
          text: "argument",
          blockType: o.REPORTER,
          hideFromPalette: true,
          allowDropAnywhere: true,
          canDragDuplicate: true,
        },
        i(
          {
            opcode: "newLambda",
            text: "new lambda [ARG]",
            hideFromPalette: true,
            arguments: {
              ARG: {
                fillIn: "arg",
              },
            },
            branches: [{}],
          },
          g.Block,
        ),
        {
          blockType: o.XML,
          xml: '\n                    <block type="jwLambda_newLambda">\n                        <value name="ARG">\n                            <shadow type="jwLambda_arg" />\n                        </value>\n                        <value name="SUBSTACK">\n                            <block type="procedures_return">\n                                <value name="return">\n                                    <shadow type="text">\n                                        <field name="TEXT">1</field>\n                                    </shadow>\n                                </value>\n                            </block>\n                        </value>\n                    </block>\n                    ',
        },
        i(
          {
            opcode: "newLambdaR",
            text: "new lambda [ARG] [VALUE]",
            arguments: {
              ARG: {
                fillIn: "arg",
              },
              VALUE: {
                type: a.STRING,
                exemptFromNormalization: true,
              },
            },
          },
          g.Block,
        ),
        {
          opcode: "rawLambdaInput",
          text: "[FIELD]",
          hideFromPalette: true,
          blockType: o.REPORTER,
          blockShape: s.SQUARE,
          arguments: {
            FIELD: {
              type: a.CUSTOM,
              id: "SPjavascriptV2-codeEditor",
              defaultValue:
                "function* (arg, thread, target, runtime, stage) {\n  return 1;\n}",
            },
          },
        },
        i(
          {
            opcode: "rawLambda",
            text: "new lambda [RAW]",
            hideFromPalette: true /*!this.rawLambdaAvailable || !(typeof ScratchBlocks === "object")*/,
            arguments: {
              RAW: {
                fillIn: "rawLambdaInput",
              },
            },
          },
          g.Block,
        ),
        "---",
        {
          opcode: "execute",
          text: "execute [LAMBDA] with [ARG]",
          arguments: {
            LAMBDA: g.Argument,
            ARG: {
              type: a.STRING,
              defaultValue: "foo",
              exemptFromNormalization: true,
            },
          },
        },
        {
          opcode: "executeR",
          text: "execute [LAMBDA] with [ARG]",
          blockType: o.REPORTER,
          allowDropAnywhere: true,
          arguments: {
            LAMBDA: g.Argument,
            ARG: {
              type: a.STRING,
              defaultValue: "foo",
              exemptFromNormalization: true,
            },
          },
        },
        "---",
        i(
          {
            opcode: "this",
            text: "this lambda",
          },
          g.Block,
        ),
        {
          opcode: "timesExecuted",
          text: "times [LAMBDA] executed",
          blockType: o.REPORTER,
          arguments: {
            LAMBDA: g.Argument,
          },
        },
      ],
    };
  }
  getCompileInfo() {
    return {
      ir: {
        newLambda: (A, e) => ({
          kind: "input",
          substack: A.descendSubstack(e, "SUBSTACK"),
        }),
        newLambdaR: (A, e) => ({
          kind: "input",
          value: A.descendInputOfBlock(e, "VALUE"),
        }),
        this: (A, e) => ({
          kind: "input",
        }),
        execute: (A, e) => {
          A.script.yields = true;
          return {
            kind: "stack",
            lambda: A.descendInputOfBlock(e, "LAMBDA"),
            arg: A.descendInputOfBlock(e, "ARG"),
          };
        },
        executeR: (A, e) => {
          A.script.yields = true;
          return {
            kind: "input",
            lambda: A.descendInputOfBlock(e, "LAMBDA"),
            arg: A.descendInputOfBlock(e, "ARG"),
          };
        },
      },
      js: {
        newLambda: (A, e, t) => {
          const n = e.source;
          e.source =
            "(new runtime.vm.jwLambda.Type(function*(arg, thread, target, runtime, stage, lambda) {\n";
          e.descendStack(A.substack, new t.Frame(false, undefined, true));
          e.source += "}, thread))";
          const i = e.source;
          e.source = n;
          return new t.TypedInput(i, t.TYPE_UNKNOWN);
        },
        newLambdaR: (A, e, t) => {
          const n = e.source;
          e.source =
            "(new vm.jwLambda.Type(function*(arg, thread, target, runtime, stage, lambda) {\n";
          e.source += `return ${e.descendInput(A.value).asUnknown()};
`;
          e.source += "}, thread))";
          const i = e.source;
          e.source = n;
          return new t.TypedInput(i, t.TYPE_UNKNOWN);
        },
        this: (A, e, t) =>
          new t.TypedInput(
            '(typeof lambda === "undefined" ? new runtime.vm.jwLambda.Type() : lambda)',
            t.TYPE_UNKNOWN,
          ),
        execute: (A, e, t) => {
          e.source += `yield* runtime.vm.jwLambda.Type.toLambda(${e.descendInput(A.lambda).asUnknown()}).execute(${e.descendInput(A.arg).asUnknown()}, thread, target, runtime, stage);
`;
        },
        executeR: (A, e, t) =>
          new t.TypedInput(
            `(yield* runtime.vm.jwLambda.Type.toLambda(${e.descendInput(A.lambda).asUnknown()}).execute(${e.descendInput(A.arg).asUnknown()}, thread, target, runtime, stage))`,
          ),
      },
    };
  }
  arg(A, e) {
    (function (A) {
      if (A == null) {
        throw new TypeError("Cannot destructure " + A);
      }
    })(A);
    if (e.thread._jwLambdaArgument) {
      return e.thread._jwLambdaArgument[e.thread._jwLambdaArgument.length - 1];
    } else {
      return "";
    }
  }
  newLambda() {
    return "noop";
  }
  newLambdaR() {
    return "noop";
  }
  rawLambdaInput(A) {
    return A.FIELD;
  }
  rawLambda(A) {
    let e = A.RAW;
    if (!this.rawLambdaAvailable) {
      return new g.Type();
    }
    let t = (function (A) {
      try {
        let e = new Function(`return ${A}`)();
        if (
          Object.getPrototypeOf(e) == Object.getPrototypeOf(function* () {})
        ) {
          return e;
        }
      } catch (A) {}
    })(B.toString(e));
    return new g.Type(t);
  }
  this() {
    return "noop";
  }
  execute() {
    return "noop";
  }
  executeR() {
    return "noop";
  }
  timesExecuted(A) {
    let e = A.LAMBDA;
    e = g.Type.toLambda(e);
    return e.timesExecuted;
  }
};
