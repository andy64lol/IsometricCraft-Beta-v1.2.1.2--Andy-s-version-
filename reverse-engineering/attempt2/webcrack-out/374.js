const n = require("./1.js");
const i = require("./10.js");
const r = require("./3.js");
const o = require("./71.js");
const s = require("./2.js");
const a = require("./6.js");
const B = require("./375.js");
const c = require("./104.js").noopSwitch;
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.runtime.registerCompiledExtensionBlocks(
      "jgDev",
      this.getCompileInfo(),
    );
  }
  getInfo() {
    return {
      id: "jgDev",
      name: "Test Extension",
      color1: "#4275f5",
      color2: "#425df5",
      blocks: [
        {
          opcode: "stopSound",
          text: "stop sound [ID]",
          blockType: n.COMMAND,
          arguments: {
            ID: {
              type: r.STRING,
              defaultValue: "id",
            },
          },
        },
        {
          opcode: "starttimeSound",
          text: "start sound [ID] at seconds [SEX]",
          blockType: n.COMMAND,
          arguments: {
            ID: {
              type: r.SOUND,
              defaultValue: "name or index",
            },
            SEX: {
              type: r.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "transitionSound",
          text: "set sound [ID] volume transition to seconds [SEX]",
          blockType: n.COMMAND,
          arguments: {
            ID: {
              type: r.SOUND,
              defaultValue: "sound to set fade out effect on",
            },
            SEX: {
              type: r.NUMBER,
              defaultValue: 1,
            },
          },
        },
        {
          opcode: "logArgs1",
          text: "costume input [INPUT] sound input [INPUT2]",
          blockType: n.REPORTER,
          arguments: {
            INPUT: {
              type: r.COSTUME,
            },
            INPUT2: {
              type: r.SOUND,
            },
          },
        },
        {
          opcode: "logArgs2",
          text: "variable input [INPUT] list input [INPUT2]",
          blockType: n.REPORTER,
          arguments: {
            INPUT: {
              type: r.VARIABLE,
            },
            INPUT2: {
              type: r.LIST,
            },
          },
        },
        {
          opcode: "logArgs3",
          text: "broadcast input [INPUT]",
          blockType: n.REPORTER,
          arguments: {
            INPUT: {
              type: r.BROADCAST,
            },
          },
        },
        {
          opcode: "logArgs4",
          text: "color input [INPUT]",
          blockType: n.REPORTER,
          arguments: {
            INPUT: {
              type: r.COLOR,
            },
          },
        },
        {
          opcode: "setEffectName",
          text: "set [EFFECT] to [VALUE]",
          blockType: n.COMMAND,
          arguments: {
            EFFECT: {
              type: r.STRING,
              defaultValue: "color",
            },
            VALUE: {
              type: r.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "setBlurEffect",
          text: "set blur [PX]px",
          blockType: n.COMMAND,
          arguments: {
            PX: {
              type: r.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "restartFromTheTop",
          text: "restart from the top [ICON]",
          blockType: n.COMMAND,
          isTerminal: true,
          arguments: {
            ICON: {
              type: r.IMAGE,
              dataURI: "static/blocks-media/repeat.svg",
            },
          },
        },
        {
          opcode: "doodooBlockLolol",
          text: "ignore blocks inside [INPUT]",
          branchCount: 1,
          blockType: n.CONDITIONAL,
          arguments: {
            INPUT: {
              type: r.BOOLEAN,
            },
          },
        },
        {
          opcode: "ifFalse",
          text: "if [INPUT] is false",
          branchCount: 1,
          blockType: n.CONDITIONAL,
          arguments: {
            INPUT: {
              type: r.BOOLEAN,
            },
          },
        },
        {
          opcode: "multiplyTest",
          text: "multiply [VAR] by [MULT] then",
          branchCount: 1,
          blockType: n.CONDITIONAL,
          arguments: {
            VAR: {
              type: r.STRING,
              menu: "variable",
            },
            MULT: {
              type: r.NUMBER,
              defaultValue: 4,
            },
          },
        },
        {
          opcode: "compiledIfNot",
          text: "if not [CONDITION] then (compiled)",
          branchCount: 1,
          blockType: n.CONDITIONAL,
          arguments: {
            CONDITION: {
              type: r.BOOLEAN,
            },
          },
        },
        {
          opcode: "compiledReturn",
          text: "return [RETURN]",
          blockType: n.COMMAND,
          isTerminal: true,
          arguments: {
            RETURN: {
              type: r.STRING,
              defaultValue: "1",
            },
          },
        },
        {
          opcode: "compiledOutput",
          text: "compiled code",
          blockType: n.REPORTER,
          disableMonitor: true,
        },
        {
          opcode: "branchNewThread",
          text: "new thread",
          branchCount: 1,
          blockType: n.CONDITIONAL,
        },
        {
          opcode: "whatthescallop",
          text: "bruh [numtypeableDropdown] [typeableDropdown] overriden: [overridennumtypeableDropdown] [overridentypeableDropdown]",
          arguments: {
            numtypeableDropdown: {
              menu: "numericTypeableTest",
            },
            typeableDropdown: {
              menu: "typeableTest",
            },
            overridennumtypeableDropdown: {
              menu: "numericTypeableTest",
              defaultValue: 5,
            },
            overridentypeableDropdown: {
              menu: "typeableTest",
              defaultValue: "your mom",
            },
          },
          blockType: n.REPORTER,
        },
        {
          opcode: "booleanMonitor",
          text: "boolean monitor",
          blockType: n.BOOLEAN,
        },
        {
          opcode: "ifFalseReturned",
          text: "if [INPUT] is false (return)",
          branchCount: 1,
          blockType: n.CONDITIONAL,
          arguments: {
            INPUT: {
              type: r.BOOLEAN,
            },
          },
        },
        {
          opcode: "turbrowaorploop",
          blockType: n.LOOP,
          text: "my repeat [TIMES]",
          arguments: {
            TIMES: {
              type: r.NUMBER,
              defaultValue: 10,
            },
          },
        },
        {
          opcode: "alignmentTestate",
          blockType: n.CONDITIONAL,
          text: ["this block tests alignments", "left", "middle", "right"],
          alignments: [null, null, o.LEFT, null, o.CENTER, null, o.RIGHT],
          branchCount: 3,
        },
        {
          opcode: "squareReporter",
          text: "square boy",
          blockType: n.REPORTER,
          blockShape: i.SQUARE,
        },
        {
          opcode: "branchIndicatorTest",
          text: "this has a custom branchIndicator",
          branchCount: 1,
          blockType: n.CONDITIONAL,
          branchIndicator: B,
        },
        {
          opcode: "givesAnError",
          text: "throw an error",
          blockType: n.COMMAND,
        },
        {
          opcode: "hiddenBoolean",
          text: "im actually a boolean output",
          blockType: n.REPORTER,
          forceOutputType: "Boolean",
          disableMonitor: true,
        },
        {
          opcode: "varvarvavvarvarvar",
          text: "varibles!?!?!??!?!?!?!?!!!?!?! [variable]",
          arguments: {
            variable: {
              menu: "variableInternal",
            },
          },
          blockType: n.REPORTER,
        },
        {
          opcode: "varvarvavvarvar",
          text: "varibles!?!?!??!?!?!?!?!!!?!?! but fixed [variable]",
          arguments: {
            variable: {
              menu: "variableButDefaulted",
            },
          },
          blockType: n.REPORTER,
        },
        {
          opcode: "green",
          text: "im literally just green",
          blockType: n.REPORTER,
          color1: "#00ff00",
          color2: "#000000",
          color3: "#000000",
          disableMonitor: true,
        },
        {
          opcode: "duplicato",
          text: "duplicato",
          blockType: n.REPORTER,
          canDragDuplicate: true,
          disableMonitor: true,
          hideFromPalette: true,
        },
        {
          opcode: "theheheuoihew9h9",
          blockType: n.COMMAND,
          text: "This block will appear in the penguinmod wiki [SEP] [DUPLIC]",
          arguments: {
            SEP: {
              type: r.SEPERATOR,
            },
            DUPLIC: {
              type: r.STRING,
              fillIn: "duplicato",
            },
          },
        },
        {
          opcode: "variable",
          blockType: n.REPORTER,
          text: "[var]",
          arguments: {
            var: {
              menu: "variableInternal",
            },
          },
          canDragDuplicate: true,
          disableMonitor: true,
          hideFromPalette: true,
        },
        {
          opcode: "theheheuoihew9h9666",
          blockType: n.COMMAND,
          text: "This block will appear in the penguinmod wiki [SEP] [DUPLIC]",
          arguments: {
            SEP: {
              type: r.SEPERATOR,
            },
            DUPLIC: {
              type: r.STRING,
              fillIn: "variable",
            },
          },
        },
        {
          opcode: "docsScreenshotBlock",
          text: "text",
          blockType: n.REPORTER,
          blockShape: i.TICKET,
          color1: "#0088FF",
          disableMonitor: true,
        },
        {
          opcode: "costumeTypeTest",
          blockType: n.REPORTER,
          text: "test custom type updating/rendering (new instance)",
        },
        {
          opcode: "costumeTypeTestSame",
          blockType: n.REPORTER,
          text: "test custom type updating/rendering (same instance)",
        },
        {
          opcode: "spriteDefaultType",
          blockType: n.REPORTER,
          text: "get this target",
        },
        {
          opcode: "spriteDefaultTypeOther",
          blockType: n.REPORTER,
          text: "get stage target",
        },
        {
          opcode: "costumeDefaultType",
          blockType: n.REPORTER,
          text: "get current costume",
        },
        {
          opcode: "soundDefaultType",
          blockType: n.REPORTER,
          text: "get first sound",
        },
        {
          opcode: "epicLabelTest",
          text: "look at my cool label",
          blockType: n.REPORTER,
          disableMonitor: false,
          label: "Wow this is a nice label",
        },
        {
          opcode: "epicLabelTest2",
          text: "i have a COOLER label, with my [TYPE]",
          blockType: n.REPORTER,
          disableMonitor: false,
          labelFn: "epicLabelTest2Label",
          arguments: {
            TYPE: {
              type: r.STRING,
              menu: "epicLabelTestMenu",
            },
          },
        },
        {
          blockType: n.LABEL,
          text: "Native CUSTOM_SHAPES",
        },
        {
          opcode: "customShapeOCTAGONAL",
          text: "custom shape OCTAGONAL [TEST]",
          forceOutputType: i.OCTAGONAL,
          blockShape: i.OCTAGONAL,
          blockType: n.REPORTER,
          arguments: {
            TEST: {
              type: r.STRING,
            },
          },
        },
        {
          opcode: "customShapeBUMPED",
          text: "custom shape BUMPED [TEST]",
          forceOutputType: i.BUMPED,
          blockShape: i.BUMPED,
          blockType: n.REPORTER,
          arguments: {
            TEST: {
              type: r.STRING,
            },
          },
        },
        {
          opcode: "customShapeINDENTED",
          text: "custom shape INDENTED [TEST]",
          forceOutputType: i.INDENTED,
          blockShape: i.INDENTED,
          blockType: n.REPORTER,
          arguments: {
            TEST: {
              type: r.STRING,
            },
          },
        },
        {
          opcode: "customShapeSCRAPPED",
          text: "custom shape SCRAPPED [TEST]",
          forceOutputType: i.SCRAPPED,
          blockShape: i.SCRAPPED,
          blockType: n.REPORTER,
          arguments: {
            TEST: {
              type: r.STRING,
            },
          },
        },
        {
          opcode: "customShapeARROW",
          text: "custom shape ARROW [TEST]",
          forceOutputType: i.ARROW,
          blockShape: i.ARROW,
          blockType: n.REPORTER,
          arguments: {
            TEST: {
              type: r.STRING,
            },
          },
        },
        {
          opcode: "customShapeTICKET",
          text: "custom shape TICKET [TEST]",
          forceOutputType: i.TICKET,
          blockShape: i.TICKET,
          blockType: n.REPORTER,
          arguments: {
            TEST: {
              type: r.STRING,
            },
          },
        },
        {
          opcode: "customShapeInputOCTAGONAL",
          arguments: {
            TEST: {
              shape: i.OCTAGONAL,
              check: i.OCTAGONAL,
            },
          },
          text: "custom shape [TEST]",
          blockType: n.REPORTER,
        },
        {
          opcode: "customShapeInputBUMPED",
          arguments: {
            TEST: {
              shape: i.BUMPED,
              check: i.BUMPED,
            },
          },
          text: "custom shape [TEST]",
          blockType: n.REPORTER,
        },
        {
          opcode: "customShapeInputINDENTED",
          arguments: {
            TEST: {
              shape: i.INDENTED,
              check: i.INDENTED,
            },
          },
          text: "custom shape [TEST]",
          blockType: n.REPORTER,
        },
        {
          opcode: "customShapeInputSCRAPPED",
          arguments: {
            TEST: {
              shape: i.SCRAPPED,
              check: i.SCRAPPED,
            },
          },
          text: "custom shape [TEST]",
          blockType: n.REPORTER,
        },
        {
          opcode: "customShapeInputARROW",
          arguments: {
            TEST: {
              shape: i.ARROW,
              check: i.ARROW,
            },
          },
          text: "custom shape [TEST]",
          blockType: n.REPORTER,
        },
        {
          opcode: "customShapeInputTICKET",
          arguments: {
            TEST: {
              shape: i.TICKET,
              check: i.TICKET,
            },
          },
          text: "custom shape [TEST]",
          blockType: n.REPORTER,
        },
        {
          blockType: n.LABEL,
          text: "switching test cases",
        },
        {
          opcode: "switches_noparams",
          text: "Switches test case 1",
          func: "noop",
          blockType: n.COMMAND,
          switches: [c, "switches_noparams2"],
        },
        {
          opcode: "switches_noparams2",
          text: "Switches test case 2",
          func: "noop",
          blockType: n.COMMAND,
          switches: ["switches_noparams", c],
        },
        {
          opcode: "switches_params",
          text: "Has params [p1] [p2]",
          func: "noop",
          arguments: {
            p1: {
              type: r.STRING,
              defaultValue: "hello",
            },
            p2: {
              type: r.STRING,
              defaultValue: "world",
            },
          },
          switches: [c, "switches_params2"],
        },
        {
          opcode: "switches_params2",
          text: "Has params2 [p1] [p2]",
          func: "noop",
          arguments: {
            p1: {
              type: r.STRING,
              defaultValue: "hi",
            },
            p2: {
              type: r.STRING,
              defaultValue: "earth",
            },
          },
          switches: ["switches_params", c],
        },
        {
          opcode: "switches_createparams",
          text: "Create params",
          func: "noop",
          blockType: n.COMMAND,
          switches: ["switches_deleteparams", c],
        },
        {
          opcode: "switches_deleteparams",
          text: "Delete params [p1] [p2]",
          func: "noop",
          arguments: {
            p1: {
              type: r.STRING,
              defaultValue: "hello",
            },
            p2: {
              type: r.NUMBER,
              defaultValue: "3",
            },
          },
          switches: [c, "switches_createparams"],
        },
        {
          opcode: "switches_renameparams",
          text: "Rename params [p1] [p2]",
          func: "noop",
          arguments: {
            p1: {
              type: r.STRING,
              defaultValue: "hello",
            },
            p2: {
              type: r.NUMBER,
              defaultValue: "3",
            },
          },
          switches: [
            c,
            {
              opcode: "switches_renameparams2",
              remapArguments: {
                p1: "p3",
                p2: "p1",
              },
            },
          ],
        },
        {
          opcode: "switches_renameparams2",
          text: "Rename params2 [p3] [p1]",
          func: "noop",
          arguments: {
            p3: {
              type: r.STRING,
              defaultValue: "hi",
            },
            p1: {
              type: r.NUMBER,
              defaultValue: "5",
            },
          },
          switches: [
            c,
            {
              opcode: "switches_renameparams",
              remapArguments: {
                p3: "p1",
                p1: "p2",
              },
            },
          ],
        },
        {
          opcode: "switches_shadow1",
          text: "Switch shadow type [p1]",
          func: "noop",
          arguments: {
            p1: {
              type: r.STRING,
              defaultValue: "3",
            },
          },
          switches: [c, "switches_shadow2"],
        },
        {
          opcode: "switches_shadow2",
          text: "Switch shadow type2 [p1]",
          func: "noop",
          arguments: {
            p1: {
              type: r.NUMBER,
              defaultValue: "1",
            },
          },
          switches: ["switches_shadow1", c],
        },
        {
          opcode: "switches_menu1",
          text: "Switch menus [p1]",
          func: "noop",
          arguments: {
            p1: {
              type: r.STRING,
              menu: "switch_menu1",
            },
          },
          switches: [
            c,
            {
              opcode: "switches_menu2",
              remapMenus: {
                p1: {
                  3: "1",
                  2: "1",
                  1: "0",
                  0: "0",
                },
              },
            },
          ],
        },
        {
          opcode: "switches_menu2",
          text: "Switch menus2 [p1]",
          func: "noop",
          arguments: {
            p1: {
              type: r.STRING,
              menu: "switch_menu2",
            },
          },
          switches: [
            {
              opcode: "switches_menu1",
              remapMenus: {
                p1: {
                  1: "2",
                  0: "1",
                },
              },
            },
            c,
          ],
        },
        {
          opcode: "switches_broken",
          text: "intentionally broken switch",
          func: "noop",
          arguments: {
            p1: {
              type: r.STRING,
              menu: "switch_menu2",
            },
          },
          switches: [
            {},
            ["a"],
            new Map(),
            17,
            -18,
            "switches_donotdefinemeangryfaceemoji",
          ],
        },
      ],
      menus: {
        variableInternal: {
          variableType: "scalar",
          defaultName: "my variable",
        },
        variableButDefaulted: {
          acceptReporters: true,
          variableType: "broadcast_msg",
          defaultName: "message1",
        },
        variable: "getVariablesMenu",
        numericTypeableTest: {
          items: ["item1", "item2", "item3"],
          isTypeable: true,
          isNumeric: true,
        },
        typeableTest: {
          items: ["item1", "item2", "item3"],
          isTypeable: true,
          isNumeric: false,
        },
        epicLabelTestMenu: {
          items: [
            {
              text: "BLOCK!!!",
              value: "block",
            },
            {
              text: "Label Function ;D",
              value: "function",
            },
          ],
        },
        switch_menu1: {
          items: [
            "aaaa!",
            "oh no",
            "why do i need this many",
            "an extra one IG.",
          ].map((A, e) => ({
            text: A,
            value: e.toString(),
          })),
        },
        switch_menu2: {
          items: ["ok", "I only need a couple here."].map((A, e) => ({
            text: A,
            value: e.toString(),
          })),
        },
      },
    };
  }
  spriteDefaultType(A, e) {
    return e.target;
  }
  spriteDefaultTypeOther(A, e) {
    return this.runtime.getTargetForStage();
  }
  costumeDefaultType(A, e) {
    return e.target.getCostumeType(e.target.currentCostume);
  }
  soundDefaultType(A, e) {
    return e.target.getSoundType(0);
  }
  costumeTypeTest() {
    return {
      _monitorUpToDate: false,
      costumId: "thing",
      num: Math.sin(Date.now() / 1000),
      toReporterContent() {
        const A = document.createElement("span");
        A.style.color = "#F00";
        A.textContent = this.num;
        return A;
      },
      toMonitorContent() {
        this._monitorUpToDate = true;
        const A = document.createElement("span");
        A.style.color = "#0F0";
        A.textContent = this.num;
        return A;
      },
      toListItem() {
        this._monitorUpToDate = true;
        const A = document.createElement("span");
        A.style.color = "#00F";
        A.textContent = this.num;
        return A;
      },
      toListEditor() {
        return `[num ${this.num}]`;
      },
      fromListEditor(A) {
        this.num = Number(A.slice(5, -1));
        return this;
      },
    };
  }
  costumeTypeTestSame() {
    this.custom ||= this.costumeTypeTest();
    this.custom.num = Math.sin(Date.now() / 1000);
    this.custom._monitorUpToDate = false;
    return this.custom;
  }
  getCompileInfo() {
    return {
      ir: {
        compiledIfNot: (A, e) => ({
          kind: "stack",
          condition: A.descendInputOfBlock(e, "CONDITION"),
          whenTrue: A.descendSubstack(e, "SUBSTACK"),
          whenFalse: [],
        }),
        compiledReturn: (A, e) => ({
          kind: "stack",
          return: A.descendInputOfBlock(e, "RETURN"),
        }),
        restartFromTheTop: () => ({
          kind: "stack",
        }),
        compiledOutput: () => ({
          kind: "input",
        }),
      },
      js: {
        compiledIfNot: (A, e, t) => {
          e.source += `if (!(${e.descendInput(A.condition).asBoolean()})) {
`;
          e.descendStack(A.whenTrue, new t.Frame(false));
          if (A.whenFalse.length) {
            e.source += "} else {\n";
            e.descendStack(A.whenFalse, new t.Frame(false));
          }
          e.source += "}\n";
        },
        compiledReturn: (A, e) => {
          e.source += `return ${e.descendInput(A.return).asString()};`;
        },
        restartFromTheTop: (A, e) => {
          e.source += "runtime._restartThread(thread);";
          e.source += "return;";
        },
        compiledOutput: (A, e, t) => {
          const n = s.toString(e.source);
          return new t.TypedInput(JSON.stringify(n), t.TYPE_STRING);
        },
      },
    };
  }
  varvarvavvarvarvar(A) {
    return JSON.stringify(A);
  }
  varvarvavvarvar(A) {
    return JSON.stringify(A);
  }
  getVariablesMenu() {
    const A = vm.editingTarget;
    const e = [
      {
        text: "",
        value: "",
      },
    ];
    if (!A) {
      return e;
    }
    if (!A.variables) {
      return e;
    }
    const t = Object.getOwnPropertyNames(A.variables).map((e) => {
      const t = A.variables[e];
      return {
        text: t.name,
        value: t.name,
      };
    });
    if (t.length > 0) {
      return t;
    } else {
      return e;
    }
  }
  branchIndicatorTest() {}
  epicLabelTest() {
    return "get out !!! 🗣";
  }
  epicLabelTest2() {
    return "hmm quite peculiar";
  }
  epicLabelTest2Label(A) {
    if (A.TYPE === "block") {
      return "Your block is BORING!!!!!";
    } else {
      return "Yes, this function is very cool";
    }
  }
  _getSoundIndex(A, e) {
    const t = e.target.sprite.sounds.length;
    if (t === 0) {
      return -1;
    }
    const n = this._getSoundIndexByName(A, e);
    if (n !== -1) {
      return n;
    }
    const i = parseInt(A, 10);
    if (isNaN(i)) {
      return -1;
    } else {
      return a.wrapClamp(i - 1, 0, t - 1);
    }
  }
  _getSoundIndexByName(A, e) {
    const t = e.target.sprite.sounds;
    for (let e = 0; e < t.length; e++) {
      if (t[e].name === A) {
        return e;
      }
    }
    return -1;
  }
  branchNewThread(A, e) {
    if (e.thread.target.blocks.getBranch(e.thread.peekStack(), 0)) {
      e.sequencer.runtime._pushThread(
        e.thread.target.blocks.getBranch(e.thread.peekStack(), 0),
        e.target,
        {},
      );
    }
  }
  booleanMonitor() {
    return Math.round(Math.random()) == 1;
  }
  stopSound(A, e) {
    const t = e.target;
    const n = t.sprite;
    if (!n) {
      return;
    }
    const i = n.soundBank;
    if (!i) {
      return;
    }
    const r = s.toString(A.ID);
    i.stop(t, r);
  }
  starttimeSound(A, e) {
    const t = s.toString(A.ID);
    const n = this._getSoundIndex(t, e);
    if (n < 0) {
      return;
    }
    const i = e.target;
    const r = i.sprite;
    if (!r) {
      return;
    }
    if (!r.sounds) {
      return;
    }
    const o = r.sounds[n].soundId;
    const a = r.soundBank;
    if (a) {
      a.playSound(i, o, s.toNumber(A.SEX));
    }
  }
  transitionSound(A, e) {
    const t = s.toString(A.ID);
    const n = this._getSoundIndex(t, e);
    if (n < 0) {
      return;
    }
    const i = e.target.sprite;
    if (!i) {
      return;
    }
    if (!i.sounds) {
      return;
    }
    const r = i.sounds[n].soundId;
    const o = i.soundBank;
    if (o) {
      o.soundPlayers[r].stopFadeDecay = s.toNumber(A.SEX);
    }
  }
  green() {
    return "g";
  }
  logArgs1(A) {
    console.log(A);
    return JSON.stringify(A);
  }
  logArgs2(A) {
    console.log(A);
    return JSON.stringify(A);
  }
  logArgs3(A) {
    console.log(A);
    return JSON.stringify(A);
  }
  logArgs4(A) {
    console.log(A);
    return JSON.stringify(A);
  }
  setEffectName(A, e) {
    const t = s.toNumber(A.VALUE);
    e.target.setEffect(A.EFFECT, t);
  }
  setBlurEffect(A, e) {
    const t = s.toNumber(A.PX);
    e.target.setEffect("blur", t);
  }
  doodooBlockLolol(A, e) {
    if (A.INPUT !== true) {
      console.log(A, e);
      e.startBranch(1, false);
      console.log(e.target.getCurrentCostume());
    }
  }
  ifFalse(A, e) {
    console.log(A, e);
    if (!A.INPUT) {
      e.startBranch(1, false);
    }
  }
  ifFalseReturned(A) {
    if (!A.INPUT) {
      return 1;
    }
  }
  turbrowaorploop(A, e) {
    let t = A.TIMES;
    const n = Math.round(s.toNumber(t));
    if (e.stackFrame.loopCounter === undefined) {
      e.stackFrame.loopCounter = n;
    }
    e.stackFrame.loopCounter--;
    if (e.stackFrame.loopCounter >= 0) {
      return true;
    }
  }
  compiledIfNot(A, e) {
    if (!s.toBoolean(A.CONDITION)) {
      e.startBranch(1, false);
    }
  }
  compiledReturn() {
    return "noop";
  }
  restartFromTheTop() {
    return "noop";
  }
  compiledOutput() {
    return "<unavailable without compiler>";
  }
  hiddenBoolean() {
    return true;
  }
  multiplyTest(A, e) {
    const t = e.target;
    Object.getOwnPropertyNames(t.variables).forEach((e) => {
      const n = t.variables[e];
      if (n.name === s.toString(A.VAR)) {
        console.log(n);
        if (typeof n.value != "number") {
          n.value = 0;
        }
        n.value *= s.toNumber(A.MULT);
      }
    });
  }
  whatthescallop(A) {
    return JSON.stringify(A);
  }
  squareReporter() {
    return 0;
  }
  alignmentTestate() {}
  givesAnError() {
    throw new Error("woah an error");
  }
  noop() {}
  duplicato() {
    return 0;
  }
  variable(A) {
    return A.var;
  }
  theheheuoihew9h9(A) {
    console.log(A);
  }
  theheheuoihew9h9666(A) {
    console.log(A);
  }
  docsScreenshotBlock() {
    return 0;
  }
  customShapeOCTAGONAL() {
    return 0;
  }
  customShapeBUMPED() {
    return 0;
  }
  customShapeINDENTED() {
    return 0;
  }
  customShapeSCRAPPED() {
    return 0;
  }
  customShapeARROW() {
    return 0;
  }
  customShapeTICKET() {
    return 0;
  }
  customShapeInputOCTAGONAL() {
    return 0;
  }
  customShapeInputBUMPED() {
    return 0;
  }
  customShapeInputINDENTED() {
    return 0;
  }
  customShapeInputSCRAPPED() {
    return 0;
  }
  customShapeInputARROW() {
    return 0;
  }
  customShapeInputTICKET() {
    return 0;
  }
};
