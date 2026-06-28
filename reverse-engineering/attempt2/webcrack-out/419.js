const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getThreadVars(A) {
    A.tempVars ||= Object.create(null);
    return A.tempVars;
  }
  getInfo() {
    return {
      id: "tempVars",
      name: "Temporary Variables",
      color1: "#0069c2",
      color2: "#0060B4",
      color3: "#0060B4",
      blocks: [
        {
          opcode: "setVariable",
          text: "set [name] to [value]",
          arguments: {
            name: {
              type: i.STRING,
              defaultValue: "Variable",
            },
            value: {
              type: i.STRING,
              defaultValue: "Value",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "changeVariable",
          text: "change [name] by [value]",
          arguments: {
            name: {
              type: i.STRING,
              defaultValue: "Variable",
            },
            value: {
              type: i.NUMBER,
              defaultValue: "1",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "getVariable",
          text: "get [name]",
          arguments: {
            name: {
              type: i.STRING,
              defaultValue: "Variable",
            },
          },
          allowDropAnywhere: true,
          blockType: n.REPORTER,
        },
        "---",
        {
          opcode: "deleteVariable",
          text: "delete [name]",
          arguments: {
            name: {
              type: i.STRING,
              defaultValue: "Variable",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "deleteAllVariables",
          text: "delete all variables",
          blockType: n.COMMAND,
        },
        {
          opcode: "variableExists",
          text: "variable [name] exists?",
          arguments: {
            name: {
              type: i.STRING,
              defaultValue: "Variable",
            },
          },
          disableMonitor: true,
          blockType: n.BOOLEAN,
        },
        {
          opcode: "allVariables",
          text: "current variables",
          arguments: {
            name: {
              type: i.STRING,
              defaultValue: "Variable",
            },
          },
          disableMonitor: true,
          blockType: n.REPORTER,
        },
        "---",
        {
          opcode: "forEachTempVar",
          text: "for each [NAME] in [REPEAT]",
          branchCount: 1,
          blockType: n.LOOP,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Variable",
            },
            REPEAT: {
              type: i.NUMBER,
              defaultValue: 10,
            },
          },
        },
      ],
    };
  }
  getCompileInfoOld() {
    return {
      ir: {
        forEachTempVar: (A, e) => {
          A.analyzeLoop();
          return {
            kind: "stack",
            name: A.descendInputOfBlock(e, "NAME"),
            repeat: A.descendInputOfBlock(e, "REPEAT"),
            do: A.descendSubstack(e, "SUBSTACK"),
          };
        },
      },
      js: {
        forEachTempVar: (A, e, t) => {
          const n = e.localVariables.next();
          const i = e.localVariables.next();
          const r = e.descendInput(A.name).asString();
          const o = `('threadVar_' + ${r})`;
          e.source += `var ${n} = 0; `;
          e.source += `var ${i} = ${o}; `;
          e.source += `while (${n} < ${e.descendInput(A.repeat).asNumber()}) { `;
          e.source += `${n}++; `;
          e.source += "if (!thread.tempVars) { ";
          e.source += "thread.tempVars = {}; ";
          e.source += "}\n";
          e.source += `thread.tempVars[${i}] = ${n};
`;
          e.descendStack(A.do, new t.Frame(true));
          e.yieldLoop();
          e.source += "}\n";
        },
      },
    };
  }
  setVariable(A, e) {
    this.getThreadVars(e.thread)[`threadVar_${A.name}`] = A.value;
  }
  changeVariable(A, e) {
    const t = this.getThreadVars(e.thread);
    const n = `threadVar_${A.name}`;
    const i = Number(t[n]);
    const r = i + A.value;
    t[n] = i ? r : Number(A.value);
  }
  getVariable(A, e) {
    const t = this.getThreadVars(e.thread)[`threadVar_${A.name}`];
    return t || "";
  }
  deleteVariable(A, e) {
    const t = this.getThreadVars(e.thread);
    const n = `threadVar_${A.name}`;
    if (n in t) {
      delete t[n];
    }
  }
  deleteAllVariables(A, e) {
    e.thread.tempVars = Object.create(null);
  }
  variableExists(A, e) {
    const t = this.getThreadVars(e.thread);
    return `threadVar_${A.name}` in t;
  }
  allVariables(A, e) {
    const t = this.getThreadVars(e.thread);
    const n = Object.keys(t).map((A) => A.replace("threadVar_", ""));
    return JSON.stringify(n);
  }
  forEachTempVar(A, e) {
    const t = r.toNumber(A.REPEAT);
    const n = r.toString(A.NAME);
    if (e.stackFrame.loopCounter === undefined) {
      e.stackFrame.loopCounter = t;
    }
    e.stackFrame.loopCounter--;
    if (e.stackFrame.loopCounter >= 0) {
      const A = t - e.stackFrame.loopCounter - 1;
      this.setVariable(
        {
          name: n,
          value: A + 1,
        },
        e,
      );
      e.startBranch(1, true);
    }
  }
};
