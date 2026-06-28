const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
let o = Object.create(null);
const s = (A, e) => ({
  blockType: n.LABEL,
  text: A,
  hideFromPalette: e,
});
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "lmsTempVars2",
      name: "Temporary Variables",
      color1: "#FF791A",
      color2: "#E15D00",
      blocks: [
        s("Thread Variables", false),
        {
          opcode: "setThreadVariable",
          blockType: n.COMMAND,
          text: "set thread var [VAR] to [STRING]",
          arguments: {
            VAR: {
              type: i.STRING,
              defaultValue: "variable",
            },
            STRING: {
              type: i.STRING,
              defaultValue: "0",
            },
          },
        },
        {
          opcode: "changeThreadVariable",
          blockType: n.COMMAND,
          text: "change thread var [VAR] by [NUM]",
          arguments: {
            VAR: {
              type: i.STRING,
              defaultValue: "variable",
            },
            NUM: {
              type: i.NUMBER,
              defaultValue: "1",
            },
          },
        },
        "---",
        {
          opcode: "getThreadVariable",
          blockType: n.REPORTER,
          text: "thread var [VAR]",
          disableMonitor: true,
          allowDropAnywhere: true,
          arguments: {
            VAR: {
              type: i.STRING,
              defaultValue: "variable",
            },
          },
        },
        {
          opcode: "threadVariableExists",
          blockType: n.BOOLEAN,
          text: "thread var [VAR] exists?",
          arguments: {
            VAR: {
              type: i.STRING,
              defaultValue: "variable",
            },
          },
        },
        "---",
        {
          opcode: "forEachThreadVariable",
          blockType: n.LOOP,
          text: "for [VAR] in [NUM]",
          arguments: {
            VAR: {
              type: i.STRING,
              defaultValue: "thread variable",
            },
            NUM: {
              type: i.NUMBER,
              defaultValue: "10",
            },
          },
        },
        {
          opcode: "listThreadVariables",
          blockType: n.REPORTER,
          text: "active thread variables",
          disableMonitor: true,
        },
        "---",
        s("Runtime Variables", false),
        {
          opcode: "setRuntimeVariable",
          blockType: n.COMMAND,
          text: "set runtime var [VAR] to [STRING]",
          arguments: {
            VAR: {
              type: i.STRING,
              defaultValue: "variable",
            },
            STRING: {
              type: i.STRING,
              defaultValue: "0",
            },
          },
        },
        {
          opcode: "changeRuntimeVariable",
          blockType: n.COMMAND,
          text: "change runtime var [VAR] by [NUM]",
          arguments: {
            VAR: {
              type: i.STRING,
              defaultValue: "variable",
            },
            NUM: {
              type: i.STRING,
              defaultValue: "1",
            },
          },
        },
        "---",
        {
          opcode: "getRuntimeVariable",
          blockType: n.REPORTER,
          text: "runtime var [VAR]",
          disableMonitor: true,
          allowDropAnywhere: true,
          arguments: {
            VAR: {
              type: i.STRING,
              defaultValue: "variable",
            },
          },
        },
        {
          opcode: "runtimeVariableExists",
          blockType: n.BOOLEAN,
          text: "runtime var [VAR] exists?",
          arguments: {
            VAR: {
              type: i.STRING,
              defaultValue: "variable",
            },
          },
        },
        "---",
        {
          opcode: "deleteRuntimeVariable",
          blockType: n.COMMAND,
          text: "delete runtime var [VAR]",
          arguments: {
            VAR: {
              type: i.STRING,
              defaultValue: "variable",
            },
          },
        },
        {
          opcode: "deleteAllRuntimeVariables",
          blockType: n.COMMAND,
          text: "delete all runtime variables",
        },
        {
          opcode: "listRuntimeVariables",
          blockType: n.REPORTER,
          text: "active runtime variables",
        },
      ],
    };
  }
  setThreadVariable(A, e) {
    const t = e.thread;
    t.variables ||= Object.create(null);
    t.variables[A.VAR] = A.STRING;
  }
  changeThreadVariable(A, e) {
    const t = e.thread;
    t.variables ||= Object.create(null);
    const n = t.variables;
    const i = r.toNumber(n[A.VAR]);
    const o = r.toNumber(A.NUM);
    n[A.VAR] = i + o;
  }
  getThreadVariable(A, e) {
    const t = e.thread;
    t.variables ||= Object.create(null);
    const n = t.variables[A.VAR];
    if (n === undefined) {
      return "";
    } else {
      return n;
    }
  }
  threadVariableExists(A, e) {
    const t = e.thread;
    t.variables ||= Object.create(null);
    return t.variables[A.VAR] !== undefined;
  }
  forEachThreadVariable(A, e) {
    const t = e.thread;
    t.variables ||= Object.create(null);
    const n = t.variables;
    if (e.stackFrame.index === undefined) {
      e.stackFrame.index = 0;
    }
    if (e.stackFrame.index < Number(A.NUM)) {
      e.stackFrame.index++;
      n[A.VAR] = e.stackFrame.index;
      return true;
    }
  }
  listThreadVariables(A, e) {
    const t = e.thread;
    t.variables ||= Object.create(null);
    const n = t.variables;
    return Object.keys(n).join(",");
  }
  setRuntimeVariable(A) {
    o[A.VAR] = A.STRING;
  }
  changeRuntimeVariable(A) {
    const e = r.toNumber(o[A.VAR]);
    const t = r.toNumber(A.NUM);
    o[A.VAR] = e + t;
  }
  getRuntimeVariable(A) {
    if (A.VAR in o) {
      return o[A.VAR];
    } else {
      return "";
    }
  }
  runtimeVariableExists(A) {
    return A.VAR in o;
  }
  listRuntimeVariables(A, e) {
    return Object.keys(this.runtime.variables).join(",");
  }
  deleteRuntimeVariable(A) {
    Reflect.deleteProperty(o, A.VAR);
  }
  deleteAllRuntimeVariables() {
    o = Object.create(null);
  }
};
