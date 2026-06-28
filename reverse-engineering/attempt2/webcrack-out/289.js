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
const s = require("./3.js");
const a = require("./115.js");
const B = require("./2.js");
const c = require("./290.js");
const g = a(vm);
const E = [
  "apple",
  "banana",
  "pear",
  "orange",
  "mango",
  "strawberry",
  "pineapple",
  "grape",
  "kiwi",
];
function Q(A, e, t) {
  switch (t) {
    case 1:
      const t = {};
      for (let n = 0; n < A; n++) {
        let i = `${e} `;
        for (let e = 0; e < A; e++) {
          i += `[STRING${e + 1}]`;
        }
        t[`join${n + 1}`] = i;
      }
      return t;
  }
}
function u(A) {
  const e = [];
  const t = {};
  for (let n = 0; n < A; n++) {
    e.push(`[STRING${n + 1}]`);
    t[`STRING${n + 1}`] = {
      type: s.STRING,
      defaultValue: E[n] + (n === A - 1 ? "" : " "),
    };
  }
  const n = `join${A}`;
  return {
    opcode: n,
    text: g({
      id: n,
      default: `join ${e.join(" ")}`,
    }),
    blockType: o.REPORTER,
    hideFromPalette: true,
    disableMonitor: true,
    arguments: t,
  };
}
function l(A) {
  const e = [];
  for (let t = 3; t < A; t++) {
    e.push(u(t + 1));
  }
  return e.map((e, t) => {
    const n = [];
    for (let e = 3; e < A; e++) {
      if (e != t + 3) {
        n.push(`join${e + 1}`);
      } else {
        n.push({
          isNoop: true,
        });
      }
    }
    e.switchText = `join x${t + 4}`;
    e.switches = n;
    return e;
  });
}
function h(A) {
  if (!A) {
    return "";
  }
  let e = "";
  for (let A = 2; A < 9; A++) {
    e +=
      A === 2
        ? '<block type="operator_join">'
        : A === 3
          ? '<block type="operator_join3">'
          : `<block type="pmOperatorsExpansion_join${A}">`;
    for (let n = 1; n <= A; n++) {
      e += `<value name="STRING${n}">`;
      e += `<shadow type="text"><field name="TEXT">${(E[n - 1] ?? "...") + " "}</field></shadow>`;
      e += "</value>";
    }
    e += "</block>";
  }
  return e;
}
module.exports = class {
  constructor(A) {
    this.runtime = A;
    g.setup({
      "zh-cn": i({}, Q(9, "连接字符串", 1)),
      "zh-tw": i({}, Q(9, "字串組合", 1)),
    });
    this.runtime.registerCompiledExtensionBlocks(
      "pmOperatorsExpansion",
      this.getCompileInfo(),
    );
    this.showJoins = false;
    this.replacers = Object.create(null);
  }
  getInfo() {
    return {
      id: "pmOperatorsExpansion",
      name: "Operators Expansion",
      color1: "#59C059",
      color2: "#46B946",
      color3: "#389438",
      blocks: [
        {
          opcode: "shiftLeft",
          text: "[num1] << [num2]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            num1: {
              type: s.NUMBER,
              defaultValue: 1,
            },
            num2: {
              type: s.NUMBER,
              defaultValue: 5,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "shiftRight",
            "binnaryAnd",
            "binnaryOr",
            "binnaryXor",
            "binnaryNot",
          ],
          switchText: "lshift",
        },
        {
          opcode: "shiftRight",
          text: "[num1] >> [num2]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            num1: {
              type: s.NUMBER,
              defaultValue: 32,
            },
            num2: {
              type: s.NUMBER,
              defaultValue: 5,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "shiftLeft",
            "binnaryAnd",
            "binnaryOr",
            "binnaryXor",
            "binnaryNot",
          ],
          switchText: "rshift",
        },
        {
          opcode: "binnaryAnd",
          text: "[num1] & [num2]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            num1: {
              type: s.NUMBER,
              defaultValue: 32,
            },
            num2: {
              type: s.NUMBER,
              defaultValue: 5,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "shiftLeft",
            "shiftRight",
            "binnaryOr",
            "binnaryXor",
            "binnaryNot",
          ],
          switchText: "and",
        },
        {
          opcode: "binnaryOr",
          text: "[num1] | [num2]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            num1: {
              type: s.NUMBER,
              defaultValue: 7,
            },
            num2: {
              type: s.NUMBER,
              defaultValue: 8,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "shiftLeft",
            "shiftRight",
            "binnaryAnd",
            "binnaryXor",
            "binnaryNot",
          ],
          switchText: "or",
        },
        {
          opcode: "binnaryXor",
          text: "[num1] ^ [num2]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            num1: {
              type: s.NUMBER,
              defaultValue: 7,
            },
            num2: {
              type: s.NUMBER,
              defaultValue: 2,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "shiftLeft",
            "shiftRight",
            "binnaryAnd",
            "binnaryOr",
            "binnaryNot",
          ],
          switchText: "xor",
        },
        {
          opcode: "binnaryNot",
          text: "~ [num1]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            num1: {
              type: s.NUMBER,
              defaultValue: 2,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "shiftLeft",
            "shiftRight",
            "binnaryAnd",
            "binnaryOr",
            "binnaryXor",
          ],
          switchText: "not",
        },
        "---",
        {
          opcode: "orIfFalsey",
          text: "[ONE] or else [TWO]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          allowDropAnywhere: true,
          disableMonitor: true,
          arguments: {
            ONE: {
              type: s.STRING,
              defaultValue: "a",
            },
            TWO: {
              type: s.STRING,
              defaultValue: "b",
            },
          },
        },
        {
          opcode: "ifIsTruthy",
          text: "if [ONE] is true then [TWO]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          allowDropAnywhere: true,
          disableMonitor: true,
          arguments: {
            ONE: {
              type: s.BOOLEAN,
            },
            TWO: {
              type: s.STRING,
              defaultValue: "perfect!",
            },
          },
        },
        "---",
        {
          blockType: o.XML,
          xml: '\n            <block type="operator_nand">\n              <value name="OPERAND1">\n                <shadow type="checkbox" />\n              </value>\n              <value name="OPERAND2">\n                <shadow type="checkbox" />\n              </value>\n            </block>\n            <block type="operator_nor">\n              <value name="OPERAND1">\n                <shadow type="checkbox" />\n              </value>\n              <value name="OPERAND2">\n                <shadow type="checkbox" />\n              </value>\n            </block>\n            <block type="operator_xor">\n              <value name="OPERAND1">\n                <shadow type="checkbox" />\n              </value>\n              <value name="OPERAND2">\n                <shadow type="checkbox" />\n              </value>\n            </block>\n            <block type="operator_xnor">\n              <value name="OPERAND1">\n                <shadow type="checkbox" />\n              </value>\n              <value name="OPERAND2">\n                <shadow type="checkbox" />\n              </value>\n            </block>\n            <block type="operator_randomBoolean" />\n          ',
        },
        "---",
        {
          opcode: "isNumberMultipleOf",
          text: "is [NUM] multiple of [MULTIPLE]?",
          blockType: o.BOOLEAN,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            NUM: {
              type: s.NUMBER,
              defaultValue: 20,
            },
            MULTIPLE: {
              type: s.NUMBER,
              defaultValue: 10,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "isInteger",
            "isPrime",
            "isEven",
          ],
          switchText: "is multiple of?",
        },
        {
          opcode: "isInteger",
          text: "is [NUM] an integer?",
          blockType: o.BOOLEAN,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            NUM: {
              type: s.NUMBER,
              defaultValue: 0.5,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "isNumberMultipleOf",
            "isPrime",
            "isEven",
          ],
          switchText: "is integer?",
        },
        {
          opcode: "isPrime",
          text: "is [NUM] a prime number?",
          blockType: o.BOOLEAN,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            NUM: {
              type: s.NUMBER,
              defaultValue: 13,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "isNumberMultipleOf",
            "isInteger",
            "isEven",
          ],
          switchText: "is prime?",
        },
        {
          opcode: "isEven",
          text: "is [NUM] even?",
          blockType: o.BOOLEAN,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            NUM: {
              type: s.NUMBER,
              defaultValue: 4,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "isNumberMultipleOf",
            "isInteger",
            "isPrime",
          ],
          switchText: "is even?",
        },
        {
          opcode: "betweenNumbers",
          text: "is [NUM] between [MIN] and [MAX]?",
          blockType: o.BOOLEAN,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            NUM: {
              type: s.NUMBER,
              defaultValue: 5,
            },
            MIN: {
              type: s.NUMBER,
              defaultValue: 0,
            },
            MAX: {
              type: s.NUMBER,
              defaultValue: 10,
            },
          },
        },
        "---",
        {
          opcode: "evaluateMath",
          text: "answer to [EQUATION]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            EQUATION: {
              type: s.STRING,
              defaultValue: "5 * 2",
            },
          },
        },
        {
          opcode: "partOfRatio",
          text: "[PART] part of ratio [RATIO]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            PART: {
              type: s.STRING,
              menu: "part",
            },
            RATIO: {
              type: s.STRING,
              defaultValue: "1:2",
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "simplifyRatio",
          ],
          switchText: "part of ratio",
        },
        {
          opcode: "simplifyRatio",
          text: "simplify ratio [RATIO]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            RATIO: {
              type: s.STRING,
              defaultValue: "1:2",
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "partOfRatio",
          ],
          switchText: "simplify ratio",
        },
        {
          opcode: "pi",
          text: "π",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          switches: [
            {
              isNoop: true,
            },
            "euler",
            "infinity",
          ],
        },
        {
          opcode: "euler",
          text: "e",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          switches: [
            {
              isNoop: true,
            },
            "pi",
            "infinity",
          ],
        },
        {
          opcode: "infinity",
          text: "∞",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          switches: [
            {
              isNoop: true,
            },
            "pi",
            "euler",
          ],
        },
        {
          opcode: "truncateNumber",
          text: "truncate number [NUM]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            NUM: {
              type: s.NUMBER,
              defaultValue: 2.5,
            },
          },
        },
        {
          opcode: "atan2",
          text: "atan2 of x [X] y [Y]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          arguments: {
            X: {
              type: s.NUMBER,
              defaultValue: 45,
            },
            Y: {
              type: s.NUMBER,
              defaultValue: 90,
            },
          },
        },
        "---",
        {
          blockType: o.XML,
          xml: '\n            <block type="operator_countAppearTimes">\n              <value name="TEXT1">\n                <shadow type="text">\n                  <field name="TEXT">a</field>\n                </shadow>\n              </value>\n              <value name="TEXT2">\n                <shadow type="text">\n                  <field name="TEXT">abc abc abc</field>\n                </shadow>\n              </value>\n            </block>\n            <block type="operator_readLineInMultilineText">\n              <value name="LINE">\n                <shadow type="math_number">\n                  <field name="NUM">1</field>\n                </shadow>\n              </value>\n              <value name="TEXT">\n                <shadow type="text">\n                  <field name="TEXT">Text with multiple lines here</field>\n                </shadow>\n              </value>\n            </block>\n            <block type="operator_textIncludesLetterFrom">\n              <value name="TEXT1">\n                <shadow type="text">\n                  <field name="TEXT">abcdef</field>\n                </shadow>\n              </value>\n              <value name="TEXT2">\n                <shadow type="text">\n                  <field name="TEXT">fgh</field>\n                </shadow>\n              </value>\n            </block>\n          ',
        },
        {
          opcode: "reverseChars",
          text: "reverse [TEXT]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            TEXT: {
              type: s.STRING,
              defaultValue: "Hello!",
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "shuffleChars",
          ],
          switchText: "reverse text",
        },
        {
          opcode: "shuffleChars",
          text: "shuffle [TEXT]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            TEXT: {
              type: s.STRING,
              defaultValue: "Hello!",
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "reverseChars",
          ],
          switchText: "shuffle text",
        },
        {
          opcode: "textAfter",
          text: "text after [TEXT] in [BASE]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            TEXT: {
              type: s.STRING,
              defaultValue: "Hello",
            },
            BASE: {
              type: s.STRING,
              defaultValue: "Hello world!",
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "textBefore",
          ],
          switchText: "text after",
        },
        {
          opcode: "textBefore",
          text: "text before [TEXT] in [BASE]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            TEXT: {
              type: s.STRING,
              defaultValue: "world",
            },
            BASE: {
              type: s.STRING,
              defaultValue: "Hello world!",
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "textAfter",
          ],
          switchText: "text before",
        },
        "---",
        {
          opcode: "exactlyEqual",
          text: "[ONE] exactly equals [TWO]?",
          blockType: o.BOOLEAN,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            ONE: {
              type: s.STRING,
              defaultValue: "a",
            },
            TWO: {
              type: s.STRING,
              defaultValue: "b",
            },
          },
        },
        {
          blockType: o.XML,
          xml: '\n            <block type="operator_character_to_code">\n              <value name="ONE">\n                <shadow type="text">\n                  <field name="TEXT">a</field>\n                </shadow>\n              </value>\n            </block>\n            <block type="operator_code_to_character">\n              <value name="ONE">\n                <shadow type="text">\n                  <field name="TEXT">97</field>\n                </shadow>\n              </value>\n            </block>\n          ',
        },
        "---",
        {
          opcode: "setReplacer",
          text: "set replacer [REPLACER] to [TEXT]",
          blockType: o.COMMAND,
          extensions: ["colours_operators"],
          arguments: {
            REPLACER: {
              type: s.STRING,
              defaultValue: "${replacer}",
            },
            TEXT: {
              type: s.STRING,
              defaultValue: "world",
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "resetReplacers",
          ],
          switchText: "set replacer",
        },
        {
          opcode: "resetReplacers",
          text: "reset replacers",
          blockType: o.COMMAND,
          extensions: ["colours_operators"],
          switches: [
            {
              isNoop: true,
            },
            "setReplacer",
          ],
          switchText: "reset replacers",
        },
        {
          opcode: "applyReplacers",
          text: "apply replacers to [TEXT]",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            TEXT: {
              type: s.STRING,
              defaultValue: "Hello ${replacer}!",
            },
          },
        },
        "---",
        {
          opcode: "speedToPitch",
          text: "speed [SPEED] to pitch",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            SPEED: {
              type: s.NUMBER,
              defaultValue: 2,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            {
              opcode: "pitchToSpeed",
              remapArguments: {
                SPEED: "PITCH",
              },
            },
          ],
          switchText: "speed to pitch",
        },
        {
          opcode: "pitchToSpeed",
          text: "pitch [PITCH] to speed",
          blockType: o.REPORTER,
          extensions: ["colours_operators"],
          disableMonitor: true,
          arguments: {
            PITCH: {
              type: s.NUMBER,
              defaultValue: 120,
            },
          },
          switches: [
            {
              isNoop: true,
            },
            {
              opcode: "speedToPitch",
              remapArguments: {
                PITCH: "SPEED",
              },
            },
          ],
          switchText: "pitch to speed",
        },
        "---",
        {
          func: "toggleJoinVisibility",
          blockType: o.BUTTON,
          text: this.showJoins
            ? "Hide Old Join Blocks"
            : "Show Old Join Blocks",
        },
        ...l(9),
        {
          blockType: o.XML,
          xml: h(this.showJoins),
        },
      ],
      menus: {
        part: {
          acceptReporters: true,
          items: [
            {
              text: "first",
              value: "first",
            },
            {
              text: "last",
              value: "last",
            },
          ],
        },
      },
    };
  }
  toggleJoinVisibility() {
    this.showJoins = !this.showJoins;
    this.runtime.extensionManager.refreshBlocks("pmOperatorsExpansion");
  }
  getCompileInfo() {
    return {
      ir: {
        shiftLeft: (A, e) => ({
          kind: "input",
          num1: A.descendInputOfBlock(e, "num1"),
          num2: A.descendInputOfBlock(e, "num2"),
        }),
        shiftRight: (A, e) => ({
          kind: "input",
          num1: A.descendInputOfBlock(e, "num1"),
          num2: A.descendInputOfBlock(e, "num2"),
        }),
        binnaryAnd: (A, e) => ({
          kind: "input",
          num1: A.descendInputOfBlock(e, "num1"),
          num2: A.descendInputOfBlock(e, "num2"),
        }),
        binnaryOr: (A, e) => ({
          kind: "input",
          num1: A.descendInputOfBlock(e, "num1"),
          num2: A.descendInputOfBlock(e, "num2"),
        }),
        binnaryXor: (A, e) => ({
          kind: "input",
          num1: A.descendInputOfBlock(e, "num1"),
          num2: A.descendInputOfBlock(e, "num2"),
        }),
        binnaryNot: (A, e) => ({
          kind: "input",
          num1: A.descendInputOfBlock(e, "num1"),
        }),
        orIfFalsey: (A, e) => ({
          kind: "input",
          one: A.descendInputOfBlock(e, "ONE"),
          two: A.descendInputOfBlock(e, "TWO"),
        }),
        ifIsTruthy: (A, e) => ({
          kind: "input",
          one: A.descendInputOfBlock(e, "ONE"),
          two: A.descendInputOfBlock(e, "TWO"),
        }),
        speedToPitch: (A, e) => ({
          kind: "input",
          speed: A.descendInputOfBlock(e, "SPEED"),
        }),
        pitchToSpeed: (A, e) => ({
          kind: "input",
          pitch: A.descendInputOfBlock(e, "PITCH"),
        }),
        atan2: (A, e) => ({
          kind: "input",
          x: A.descendInputOfBlock(e, "X"),
          y: A.descendInputOfBlock(e, "Y"),
        }),
      },
      js: {
        shiftLeft: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER;
          const r = e.descendInput(A.num1).asNumber();
          const o = e.descendInput(A.num2).asNumber();
          return new n(`(${r} << ${o})`, i);
        },
        shiftRight: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER;
          const r = e.descendInput(A.num1).asNumber();
          const o = e.descendInput(A.num2).asNumber();
          return new n(`(${r} >> ${o})`, i);
        },
        binnaryAnd: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER;
          const r = e.descendInput(A.num1).asNumber();
          const o = e.descendInput(A.num2).asNumber();
          return new n(`(${r} & ${o})`, i);
        },
        binnaryOr: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER;
          const r = e.descendInput(A.num1).asNumber();
          const o = e.descendInput(A.num2).asNumber();
          return new n(`(${r} | ${o})`, i);
        },
        binnaryXor: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER;
          const r = e.descendInput(A.num1).asNumber();
          const o = e.descendInput(A.num2).asNumber();
          return new n(`(${r} ^ ${o})`, i);
        },
        binnaryNot: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER;
          const r = e.descendInput(A.num1).asNumber();
          return new n(`(~${r})`, i);
        },
        orIfFalsey: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_UNKNOWN;
          const r = e.descendInput(A.one).asUnknown();
          const o = e.descendInput(A.two).asUnknown();
          return new n(`(${r} || ${o})`, i);
        },
        ifIsTruthy: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_UNKNOWN;
          const r = e.descendInput(A.one).asBoolean();
          const o = e.descendInput(A.two).asUnknown();
          return new n(`(${r} && ${o})`, i);
        },
        speedToPitch: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER_NAN;
          const r = e.descendInput(A.speed).asNumber();
          return new n(`((1200 * Math.log2(${r})) / 10)`, i);
        },
        pitchToSpeed: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER_NAN;
          const r = e.descendInput(A.pitch).asNumber();
          return new n(`(Math.pow(2, (${r} * 10) / 1200))`, i);
        },
        atan2: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER_NAN;
          const r = e.descendInput(A.x).asNumber();
          const o = e.descendInput(A.y).asNumber();
          return new n(
            `(Math.atan2((${o} * 180) / Math.PI, (${r} * 180) / Math.PI))`,
            i,
          );
        },
      },
    };
  }
  reduce(A, e) {
    let t = function A(e, t) {
      if (t) {
        return A(t, e % t);
      } else {
        return e;
      }
    };
    t = t(A, e);
    return [A / t, e / t];
  }
  checkPrime(A) {
    if ((A = Math.trunc(A)) <= 1) {
      return false;
    }
    for (let e = 2; e < A; e++) {
      if (A % e == 0) {
        return false;
      }
    }
    return true;
  }
  pi() {
    return Math.PI;
  }
  euler() {
    return Math.E;
  }
  infinity() {
    return Infinity;
  }
  partOfRatio(A) {
    const e = B.toString(A.RATIO);
    const t = B.toString(A.PART).toLowerCase();
    if (!e.includes(":")) {
      return "";
    }
    const n = e.split(":")[Number(t === "last")];
    return B.toNumber(n);
  }
  simplifyRatio(A) {
    const e = B.toString(A.RATIO);
    if (!e.includes(":")) {
      return "";
    }
    const t = e.split(":");
    const n = B.toNumber(t[0]);
    const i = B.toNumber(t[1]);
    const r = this.reduce(n, i);
    return `${B.toNumber(r[0])}:${B.toNumber(r[1])}`;
  }
  truncateNumber(A) {
    const e = B.toNumber(A.NUM);
    return Math.trunc(e);
  }
  isNumberMultipleOf(A) {
    return B.toNumber(A.NUM) % B.toNumber(A.MULTIPLE) == 0;
  }
  isInteger(A) {
    const e = B.toNumber(A.NUM);
    return Math.trunc(e) === e;
  }
  isPrime(A) {
    const e = B.toNumber(A.NUM);
    return this.checkPrime(e);
  }
  isEven(A) {
    return B.toNumber(A.NUM) % 2 == 0;
  }
  evaluateMath(A) {
    const e = B.toString(A.EQUATION);
    if (e.trim().length === 0) {
      return 0;
    }
    let t = 0;
    try {
      t = c.evaluate(e);
    } catch (A) {
      t = 0;
    }
    if (typeof t == "object" && "entries" in t) {
      const A = t.entries;
      if (A.length === 0) {
        return 0;
      }
      const e = A.length - 1;
      return Number(A[e]);
    }
    return Number(t);
  }
  exactlyEqual(A) {
    return A.ONE === A.TWO;
  }
  betweenNumbers(A) {
    const e = B.toNumber(A.NUM);
    let t = B.toNumber(A.MIN);
    let n = B.toNumber(A.MAX);
    if (n < t) {
      const A = n;
      n = t;
      t = A;
    }
    return e <= n && e >= t;
  }
  reverseChars(A) {
    return B.toString(A.TEXT).split("").reverse().join("");
  }
  shuffleChars(A) {
    return B.toString(A.TEXT)
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");
  }
  join4(A) {
    return (
      B.toString(A.STRING1) +
      B.toString(A.STRING2) +
      B.toString(A.STRING3) +
      B.toString(A.STRING4)
    );
  }
  join5(A) {
    return (
      B.toString(A.STRING1) +
      B.toString(A.STRING2) +
      B.toString(A.STRING3) +
      B.toString(A.STRING4) +
      B.toString(A.STRING5)
    );
  }
  join6(A) {
    return (
      B.toString(A.STRING1) +
      B.toString(A.STRING2) +
      B.toString(A.STRING3) +
      B.toString(A.STRING4) +
      B.toString(A.STRING5) +
      B.toString(A.STRING6)
    );
  }
  join7(A) {
    return (
      B.toString(A.STRING1) +
      B.toString(A.STRING2) +
      B.toString(A.STRING3) +
      B.toString(A.STRING4) +
      B.toString(A.STRING5) +
      B.toString(A.STRING6) +
      B.toString(A.STRING7)
    );
  }
  join8(A) {
    return (
      B.toString(A.STRING1) +
      B.toString(A.STRING2) +
      B.toString(A.STRING3) +
      B.toString(A.STRING4) +
      B.toString(A.STRING5) +
      B.toString(A.STRING6) +
      B.toString(A.STRING7) +
      B.toString(A.STRING8)
    );
  }
  join9(A) {
    return (
      B.toString(A.STRING1) +
      B.toString(A.STRING2) +
      B.toString(A.STRING3) +
      B.toString(A.STRING4) +
      B.toString(A.STRING5) +
      B.toString(A.STRING6) +
      B.toString(A.STRING7) +
      B.toString(A.STRING8) +
      B.toString(A.STRING9)
    );
  }
  setReplacer(A) {
    const e = B.toString(A.REPLACER);
    const t = B.toString(A.TEXT);
    this.replacers[e] = t;
  }
  resetReplacers() {
    this.replacers = Object.create(null);
  }
  applyReplacers(A) {
    let e = B.toString(A.TEXT);
    for (const A in this.replacers) {
      const t = this.replacers[A];
      e = e.replaceAll(A, t);
    }
    return e;
  }
  textAfter(A) {
    const e = B.toString(A.TEXT);
    const t = B.toString(A.BASE);
    const n = t.indexOf(e);
    if (n < 0) {
      return "";
    } else {
      return t.substring(n + e.length);
    }
  }
  textBefore(A) {
    const e = B.toString(A.TEXT);
    const t = B.toString(A.BASE);
    const n = t.indexOf(e);
    if (n < 0) {
      return "";
    } else {
      return t.substring(0, n);
    }
  }
  orIfFalsey(A) {
    return "";
  }
  ifIsTruthy(A) {
    return "";
  }
  shiftLeft(A) {
    return "";
  }
  shiftRight(A) {
    return "";
  }
  binnaryAnd(A) {
    return false;
  }
  binnaryOr(A) {
    return false;
  }
  binnaryXor(A) {
    return false;
  }
  binnaryNot(A) {
    return false;
  }
  speedToPitch(A) {
    return 0;
  }
  pitchToSpeed(A) {
    return 1;
  }
  atan2(A) {
    return 0;
  }
};
