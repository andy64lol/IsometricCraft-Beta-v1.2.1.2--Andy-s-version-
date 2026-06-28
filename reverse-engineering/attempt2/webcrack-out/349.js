const BlockType = require("./1.js");
const ArgumentType = require("./3.js");
const SandboxRunner = require("./34.js");
const Cast = require("./2.js");
class jgJavascript {
  constructor(A) {
    this.runtime = A;
    this.runningEditorUnsandboxed = false;
  }
  getInfo() {
    return {
      id: "jgJavascript",
      name: "JavaScript",
      isDynamic: true,
      blocks: [
        {
          opcode: "unsandbox",
          text: "Run Unsandboxed",
          blockType: BlockType.BUTTON,
          hideFromPalette: this.runningEditorUnsandboxed,
        },
        {
          opcode: "sandbox",
          text: "Run Sandboxed",
          blockType: BlockType.BUTTON,
          hideFromPalette: !this.runningEditorUnsandboxed,
        },
        {
          opcode: "javascriptHat",
          text: "when javascript [CODE] == true",
          blockType: BlockType.HAT,
          hideFromPalette: !this.runningEditorUnsandboxed,
          arguments: {
            CODE: {
              type: ArgumentType.STRING,
              defaultValue: "Math.round(Math.random()) === 1",
            },
          },
        },
        {
          opcode: "javascriptStack",
          text: "javascript [CODE]",
          blockType: BlockType.COMMAND,
          arguments: {
            CODE: {
              type: ArgumentType.STRING,
              defaultValue: "alert('Hello!')",
            },
          },
        },
        {
          opcode: "javascriptString",
          text: "javascript [CODE]",
          blockType: BlockType.REPORTER,
          disableMonitor: true,
          arguments: {
            CODE: {
              type: ArgumentType.STRING,
              defaultValue: "Math.random()",
            },
          },
        },
        {
          opcode: "javascriptBool",
          text: "javascript [CODE]",
          blockType: BlockType.BOOLEAN,
          disableMonitor: true,
          arguments: {
            CODE: {
              type: ArgumentType.STRING,
              defaultValue: "Math.round(Math.random()) === 1",
            },
          },
        },
        {
          blockType: BlockType.LABEL,
          text: "You can run unsandboxed",
          hideFromPalette: !this.runningEditorUnsandboxed,
        },
        {
          blockType: BlockType.LABEL,
          text: "when packaging the project.",
          hideFromPalette: !this.runningEditorUnsandboxed,
        },
        {
          blockType: BlockType.LABEL,
          text: "⠀",
          hideFromPalette: !this.runningEditorUnsandboxed,
        },
        {
          blockType: BlockType.LABEL,
          text: "Player Options >",
          hideFromPalette: !this.runningEditorUnsandboxed,
        },
        {
          blockType: BlockType.LABEL,
          text: "Remove sandbox on the JavaScript Ext.",
          hideFromPalette: !this.runningEditorUnsandboxed,
        },
      ],
    };
  }
  async unsandbox() {
    if (await this.runtime.vm.securityManager.canUnsandbox("JavaScript")) {
      this.runningEditorUnsandboxed = true;
      this.runtime.extensionManager.refreshBlocks("jgJavascript");
    }
  }
  sandbox() {
    this.runningEditorUnsandboxed = false;
    this.runtime.extensionManager.refreshBlocks("jgJavascript");
  }
  evaluateCode(code, args, util, realBlockInfo) {
    if (
      this.runtime.extensionRuntimeOptions.javascriptUnsandboxed === true ||
      this.runningEditorUnsandboxed
    ) {
      let result;
      try {
        result = eval(code);
      } catch (A) {
        result = A;
      }
      return result;
    }
    return new Promise((A) => {
      SandboxRunner.execute(code).then((e) => A(e.value));
    });
  }
  javascriptStack(A, e, t) {
    const n = Cast.toString(A.CODE);
    return this.evaluateCode(n, A, e, t);
  }
  javascriptString(A, e, t) {
    const n = Cast.toString(A.CODE);
    return this.evaluateCode(n, A, e, t);
  }
  javascriptBool(A, e, t) {
    const n = Cast.toString(A.CODE);
    const i = this.evaluateCode(n, A, e, t);
    if (i && typeof i.then == "function") {
      return (async () => {
        const A = await i;
        return Boolean(A);
      })();
    } else {
      return Boolean(i);
    }
  }
  javascriptHat() {
    if (
      !this.runtime.extensionRuntimeOptions.javascriptUnsandboxed &&
      !this.runningEditorUnsandboxed
    ) {
      return false;
    }
    const A = this.javascriptBool(...arguments);
    return (!A || typeof A.then != "function") && A;
  }
}
module.exports = jgJavascript;
