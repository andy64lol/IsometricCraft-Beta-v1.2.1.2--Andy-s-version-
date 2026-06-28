const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.scripts = {};
    this.runtime.on("PROJECT_START", () => {
      this.scripts = {};
    });
    this.runtime.on("PROJECT_STOP_ALL", () => {
      this.scripts = {};
    });
  }
  getInfo() {
    return {
      id: "jgScripts",
      name: "Scripts",
      color1: "#8c8c8c",
      color2: "#7a7a7a",
      blocks: [
        {
          opcode: "createScript",
          blockType: n.COMMAND,
          text: "create script named [NAME]",
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Script1",
            },
          },
        },
        {
          opcode: "deleteScript",
          blockType: n.COMMAND,
          text: "delete script named [NAME]",
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Script1",
            },
          },
        },
        {
          opcode: "deleteAll",
          blockType: n.COMMAND,
          text: "delete all scripts",
        },
        {
          opcode: "allScripts",
          blockType: n.REPORTER,
          text: "all scripts",
        },
        {
          opcode: "scriptExists",
          blockType: n.BOOLEAN,
          text: "script named [NAME] exists?",
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Script1",
            },
          },
        },
        "---",
        {
          opcode: "addBlocksTo",
          blockType: n.COMMAND,
          text: ["add blocks", "to script [NAME]"],
          branchCount: 1,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Script1",
            },
          },
        },
        {
          opcode: "JGreturn",
          text: "return [THING]",
          blockType: n.COMMAND,
          isTerminal: true,
          arguments: {
            THING: {
              type: i.STRING,
              defaultValue: "1",
            },
          },
        },
        "---",
        {
          opcode: "scriptData",
          text: "script data",
          blockType: n.REPORTER,
          allowDropAnywhere: true,
          disableMonitor: true,
        },
        "---",
        {
          opcode: "runBlocks",
          text: "run script [NAME] in [SPRITE]",
          blockType: n.CONDITIONAL,
          branchCount: -1,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Script1",
            },
            SPRITE: {
              type: i.STRING,
              menu: "TARGETS",
            },
          },
        },
        {
          opcode: "runBlocksData",
          text: "run script [NAME] in [SPRITE] with data [DATA]",
          blockType: n.CONDITIONAL,
          branchCount: -1,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Script1",
            },
            SPRITE: {
              type: i.STRING,
              menu: "TARGETS",
            },
            DATA: {
              type: i.STRING,
              defaultValue: "data",
            },
          },
        },
        "---",
        {
          opcode: "reportBlocks",
          text: "run script [NAME] in [SPRITE]",
          blockType: n.REPORTER,
          allowDropAnywhere: true,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Script1",
            },
            SPRITE: {
              type: i.STRING,
              menu: "TARGETS",
            },
          },
        },
        {
          opcode: "reportBlocksData",
          text: "run script [NAME] in [SPRITE] with data [DATA]",
          blockType: n.REPORTER,
          allowDropAnywhere: true,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Script1",
            },
            SPRITE: {
              type: i.STRING,
              menu: "TARGETS",
            },
            DATA: {
              type: i.STRING,
              defaultValue: "data",
            },
          },
        },
      ],
      menus: {
        TARGETS: {
          acceptReporters: true,
          items: "getTargets",
        },
      },
    };
  }
  getTargets() {
    const A = [
      {
        text: "myself",
        value: "_myself_",
      },
      {
        text: "Stage",
        value: "_stage_",
      },
    ];
    const e = this.runtime.targets;
    for (let t = 1; t < e.length; t++) {
      const n = e[t];
      if (n.isOriginal) {
        A.push({
          text: n.getName(),
          value: n.getName(),
        });
      }
    }
    if (A.length > 0) {
      return A;
    } else {
      return [""];
    }
  }
  createScript(A) {
    this.scripts[r.toString(A.NAME)] = {
      blocks: [],
    };
  }
  deleteScript(A) {
    delete this.scripts[r.toString(A.NAME)];
  }
  deleteAll() {
    this.scripts = {};
  }
  allScripts() {
    return JSON.stringify(Object.keys(this.scripts));
  }
  scriptExists(A) {
    return r.toBoolean(this.scripts[A.NAME]);
  }
  addBlocksTo(A, e) {
    const t = r.toString(A.NAME);
    const n = e.thread.target.blocks.getBranch(e.thread.peekStack(), 1);
    if (n && this.scripts[t] !== undefined) {
      this.scripts[t].blocks.push({
        stack: n,
        target: e.target,
      });
    }
  }
  JGreturn(A, e) {
    e.thread.report = r.toString(A.THING);
  }
  scriptData(A, e) {
    const t = e.thread.scriptData;
    return t || "";
  }
  runBlocksData(A, e) {
    this.runBlocks(A, e);
  }
  runBlocks(A, e) {
    const t =
      A.SPRITE === "_myself_"
        ? e.target
        : A.SPRITE === "_stage_"
          ? this.runtime.getTargetForStage()
          : this.runtime.getSpriteTargetByName(A.SPRITE);
    const n = r.toString(A.NAME);
    const i = A.DATA ? r.toString(A.DATA) : "";
    if (this.scripts[n] === undefined || !t) {
      return;
    }
    if (e.stackFrame.JGindex === undefined) {
      e.stackFrame.JGindex = 0;
    }
    if (e.stackFrame.JGthread === undefined) {
      e.stackFrame.JGthread = "";
    }
    const o = this.scripts[n].blocks;
    const s = e.stackFrame.JGindex;
    if (!e.stackFrame.JGthread && s < o.length) {
      const A = o[s];
      if (A.target.blocks.getBlock(A.stack) !== undefined) {
        e.stackFrame.JGthread = this.runtime._pushThread(A.stack, A.target, {
          stackClick: false,
        });
        e.stackFrame.JGthread.scriptData = i;
        e.stackFrame.JGthread.target = t;
        e.stackFrame.JGthread.tryCompile();
      }
      e.stackFrame.JGindex = e.stackFrame.JGindex + 1;
    }
    if (
      e.stackFrame.JGthread &&
      this.runtime.isActiveThread(e.stackFrame.JGthread)
    ) {
      e.startBranch(1, true);
    } else {
      e.stackFrame.JGthread = "";
    }
    if (e.stackFrame.JGindex < o.length) {
      e.startBranch(1, true);
    }
  }
  reportBlocksData(A, e) {
    return this.reportBlocks(A, e) || "";
  }
  reportBlocks(A, e) {
    const t =
      A.SPRITE === "_myself_"
        ? e.target
        : A.SPRITE === "_stage_"
          ? this.runtime.getTargetForStage()
          : this.runtime.getSpriteTargetByName(A.SPRITE);
    const n = r.toString(A.NAME);
    const i = A.DATA ? r.toString(A.DATA) : "";
    if (this.scripts[n] === undefined || !t) {
      return;
    }
    if (e.stackFrame.JGindex === undefined) {
      e.stackFrame.JGindex = 0;
    }
    if (e.stackFrame.JGthread === undefined) {
      e.stackFrame.JGthread = "";
    }
    const o = this.scripts[n].blocks;
    const s = e.stackFrame.JGindex;
    if (!e.stackFrame.JGthread && s < o.length) {
      const A = o[s];
      if (A.target.blocks.getBlock(A.stack) !== undefined) {
        e.stackFrame.JGthread = this.runtime._pushThread(A.stack, A.target, {
          stackClick: false,
        });
        e.stackFrame.JGthread.scriptData = i;
        e.stackFrame.JGthread.target = t;
        e.stackFrame.JGthread.tryCompile();
      }
      e.stackFrame.JGindex = e.stackFrame.JGindex + 1;
    }
    if (
      e.stackFrame.JGthread &&
      this.runtime.isActiveThread(e.stackFrame.JGthread)
    ) {
      e.yield();
    } else {
      if (e.stackFrame.JGthread.report !== undefined) {
        e.stackFrame.JGreport = e.stackFrame.JGthread.report;
        e.stackFrame.JGindex = o.length + 1;
      }
      e.stackFrame.JGthread = "";
    }
    if (e.stackFrame.JGindex < o.length) {
      e.yield();
    }
    return e.stackFrame.JGreport || "";
  }
};
