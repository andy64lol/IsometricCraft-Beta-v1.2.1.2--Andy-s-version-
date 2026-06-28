const n = require("./2.js");
const i = require("./6.js");
const r = require("./34.js");
const o = require("./16.js").validateRegex;
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getPrimitives() {
    return {
      operator_add: this.add,
      operator_subtract: this.subtract,
      operator_multiply: this.multiply,
      operator_divide: this.divide,
      operator_power: this.power,
      operator_lt: this.lt,
      operator_equals: this.equals,
      operator_notequal: this.notequals,
      operator_gt: this.gt,
      operator_ltorequal: this.ltorequal,
      operator_gtorequal: this.gtorequal,
      operator_and: this.and,
      operator_nand: this.nand,
      operator_nor: this.nor,
      operator_xor: this.xor,
      operator_xnor: this.xnor,
      operator_or: this.or,
      operator_not: this.not,
      operator_random: this.random,
      operator_join: this.join,
      operator_join3: this.join3,
      operator_letter_of: this.letterOf,
      operator_length: this.length,
      operator_contains: this.contains,
      operator_mod: this.mod,
      operator_round: this.round,
      operator_mathop: this.mathop,
      operator_advlog: this.advlog,
      operator_regexmatch: this.regexmatch,
      operator_replaceAll: this.replaceAll,
      operator_replaceFirst: this.replaceFirst,
      operator_getLettersFromIndexToIndexInText:
        this.getLettersFromIndexToIndexInText,
      operator_getLettersFromIndexToIndexInTextFixed:
        this.getLettersFromIndexToIndexInTextFixed,
      operator_readLineInMultilineText: this.readLineInMultilineText,
      operator_newLine: this.newLine,
      operator_tabCharacter: this.tabCharacter,
      operator_stringify: this.stringify,
      operator_boolify: this.boolify,
      operator_lerpFunc: this.lerpFunc,
      operator_advMath: this.advMath,
      operator_advMathExpanded: this.advMathExpanded,
      operator_constrainnumber: this.constrainnumber,
      operator_trueBoolean: this.true,
      operator_falseBoolean: this.false,
      operator_randomBoolean: this.randomBoolean,
      operator_indexOfTextInText: this.indexOfTextInText,
      operator_lastIndexOfTextInText: this.lastIndexOfTextInText,
      operator_toUpperLowerCase: this.toCase,
      operator_character_to_code: this.charToCode,
      operator_code_to_character: this.codeToChar,
      operator_textStartsOrEndsWith: this.textStartsOrEndsWith,
      operator_countAppearTimes: this.countAppearTimes,
      operator_textIncludesLetterFrom: this.textIncludesLetterFrom,
      operator_javascript_output: this.javascriptOutput,
      operator_javascript_boolean: this.javascriptBoolean,
    };
  }
  javascriptOutput(A) {
    return new Promise((e, t) => {
      const i = n.toString(A.JS);
      r.execute(i).then((A) => {
        e(A.value);
      });
    });
  }
  javascriptBoolean(A) {
    return new Promise((e, t) => {
      const i = n.toString(A.JS);
      r.execute(i).then((A) => {
        e(A.value === true);
      });
    });
  }
  charToCode(A) {
    const e = n.toString(A.ONE);
    if (e) {
      return e.charCodeAt(0);
    } else {
      return NaN;
    }
  }
  codeToChar(A) {
    const e = n.toNumber(A.ONE);
    return String.fromCharCode(e);
  }
  toCase(A) {
    const e = n.toString(A.TEXT);
    switch (A.OPTION) {
      case "upper":
        return e.toUpperCase();
      case "lower":
        return e.toLowerCase();
    }
  }
  indexOfTextInText(A) {
    const e = n.toString(A.TEXT1);
    const t = n.toString(A.TEXT2);
    let i = 0;
    if (t.includes(e)) {
      i = t.indexOf(e) + 1;
    }
    return i;
  }
  lastIndexOfTextInText(A) {
    const e = n.toString(A.TEXT1);
    const t = n.toString(A.TEXT2);
    let i = 0;
    if (t.includes(e)) {
      i = t.lastIndexOf(e) + 1;
    }
    return i;
  }
  textStartsOrEndsWith(A) {
    const e = n.toString(A.TEXT1);
    const t = n.toString(A.OPTION);
    const i = n.toString(A.TEXT2);
    if (t === "starts") {
      return e.startsWith(i);
    } else {
      return e.endsWith(i);
    }
  }
  countAppearTimes(A) {
    const e = n.toString(A.TEXT2);
    const t = n.toString(A.TEXT1);
    const i = e.split(t);
    if (i.length <= 1) {
      return 0;
    } else {
      return i.length - 1;
    }
  }
  textIncludesLetterFrom(A) {
    const e = n.toString(A.TEXT1);
    const t = n.toString(A.TEXT2);
    let i = false;
    t.split("").forEach((A) => {
      if (e.includes(A)) {
        i = true;
      }
    });
    return i;
  }
  true() {
    return true;
  }
  false() {
    return false;
  }
  randomBoolean() {
    return Boolean(Math.round(Math.random()));
  }
  constrainnumber(A) {
    return Math.min(Math.max(A.min, A.inp), A.max);
  }
  lerpFunc(A) {
    const e = n.toNumber(A.ONE);
    return (n.toNumber(A.TWO) - e) * n.toNumber(A.AMOUNT) + e;
  }
  advMath(A) {
    const e = isNaN(n.toNumber(A.ONE)) ? 0 : n.toNumber(A.ONE);
    const t = isNaN(n.toNumber(A.TWO)) ? 0 : n.toNumber(A.TWO);
    switch (n.toString(A.OPTION)) {
      case "^":
        return e ** t;
      case "root":
        return e ** 1 / t;
      case "log":
        return Math.log(t) / Math.log(e);
      default:
        return 0;
    }
  }
  advMathExpanded(A) {
    const e = n.toNumber(A.ONE);
    const t = n.toNumber(A.TWO);
    const i = n.toNumber(A.THREE);
    switch (n.toString(A.OPTION)) {
      case "root":
        return e * Math.pow(i, 1 / t);
      case "log":
        return (e * Math.log(i)) / Math.log(t);
      default:
        return 0;
    }
  }
  stringify(A) {
    return n.toString(A.ONE);
  }
  boolify(A) {
    return n.toBoolean(A.ONE);
  }
  newLine() {
    return "\n";
  }
  tabCharacter() {
    return "\t";
  }
  readLineInMultilineText(A) {
    const e = (n.toNumber(A.LINE) ? n.toNumber(A.LINE) : 1) - 1;
    return n.toString(A.TEXT).split("\n")[e] || "";
  }
  getLettersFromIndexToIndexInTextFixed(A) {
    const e = (n.toNumber(A.INDEX1) ? n.toNumber(A.INDEX1) : 1) - 1;
    const t = n.toNumber(A.INDEX2) ? n.toNumber(A.INDEX2) : 1;
    return n.toString(A.TEXT).substring(e, t);
  }
  getLettersFromIndexToIndexInText(A) {
    const e = (n.toNumber(A.INDEX1) ? n.toNumber(A.INDEX1) : 1) - 1;
    const t = (n.toNumber(A.INDEX2) ? n.toNumber(A.INDEX2) : 1) - 1;
    return n.toString(A.TEXT).substring(e, t);
  }
  replaceAll(A) {
    return n.toString(A.text).replaceAll(A.term, A.res);
  }
  replaceFirst(A) {
    return n.toString(A.text).replace(A.term, A.res);
  }
  regexmatch(A) {
    if (!o(A.reg, A.regrule)) {
      return "[]";
    }
    const e = new RegExp(A.reg, A.regrule);
    const t = A.text.match(e);
    return JSON.stringify(t || []);
  }
  add(A) {
    return n.toNumber(A.NUM1) + n.toNumber(A.NUM2);
  }
  subtract(A) {
    return n.toNumber(A.NUM1) - n.toNumber(A.NUM2);
  }
  multiply(A) {
    return n.toNumber(A.NUM1) * n.toNumber(A.NUM2);
  }
  divide(A) {
    return n.toNumber(A.NUM1) / n.toNumber(A.NUM2);
  }
  power(A) {
    return Math.pow(n.toNumber(A.NUM1), n.toNumber(A.NUM2));
  }
  lt(A) {
    return n.compare(A.OPERAND1, A.OPERAND2) < 0;
  }
  equals(A) {
    return n.compare(A.OPERAND1, A.OPERAND2) === 0;
  }
  notequals(A) {
    return !this.equals(A);
  }
  gt(A) {
    return n.compare(A.OPERAND1, A.OPERAND2) > 0;
  }
  gtorequal(A) {
    return !this.lt(A);
  }
  ltorequal(A) {
    return !this.gt(A);
  }
  and(A) {
    return n.toBoolean(A.OPERAND1) && n.toBoolean(A.OPERAND2);
  }
  nand(A) {
    return !n.toBoolean(A.OPERAND1) || !n.toBoolean(A.OPERAND2);
  }
  nor(A) {
    return !n.toBoolean(A.OPERAND1) && !n.toBoolean(A.OPERAND2);
  }
  xor(A) {
    const e = n.toBoolean(A.OPERAND1);
    const t = n.toBoolean(A.OPERAND2);
    if (e) {
      return !t;
    } else {
      return t;
    }
  }
  xnor(A) {
    return !this.xor(A);
  }
  or(A) {
    return n.toBoolean(A.OPERAND1) || n.toBoolean(A.OPERAND2);
  }
  not(A) {
    return !n.toBoolean(A.OPERAND);
  }
  random(A) {
    return this._random(A.FROM, A.TO);
  }
  _random(A, e) {
    const t = n.toNumber(A);
    const i = n.toNumber(e);
    const r = t <= i ? t : i;
    const o = t <= i ? i : t;
    if (r === o) {
      return r;
    } else if (n.isInt(A) && n.isInt(e)) {
      return r + Math.floor(Math.random() * (o + 1 - r));
    } else {
      return Math.random() * (o - r) + r;
    }
  }
  join(A) {
    return n.toString(A.STRING1) + n.toString(A.STRING2);
  }
  join3(A) {
    return (
      n.toString(A.STRING1) + n.toString(A.STRING2) + n.toString(A.STRING3)
    );
  }
  letterOf(A) {
    const e = n.toNumber(A.LETTER) - 1;
    const t = n.toString(A.STRING);
    if (e < 0 || e >= t.length) {
      return "";
    } else {
      return t.charAt(e);
    }
  }
  length(A) {
    return n.toString(A.STRING).length;
  }
  contains(A) {
    const e = function (A) {
      return n.toString(A).toLowerCase();
    };
    return e(A.STRING1).includes(e(A.STRING2));
  }
  mod(A) {
    const e = n.toNumber(A.NUM1);
    const t = n.toNumber(A.NUM2);
    let i = e % t;
    if (i / t < 0) {
      i += t;
    }
    return i;
  }
  round(A) {
    return Math.round(n.toNumber(A.NUM));
  }
  mathop(A) {
    const e = n.toString(A.OPERATOR).toLowerCase();
    const t = n.toNumber(A.NUM);
    switch (e) {
      case "abs":
        return Math.abs(t);
      case "floor":
        return Math.floor(t);
      case "ceiling":
        return Math.ceil(t);
      case "sqrt":
        return Math.sqrt(t);
      case "sin":
        return (
          Math.round(Math.sin((Math.PI * t) / 180) * 10000000000) / 10000000000
        );
      case "cos":
        return (
          Math.round(Math.cos((Math.PI * t) / 180) * 10000000000) / 10000000000
        );
      case "tan":
        return i.tan(t);
      case "asin":
        return (Math.asin(t) * 180) / Math.PI;
      case "acos":
        return (Math.acos(t) * 180) / Math.PI;
      case "atan":
        return (Math.atan(t) * 180) / Math.PI;
      case "ln":
        return Math.log(t);
      case "log":
        return Math.log(t) / Math.LN10;
      case "log2":
        return Math.log2(t);
      case "e ^":
        return Math.exp(t);
      case "10 ^":
        return Math.pow(10, t);
    }
    return 0;
  }
  advlog(A) {
    return Math.log(n.toNumber(A.NUM2)) / Math.log(n.toNumber(A.NUM1));
  }
};
