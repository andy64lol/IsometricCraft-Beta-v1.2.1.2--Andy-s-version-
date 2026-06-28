function n(A, e) {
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
          return i(A, e);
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
          return i(A, e);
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
function i(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
const r = require("./1.js");
const o = require("./10.js");
const s = require("./3.js");
const a = require("./34.js");
const B = require("./2.js");
let c = typeof ScratchBlocks == "object";
let g = (A) => {};
function E() {
  const A = [
    "ace.js",
    "ext-language_tools.js",
    "mode-javascript.js",
    "theme-monokai.js",
  ];
  let e = 0;
  (() => {
    for (const t of A) {
      const A = document.createElement("script");
      A.src =
        "https://cdn.jsdelivr.net/npm/ace-builds@1.32.3/src-min-noconflict/" +
        t;
      A.async = false;
      A.onload = () => e++;
      document.body.appendChild(A);
    }
  })();
  let t = [];
  g = (A) => {
    t = ["data"];
    if (A && A.size > 0) {
      const e = A.keys();
      let n = e.next();
      while (!n.done) {
        t.push(n.value);
        n = e.next();
      }
    }
  };
  let n = true;
  const i = document.createElement("div");
  i.setAttribute(
    "style",
    "display: flex; justify-content: center; padding-top: 10px; width: 250px; height: 100px;",
  );
  const r = document.createElement("div");
  r.setAttribute(
    "style",
    "background: #272822; border-radius: 10px; border: none; width: 100%; height: calc(100% - 20px);",
  );
  i.appendChild(r);
  ScratchBlocks.FieldCustom.registerInput(
    "SPjavascriptV2-codeEditor",
    i,
    async (i) => {
      const r = i.inputSource;
      const o = r.firstChild;
      const s = i.sourceBlock_;
      if (!s) {
        return;
      }
      const a = s.parentBlock_;
      const B =
        a.isInFlyout || s.svgGroup_.classList.contains("blocklyDragging");
      const c = "editor-" + s.id;
      o.style.height = "110px";
      o.firstChild.id = c;
      await (async function () {
        return new Promise((t) => {
          const n = setInterval(() => {
            if (e === A.length) {
              clearInterval(n);
              t(true);
            }
          }, 100);
        });
      })();
      (() => {
        if (n) {
          n = false;
          const A = {
            getCompletions: function (A, e, n, i, r) {
              const o = e
                .getLine(n.row)
                .slice(0, n.column - i.length)
                .match(
                  /([a-zA-Z_][a-zA-Z0-9_]*(\.[a-zA-Z_][a-zA-Z0-9_]*)*)\.$/,
                );
              const s = o ? o[1].split(".") : [];
              let a = window;
              for (const A of s) {
                if (!a || !a[A]) {
                  a = null;
                  break;
                }
                a = a[A];
              }
              let B = [];
              if (a && s.length) {
                B = [
                  ...Object.getOwnPropertyNames(a),
                  ...Object.getOwnPropertyNames(a.constructor.prototype),
                ];
              } else {
                B.push(...t);
                B.push("vm");
                if (typeof Scratch == "object") {
                  B.push("Scratch");
                }
                if (typeof Blockly == "object") {
                  B.push("Blockly");
                }
                if (typeof ScratchBlocks == "object") {
                  B.push("ScratchBlocks");
                }
              }
              r(
                null,
                B.map((A) => ({
                  caption: A,
                  value: A,
                  meta: s.length ? "child of " + s[s.length - 1] : "root",
                  score: 1000,
                })),
              );
            },
            triggerCharacters: ["."],
          };
          ace.require("ace/ext/language_tools").addCompleter(A);
        }
      })();
      const g = ace.edit(c);
      g.setOptions({
        fontSize: "15px",
        showPrintMargin: false,
        highlightActiveLine: true,
        useWorker: false,
        enableBasicAutocompletion: true,
        enableSnippets: true,
        enableLiveAutocompletion: true,
      });
      g.session.setMode("ace/mode/javascript");
      g.setTheme("ace/theme/monokai");
      g.setOption("hasCssTransforms", true);
      g.session.on("change", () => i.setValue(g.getValue()));
      const E = ((A, e) => {
        const t = A.getValue();
        if (t === "needsInit-1@#4%^7*(0") {
          const A = e.type;
          switch ((A ?? "").split("_")[1]) {
            case "jsCommandBinded":
              return "alert(FOO);";
            case "jsReporterBinded":
              return "return STRING + Math.random()";
            case "jsBooleanBinded":
              return "return Math.random() > THRESHOLD";
            case "defineGlobalFunc":
              return "(param1) => {\nreturn btoa(param1);\n}";
            default:
              return 'console.log("Hello!")';
          }
        }
        return t;
      })(i, a);
      i.setValue(E);
      g.setValue(E);
      g.clearSelection();
      const Q = (A) => {
        if (!String(A.toElement?.className).includes("ace")) {
          g.blur();
          ScratchBlocks.mainWorkspace.allowDragging = true;
          a.setMovable(true);
          o.removeEventListener("mouseleave", Q);
        }
      };
      ScratchBlocks.bindEventWithChecks_(o, "mousedown", i, (A) => {
        A.stopPropagation();
        ScratchBlocks.mainWorkspace.allowDragging = false;
        a.setMovable(false);
        g.focus();
        o.addEventListener("mouseleave", Q);
      });
      const u = document.createElement("div");
      u.setAttribute(
        "style",
        `position: absolute; right: 5px; bottom: 15px; width: 12px; height: 12px; background: #ffffff40; cursor: se-resize; border-radius: 0px 0 50px 0; z-index: 999;pointer-events: ${B ? "none" : "all"}`,
      );
      o.appendChild(u);
      let l;
      let h;
      let w;
      let C;
      let I = false;
      u.addEventListener("mousedown", (A) => {
        function e(A) {
          if (!I) {
            return;
          }
          const e = Math.max(150, w + (A.clientX - l));
          const t = Math.max(100, C + (A.clientY - h));
          o.style.pointerEvents = "none";
          o.style.width = `${e}px`;
          o.style.height = `${t}px`;
          u.style.left = `${e - 20}px`;
          u.style.top = `${t - 40}px`;
          r.setAttribute("width", e);
          r.setAttribute("height", t);
          i.size_.width = e;
          i.size_.height = t - 10;
          if (s != null && s.render) {
            s.render();
          }
        }
        if (!a.isInFlyout) {
          A.preventDefault();
          g.blur();
          ScratchBlocks.mainWorkspace.allowDragging = false;
          a.setMovable(false);
          o.removeEventListener("mouseleave", Q);
          I = true;
          l = A.clientX;
          h = A.clientY;
          w = o.offsetWidth;
          C = o.offsetHeight;
          document.addEventListener("mousemove", e);
          document.addEventListener("mouseup", function A() {
            I = false;
            ScratchBlocks.mainWorkspace.allowDragging = true;
            a.setMovable(true);
            document.removeEventListener("mousemove", e);
            document.removeEventListener("mouseup", A);
          });
        }
      });
      const M = a.svgGroup_.setAttribute;
      a.svgGroup_.setAttribute = function () {
        for (var A = arguments.length, e = new Array(A), t = 0; t < A; t++) {
          e[t] = arguments[t];
        }
        if (e[0] === "class") {
          if (a.isInFlyout || e[1].includes("blocklyDragging")) {
            o.style.pointerEvents = "none";
            u.style.pointerEvents = "none";
          } else {
            o.style.pointerEvents = "all";
            u.style.pointerEvents = "all";
          }
        }
        M.call(a.svgGroup_, ...e);
      };
    },
    () => {},
    () => {},
  );
}
if (c) {
  E();
  g();
}
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.isInSafari = /^((?!chrome|android).)*safari/i.test(
      navigator.userAgent,
    );
    this.isEditorUnsandboxed = false;
    this.runtime.vm.on("EXTENSION_ADDED", () => g(this.globalFuncs));
    this.runtime.vm.on("workspaceUpdate", () => {
      if (!c) {
        c = typeof ScratchBlocks == "object";
        if (c) {
          E();
        }
      }
    });
    this.ASYNC_FUNC_PROTO = Object.getPrototypeOf(async function () {});
    this.globalFuncs = new Map();
  }
  getInfo() {
    return {
      id: "SPjavascriptV2",
      name: "JavaScript V2",
      color1: "#f7df1e",
      blockText: "#323330",
      blocks: [
        {
          opcode: "toggleSandbox",
          text: this.isEditorUnsandboxed ? "Run Sandboxed" : "Run Unsandboxed",
          blockType: r.BUTTON,
        },
        {
          opcode: "codeInput",
          text: "[CODE]",
          blockType: r.REPORTER,
          blockShape: o.SQUARE,
          hideFromPalette: true,
          arguments: {
            CODE: {
              type: s.CUSTOM,
              id: "SPjavascriptV2-codeEditor",
              defaultValue: "needsInit-1@#4%^7*(0",
            },
          },
        },
        {
          opcode: "argumentReport",
          text: "data",
          blockType: r.REPORTER,
          hideFromPalette: true,
          canDragDuplicate: true,
          disableMonitor: true,
        },
        {
          opcode: "returnData",
          blockType: r.COMMAND,
          isTerminal: true,
          hideFromPalette: true,
          text: "return [DATA]",
          arguments: {
            DATA: {
              type: s.STRING,
            },
          },
        },
        {
          opcode: "jsCommand",
          text: "run [CODE]",
          blockType: r.COMMAND,
          hideFromPalette: c && !this.isInSafari,
          arguments: {
            CODE: {
              type: s.STRING,
              defaultValue: 'alert("Hello!")',
            },
          },
        },
        {
          opcode: "jsReporter",
          text: "run [CODE]",
          blockType: r.REPORTER,
          disableMonitor: true,
          allowDropAnywhere: true,
          hideFromPalette: c && !this.isInSafari,
          arguments: {
            CODE: {
              type: s.STRING,
              defaultValue: "Math.random()",
            },
          },
        },
        {
          opcode: "jsBoolean",
          text: "run [CODE]",
          blockType: r.BOOLEAN,
          disableMonitor: true,
          hideFromPalette: c && !this.isInSafari,
          arguments: {
            CODE: {
              type: s.STRING,
              defaultValue: "Math.round(Math.random()) === 1",
            },
          },
        },
        {
          opcode: "jsCommandBinded",
          text: "run [CODE] with data [ARGS]",
          blockType: r.COMMAND,
          hideFromPalette: this.isInSafari || !c,
          arguments: {
            CODE: {
              fillIn: "codeInput",
            },
            ARGS: {
              type: s.STRING,
              defaultValue: '{ "FOO": "bar" }',
              exemptFromNormalization: true,
            },
          },
        },
        {
          opcode: "jsReporterBinded",
          text: "run [CODE] with data [ARGS]",
          blockType: r.REPORTER,
          disableMonitor: true,
          allowDropAnywhere: true,
          hideFromPalette: this.isInSafari || !c,
          arguments: {
            CODE: {
              fillIn: "codeInput",
            },
            ARGS: {
              type: s.STRING,
              defaultValue: '{ "STRING": "output: " }',
              exemptFromNormalization: true,
            },
          },
        },
        {
          opcode: "jsBooleanBinded",
          text: "run [CODE] with data [ARGS]",
          blockType: r.BOOLEAN,
          disableMonitor: true,
          hideFromPalette: this.isInSafari || !c,
          arguments: {
            CODE: {
              fillIn: "codeInput",
            },
            ARGS: {
              type: s.STRING,
              defaultValue: '{ "THRESHOLD": 0.5 }',
              exemptFromNormalization: true,
            },
          },
        },
        ...(c ? ["---"] : []),
        {
          opcode: "defineGlobalFunc",
          text: "create global function named [NAME] with code [CODE]",
          blockType: r.COMMAND,
          hideFromPalette: (this.isInSafari || !c) && !this.isEditorUnsandboxed,
          arguments: {
            NAME: {
              type: s.STRING,
              defaultValue: "myFunction",
            },
            CODE: {
              fillIn: "codeInput",
            },
          },
        },
        {
          opcode: "defineScratchCode",
          text: "create local function named [NAME] with code [CODE]",
          blockType: r.CONDITIONAL,
          hideFromPalette: true,
          arguments: {
            NAME: {
              type: s.STRING,
            },
            CODE: {
              fillIn: "argumentReport",
            },
          },
        },
        {
          blockType: r.XML,
          hideFromPalette: !this.isEditorUnsandboxed,
          xml: '\n            <block type="SPjavascriptV2_defineScratchCode">\n              <value name="NAME"><shadow type="text"><field name="TEXT">myFunction</field></shadow></value>\n              <value name="CODE"><shadow type="SPjavascriptV2_argumentReport"></shadow></value>\n              <value name="SUBSTACK"><block type="SPjavascriptV2_returnData">\n                <value name="DATA"><shadow type="text"><field name="TEXT">completed</field></shadow></value>\n              </block></value>\n            </block>\n          ',
        },
        {
          opcode: "deleteGlobalFunc",
          text: "delete global function [NAME]",
          blockType: r.COMMAND,
          hideFromPalette: !c && !this.isEditorUnsandboxed,
          arguments: {
            NAME: {
              type: s.STRING,
              defaultValue: "myFunction",
            },
          },
        },
        {
          opcode: "packagerInfo",
          text: "Sandbox in Packager Notice",
          blockType: r.BUTTON,
          hideFromPalette: !this.isEditorUnsandboxed,
        },
      ],
    };
  }
  toggleSandbox() {
    if (this.isEditorUnsandboxed) {
      this.isEditorUnsandboxed = false;
      this.runtime.extensionManager.refreshBlocks("SPjavascriptV2");
    } else {
      this.runtime.vm.securityManager.canUnsandbox("JavaScript").then((A) => {
        if (A) {
          this.isEditorUnsandboxed = true;
          this.runtime.extensionManager.refreshBlocks("SPjavascriptV2");
        }
      });
    }
  }
  packagerInfo() {
    alert(
      [
        "You can run code Unsandboxed in the Project Packager but toggling:",
        "'Player Options > Remove sandbox on the JavaScript Ext.'",
        "On!",
      ].join("\n"),
    );
  }
  _getThisBlockID(A) {
    if (A.thread.isCompiled) {
      return A.thread.peekStack();
    } else {
      return A.thread.peekStackFrame().op.id;
    }
  }
  _parseArguments(A) {
    if (!A) {
      return [];
    }
    try {
      if (typeof A == "object") {
        const t = A.constructor?.name;
        if (t === "Object" || t === "Array") {
          return A;
        }
        if (typeof A.toJSON == "function") {
          return A.toJSON();
        }
        A = A.toString();
      }
      const t = JSON.parse(A);
      if (typeof t == "object") {
        return t;
      } else {
        return [];
      }
    } catch (A) {
      return [];
    }
  }
  _isLegalFuncName(A) {
    try {
      new Function(`function ${A}(){}`);
      return true;
    } catch (A) {
      return false;
    }
  }
  async _compileCode(A) {
    let e;
    let t =
      arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
    let i = arguments.length > 2 ? arguments[2] : undefined;
    let r = undefined;
    if (
      this.isEditorUnsandboxed ||
      this.runtime.extensionRuntimeOptions.javascriptUnsandboxed === true
    ) {
      e = this._getThisBlockID(i);
      r = i.thread._JSV2cache?.[e];
    }
    const s = Array.isArray(t);
    const B = Object.entries(t);
    if (r === undefined) {
      let e = "";
      if (this.globalFuncs.size > 0) {
        const A = this.globalFuncs.entries();
        let t = A.next();
        while (!t.done) {
          const i = n(t.value, 2);
          const r = i[0];
          const o = i[1];
          if (o.isBlockCode) {
            e += `const ${r} = async function(...args) {
`;
            if (o.id) {
              e += "return new Promise((resolve) => {\n";
              e += `const target = vm.runtime.getTargetById("${o.origin}");
`;
              e += `const thread = vm.runtime._pushThread("${o.id}", target);
`;
              e += "const threadID = thread.getId();\n";
              e += "thread.jsExtData = [...args];\n";
              e += "const endHandler = (t) => {\n";
              e += "if (t.getId() === thread.getId()) {\n";
              e +=
                'vm.runtime.removeListener("THREAD_FINISHED", endHandler);\n';
              e += "resolve(t.justReported);\n";
              e += "}\n";
              e += "};\n";
              e += 'vm.runtime.on("THREAD_FINISHED", endHandler);\n';
              e += "});\n";
            }
            e += "}\n";
          } else {
            e += `const ${r} = ${o.code}
`;
          }
          t = A.next();
        }
      }
      let i = [];
      if (t !== undefined) {
        if (s) {
          i.push("...data");
        } else {
          i.push(...B.map((A) => A[0]));
        }
      }
      r = this.ASYNC_FUNC_PROTO.constructor(...i, e + A);
    }
    if (
      this.isEditorUnsandboxed ||
      this.runtime.extensionRuntimeOptions.javascriptUnsandboxed === true
    ) {
      let A;
      i.thread._JSV2cache ||= {};
      i.thread._JSV2cache[e] = r;
      try {
        A = s ? await r(...t) : await r(...B.map((A) => A[1]));
      } catch (A) {
        throw A;
      }
      return A;
    }
    {
      let A = "(";
      if (!s) {
        t = B.map((A) => A[1]);
      }
      A += t.map((A) => JSON.stringify(A)).join(",");
      A += ")";
      const e = "(" + r.toString() + ")" + A;
      return new Promise((A) => {
        a.execute(e).then((e) => A(e.value));
      });
    }
  }
  codeInput(A) {
    return A.CODE;
  }
  async jsCommand(A, e) {
    await this._compileCode(B.toString(A.CODE), [], e);
  }
  async jsCommandBinded(A, e) {
    await this._compileCode(
      B.toString(A.CODE),
      this._parseArguments(A.ARGS),
      e,
    );
  }
  async jsReporter(A, e) {
    return await this._compileCode(B.toString(A.CODE), [], e);
  }
  async jsReporterBinded(A, e) {
    return await this._compileCode(
      B.toString(A.CODE),
      this._parseArguments(A.ARGS),
      e,
    );
  }
  async jsBoolean(A, e) {
    const t = await this._compileCode(B.toString(A.CODE), [], e);
    if (t && typeof t.then == "function") {
      return (async () => {
        const A = await t;
        return B.toBoolean(A);
      })();
    } else {
      return B.toBoolean(t);
    }
  }
  async jsBooleanBinded(A, e) {
    const t = await this._compileCode(
      B.toString(A.CODE),
      this._parseArguments(A.ARGS),
      e,
    );
    if (t && typeof t.then == "function") {
      return (async () => {
        const A = await t;
        return B.toBoolean(A);
      })();
    } else {
      return B.toBoolean(t);
    }
  }
  defineGlobalFunc(A) {
    const e = B.toString(A.NAME);
    if (!this._isLegalFuncName(e)) {
      throw new Error("Illegal Function Name!");
    }
    {
      const t = /^function\s*\([^)]*\)\s*\{[\s\S]*\}$/;
      const n = /^\([^)]*\)\s*=>\s*(\{[\s\S]*\}|[^{}][^\n]*)$/;
      const i = B.toString(A.CODE).trim();
      if (!t.test(i) && !n.test(i)) {
        throw new Error("Global Code must be 'function' or 'lambda'!");
      }
      this.globalFuncs.set(e, {
        code: i,
        isBlockCode: false,
      });
      g(this.globalFuncs);
    }
  }
  defineScratchCode(A, e) {
    const t = B.toString(A.NAME);
    if (!this._isLegalFuncName(t)) {
      throw new Error("Illegal Function Name!");
    }
    {
      const A = e.thread.blockContainer.getBranch(e.thread.peekStack(), 1);
      this.globalFuncs.set(t, {
        id: A,
        origin: e.target.id,
        isBlockCode: true,
      });
      g(this.globalFuncs);
    }
  }
  argumentReport(A, e) {
    if (e.thread.jsExtData) {
      return JSON.stringify(e.thread.jsExtData);
    } else {
      return "[]";
    }
  }
  deleteGlobalFunc(A) {
    this.globalFuncs.delete(B.toString(A.NAME));
    g(this.globalFuncs);
  }
  returnData(A, e) {
    e.thread.justReported = A.DATA;
    if (e.stackTimerNeedsInit()) {
      e.startStackTimer(0);
      this.runtime.requestRedraw();
      e.yield();
    } else if (!e.stackTimerFinished()) {
      e.yield();
    }
    e.thread.stopThisScript();
  }
  serialize() {
    return {
      isUnsandboxed: this.isEditorUnsandboxed,
    };
  }
  deserialize(A) {
    if (A.isUnsandboxed) {
      this.toggleSandbox();
    }
  }
};
