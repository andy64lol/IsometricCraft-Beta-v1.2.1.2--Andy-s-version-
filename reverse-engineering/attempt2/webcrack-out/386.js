const n = require("./4.js");
const i = require("./1.js");
const r = require("./3.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.runtime.registerCompiledExtensionBlocks(
      "jwProto",
      this.getCompileInfo(),
    );
  }
  getInfo() {
    return {
      autoLoad: true,
      id: "jwProto",
      name: "Labels",
      color1: "#969696",
      color2: "#6e6e6e",
      blocks: [
        {
          opcode: "labelHat",
          text: n({
            id: "jwProto.blocks.labelHat",
            default: "// [LABEL]",
            description: "Label for some unused blocks.",
          }),
          disableMonitor: true,
          blockType: i.HAT,
          arguments: {
            LABEL: {
              type: r.STRING,
              defaultValue: "label",
            },
          },
        },
        {
          opcode: "labelFunction",
          text: n({
            id: "jwProto.blocks.labelFunction",
            default: "// [LABEL]",
            description: "Label for some blocks.",
          }),
          blockType: i.COMMAND,
          branchCount: 1,
          arguments: {
            LABEL: {
              type: r.STRING,
              defaultValue: "label",
            },
          },
        },
        {
          opcode: "labelCommand",
          text: n({
            id: "jwProto.blocks.labelCommand",
            default: "// [LABEL]",
            description: "Label for labeling.",
          }),
          disableMonitor: true,
          blockType: i.COMMAND,
          arguments: {
            LABEL: {
              type: r.STRING,
              defaultValue: "label",
            },
          },
        },
        {
          opcode: "labelReporter",
          text: n({
            id: "jwProto.blocks.labelReporter",
            default: "[VALUE] // [LABEL]",
            description: "Label for a value.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            LABEL: {
              type: r.STRING,
              defaultValue: "label",
            },
            VALUE: {
              type: r.STRING,
              defaultValue: "value",
            },
          },
        },
        {
          opcode: "labelBoolean",
          text: n({
            id: "jwProto.blocks.labelBoolean",
            default: "[VALUE] // [LABEL]",
            description: "Label for a boolean.",
          }),
          disableMonitor: true,
          blockType: i.BOOLEAN,
          arguments: {
            LABEL: {
              type: r.STRING,
              defaultValue: "label",
            },
            VALUE: {
              type: r.BOOLEAN,
            },
          },
        },
        {
          blockType: i.LABEL,
          text: "Placeholders",
        },
        {
          opcode: "placeholderCommand",
          text: n({
            id: "jwProto.blocks.placeholderCommand",
            default: "...",
            description: "Placeholder for stack blocks.",
          }),
          blockType: i.COMMAND,
        },
        {
          opcode: "placeholderReporter",
          text: n({
            id: "jwProto.blocks.placeholderReporter",
            default: "...",
            description: "Placeholder for a value.",
          }),
          disableMonitor: true,
          allowDropAnywhere: true,
          blockType: i.REPORTER,
        },
        {
          opcode: "placeholderBoolean",
          text: n({
            id: "jwProto.blocks.placeholderBoolean",
            default: "...",
            description: "Placeholder for a boolean.",
          }),
          disableMonitor: true,
          blockType: i.BOOLEAN,
        },
      ],
    };
  }
  getCompileInfo() {
    return {
      ir: {
        labelFunction: (A, e) => ({
          kind: "stack",
          branch: A.descendSubstack(e, "SUBSTACK"),
        }),
      },
      js: {
        labelFunction: (A, e, t) => {
          e.descendStack(A.branch, new t.Frame(false));
        },
      },
    };
  }
  labelHat() {
    return false;
  }
  labelFunction(A, e) {
    e.startBranch(1, false);
  }
  labelCommand() {}
  labelReporter(A) {
    return A.VALUE;
  }
  labelBoolean(A) {
    return A.VALUE;
  }
  placeholderCommand() {}
  placeholderReporter() {
    return "";
  }
  placeholderBoolean() {
    return false;
  }
};
