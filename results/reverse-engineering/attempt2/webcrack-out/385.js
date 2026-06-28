function n(A, e, t) {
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
const i = require("./4.js");
const r = require("./1.js");
const o = require("./3.js");
const s = require("./16.js").validateRegex;
module.exports = class {
  constructor(A) {
    n(this, "replacers", {});
    n(this, "knownLinks", {});
    this.runtime = A;
    alert("unite is deprecated, please use the blocks in the toolbox");
  }
  getInfo() {
    return {
      id: "jwUnite",
      name: "Unite",
      blockIconURI:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUAAAAFACAMAAAD6TlWYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAPUExURQAAAP+xNQDiGgCU/wAAAJEQGGoAAAAFdFJOU/////8A+7YOUwAAAAlwSFlzAAAOwwAADsMBx2+oZAAABA5JREFUeF7t0EtuW0EUA9F8vP81Z8JRAwzbLuk5COoMBb1LdP34EGJAyICQASEDQgaEDAgZEDIgZEDIgJABIQNCBoQMCBkQMiBkQMiAkAEhA0IGhAwIGRAyIGRAyICQASEDQgaEDAgZEHos4M+HZfbtDAgZEDIgZEDIgJABIQNCBoQMCBkQMiBkQMiAkAEhA0IGhAwIGRAyIGRAyICQASEDQgaEDAgZEDIgZEDIgJABIQNCBoQMCBkQMiBkQMiAkAEhA0IGhAwIGRAyIGRAyICQASEDQgaEDAgZEDIgZEDIgJABIQNCBoQMCBkQMiBkQMiAkAEhA0IGhAwIGRAyIGRAyICQASEDQgaEDAgZEDIgZEDIgJABIQNCBoQMCBkQMiBkQMiAkAEhA0IGhAwIGRAyIGRAyICQASEDQgaEDAgZEDIgZEDIgJABIQNCBoQMCBkQMiBkQMiAkAEhA0KPBfxfGRAyIGRAyICQASEDQgaEDAgZEDIgZEDIgJABIQNCBoQMCBkQMiBkQMiAkAEhA0IGhAwIGRAyIGRAyICQASEDQgaEZsBfh/z8z/r9SfnsywwIGRAyIGRAyICQASEDQp8OeMrfvk06vEzOXjPgIWevGfCQs9cMeMjZawY85Ow1Ax5y9poBDzl7zYCHnL2GA57y2dvlvW+TmcmARWYmAxaZmQxYZGYyYJGZyYBFZiYDFpmZDFhkZnp5wFPOvFze+TaZmQxYZGYyYJGZyYBFZiYDFpmZDFhkZjJgkZnJgEVmprcHPOXsl+V9j8lsZcAhs5UBh8xWBhwyWxlwyGxlwCGzlQGHzFYGHDJbPR7wlJlreddjMlsZcMhsZcAhs5UBh8xWBhwyWxlwyGxlwCGzlQGHzFbfHvCU2SrvekxmKwMOma0MOGS2MuCQ2cqAQ2YrAw6ZrQw4ZLYy4JDZyoBDZisDDpmtDDhktjLgkNnKgENmKwMOma0MOGS2MuCQ2erbA2bmWt71mMxWBhwyWxlwyGxlwCGzlQGHzFYGHDJbGXDIbGXAIbPV4wFz9svyrsdktjLgkNnKgENmKwMOma0MOGS2MuCQ2cqAQ2YrAw6Zrd4eMGdeLu97m8xMBiwyMxmwyMxkwCIzkwGLzEwGLDIzGbDIzGTAIjPTywPms7fLO98mM5MBi8xMBiwyMxmwyMxkwCIzkwGLzEwGLDIzGbDIzIQD5m/fJu99mZy9ZsBDzl4z4CFnrxnwkLPXDHjI2WsGPOTsNQMecvaaAQ85e+3TAfPzPysdruWzLzMgZEDIgJABIQNCBoQMCM2A+jsDQgaEDAgZEDIgZEDIgJABIQNCBoQMCBkQMiBkQMiAkAEhA0IGhAwIGRAyIGRAyICQASEDQgaEDAgZEDIgZEDIgMjHxx+IPExM0h8siAAAAABJRU5ErkJggg==",
      color1: "#7ddcff",
      color2: "#4a98ff",
      blocks: [
        {
          opcode: "always",
          text: i({
            id: "jwUnite.blocks.always",
            default: "always",
            description: "Runs the code every tick",
          }),
          disableMonitor: true,
          blockType: r.EVENT,
        },
        {
          opcode: "whenanything",
          text: i({
            id: "jwUnite.blocks.whenanything",
            default: "when [ANYTHING]",
            description: "Runs blocks when set boolean is true",
          }),
          disableMonitor: true,
          blockType: r.HAT,
          arguments: {
            ANYTHING: {
              type: o.BOOLEAN,
            },
          },
        },
        "---",
        {
          opcode: "getspritewithattrib",
          text: i({
            id: "jwUnite.blocks.getspritewithattrib",
            default: "get sprite with [var] set to [val]",
            description:
              "Reports the first sprite with a variable set to a value",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            var: {
              type: o.STRING,
              defaultValue: "my variable",
            },
            val: {
              type: o.STRING,
              defaultValue: "0",
            },
          },
        },
        "---",
        {
          opcode: "backToGreenFlag",
          text: i({
            id: "jwUnite.blocks.backToGreenFlag",
            default: "run [FLAG]",
            description: "Acts like a click on the flag has been done.",
          }),
          terminal: true,
          blockType: r.COMMAND,
          arguments: {
            FLAG: {
              type: o.IMAGE,
              dataURI:
                "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABmJLR0QA/wD/AP+gvaeTAAACJ0lEQVRIid2Uy09TQRSHv2kv1VR5hhQQqwlYGtqCmtbHokhDTNQtEVz4B/gfmBCDXoyGmLj3kbBwY2LY6MpHWJDUoBukKsTKQ6I2paWGBipCo73jBii30BpI78ZfMpkzMznznTOPAwZLbFgt/ZWY011k9gzysSdZLICStdJXkPRjSns41hcH2Y7EjmAVmESKFyjyCaPqr50AzBtWbeAsEKDE0oy7w4rnfAXNbWU0nlY40CQwmX0kY73UBr4QGw5vu5vndg31Zy6wv3OGhecZfQbrajk3Rp2zXRdCqe0Irg5o8k8w+uwWR9VLmE13eaeNgarRqtoQ4jKKdpUy+wLy+3Hg2vaAQlIsbk51ZUjNJ/n8egBv5CBan2Bf5TL1nlkafGkWYz8YeVy94bIjwHpOpTY/vs7Nc1WAHQCNr5sXTLsA/EOaNBagabph8QEyYzAA3QkZkYGeUOAVyTlWUt/I/M5gLa/GpDjYXFryuumPaCsgMWsl+ilEfLoOSQTBClBBuW2GExcXsVi9hQFSF8RWQGT8MNCLwzXAYHc2nNabbQzdu4/TH6ThpBMhbDmef1iKhRgf8iHFo/wAeEpIfUgoZ/bD9SAB1Us42MPUiJOaxhBVh5YwKYKfib3MhZtYXS5B0sl79VUhQH4Nq6vADbzqHaJTbUQn3QjKECKOlG8Iqblh7apUsFayX661gjLgH/zPgPm1PlFMQPaSHa4HTIcnSFW8LSbAcP0F3uGqEimnx6MAAAAASUVORK5CYII=",
              alt: "Blue Flag",
            },
          },
        },
        "---",
        {
          opcode: "trueBoolean",
          text: i({
            id: "jwUnite.blocks.trueBoolean",
            default: "true",
            description: "Returns true",
          }),
          disableMonitor: true,
          blockType: r.BOOLEAN,
        },
        {
          opcode: "falseBoolean",
          text: i({
            id: "jwUnite.blocks.falseBoolean",
            default: "false",
            description: "Returns false",
          }),
          disableMonitor: true,
          blockType: r.BOOLEAN,
        },
        {
          opcode: "randomBoolean",
          text: i({
            id: "jwUnite.blocks.randomBoolean",
            default: "random",
            description: "Returns true or false",
          }),
          disableMonitor: true,
          blockType: r.BOOLEAN,
        },
        "---",
        {
          opcode: "mobile",
          text: i({
            id: "jwUnite.blocks.mobile",
            default: "mobile?",
            description:
              "Returns true if the project is running on a mobile device",
          }),
          disableMonitor: true,
          blockType: r.BOOLEAN,
        },
        "---",
        {
          opcode: "thing_is_text",
          text: i({
            id: "jwUnite.blocks.thing_is_text",
            default: "[TEXT1] is text?",
            description: "Checks if something is text!",
          }),
          disableMonitor: true,
          blockType: r.BOOLEAN,
          arguments: {
            TEXT1: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.thing_is_text_whatToCheck",
                default: "world",
                description: "What to check.",
              }),
            },
          },
        },
        {
          opcode: "thing_is_number",
          text: i({
            id: "jwUnite.blocks.thing_is_number",
            default: "[TEXT1] is number?",
            description: "Checks if something is a number!",
          }),
          disableMonitor: true,
          blockType: r.BOOLEAN,
          arguments: {
            TEXT1: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.thing_is_number_whatToCheck",
                default: "10",
                description: "What to check.",
              }),
            },
          },
        },
        {
          opcode: "if_return_else_return",
          text: i({
            id: "jwUnite.blocks.if_return_else_return",
            default: "if [boolean] is true [TEXT1] is false [TEXT2]",
            description:
              "Returns a value based on wether or not the boolean is true or false",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            boolean: {
              type: o.BOOLEAN,
            },
            TEXT1: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.if_return_else_return_ifValue",
                default: "foo",
                description: "What to return if the boolean is true.",
              }),
            },
            TEXT2: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.if_return_else_return_elseValue",
                default: "bar",
                description: "What to return if the boolean is false.",
              }),
            },
          },
        },
        {
          opcode: "indexOfTextInText",
          text: i({
            id: "jwUnite.blocks.indexOfTextInText",
            default: "index of [TEXT1] in [TEXT2]",
            description:
              "Finds the position of some text in another piece of text.",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            TEXT1: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.indexof_textToFind",
                default: "world",
                description: "The text to look for.",
              }),
            },
            TEXT2: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.indexof_textToSearch",
                default: "Hello world!",
                description: "The text to search in.",
              }),
            },
          },
        },
        {
          opcode: "regextest",
          text: i({
            id: "jwUnite.blocks.regextest",
            default: "test [text] with regex [reg]",
            description: "tests a string to see if its valid for this regex",
          }),
          disableMonitor: true,
          blockType: r.BOOLEAN,
          arguments: {
            text: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.regextest_text",
                default: "foo bar",
                description: "the text to test",
              }),
            },
            reg: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.regextest_regex",
                default: "/foo/g",
                description: "the regex to test the text with",
              }),
            },
          },
        },
        {
          opcode: "regexmatch",
          text: i({
            id: "jwUnite.blocks.regexmatch",
            default: "match [text] with regex [reg]",
            description: "gets all regex matxhes on a string",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            text: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.regexmatch_text",
                default: "foo bar",
                description: "the text to test",
              }),
            },
            reg: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.regexmatch_regex",
                default: "/foo/g",
                description: "the regex to test the text with",
              }),
            },
          },
        },
        {
          opcode: "replaceAll",
          text: i({
            id: "jwUnite.blocks.replaceAll",
            default: "in [text] replace all [term] with [res]",
            description: "replaces all of somthing with something in a string",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            text: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.replaceAll_text",
                default: "foo bar",
                description: "the text to test",
              }),
            },
            term: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.replaceAll_replacy",
                default: "foo",
                description: "what text to replace",
              }),
            },
            res: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.replaceAll_replacer",
                default: "bar",
                description: "the text to replace with",
              }),
            },
          },
        },
        {
          opcode: "getLettersFromIndexToIndexInText",
          text: i({
            id: "jwUnite.blocks.getLettersFromIndexToIndexInText",
            default: "letters from [INDEX1] to [INDEX2] in [TEXT]",
            description: "Gets a part of text using the indexes specified.",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            INDEX1: {
              type: o.NUMBER,
              defaultValue: 2,
            },
            INDEX2: {
              type: o.NUMBER,
              defaultValue: 3,
            },
            TEXT: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.getLettersFromIndexToIndexInText_text",
                default: "Hello!",
                description: "The text to get a substring from.",
              }),
            },
          },
        },
        {
          opcode: "readLineInMultilineText",
          text: i({
            id: "jwUnite.blocks.readLineInMultilineText",
            default: "read line [LINE] in [TEXT]",
            description: "Reads a certain line in text with multiple lines.",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            LINE: {
              type: o.NUMBER,
              defaultValue: 1,
            },
            TEXT: {
              type: o.STRING,
              defaultValue: i({
                id: "jwUnite.readLineInMultilineText_text",
                default: "Text with multiple lines here",
                description: "The text to read lines from.",
              }),
            },
          },
        },
        {
          opcode: "newLine",
          text: i({
            id: "jwUnite.blocks.newLine",
            default: "newline",
            description: "Represents a new line character.",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
        },
        {
          opcode: "stringify",
          text: i({
            id: "jwUnite.blocks.stringify",
            default: "[ONE] as string",
            description: "Represents a new line character.",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            ONE: {
              type: o.STRING,
              defaultValue: "foo",
            },
          },
        },
        {
          opcode: "lerpFunc",
          text: i({
            id: "jwUnite.blocks.lerpFunc",
            default: "interpolate [ONE] to [TWO] by [AMOUNT]",
            description:
              "Linearly interpolates the first number to the second by the amount.",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            ONE: {
              type: o.NUMBER,
              defaultValue: 1,
            },
            TWO: {
              type: o.NUMBER,
              defaultValue: 3,
            },
            AMOUNT: {
              type: o.NUMBER,
              defaultValue: 0.5,
            },
          },
        },
        {
          opcode: "advMath",
          text: i({
            id: "jwUnite.blocks.advMath",
            default: "[ONE] [OPTION] [TWO]",
            description:
              "Operators advanced math function but with 2 variables",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            ONE: {
              type: o.NUMBER,
              defaultValue: 1,
            },
            OPTION: {
              type: o.NUMBER,
              defaultValue: "^",
              menu: "advMath",
            },
            TWO: {
              type: o.NUMBER,
              defaultValue: 2,
            },
          },
        },
        {
          opcode: "constrainnumber",
          text: i({
            id: "jwUnite.blocks.constrainnumber",
            default: "constrain [inp] min [min] max [max]",
            description:
              "Constrains a number to a specified minimum and maximum",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            inp: {
              type: o.NUMBER,
              defaultValue: 50,
            },
            min: {
              type: o.NUMBER,
              defaultValue: 1,
            },
            max: {
              type: o.NUMBER,
              defaultValue: 100,
            },
          },
        },
        "---",
        {
          opcode: "setReplacer",
          text: i({
            id: "jwUnite.blocks.setReplacer",
            default: "replacer [REPLACER] to [VALUE]",
            description: "Sets a replacer to a value",
          }),
          arguments: {
            REPLACER: {
              type: o.STRING,
              defaultValue: "foo",
            },
            VALUE: {
              type: o.STRING,
              defaultValue: "bar",
            },
          },
          disableMonitor: true,
          blockType: r.COMMAND,
        },
        {
          opcode: "replaceWithReplacers",
          text: i({
            id: "jwUnite.blocks.replaceWithReplacers",
            default: "replace [STRING] with replacers",
            description:
              "Replaces all replacer names with their respective value",
          }),
          arguments: {
            STRING: {
              type: o.STRING,
              defaultValue: "Hello {foo}!",
            },
          },
          disableMonitor: true,
          blockType: r.REPORTER,
        },
      ],
      menus: {
        advMath: ["^", "root", "log"],
      },
    };
  }
  whenanything(A, e) {
    return Boolean(A.ANYTHING || false);
  }
  backToGreenFlag(A, e) {
    if (vm) {
      vm.greenFlag();
    }
  }
  trueBoolean() {
    return true;
  }
  falseBoolean() {
    return false;
  }
  randomBoolean() {
    return Boolean(Math.round(Math.random()));
  }
  indexOfTextInText(A, e) {
    const t = String(A.TEXT1);
    const n = String(A.TEXT2);
    let i = 0;
    if (n.includes(t)) {
      i = n.indexOf(t) + 1;
    }
    return i;
  }
  getLettersFromIndexToIndexInText(A, e) {
    const t = (Number(A.INDEX1) ? Number(A.INDEX1) : 1) - 1;
    const n = (Number(A.INDEX2) ? Number(A.INDEX2) : 1) - 1;
    return String(A.TEXT).substring(t, n);
  }
  readLineInMultilineText(A, e) {
    const t = (Number(A.LINE) ? Number(A.LINE) : 1) - 1;
    return String(A.TEXT).split("\n")[t] || "";
  }
  newLine() {
    return "\n";
  }
  stringify(A, e) {
    return A.ONE;
  }
  lerpFunc(A, e) {
    const t = isNaN(Number(A.ONE)) ? 0 : Number(A.ONE);
    const n = isNaN(Number(A.TWO)) ? 0 : Number(A.TWO);
    const i = isNaN(Number(A.AMOUNT)) ? 0 : Number(A.AMOUNT);
    let r = t;
    r += (n - t) / (i / (i * i));
    return r;
  }
  advMath(A, e) {
    const t = isNaN(Number(A.ONE)) ? 0 : Number(A.ONE);
    const n = isNaN(Number(A.TWO)) ? 0 : Number(A.TWO);
    switch (String(A.OPTION)) {
      case "^":
        return t ** n;
      case "root":
        return t ** 1 / n;
      case "log":
        return Math.log(n) / Math.log(t);
      default:
        return 0;
    }
  }
  setReplacer(A, e) {
    this.replacers["{" + String(A.REPLACER) + "}"] = String(A.VALUE || "");
  }
  replaceWithReplacers(A, e) {
    let t = String(A.STRING || "");
    for (const A of Object.keys(this.replacers)) {
      t = t.replaceAll(A, this.replacers[A]);
    }
    return t;
  }
  thing_is_number(A, e) {
    return String(Number(A.TEXT1)) == A.TEXT1 && !isNaN(Number(A.TEXT1));
  }
  thing_is_text(A, e) {
    return isNaN(Number(A.TEXT1));
  }
  if_return_else_return(A) {
    if (A.boolean) {
      return A.TEXT1;
    } else {
      return A.TEXT2;
    }
  }
  mobile(A, e) {
    return (
      navigator.userAgent.includes("Mobile") ||
      window.matchMedia("(max-width: 767px)").matches
    );
  }
  getspritewithattrib(A, e) {
    const t = e.runtime.targets.map((A) => ({
      id: A.id,
      name: A.sprite ? A.sprite.name : "Unkown",
      variables: Object.values(A.variables).reduce(
        (A, e) => (e.name ? ((A[e.name] = String(e.value)), A) : A),
        {},
      ),
    }));
    let n = "No sprites found";
    for (let e = 1, i = t[0]; e < t.length; i = t[e++]) {
      if (i.variables[A.var] == A.val) {
        n = `{"id": "${i.id}", "name": "${i.name}"}`;
        break;
      }
    }
    return n;
  }
  constrainnumber(A) {
    return Math.min(Math.max(A.min, A.inp), A.max);
  }
  regextest(A) {
    if (!s(A.reg)) {
      return false;
    }
    return new RegExp(A.reg).test(A.text);
  }
  regexmatch(A) {
    if (!s(A.reg)) {
      return "[]";
    }
    const e = new RegExp(A.reg);
    const t = A.text.match(e);
    return JSON.stringify(t || []);
  }
  replaceAll(A) {
    return A.text.replaceAll(A.term, A.res);
  }
};
