const n = require("./4.js");
const i = require("./1.js");
const r = require("./3.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "blockly2math",
      name: "Math",
      color1: "#5b67a5",
      color2: "#444d7c",
      blocks: [
        {
          opcode: "Number",
          text: n({
            id: "blockly2math.blocks.Number",
            default: "[NUMBER]",
            description: "Define a number",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            NUMBER: {
              type: r.NUMBER,
              defaultValue: 123,
            },
          },
        },
        {
          opcode: "Operation",
          text: n({
            id: "blockly2math.blocks.Operation",
            default: "[ONE][OP][TWO]",
            description: "Perform a basic math operation",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            ONE: {
              type: r.NUMBER,
              defaultValue: 1,
            },
            OP: {
              type: r.STRING,
              defaultValue: "+",
              menu: "Operation",
            },
            TWO: {
              type: r.NUMBER,
              defaultValue: 1,
            },
          },
        },
        {
          opcode: "AdvancedOperation",
          text: n({
            id: "blockly2math.blocks.AdvancedOperation",
            default: "[OP][ONE]",
            description: "Perform a advanced math operation",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            ONE: {
              type: r.NUMBER,
              defaultValue: 1,
            },
            OP: {
              type: r.STRING,
              defaultValue: "square root",
              menu: "AdvancedOperation",
            },
          },
        },
        {
          opcode: "Function",
          text: n({
            id: "blockly2math.blocks.Function",
            default: "[OP][ONE]",
            description: "Perform a math function",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            ONE: {
              type: r.NUMBER,
              defaultValue: 1,
            },
            OP: {
              type: r.STRING,
              defaultValue: "sin",
              menu: "Function",
            },
          },
        },
        {
          opcode: "Constant",
          text: n({
            id: "blockly2math.blocks.Constant",
            default: "[CONST]",
            description: "Retrieve a constant",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            CONST: {
              type: r.STRING,
              defaultValue: "π",
              menu: "Constant",
            },
          },
        },
        {
          opcode: "IsOption",
          text: n({
            id: "blockly2math.blocks.IsOption",
            default: "[ONE] is [OPTION]?",
            description: "Check if number match condition",
          }),
          disableMonitor: true,
          blockType: i.BOOLEAN,
          arguments: {
            ONE: {
              type: r.NUMBER,
              defaultValue: 1,
            },
            OPTION: {
              type: r.STRING,
              defaultValue: "even",
              menu: "IsOption",
            },
          },
        },
        {
          opcode: "IsOption2",
          text: n({
            id: "blockly2math.blocks.IsOption2",
            default: "[ONE] is [OPTION] [TWO]?",
            description: "Check if numbers match condition",
          }),
          disableMonitor: true,
          blockType: i.BOOLEAN,
          arguments: {
            ONE: {
              type: r.NUMBER,
              defaultValue: 1,
            },
            TWO: {
              type: r.NUMBER,
              defaultValue: 1,
            },
            OPTION: {
              type: r.STRING,
              defaultValue: "even",
              menu: "IsOption2",
            },
          },
        },
      ],
      menus: {
        Operation: ["+", "-", "×", "÷", "^"],
        AdvancedOperation: [
          "square root",
          "absolute",
          "-",
          "ln",
          "log10",
          "e^",
          "10^",
        ],
        Function: ["sin", "cos", "tan", "asin", "acos", "atan"],
        Constant: ["π", "e", "φ", "sqrt(2)", "sqrt(½)", "∞"],
        IsOption: ["even", "odd", "prime", "whole", "positive", "negative"],
        IsOption2: ["divisible by"],
      },
    };
  }
  Number(A, e) {
    return Number(A.NUMBER);
  }
  Operation(A, e) {
    switch (String(A.OP)) {
      case "+":
        return Number(A.ONE) + Number(A.TWO);
      case "-":
        return Number(A.ONE) - Number(A.TWO);
      case "×":
        return Number(A.ONE) * Number(A.TWO);
      case "÷":
        return Number(A.ONE) / Number(A.TWO);
      case "^":
        return Number(A.ONE) ** Number(A.TWO);
      default:
        return Number(A.ONE);
    }
  }
  AdvancedOperation(A, e) {
    switch (String(A.OP)) {
      case "square root":
        return Math.sqrt(Number(A.ONE));
      case "absolute":
        return Math.abs(Number(A.ONE));
      case "-":
        return 0 - Number(A.ONE);
      case "ln":
        return Math.log(Number(A.ONE));
      case "log10":
        return Math.log10(Number(A.ONE));
      case "e^":
        return Math.exp(Number(A.ONE));
      case "10^":
        return Math.pow(10, Number(A.ONE));
      default:
        return Number(A.ONE);
    }
  }
  Function(A, e) {
    switch (String(A.OP)) {
      case "sin":
        return Math.sin((Number(A.ONE) / 180) * Math.PI);
      case "tan":
        return Math.tan((Number(A.ONE) / 180) * Math.PI);
      case "cos":
        return Math.cos((Number(A.ONE) / 180) * Math.PI);
      case "asin":
        return (Math.asin(Number(A.ONE)) / Math.PI) * 180;
      case "atan":
        return (Math.atan(Number(A.ONE)) / Math.PI) * 180;
      case "acos":
        return (Math.acos(Number(A.ONE)) / Math.PI) * 180;
      default:
        return Number(A.ONE);
    }
  }
  Constant(A, e) {
    switch (String(A.CONST)) {
      case "π":
        return Math.PI;
      case "e":
        return Math.E;
      case "φ":
        return (1 + Math.sqrt(5)) / 2;
      case "sqrt(2)":
        return Math.SQRT2;
      case "sqrt(½)":
        return Math.SQRT1_2;
      case "∞":
        return Infinity;
      default:
        return 0;
    }
  }
  IsOption(A, e) {
    switch (String(A.OPTION)) {
      case "even":
        return Number(A.ONE) % 2 == 0;
      case "odd":
        return Number(A.ONE) % 2 == 1;
      case "prime":
        return this._isprime(Number(A.ONE));
      case "whole":
        return Number(A.ONE) % 1 == 0;
      case "positive":
        return Number(A.ONE) > 0;
      case "negative":
        return Number(A.ONE) < 0;
      default:
        return false;
    }
  }
  IsOption2(A, e) {
    switch (String(A.OPTION)) {
      case "divisible by":
        return Number(A.ONE) % Number(A.TWO) == 0;
      default:
        return false;
    }
  }
  _isprime(A) {
    if (A == 2 || A == 3) {
      return true;
    }
    if (isNaN(A) || A <= 1 || A % 1 != 0 || A % 2 == 0 || A % 3 == 0) {
      return false;
    }
    for (var e = 6; e <= Math.sqrt(A) + 1; e += 6) {
      if (A % (e - 1) == 0 || A % (e + 1) == 0) {
        return false;
      }
    }
    return true;
  }
};
