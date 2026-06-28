const n = require("./1.js");
const i = require("./3.js");
const r = require("./71.js");
const o = require("./2.js");
const s = require("./293.js");
const a = `
<block type="control_repeatForSeconds">
    <value name="TIMES">
        <shadow type="math_number">
            <field name="NUM">1</field>
        </shadow>
    </value>
</block>
<block type="control_inline_stack_output">
    <value name="SUBSTACK">
        <block type="procedures_return">
            <value name="return">
            \t<shadow type="text">
            \t\t<field name="TEXT">1</field>
            \t</shadow>
            </value>
        </block>
    </value>
</block>
<block type="control_waittick"/>
%block3>
<sep gap="36"/>
%block2>
%block4>
%block5>
<sep gap="36"/>
<block type="control_get_counter"/>
<block type="control_incr_counter"/>
<block type="control_decr_counter"/>
<block type="control_set_counter">
    <value name="VALUE">
        <shadow type="math_whole_number">
            <field name="NUM">10</field>
        </shadow>
    </value>
</block>
<block type="control_clear_counter"/>
<sep gap="36"/>
<block type="control_if">
    <value name="CONDITION">
        <shadow type="checkbox" />
    </value>
</block>
<block type="control_if_else">
    <value name="CONDITION">
        <shadow type="checkbox" />
    </value>
</block>
%block0>
%block1>
`;
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.runtime.registerCompiledExtensionBlocks(
      "pmControlsExpansion",
      this.getCompileInfo(),
    );
  }
  orderCategoryBlocks(A) {
    let e = a;
    let t = 0;
    for (const n of A) {
      e = e.replace(`%block${t}>`, n);
      t++;
    }
    return [e];
  }
  getInfo() {
    return {
      id: "pmControlsExpansion",
      name: "Controls Expansion",
      color1: "#FFAB19",
      color2: "#EC9C13",
      color3: "#CF8B17",
      isDynamic: true,
      orderBlocks: this.orderCategoryBlocks,
      blocks: [
        {
          opcode: "ifElseIf",
          text: ["if [CONDITION1] then", "else if [CONDITION2] then"],
          branchCount: 2,
          blockType: n.CONDITIONAL,
          arguments: {
            CONDITION1: {
              type: i.BOOLEAN,
            },
            CONDITION2: {
              type: i.BOOLEAN,
            },
          },
        },
        {
          opcode: "ifElseIfElse",
          text: ["if [CONDITION1] then", "else if [CONDITION2] then", "else"],
          branchCount: 3,
          blockType: n.CONDITIONAL,
          arguments: {
            CONDITION1: {
              type: i.BOOLEAN,
            },
            CONDITION2: {
              type: i.BOOLEAN,
            },
          },
        },
        {
          opcode: "asNewBroadcast",
          text: ["new thread", "[ICON]"],
          branchCount: 1,
          blockType: n.CONDITIONAL,
          alignments: [null, null, r.RIGHT],
          arguments: {
            ICON: {
              type: i.IMAGE,
              dataURI: s,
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
              type: i.IMAGE,
              dataURI: `static/blocks-media/repeat.svg`,
            },
          },
        },
        {
          opcode: "asNewBroadcastArgs",
          text: ["new thread with data [DATA]", "[ICON]"],
          branchCount: 1,
          blockType: n.CONDITIONAL,
          alignments: [null, null, r.RIGHT],
          arguments: {
            DATA: {
              type: i.STRING,
              defaultValue: "abc",
              exemptFromNormalization: true,
            },
            ICON: {
              type: i.IMAGE,
              dataURI: s,
            },
          },
        },
        {
          opcode: "asNewBroadcastArgBlock",
          text: "thread data",
          blockType: n.REPORTER,
          allowDropAnywhere: true,
          disableMonitor: true,
        },
      ],
    };
  }
  getCompileInfo() {
    return {
      ir: {
        ifElseIf: (A, e) => ({
          kind: "stack",
          condition1: A.descendInputOfBlock(e, "CONDITION1"),
          condition2: A.descendInputOfBlock(e, "CONDITION2"),
          whenTrue1: A.descendSubstack(e, "SUBSTACK"),
          whenTrue2: A.descendSubstack(e, "SUBSTACK2"),
        }),
        ifElseIfElse: (A, e) => ({
          kind: "stack",
          condition1: A.descendInputOfBlock(e, "CONDITION1"),
          condition2: A.descendInputOfBlock(e, "CONDITION2"),
          whenTrue1: A.descendSubstack(e, "SUBSTACK"),
          whenTrue2: A.descendSubstack(e, "SUBSTACK2"),
          whenTrue3: A.descendSubstack(e, "SUBSTACK3"),
        }),
        restartFromTheTop: () => ({
          kind: "stack",
        }),
      },
      js: {
        ifElseIf: (A, e, t) => {
          e.source += `if (${e.descendInput(A.condition1).asBoolean()}) {
`;
          e.descendStack(A.whenTrue1, new t.Frame(false));
          e.source += `} else if (${e.descendInput(A.condition2).asBoolean()}) {
`;
          e.descendStack(A.whenTrue2, new t.Frame(false));
          e.source += "}\n";
        },
        ifElseIfElse: (A, e, t) => {
          e.source += `if (${e.descendInput(A.condition1).asBoolean()}) {
`;
          e.descendStack(A.whenTrue1, new t.Frame(false));
          e.source += `} else if (${e.descendInput(A.condition2).asBoolean()}) {
`;
          e.descendStack(A.whenTrue2, new t.Frame(false));
          e.source += "} else {\n";
          e.descendStack(A.whenTrue3, new t.Frame(false));
          e.source += "}\n";
        },
        restartFromTheTop: (A, e) => {
          e.source += "runtime._restartThread(thread);";
          e.source += "return;";
        },
      },
    };
  }
  ifElseIf(A, e) {
    const t = o.toBoolean(A.CONDITION1);
    const n = o.toBoolean(A.CONDITION2);
    if (t) {
      e.startBranch(1, false);
    } else if (n) {
      e.startBranch(2, false);
    }
  }
  ifElseIfElse(A, e) {
    const t = o.toBoolean(A.CONDITION1);
    const n = o.toBoolean(A.CONDITION2);
    if (t) {
      e.startBranch(1, false);
    } else if (n) {
      e.startBranch(2, false);
    } else {
      e.startBranch(3, false);
    }
  }
  restartFromTheTop() {}
  asNewBroadcast(A, e) {
    if (e.thread.target.blocks.getBranch(e.thread.peekStack(), 0)) {
      e.sequencer.runtime._pushThread(
        e.thread.target.blocks.getBranch(e.thread.peekStack(), 0),
        e.target,
        {},
      );
    }
  }
  asNewBroadcastArgs(A, e) {
    const t = A.DATA;
    if (e.thread.target.blocks.getBranch(e.thread.peekStack(), 0)) {
      e.sequencer.runtime._pushThread(
        e.thread.target.blocks.getBranch(e.thread.peekStack(), 0),
        e.target,
        {},
      ).__controlx_asNewBroadcastArgs_data = t;
    }
  }
  asNewBroadcastArgBlock(A, e) {
    return e.thread.__controlx_asNewBroadcastArgs_data;
  }
};
