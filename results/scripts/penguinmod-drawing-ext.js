/**
 * @file penguinmod-drawing-ext.js
 * @tier extensions
 * @origin webpack module 68.js (webcrack-extracted)
 *
 * PenguinMod drawing extension. Provides advanced canvas drawing blocks including custom shapes, paths and transforms.
 */
import r from "../reverse-engineering/attempt2/webcrack-out/5.js";
import o from "./scratch-cast.js";
import s from "./scratch-block-types.js";
import a from "../reverse-engineering/attempt2/webcrack-out/248.js";
import B from "../reverse-engineering/attempt2/webcrack-out/51.js";
import c from "../reverse-engineering/attempt2/webcrack-out/250.js";
import g from "../reverse-engineering/attempt2/webcrack-out/113.js";

var n;
function i(A, e, t) {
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
g.IntermediateScript;
g.IntermediateRepresentation;
const E = (A) => {
  if (typeof A != "string") {
    r.warn(`sanitize got unexpected type: ${typeof A}`);
    A = "" + A;
  }
  return JSON.stringify(A).slice(1, -1);
};
const Q = "runtime.ext_pen";
const u = `${Q}._getPenState(target)`;
const l = Math.PI / 180;
const h = 180 / Math.PI;
const w = new a("factory");
const C = new a("fun");
const I = new a("gen");
class M {
  constructor(A, e) {
    this.source = A;
    this.type = e;
  }
  asNumber() {
    if (this.type === 1) {
      return this.source;
    } else if (this.type === 5) {
      return `(${this.source} || 0)`;
    } else {
      return `(+${this.source} || 0)`;
    }
  }
  asNumberOrNaN() {
    if (this.type === 1 || this.type === 5) {
      return this.source;
    } else {
      return `(+${this.source})`;
    }
  }
  asString() {
    if (this.type === 2) {
      return this.source;
    } else {
      return `("" + ${this.source})`;
    }
  }
  asBoolean() {
    if (this.type === 4) {
      return `toBoolean(${this.source})`;
    } else if (this.type === 2) {
      return `${this.source} === 'false' || ${this.source} === '0' ? false : true`;
    } else if (this.type === 1) {
      return `${this.source} !== 0`;
    } else if (this.type === 5) {
      return `(${this.source} || 0) !== 0`;
    } else {
      return this.source;
    }
  }
  asColor() {
    return this.asUnknown();
  }
  asUnknown() {
    return this.source;
  }
  asSafe() {
    return this.asUnknown();
  }
  isAlwaysNumber() {
    return this.type === 1;
  }
  isAlwaysNumberOrNaN() {
    return this.type === 1 || this.type === 5;
  }
  isNeverNumber() {
    return false;
  }
}
class d {
  constructor(A, e) {
    this.constantValue = A;
    this.safe = e;
  }
  asNumber() {
    const A = +this.constantValue;
    if (A) {
      return A.toString();
    } else if (Object.is(A, -0)) {
      return "-0";
    } else {
      return "0";
    }
  }
  asNumberOrNaN() {
    return this.asNumber();
  }
  asString() {
    return `"${E("" + this.constantValue)}"`;
  }
  asBoolean() {
    return o.toBoolean(this.constantValue).toString();
  }
  asColor() {
    if (/^#[0-9a-f]{6,8}$/i.test(this.constantValue)) {
      const A = this.constantValue.slice(1);
      return Number.parseInt(A, 16).toString();
    }
    return this.asUnknown();
  }
  asUnknown() {
    if (
      typeof this.constantValue == "number" ||
      typeof this.constantValue == "boolean"
    ) {
      return this.constantValue;
    }
    if (this.constantValue == null) {
      return "null";
    }
    if ((+this.constantValue).toString() === this.constantValue) {
      return this.constantValue;
    } else {
      return this.asString();
    }
  }
  asSafe() {
    if (this.safe) {
      return this.asUnknown();
    } else {
      return this.asString();
    }
  }
  isAlwaysNumber() {
    const A = +this.constantValue;
    return (
      !Number.isNaN(A) &&
      (A !== 0 || this.constantValue.toString().trim() !== "")
    );
  }
  isAlwaysNumberOrNaN() {
    return this.isAlwaysNumber();
  }
  isNeverNumber() {
    return Number.isNaN(+this.constantValue);
  }
}
class p {
  constructor(A) {
    this.source = A;
    this.type = 4;
    this._value = null;
  }
  setInput(A) {
    if (A instanceof p) {
      if (!A._value) {
        this.type = 4;
        this._value = null;
        return;
      }
      A = A._value;
    }
    this._value = A;
    this.type = A instanceof M ? A.type : 4;
  }
  asNumber() {
    if (this.type === 1) {
      return this.source;
    } else if (this.type === 5) {
      return `(${this.source} || 0)`;
    } else {
      return `(+${this.source} || 0)`;
    }
  }
  asNumberOrNaN() {
    if (this.type === 1 || this.type === 5) {
      return this.source;
    } else {
      return `(+${this.source})`;
    }
  }
  asString() {
    if (this.type === 2) {
      return this.source;
    } else {
      return `("" + ${this.source})`;
    }
  }
  asBoolean() {
    if (this.type === 3) {
      return this.source;
    } else {
      return `toBoolean(${this.source})`;
    }
  }
  asColor() {
    return this.asUnknown();
  }
  asUnknown() {
    return this.source;
  }
  asSafe() {
    return this.asUnknown();
  }
  isAlwaysNumber() {
    return !!this._value && this._value.isAlwaysNumber();
  }
  isAlwaysNumberOrNaN() {
    return !!this._value && this._value.isAlwaysNumberOrNaN();
  }
  isNeverNumber() {
    return !!this._value && this._value.isNeverNumber();
  }
}
const m = (A) => {
  const e = +A.constantValue;
  return !!e && e.toString() === A.constantValue.toString();
};
class f {
  constructor(A, e, t = false) {
    this.isLoop = A;
    this.isLastBlock = false;
    this.overrideLoop = t;
    this.importantData = {
      parents: [e],
    };
    if (A) {
      this.importantData.containedByLoop = A;
    }
    this.parent = e;
  }
  assignData(A) {
    if (A instanceof f) {
      (A = A.importantData).parents = A.parents.concat(
        this.importantData.parents,
      );
    }
    Object.assign(this.importantData, A);
  }
}
class F {
  constructor(A, e, t) {
    this.script = A;
    this.ir = e;
    this.target = t;
    this.source = "";
    this.variableInputs = {};
    this.isWarp = A.isWarp;
    this.isOptimized = A.isOptimized;
    this.optimizationUtil = A.optimizationUtil;
    this.isProcedure = A.isProcedure;
    this.warpTimer = A.warpTimer;
    this.frames = [];
    this.currentFrame = null;
    this.namesOfCostumesAndSounds = ((A) => {
      const e = new Set();
      for (const t of A.targets) {
        if (t.isOriginal) {
          const A = t.sprite;
          for (const t of A.costumes) {
            e.add(t.name);
          }
          for (const t of A.sounds) {
            e.add(t.name);
          }
        }
      }
      return e;
    })(t.runtime);
    this.localVariables = new a("a");
    this._setupVariablesPool = new a("b");
    this._setupVariables = {};
    this.descendedIntoModulo = false;
    this.isInHat = false;
    this.debug = this.target.runtime.debug;
  }
  static setExtensionJs(A, e) {
    F._extensionJSInfo[A] = e;
  }
  static hasExtensionJs(A) {
    return Boolean(F._extensionJSInfo[A]);
  }
  static getExtensionJs(A) {
    return F._extensionJSInfo[A];
  }
  static getExtensionImports() {
    return {
      Frame: f,
      TypedInput: M,
      VariableInput: p,
      ConstantInput: d,
      VariablePool: a,
      TYPE_NUMBER: 1,
      TYPE_STRING: 2,
      TYPE_BOOLEAN: 3,
      TYPE_UNKNOWN: 4,
      TYPE_NUMBER_NAN: 5,
    };
  }
  pushFrame(A) {
    this.frames.push(A);
    this.currentFrame = A;
  }
  popFrame() {
    this.frames.pop();
    this.currentFrame = this.frames[this.frames.length - 1];
  }
  isLastBlockInLoop() {
    for (let A = this.frames.length - 1; A >= 0; A--) {
      const e = this.frames[A];
      if (e.overrideLoop) {
        return false;
      }
      if (!e.isLastBlock) {
        return false;
      }
      if (e.isLoop) {
        return true;
      }
    }
    return false;
  }
  descendInput(A, e = false) {
    const t = String(A.kind).split(".")[0];
    const n = String(A.kind).replace(t + ".", "");
    if (F.hasExtensionJs(t) && F.getExtensionJs(t)[n]) {
      const e = F.getExtensionImports();
      const i = F.getExtensionJs(t)[n];
      let o = null;
      try {
        o = i(A, this, e);
      } catch (A) {
        r.warn(t + "_" + n, "failed to compile JavaScript;", A);
      }
      return o;
    }
    switch (A.kind) {
      case "args.boolean":
        return new M(`toBoolean(p${A.index})`, 3);
      case "args.stringNumber":
        return new M(`p${A.index}`, 4);
      case "compat":
        return new M(
          `(${this.generateCompatibilityLayerCall(A, false, null, e)})`,
          4,
        );
      case "constant":
        return this.safeConstantInput(A.value);
      case "counter.get":
        return new M("runtime.ext_scratch3_control._counter", 1);
      case "control.error":
        return new M("runtime.ext_scratch3_control._error", 2);
      case "control.isclone":
        return new M("(!target.isOriginal)", 3);
      case "math.polygon":
        let t = JSON.stringify(
          A.points.map((A, e) => ({
            x: `x${e}`,
            y: `y${e}`,
          })),
        );
        for (let e = 0; e < A.points.length; e++) {
          const n = A.points[e];
          const i = `"x${e}"`;
          const r = `"y${e}"`;
          t = t
            .replace(i, this.descendInput(n.x).asNumber())
            .replace(r, this.descendInput(n.y).asNumber());
        }
        return new M(t, 4);
      case "control.inlineStackOutput": {
        const e = this.source;
        this.source = "(yield* (function*() {";
        this.descendStack(
          A.code,
          new f(false, "control.inlineStackOutput", true),
        );
        this.source += "})())";
        const t = this.source;
        this.source = e;
        return new M(t, 4);
      }
      case "keyboard.pressed":
        return new M(
          `runtime.ioDevices.keyboard.getKeyIsDown(${this.descendInput(A.key).asSafe()})`,
          3,
        );
      case "list.contains":
        if (this.isOptimized) {
          return new M(
            `listContainsFastest(${this.referenceVariable(A.list)}, ${this.descendInput(A.item).asUnknown()})`,
            3,
          );
        } else {
          return new M(
            `listContains(${this.referenceVariable(A.list)}, ${this.descendInput(A.item).asUnknown()})`,
            3,
          );
        }
      case "list.contents":
        if (this.isOptimized) {
          return new M(
            `(${this.referenceVariable(A.list)}.value.join(' '))`,
            2,
          );
        } else {
          return new M(`listContents(${this.referenceVariable(A.list)})`, 2);
        }
      case "list.get": {
        const e = this.descendInput(A.index);
        if (c.supportsNullishCoalescing) {
          if (e.isAlwaysNumberOrNaN()) {
            return new M(
              `(${this.referenceVariable(A.list)}.value[(${e.asNumber()} | 0) - 1] ?? "")`,
              4,
            );
          }
          if (e instanceof d && e.constantValue === "last") {
            return new M(
              `(${this.referenceVariable(A.list)}.value[${this.referenceVariable(A.list)}.value.length - 1] ?? "")`,
              4,
            );
          }
        }
        if (this.isOptimized) {
          return new M(
            `(${this.referenceVariable(A.list)}.value[${e.asUnknown()} - 1] ?? "")`,
            4,
          );
        } else {
          return new M(
            `listGet(${this.referenceVariable(A.list)}.value, ${e.asUnknown()})`,
            4,
          );
        }
      }
      case "list.indexOf":
        return new M(
          `listIndexOf(${this.referenceVariable(A.list)}, ${this.descendInput(A.item).asUnknown()})`,
          1,
        );
      case "list.amountOf":
        return new M(
          `${this.referenceVariable(A.list)}.value.filter((x) => x == ${this.descendInput(A.value).asUnknown()}).length`,
          1,
        );
      case "list.length":
        return new M(`${this.referenceVariable(A.list)}.value.length`, 1);
      case "list.filteritem":
        return new M(
          '(thread._listFilterItem ?? [""])[(thread._listFilterItem ?? [""]).length - 1]',
          4,
        );
      case "list.filterindex":
        return new M(
          "(thread._listFilterIndex ?? [0])[(thread._listFilterIndex ?? [0]).length - 1]",
          1,
        );
      case "looks.size":
        return new M("target.size", 1);
      case "looks.tintColor":
        return new M(
          "runtime.ext_scratch3_looks.getTintColor(null, { target: target })",
          1,
        );
      case "looks.backdropName":
        return new M("stage.getCostumes()[stage.currentCostume].name", 2);
      case "looks.backdropNumber":
        return new M("(stage.currentCostume + 1)", 1);
      case "looks.costumeName":
        return new M("target.getCostumes()[target.currentCostume].name", 2);
      case "looks.costumeNumber":
        return new M("(target.currentCostume + 1)", 1);
      case "motion.direction":
        return new M("target.direction", 1);
      case "motion.x":
        if (this.isOptimized) {
          return new M("(target.x)", 1);
        } else {
          return new M("limitPrecision(target.x)", 1);
        }
      case "motion.y":
        if (this.isOptimized) {
          return new M("(target.y)", 1);
        } else {
          return new M("limitPrecision(target.y)", 1);
        }
      case "mouse.down":
        return new M("runtime.ioDevices.mouse.getIsDown()", 3);
      case "mouse.x":
        return new M("runtime.ioDevices.mouse.getScratchX()", 1);
      case "mouse.y":
        return new M("runtime.ioDevices.mouse.getScratchY()", 1);
      case "op.true":
        return new M("(true)", 3);
      case "op.false":
        return new M("(false)", 3);
      case "op.randbool":
        return new M("(Boolean(Math.round(Math.random())))", 3);
      case "pmEventsExpansion.broadcastFunction":
        const n = this.descendInput(A.broadcast).asString();
        let o = "(yield* (function*() {";
        o += `var broadcastVar = runtime.getTargetForStage().lookupBroadcastMsg("", ${n} );
`;
        o += "if (broadcastVar) broadcastVar.isSent = true;\n";
        const s = this.localVariables.next();
        o += `var ${s} = startHats("event_whenbroadcastreceived", { BROADCAST_OPTION: ${n} });
`;
        const a = this.localVariables.next();
        o += `for (const ${a} of ${s}) { ${a}.__evex_recievedDataa = '' };
`;
        o += `yield* waitThreads(${s});
`;
        if (this.isWarp) {
          o += "if (isStuck()) yield;\n";
        } else {
          o += "yield;\n";
        }
        this.resetVariableInputs();
        const B = this.localVariables.next();
        const g = this.localVariables.next();
        o += `var ${B} = undefined;
`;
        o += `for (var ${g} of ${s}) {`;
        o += `if (typeof ${g}.__evex_returnDataa !== 'undefined') {`;
        o += `return ${g}.__evex_returnDataa;
`;
        o += "}";
        o += "}";
        o += "return '';\n";
        o += "})())";
        return new M(o, 2);
      case "pmEventsExpansion.broadcastFunctionArgs": {
        const e = this.descendInput(A.broadcast).asString();
        let t = "(yield* (function*() {";
        const n = this.localVariables.next();
        t += `var broadcastVar = runtime.getTargetForStage().lookupBroadcastMsg("", ${e} );
`;
        t += "if (broadcastVar) broadcastVar.isSent = true;\n";
        t += `var ${n} = startHats("event_whenbroadcastreceived", { BROADCAST_OPTION: ${e} });
`;
        const i = this.localVariables.next();
        t += `for (const ${i} of ${n}) { ${i}.__evex_recievedDataa = ${this.descendInput(A.args).asString()} };
`;
        t += `yield* waitThreads(${n});
`;
        if (this.isWarp) {
          t += "if (isStuck()) yield;\n";
        } else {
          t += "yield;\n";
        }
        this.resetVariableInputs();
        const r = this.localVariables.next();
        const o = this.localVariables.next();
        t += `var ${r} = undefined;
`;
        t += `for (var ${o} of ${n}) {`;
        t += `if (typeof ${o}.__evex_returnDataa !== 'undefined') {`;
        t += `return ${o}.__evex_returnDataa;
`;
        t += "}";
        t += "}";
        t += "return '';\n";
        t += "})())";
        return new M(t, 2);
      }
      case "op.abs":
        return new M(`Math.abs(${this.descendInput(A.value).asNumber()})`, 1);
      case "op.acos":
        return new M(
          `(Math.acos(${this.descendInput(A.value).asNumber()}) * ${h})`,
          5,
        );
      case "op.add":
        return new M(
          `(${this.descendInput(A.left).asNumber()} + ${this.descendInput(A.right).asNumber()})`,
          5,
        );
      case "op.and":
        return new M(
          `(${this.descendInput(A.left).asBoolean()} && ${this.descendInput(A.right).asBoolean()})`,
          3,
        );
      case "op.asin":
        return new M(
          `(Math.asin(${this.descendInput(A.value).asNumber()}) * ${h})`,
          5,
        );
      case "op.atan":
        return new M(
          `(Math.atan(${this.descendInput(A.value).asNumber()}) * ${h})`,
          1,
        );
      case "op.ceiling":
        return new M(`Math.ceil(${this.descendInput(A.value).asNumber()})`, 1);
      case "op.contains":
        return new M(
          `(${this.descendInput(A.string).asString()}.toLowerCase().indexOf(${this.descendInput(A.contains).asString()}.toLowerCase()) !== -1)`,
          3,
        );
      case "op.cos":
        if (this.isOptimized) {
          const e = `${this.descendInput(A.value).asNumber()}`;
          return new M(
            `(Number.isInteger(${e}) ? runtime.optimizationUtil.cos[((${e} % 360) + 360) % 360] : (Math.round(Math.cos(${e} * ${l}) * 1e10) / 1e10))`,
            5,
          );
        }
        return new M(
          `(Math.round(Math.cos(${this.descendInput(A.value).asNumber()} * ${l}) * 1e10) / 1e10)`,
          5,
        );
      case "op.divide":
        return new M(
          `(${this.descendInput(A.left).asNumber()} / ${this.descendInput(A.right).asNumber()})`,
          5,
        );
      case "op.power":
        return new M(
          `(Math.pow(${this.descendInput(A.left).asNumber()}, ${this.descendInput(A.right).asNumber()}))`,
          5,
        );
      case "op.equals": {
        const e = this.descendInput(A.left);
        const t = this.descendInput(A.right);
        if (e.isNeverNumber() || t.isNeverNumber()) {
          return new M(
            `(${e.asString()}.toLowerCase() === ${t.asString()}.toLowerCase())`,
            3,
          );
        }
        const n = e.isAlwaysNumber();
        const i = t.isAlwaysNumber();
        if (
          (n && i) ||
          (n && e instanceof d && m(e)) ||
          (i && t instanceof d && m(t))
        ) {
          return new M(`(${e.asNumber()} === ${t.asNumber()})`, 3);
        } else {
          return new M(`compareEqual(${e.asUnknown()}, ${t.asUnknown()})`, 3);
        }
      }
      case "op.e^":
        return new M(`Math.exp(${this.descendInput(A.value).asNumber()})`, 1);
      case "op.floor":
        return new M(`Math.floor(${this.descendInput(A.value).asNumber()})`, 1);
      case "op.greater": {
        const e = this.descendInput(A.left);
        const t = this.descendInput(A.right);
        if (e.isAlwaysNumber() && t.isAlwaysNumberOrNaN()) {
          return new M(`(${e.asNumber()} > ${t.asNumberOrNaN()})`, 3);
        } else if (e.isAlwaysNumberOrNaN() && t.isAlwaysNumber()) {
          return new M(`!(${e.asNumberOrNaN()} <= ${t.asNumber()})`, 3);
        } else if (e.isNeverNumber() || t.isNeverNumber()) {
          return new M(
            `(${e.asString()}.toLowerCase() > ${t.asString()}.toLowerCase())`,
            3,
          );
        } else {
          return new M(
            `compareGreaterThan(${e.asUnknown()}, ${t.asUnknown()})`,
            3,
          );
        }
      }
      case "op.join":
        return new M(
          `(${this.descendInput(A.left).asString()} + ${this.descendInput(A.right).asString()})`,
          2,
        );
      case "op.expandjoin":
        for (var i = 0; i < A.strings.length; i++) {
          A.strings[i] = this.descendInput(A.strings[i]).asString();
        }
        return new M("(" + A.strings.join("+") + ")", 2);
      case "op.length":
        return new M(`${this.descendInput(A.string).asString()}.length`, 1);
      case "op.less": {
        const e = this.descendInput(A.left);
        const t = this.descendInput(A.right);
        if (e.isAlwaysNumberOrNaN() && t.isAlwaysNumber()) {
          return new M(`(${e.asNumberOrNaN()} < ${t.asNumber()})`, 3);
        } else if (e.isAlwaysNumber() && t.isAlwaysNumberOrNaN()) {
          return new M(`!(${e.asNumber()} >= ${t.asNumberOrNaN()})`, 3);
        } else if (e.isNeverNumber() || t.isNeverNumber()) {
          return new M(
            `(${e.asString()}.toLowerCase() < ${t.asString()}.toLowerCase())`,
            3,
          );
        } else {
          return new M(
            `compareLessThan(${e.asUnknown()}, ${t.asUnknown()})`,
            3,
          );
        }
      }
      case "op.letterOf":
        return new M(
          `((${this.descendInput(A.string).asString()})[(${this.descendInput(A.letter).asNumber()} | 0) - 1] || "")`,
          2,
        );
      case "op.ln":
        return new M(`Math.log(${this.descendInput(A.value).asNumber()})`, 5);
      case "op.log":
        return new M(
          `(Math.log(${this.descendInput(A.value).asNumber()}) / Math.LN10)`,
          5,
        );
      case "op.log2":
        return new M(`Math.log2(${this.descendInput(A.value).asNumber()})`, 5);
      case "op.advlog":
        return new M(
          `(Math.log(${this.descendInput(A.right).asNumber()}) / (Math.log(${this.descendInput(A.left).asNumber()}))`,
          5,
        );
      case "op.mod":
        this.descendedIntoModulo = true;
        return new M(
          `mod(${this.descendInput(A.left).asNumber()}, ${this.descendInput(A.right).asNumber()})`,
          5,
        );
      case "op.multiply":
        return new M(
          `(${this.descendInput(A.left).asNumber()} * ${this.descendInput(A.right).asNumber()})`,
          5,
        );
      case "op.not":
        return new M(`!${this.descendInput(A.operand).asBoolean()}`, 3);
      case "op.or":
        return new M(
          `(${this.descendInput(A.left).asBoolean()} || ${this.descendInput(A.right).asBoolean()})`,
          3,
        );
      case "op.random":
        if (A.useInts) {
          return new M(
            `randomInt(${this.descendInput(A.low).asNumber()}, ${this.descendInput(A.high).asNumber()})`,
            1,
          );
        } else if (A.useFloats) {
          return new M(
            `randomFloat(${this.descendInput(A.low).asNumber()}, ${this.descendInput(A.high).asNumber()})`,
            5,
          );
        } else {
          return new M(
            `runtime.ext_scratch3_operators._random(${this.descendInput(A.low).asUnknown()}, ${this.descendInput(A.high).asUnknown()})`,
            5,
          );
        }
      case "op.round":
        return new M(`Math.round(${this.descendInput(A.value).asNumber()})`, 1);
      case "op.sign":
        return new M(`Math.sign(${this.descendInput(A.value).asNumber()})`, 1);
      case "op.sin":
        if (this.isOptimized) {
          const e = `${this.descendInput(A.value).asNumber()}`;
          return new M(
            `(Number.isInteger(${e}) ? runtime.optimizationUtil.sin[((${e} % 360) + 360) % 360] : (Math.round(Math.sin(${e} * ${l}) * 1e10) / 1e10))`,
            5,
          );
        }
        return new M(
          `(Math.round(Math.sin(${this.descendInput(A.value).asNumber()} * ${l}) * 1e10) / 1e10)`,
          5,
        );
      case "op.sqrt":
        return new M(`Math.sqrt(${this.descendInput(A.value).asNumber()})`, 5);
      case "op.subtract":
        return new M(
          `(${this.descendInput(A.left).asNumber()} - ${this.descendInput(A.right).asNumber()})`,
          5,
        );
      case "op.tan":
        return new M(`tan(${this.descendInput(A.value).asNumber()})`, 5);
      case "op.10^":
        return new M(`(10 ** ${this.descendInput(A.value).asNumber()})`, 1);
      case "op.expandmath": {
        const e = A.operations;
        let t = "";
        let n = 0;
        for (i = 0; i < e.length; i++) {
          const A = e[i];
          e[i - 1];
          const r = A[1];
          if (r === "^") {
            t += "Math.pow(";
            t += this.descendInput(A[0]).asNumber();
            t += ",";
            n++;
          } else {
            for (t += this.descendInput(A[0]).asNumber(); n > 0;) {
              t += ")";
              n--;
            }
            if (r) {
              t += " " + r + " ";
            }
          }
        }
        return new M("(" + t + ")", 5);
      }
      case "op.expandBool": {
        const e = A.bools.map((A) => this.descendInput(A).asBoolean());
        let t = "";
        if (A.isOptimized) {
          for (let n = 0; n < e.length; n++) {
            t += e[n] + A.operators[n][0];
          }
          if (!A.isNormal) {
            t = `!(${t})`;
          }
        } else {
          let n = 0;
          for (let i = 0; i < e.length; i++) {
            const r = A.operators[i];
            const o = ["n", "N", "X"].includes(r[1]);
            if (o) {
              n++;
              t += "!(";
            }
            t += e[i];
            if (!o && n > 0) {
              n--;
              t += ")";
            }
            t += r[0];
          }
          while (n > 0) {
            n--;
            t += ")";
          }
        }
        return new M("(" + t + ")", 3);
      }
      case "op.expandCompare": {
        const e = A.bools.map((A) => this.descendInput(A).asUnknown());
        const t = [];
        for (let n = 0; n < e.length - 1; n++) {
          t.push("(" + e[n] + A.operators[n][0] + e[n + 1] + ")");
        }
        return new M("(" + t.join("&&") + ")", 3);
      }
      case "sensing.answer":
        return new M("runtime.ext_scratch3_sensing._answer", 2);
      case "sensing.colorTouchingColor":
        return new M(
          `target.colorIsTouchingColor(colorToList(${this.descendInput(A.target).asColor()}), colorToList(${this.descendInput(A.mask).asColor()}))`,
          3,
        );
      case "sensing.date":
        return new M("(new Date().getDate())", 1);
      case "sensing.dayofweek":
        return new M("(new Date().getDay() + 1)", 1);
      case "sensing.daysSince2000":
        return new M("daysSince2000()", 1);
      case "sensing.distance":
        return new M(`distance(${this.descendInput(A.target).asString()})`, 1);
      case "sensing.hour":
        return new M("(new Date().getHours())", 1);
      case "sensing.minute":
        return new M("(new Date().getMinutes())", 1);
      case "sensing.month":
        return new M("(new Date().getMonth() + 1)", 1);
      case "sensing.of": {
        const e = this.descendInput(A.object).asString();
        const t = A.property;
        if (A.object.kind === "constant") {
          const n = A.object.value === "_stage_";
          const i = n
            ? "stage"
            : this.evaluateOnce(`runtime.getSpriteTargetByName(${e})`);
          if (t === "volume") {
            return new M(`(${i} ? ${i}.volume : 0)`, 1);
          }
          if (n) {
            switch (t) {
              case "background #":
              case "backdrop #":
                return new M(`(${i}.currentCostume + 1)`, 1);
              case "backdrop name":
                return new M(`${i}.getCostumes()[${i}.currentCostume].name`, 2);
            }
          } else {
            switch (t) {
              case "x position":
                return new M(`(${i} ? ${i}.x : 0)`, 1);
              case "y position":
                return new M(`(${i} ? ${i}.y : 0)`, 1);
              case "direction":
                return new M(`(${i} ? ${i}.direction : 0)`, 1);
              case "costume #":
                return new M(`(${i} ? ${i}.currentCostume + 1 : 0)`, 1);
              case "costume name":
                return new M(
                  `(${i} ? ${i}.getCostumes()[${i}.currentCostume].name : 0)`,
                  4,
                );
              case "layer":
                return new M(`(${i} ? ${i}.getLayerOrder() : 0)`, 1);
              case "size":
                return new M(`(${i} ? ${i}.size : 0)`, 1);
            }
          }
          const r = this.evaluateOnce(
            `${i} && ${i}.lookupVariableByNameAndType("${E(t)}", "", true)`,
          );
          return new M(`(${r} ? ${r}.value : 0)`, 4);
        }
        return new M(
          `runtime.ext_scratch3_sensing.getAttributeOf({OBJECT: ${e}, PROPERTY: "${E(t)}" })`,
          4,
        );
      }
      case "sensing.second":
        return new M("(new Date().getSeconds())", 1);
      case "sensing.timestamp":
        return new M("(Date.now())", 1);
      case "sensing.touching":
        return new M(
          `target.isTouchingObject(${this.descendInput(A.object).asUnknown()})`,
          3,
        );
      case "sensing.touchingColor":
        return new M(
          `target.isTouchingColor(colorToList(${this.descendInput(A.color).asColor()}))`,
          3,
        );
      case "sensing.username":
        return new M("runtime.ioDevices.userData.getUsername()", 2);
      case "sensing.loggedin":
        return new M("runtime.ioDevices.userData.getLoggedIn()", 3);
      case "sensing.year":
        return new M("(new Date().getFullYear())", 1);
      case "timer.get":
        return new M("runtime.ioDevices.clock.projectTimer()", 1);
      case "tw.lastKeyPressed":
        return new M("runtime.ioDevices.keyboard.getLastKeyPressed()", 2);
      case "var.get":
        return this.descendVariable(A.variable);
      case "procedures.call": {
        const e = A.code;
        const t = A.variant;
        let n = "(";
        const i = this.ir.procedures[t];
        if (i.stack === null) {
          return new M('""', 2);
        }
        const r = !this.isWarp && e === this.script.procedureCode;
        const o = this.isInHat;
        if (r || o) {
          this.yieldNotWarp();
        }
        if (i.yields && ((n += "yield* "), !this.script.yields)) {
          throw new Error(
            "Script uses yielding procedure but is not marked as yielding.",
          );
        }
        n += `thread.procedures["${E(t)}"](`;
        if (i.arguments.length) {
          const e = [];
          for (const t of A.arguments) {
            if (t instanceof Array) {
              const A = this.source;
              this.source = "function*(thread, target, runtime, stage) {";
              const n = this.isWarp;
              this.isWarp = i.isWarp;
              this.descendStack(t, new f(false, undefined, true));
              this.isWarp = n;
              this.source += "}";
              e.push(this.source);
              this.source = A;
            } else {
              e.push(this.descendInput(t).asSafe());
            }
          }
          n += e.join(",");
        }
        n += "))";
        this.resetVariableInputs();
        return new M(n, 4);
      }
      case "noop":
        console.warn("unexpected noop");
        return new M('""', 4);
      case "tempVars.get": {
        const e = this.descendInput(A.var);
        const t = A.runtime
          ? "runtime.variables"
          : A.thread
            ? "thread.variables"
            : "tempVars";
        const n = this.isOptimized
          ? `${t}[${e.asString()}]`
          : `get(${t}, ${e.asString()})`;
        if (c.supportsNullishCoalescing) {
          return new M(`(${n} ?? "")`, 4);
        } else {
          return new M(`nullish(${n}, "")`, 4);
        }
      }
      case "tempVars.exists": {
        const e = this.descendInput(A.var);
        const t = A.runtime
          ? "runtime.variables"
          : A.thread
            ? "thread.variables"
            : "tempVars";
        const n = this.isOptimized
          ? `${e.asString()} in ${t}`
          : `includes(${t}, ${e.asString()})`;
        return new M(n, 3);
      }
      case "tempVars.all":
        const Q = A.runtime
          ? "runtime.variables"
          : A.thread
            ? "thread.variables"
            : "tempVars";
        if (A.runtime || A.thread) {
          return new M(`Object.keys(${Q}).join(',')`, 2);
        } else {
          return new M("JSON.stringify(Object.keys(tempVars))", 2);
        }
      case "control.dualBlock":
        return new M('"dual block works!"', 2);
      case "control.fromToIndex":
        return new M(
          '(typeof _pmControlFromToIndex !== "undefined" ? _pmControlFromToIndex : 0)',
          1,
        );
      default:
        r.warn(`JS: Unknown input: ${A.kind}`, A);
        throw new Error(`JS: Unknown input: ${A.kind}`);
    }
  }
  descendStackedBlock(A) {
    const e = String(A.kind).split(".")[0];
    const t = String(A.kind).replace(e + ".", "");
    if (F.hasExtensionJs(e) && F.getExtensionJs(e)[t]) {
      const n = F.getExtensionImports();
      const i = F.getExtensionJs(e)[t];
      try {
        i(A, this, n);
      } catch (A) {
        r.warn(e + "_" + t, "failed to compile JavaScript;", A);
      }
    } else {
      switch (A.kind) {
        case "your mom":
          const e = "https://penguinmod.com/dump/urmom-your-mom.mp4";
          const t = "https://penguinmod.com/dump/chips.mp4";
          const n = "https://penguinmod.com/dump/MISTER_BEAST.webm";
          const i = (A) =>
            `\`<video src="${A}" height="\${height}" autoplay loop style="alignment:center;"></video>\``;
          this.source += `
            const stage = document.getElementsByClassName('stage_stage_1fD7k box_box_2jjDp')[0].children[0]
            const height = stage.children[0].style.height
            stage.innerHTML = ${i(e)}
            runtime.on('PROJECT_STOP_ALL', () => document.body.innerHTML = ${i(t)})
            stage.children[0].addEventListener('mousedown', () => stage.innerHTML = ${i(n)});
            `;
          break;
        case "args.command":
          if (A.index !== -1) {
            let e = this.localVariables.next();
            this.source += `let ${e} = yield* (p${A.index} || function*(){})(thread, target, runtime, stage);
`;
            this.source += `if (${e} !== undefined) { return ${e}; };
`;
          }
          break;
        case "addons.call": {
          const e = this.descendInputRecord(A.arguments);
          const t = `runtime.getAddonBlock("${E(A.code)}").callback`;
          const n = `"${E(A.blockId)}"`;
          this.source += `yield* executeInCompatibilityLayer(${e}, ${t}, ${this.isWarp}, false, ${n});
`;
          break;
        }
        case "compat": {
          const e = this.isLastBlockInLoop();
          const t = A.blockType;
          if (t === s.COMMAND || t === s.HAT) {
            this.source += `${this.generateCompatibilityLayerCall(A, e)};
`;
          } else {
            if (t !== s.CONDITIONAL && t !== s.LOOP) {
              throw new Error(`Unknown block type: ${t}`);
            }
            {
              const e = this.localVariables.next();
              const n = "compatLoopLabel" + e;
              this.source += `const ${e} = createBranchInfo(${t === s.LOOP});
`;
              this.source += `${n}: while (${e}.branch = +(${this.generateCompatibilityLayerCall(A, false, e)})) {
`;
              this.source += `switch (${e}.branch) {
`;
              this.compatBranchInfo = {
                node: A,
                branchVar: e,
                label: n,
              };
              for (let e = 0; e < A.substacks.length; e++) {
                this.source += `case ${e + 1}: {
`;
                this.descendStack(A.substacks[e], new f(false));
                this.source += "break;\n";
                this.source += "}\n";
              }
              this.source += "}\n";
              this.source += `if (${e}.onEnd[0]) yield ${e}.onEnd.shift()(${e});
`;
              this.source += `if (!${e}.isLoop) break;
`;
              this.yieldLoop();
              this.source += "}\n";
              this.compatBranchInfo = undefined;
            }
          }
          if (e) {
            this.source +=
              "if (hasResumedFromPromise) {hasResumedFromPromise = false;continue;}\n";
          }
          break;
        }
        case "procedures.set":
          const o = this.descendInput(A.val);
          const a = A.param.index;
          if (a !== undefined) {
            this.source += `p${a} = ${o.asSafe()};
`;
          }
          break;
        case "control.createClone":
          this.source += `runtime.ext_scratch3_control._createClone(${this.descendInput(A.target).asString()}, target);
`;
          break;
        case "control.deleteClone":
          this.source += "if (!target.isOriginal) {\n";
          this.source += "  runtime.disposeTarget(target);\n";
          this.source += "  runtime.stopForTarget(target);\n";
          this.retire();
          this.source += "}\n";
          break;
        case "control.for": {
          this.resetVariableInputs();
          const e = this.localVariables.next();
          this.source += `var ${e} = 0; `;
          this.source += `while (${e} < ${this.descendInput(A.count).asNumber()}) { `;
          this.source += `${e}++; `;
          this.source += `${this.referenceVariable(A.variable)}.value = ${e};
`;
          this.descendStack(A.do, new f(true, "control.for"));
          this.yieldLoop();
          this.source += "}\n";
          break;
        }
        case "control.switch":
          this.source += `switch (${this.descendInput(A.test).asString()}) {
`;
          this.descendStack(A.conditions, new f(false, "control.switch"));
          if (A.default.length) {
            this.source += "default:\n";
            this.descendStack(A.default, new f(false, "control.switch"));
          }
          this.source += "}\n";
          break;
        case "control.case":
          if (this.currentFrame.parent !== "control.switch") {
            this.source +=
              'throw \'All "case" blocks must be inside of a "switch" block.\';\n';
            break;
          }
          this.source += `case ${this.descendInput(A.condition).asString()}:
`;
          if (!A.runsNext) {
            const e = new f(false, "control.case");
            e.assignData({
              containedByCase: true,
            });
            this.descendStack(A.code, e);
            this.source += "break;\n";
          }
          break;
        case "control.allAtOnce": {
          const e = this.isWarp;
          this.isWarp = true;
          this.descendStack(A.code, new f(false, "control.allAtOnce"));
          this.isWarp = e;
          break;
        }
        case "control.newScript": {
          const A = this.localVariables.next();
          const e = this.localVariables.next();
          this.source += `var ${A} = thread.peekStack();
`;
          this.source += `var ${e} = thread.target.blocks.getBranch(${A}, 0);
`;
          this.source += `if (${e}) {`;
          this.source += `runtime._pushThread(${e}, target, {});
`;
          this.source += "}";
          break;
        }
        case "control.exitCase":
          if (!this.currentFrame.importantData.containedByCase) {
            this.source +=
              'throw \'All "exit case" blocks must be inside of a "case" block.\';\n';
            break;
          }
          this.source += "break;\n";
          break;
        case "control.exitLoop":
          if (this.currentFrame.importantData.containedByLoop) {
            this.source += "break;\n";
          } else if (this.compatBranchInfo) {
            this.source += `break ${this.compatBranchInfo.label};
`;
          } else {
            this.source += `yield* executeInCompatibilityLayer({}, runtime.getOpcodeFunction("control_exitLoop"), false, false, "${A.id}", null);
`;
          }
          break;
        case "control.continueLoop":
          if (this.currentFrame.importantData.containedByLoop) {
            this.source += "continue;\n";
          } else if (this.compatBranchInfo) {
            this.source += `continue ${this.compatBranchInfo.label};
`;
          } else {
            this.source += `yield* executeInCompatibilityLayer({}, runtime.getOpcodeFunction("control_exitLoop"), false, false, "${A.id}", null);
`;
          }
          break;
        case "control.if":
          this.source += `if (${this.descendInput(A.condition).asBoolean()}) {
`;
          this.descendStack(A.whenTrue, new f(false, "control.if"));
          if (A.whenFalse.length) {
            this.source += "} else {\n";
            this.descendStack(A.whenFalse, new f(false, "control.if"));
          }
          this.source += "}\n";
          break;
        case "control.expandableIf": {
          const e = A.branches;
          for (let A = 0; A < e.length; A++) {
            const t = e[A];
            const n = A === 0;
            const i = A + 1 === e.length;
            const r = t[0].value === null;
            this.source += n ? "if " : i && r ? "else " : "else if ";
            if (t === null) {
              this.source += i && r ? "{}\n" : "(false) {}\n";
            } else {
              this.source += r
                ? "{\n"
                : `(${this.descendInput(t[0]).asBoolean()}) {
`;
              if (t[1][0]) {
                this.descendStack(t[1], new f(false, "control.if"));
              }
              this.source += "} ";
            }
          }
          break;
        }
        case "control.trycatch":
          this.source += "try {\n";
          this.descendStack(A.try, new f(false, "control.trycatch"));
          const B = this.localVariables.next();
          this.source += `} catch (${B}) {
`;
          this.source += `runtime.ext_scratch3_control._error = String(${B});
`;
          this.descendStack(A.catch, new f(false, "control.trycatch"));
          this.source += "}\n";
          break;
        case "control.throwError": {
          const e = this.descendInput(A.error).asString();
          this.source += `throw ${e};
`;
          break;
        }
        case "control.repeat": {
          const e = this.localVariables.next();
          this.source += `for (var ${e} = ${this.descendInput(A.times).asNumber()}; ${e} >= 0.5; ${e}--) {
`;
          this.descendStack(A.do, new f(true, "control.repeat"));
          this.yieldLoop();
          this.source += "}\n";
          break;
        }
        case "control.repeatForSeconds": {
          const e = this.localVariables.next();
          this.source += "thread.timer2 = timer();\n";
          this.source += `var ${e} = Math.max(0, 1000 * ${this.descendInput(A.times).asNumber()});
`;
          this.requestRedraw();
          this.source += `while (thread.timer2.timeElapsed() < ${e}) {
`;
          this.descendStack(A.do, new f(true, "control.repeatForSeconds"));
          this.yieldLoop();
          this.source += "}\n";
          this.source += "thread.timer2 = null;\n";
          break;
        }
        case "control.stopAll":
          this.source += "runtime.stopAll();\n";
          this.retire();
          break;
        case "control.stopOthers":
          this.source += "runtime.stopForTarget(target, thread);\n";
          break;
        case "control.stopScript":
          if (this.isProcedure) {
            this.source += "return;\n";
          } else {
            this.retire();
          }
          break;
        case "control.wait": {
          const e = this.localVariables.next();
          this.source += "thread.timer = timer();\n";
          this.source += `var ${e} = Math.max(0, 1000 * ${this.descendInput(A.seconds).asNumber()});
`;
          this.requestRedraw();
          this.yieldNotWarp();
          this.source += `while (thread.timer.timeElapsed() < ${e}) {
`;
          this.yieldStuckOrNotWarp();
          this.source += "}\n";
          this.source += "thread.timer = null;\n";
          break;
        }
        case "control.waitTick":
          this.yieldNotWarp();
          break;
        case "control.waitUntil":
          this.resetVariableInputs();
          this.source += `while (!${this.descendInput(A.condition).asBoolean()}) {
`;
          this.yieldStuckOrNotWarp();
          this.source += "}\n";
          break;
        case "control.waitOrUntil": {
          const e = this.localVariables.next();
          const t = this.descendInput(A.condition).asBoolean();
          this.source += "thread.timer = timer();\n";
          this.source += `var ${e} = Math.max(0, 1000 * ${this.descendInput(A.seconds).asNumber()});
`;
          this.requestRedraw();
          this.yieldNotWarp();
          this.source += `while ((thread.timer.timeElapsed() < ${e}) && (!(${t}))) {
`;
          this.yieldStuckOrNotWarp();
          this.source += "}\n";
          this.source += "thread.timer = null;\n";
          break;
        }
        case "control.while":
          this.resetVariableInputs();
          this.source += `while (${this.descendInput(A.condition).asBoolean()}) {
`;
          this.descendStack(A.do, new f(true, "control.while"));
          if (A.warpTimer) {
            this.yieldStuckOrNotWarp();
          } else {
            this.yieldLoop();
          }
          this.source += "}\n";
          break;
        case "control.fromTo": {
          this.resetVariableInputs();
          const e = this.localVariables.next();
          const t = this.localVariables.next();
          const n = this.localVariables.next();
          this.source += `var ${e} = ${this.descendInput(A.from).asNumber()};
`;
          this.source += `var ${t} = ${this.descendInput(A.to).asNumber()};
`;
          this.source += `for (var ${n} = ${e}; ${n} <= ${t}; ${n}++) {
`;
          this.source += `let _pmControlFromToIndex = ${n};
`;
          this.descendStack(A.do, new f(true, "control.fromTo"));
          this.yieldLoop();
          this.source += "}\n";
          break;
        }
        case "control.runAsSprite":
          const c = "runtime.getTargetForStage()";
          const g = this.descendInput(A.sprite).asString();
          const l = g === '"_stage_"';
          const h = this.localVariables.next();
          this.source += `const ${h} = target;
`;
          this.source += "try {\n";
          const w = this.localVariables.next();
          this.source += `var ${w} = ${g};
`;
          const C = l
            ? c
            : `runtime.getSpriteTargetByName(${w}) || runtime.getTargetById(${w})`;
          this.source += `const target = (${C});
`;
          this.source += "if (target) {\n";
          this.source += "thread.target = target;\n";
          const I = this.localVariables.next();
          const M = this.localVariables.next();
          this.source += `var ${I} = thread.spoofing;
`;
          this.source += `var ${M} = thread.spoofTarget;
`;
          this.source += "thread.spoofing = true;\n";
          this.source += "thread.spoofTarget = target;\n";
          this.descendStack(A.substack, new f(false, "control.runAsSprite"));
          this.source += `thread.target = ${h};
`;
          this.source += `thread.spoofing = ${I};
`;
          this.source += `thread.spoofTarget = ${M};
`;
          this.source += "}\n";
          this.source +=
            "} catch (e) {\nconsole.log('as sprite function failed;', e);\n";
          this.source += `thread.target = ${h};
`;
          this.source += `thread.spoofing = ${I};
`;
          this.source += `thread.spoofTarget = ${M};
`;
          this.source += "}\n";
          break;
        case "counter.clear":
          this.source += "runtime.ext_scratch3_control._counter = 0;\n";
          break;
        case "counter.increment":
          this.source += "runtime.ext_scratch3_control._counter++;\n";
          break;
        case "counter.decrement":
          this.source += "runtime.ext_scratch3_control._counter--;\n";
          break;
        case "counter.set":
          this.source += `runtime.ext_scratch3_control._counter = ${this.descendInput(A.value).asNumber()};
`;
          break;
        case "hat.edge":
          this.isInHat = true;
          this.source += "{\n";
          this.source += `const resolvedValue = ${this.descendInput(A.condition).asBoolean()};
`;
          this.source += `const id = "${E(A.id)}";
`;
          this.source +=
            "const hasOldEdgeValue = target.hasEdgeActivatedValue(id);\n";
          this.source +=
            "const oldEdgeValue = target.updateEdgeActivatedValue(id, resolvedValue);\n";
          this.source +=
            "const edgeWasActivated = hasOldEdgeValue ? (!oldEdgeValue && resolvedValue) : resolvedValue;\n";
          this.source += "if (!edgeWasActivated) {\n";
          this.retire();
          this.source += "}\n";
          this.source += "yield;\n";
          this.source += "}\n";
          this.isInHat = false;
          break;
        case "hat.predicate":
          this.isInHat = true;
          this.source += `if (!${this.descendInput(A.condition).asBoolean()}) {
`;
          this.retire();
          this.source += "}\n";
          this.source += "yield;\n";
          this.isInHat = false;
          break;
        case "event.broadcast": {
          const e = this.descendInput(A.broadcast).asString();
          this.source += `var broadcastVar = runtime.getTargetForStage().lookupBroadcastMsg("", ${e});
`;
          this.source += "if (broadcastVar) broadcastVar.isSent = true;\n";
          this.source += `startHats("event_whenbroadcastreceived", { BROADCAST_OPTION: ${e} });
`;
          this.resetVariableInputs();
          break;
        }
        case "event.broadcastAndWait": {
          const e = this.descendInput(A.broadcast).asString();
          this.source += `var broadcastVar = runtime.getTargetForStage().lookupBroadcastMsg("", ${e});
`;
          this.source += "if (broadcastVar) broadcastVar.isSent = true;\n";
          this.source += `yield* waitThreads(startHats("event_whenbroadcastreceived", { BROADCAST_OPTION: ${e} }));
`;
          this.yielded();
          break;
        }
        case "list.forEach": {
          const e = this.referenceVariable(A.list);
          const t = this.descendVariable(A.variable);
          const n = A.num ? "index + 1" : "value";
          this.source += `for (let index = 0; index < ${e}.value.length; index++) {const value = ${e}.value[index];
${t.source} = ${n};
`;
          this.descendStack(A.do, new f(true, "list.forEach"));
          this.source += "};\n";
          break;
        }
        case "list.add": {
          const e = this.referenceVariable(A.list);
          this.source += `${e}.value.push(${this.descendInput(A.item).asSafe()});
`;
          this.source += `${e}._monitorUpToDate = false;
`;
          break;
        }
        case "list.delete": {
          const e = this.referenceVariable(A.list);
          const t = this.descendInput(A.index);
          if (t instanceof d) {
            if (t.constantValue === "last") {
              this.source += `${e}.value.pop();
`;
              this.source += `${e}._monitorUpToDate = false;
`;
              break;
            }
            if (+t.constantValue == 1) {
              this.source += `${e}.value.shift();
`;
              this.source += `${e}._monitorUpToDate = false;
`;
              break;
            }
          }
          this.source += `listDelete(${e}, ${t.asUnknown()});
`;
          break;
        }
        case "list.deleteAll":
          this.source += `${this.referenceVariable(A.list)}.value = [];
`;
          break;
        case "list.shift": {
          const e = this.referenceVariable(A.list);
          const t = this.descendInput(A.index).asNumber();
          if (t <= 0) {
            break;
          }
          this.source += `${e}.value = ${e}.value.slice(${t});
`;
          this.source += `${e}._monitorUpToDate = false;
`;
          break;
        }
        case "list.hide":
          this.source += `runtime.monitorBlocks.changeBlock({ id: "${E(A.list.id)}", element: "checkbox", value: false }, runtime);
`;
          break;
        case "list.insert": {
          const e = this.referenceVariable(A.list);
          const t = this.descendInput(A.index);
          const n = this.descendInput(A.item);
          if (t instanceof d && +t.constantValue == 1) {
            this.source += `${e}.value.unshift(${n.asSafe()});
`;
            this.source += `${e}._monitorUpToDate = false;
`;
            break;
          }
          this.source += `listInsert(${e}, ${t.asUnknown()}, ${n.asSafe()});
`;
          break;
        }
        case "list.replace":
          this.source += `listReplace(${this.referenceVariable(A.list)}, ${this.descendInput(A.index).asUnknown()}, ${this.descendInput(A.item).asSafe()});
`;
          break;
        case "list.show":
          this.source += `runtime.monitorBlocks.changeBlock({ id: "${E(A.list.id)}", element: "checkbox", value: true }, runtime);
`;
          break;
        case "list.filter":
          const p = this.localVariables.next();
          this.source += `var ${p} = [];
`;
          const m = this.localVariables.next();
          this.source += `var ${m} = [...${this.referenceVariable(A.list)}.value];
`;
          this.source += "thread._listFilterItem ??= [];\n";
          this.source += "thread._listFilterIndex ??= [];\n";
          this.source += 'thread._listFilterItem.push("");\n';
          this.source += "thread._listFilterIndex.push(0);\n";
          let F = "thread._listFilterIndex[thread._listFilterIndex.length-1]";
          let D = "thread._listFilterItem[thread._listFilterItem.length-1]";
          this.source += `for (${F} = 1; ${F} <= ${m}.length; ${F}++) {
`;
          this.source += `    ${D} = ${m}[${F} - 1];
`;
          this.source += `    if (${this.descendInput(A.bool).asBoolean()}) ${p}.push(${D});
`;
          this.source += "};\n";
          this.source += `${this.referenceVariable(A.list)}.value = ${p};
`;
          this.source += "thread._listFilterItem.pop();\n";
          this.source += "thread._listFilterIndex.pop();\n";
          break;
        case "looks.backwardLayers":
          if (!this.target.isStage) {
            this.source += `target.goBackwardLayers(${this.descendInput(A.layers).asNumber()});
`;
          }
          break;
        case "looks.clearEffects":
          this.source +=
            "target.clearEffects();\nruntime.ext_scratch3_looks._resetBubbles(target);\n";
          break;
        case "looks.changeEffect":
          if (this.target.effects.hasOwnProperty(A.effect)) {
            this.source += `target.setEffect("${E(A.effect)}", runtime.ext_scratch3_looks.clampEffect("${E(A.effect)}", ${this.descendInput(A.value).asNumber()} + target.effects["${E(A.effect)}"]));
`;
          }
          break;
        case "looks.changeSize":
          this.source += `target.setSize(target.size + ${this.descendInput(A.size).asNumber()});
`;
          break;
        case "looks.forwardLayers":
          if (!this.target.isStage) {
            this.source += `target.goForwardLayers(${this.descendInput(A.layers).asNumber()});
`;
          }
          break;
        case "looks.goToBack":
          if (!this.target.isStage) {
            this.source += "target.goToBack();\n";
          }
          break;
        case "looks.goToFront":
          if (!this.target.isStage) {
            this.source += "target.goToFront();\n";
          }
          break;
        case "looks.targetFront":
          if (!this.target.isStage) {
            const e = this.descendInput(A.layers).asString();
            const t = this.localVariables.next();
            const n = this.localVariables.next();
            const i = this.localVariables.next();
            this.source += `const ${t} = runtime.getSpriteTargetByName(${e});
`;
            this.source += `if (${t}) {
`;
            this.source += `const ${i} = target.getLayerOrder();
`;
            this.source += `const ${n} = ${t}.getLayerOrder();
`;
            this.source += `if (${n} > ${i}) target.goForwardLayers(${n} - ${i});
`;
            this.source += `else target.goForwardLayers(${n} - ${i} + 1);
`;
            this.source += "}\n";
          }
          break;
        case "looks.targetBack":
          if (!this.target.isStage) {
            const e = this.descendInput(A.layers).asString();
            const t = this.localVariables.next();
            const n = this.localVariables.next();
            const i = this.localVariables.next();
            this.source += `const ${t} = runtime.getSpriteTargetByName(${e});
`;
            this.source += `if (${t}) {
`;
            this.source += `const ${i} = target.getLayerOrder();
`;
            this.source += `const ${n} = ${t}.getLayerOrder();
`;
            this.source += `if (${n} > ${i}) target.goForwardLayers(${n} - ${i} - 1);
`;
            this.source += `else target.goForwardLayers(${n} - ${i});
`;
            this.source += "}\n";
          }
          break;
        case "looks.hide":
          this.source += "target.setVisible(false);\n";
          this.source += "runtime.ext_scratch3_looks._renderBubble(target);\n";
          break;
        case "looks.nextBackdrop":
          this.source +=
            "runtime.ext_scratch3_looks._setBackdrop(stage, stage.currentCostume + 1, true);\n";
          break;
        case "looks.nextCostume":
          this.source += "target.setCostume(target.currentCostume + 1);\n";
          break;
        case "looks.setEffect":
          if (this.target.effects.hasOwnProperty(A.effect)) {
            this.source += `target.setEffect("${E(A.effect)}", runtime.ext_scratch3_looks.clampEffect("${E(A.effect)}", ${this.descendInput(A.value).asNumber()}));
`;
          }
          break;
        case "looks.setSize":
          this.source += `target.setSize(${this.descendInput(A.size).asNumber()});
`;
          break;
        case "looks.setFont":
          this.source += `runtime.ext_scratch3_looks.setFont({ font: ${this.descendInput(A.font).asString()}, size: ${this.descendInput(A.size).asNumber()} }, { target: target });
`;
          break;
        case "looks.setColor":
          this.source += `runtime.ext_scratch3_looks.setColor({ prop: "${E(A.prop)}", color: ${this.descendInput(A.color).asColor()} }, { target: target });
`;
          break;
        case "looks.setTintColor":
          this.source += `runtime.ext_scratch3_looks.setTintColor({ color: ${this.descendInput(A.color).asColor()} }, { target: target });
`;
          break;
        case "looks.setShape":
          this.source += `runtime.ext_scratch3_looks.setShape({ prop: "${E(A.prop)}", color: ${this.descendInput(A.value).asColor()} }, { target: target });
`;
          break;
        case "looks.show":
          this.source += "target.setVisible(true);\n";
          this.source += "runtime.ext_scratch3_looks._renderBubble(target);\n";
          break;
        case "looks.switchBackdrop":
          this.source += `runtime.ext_scratch3_looks._setBackdrop(stage, ${this.descendInput(A.backdrop).asSafe()});
`;
          break;
        case "looks.switchCostume":
          this.source += `runtime.ext_scratch3_looks._setCostume(target, ${this.descendInput(A.costume).asSafe()});
`;
          break;
        case "motion.changeX":
          this.source += `target.setXY(target.x + ${this.descendInput(A.dx).asNumber()}, target.y);
`;
          break;
        case "motion.changeY":
          this.source += `target.setXY(target.x, target.y + ${this.descendInput(A.dy).asNumber()});
`;
          break;
        case "motion.ifOnEdgeBounce":
          this.source +=
            "runtime.ext_scratch3_motion._ifOnEdgeBounce(target);\n";
          break;
        case "motion.setDirection":
          this.source += `target.setDirection(${this.descendInput(A.direction).asNumber()});
`;
          break;
        case "motion.setRotationStyle":
          this.source += `target.setRotationStyle("${E(A.style)}");
`;
          break;
        case "motion.setX":
        case "motion.setY":
        case "motion.setXY": {
          this.descendedIntoModulo = false;
          const e = "x" in A ? this.descendInput(A.x).asNumber() : "target.x";
          const t = "y" in A ? this.descendInput(A.y).asNumber() : "target.y";
          this.source += `target.setXY(${e}, ${t});
`;
          if (this.descendedIntoModulo) {
            this.source +=
              "if (target.interpolationData) target.interpolationData = null;\n";
          }
          break;
        }
        case "motion.step":
          this.source += `runtime.ext_scratch3_motion._moveSteps(${this.descendInput(A.steps).asNumber()}, target);
`;
          break;
        case "noop":
          console.warn("unexpected noop");
          break;
        case "pen.clear":
          this.source += `${Q}.clear();
`;
          break;
        case "pen.down":
          this.source += `${Q}._penDown(target);
`;
          break;
        case "pen.changeParam":
          this.source += `${Q}._setOrChangeColorParam(${this.descendInput(A.param).asString()}, ${this.descendInput(A.value).asNumber()}, ${u}, true);
`;
          break;
        case "pen.changeSize":
          this.source += `${Q}._changePenSizeBy(${this.descendInput(A.size).asNumber()}, target);
`;
          break;
        case "pen.legacyChangeHue":
          this.source += `${Q}._changePenHueBy(${this.descendInput(A.hue).asNumber()}, target);
`;
          break;
        case "pen.legacyChangeShade":
          this.source += `${Q}._changePenShadeBy(${this.descendInput(A.shade).asNumber()}, target);
`;
          break;
        case "pen.legacySetHue":
          this.source += `${Q}._setPenHueToNumber(${this.descendInput(A.hue).asNumber()}, target);
`;
          break;
        case "pen.legacySetShade":
          this.source += `${Q}._setPenShadeToNumber(${this.descendInput(A.shade).asNumber()}, target);
`;
          break;
        case "pen.setColor":
          this.source += `${Q}._setPenColorToColor(${this.descendInput(A.color).asColor()}, target);
`;
          break;
        case "pen.setParam":
          this.source += `${Q}._setOrChangeColorParam(${this.descendInput(A.param).asString()}, ${this.descendInput(A.value).asNumber()}, ${u}, false);
`;
          break;
        case "pen.setSize":
          this.source += `${Q}._setPenSizeTo(${this.descendInput(A.size).asNumber()}, target);
`;
          break;
        case "pen.stamp":
          this.source += `${Q}._stamp(target);
`;
          break;
        case "pen.up":
          this.source += `${Q}._penUp(target);
`;
          break;
        case "procedures.return":
          if (A.isDefineClicked) {
            this.retire();
          } else {
            this.source += `return ${this.descendInput(A.return).asUnknown()};
`;
          }
          break;
        case "procedures.call": {
          const e = A.code;
          const t = A.variant;
          const n = this.ir.procedures[t];
          if (n.stack === null) {
            break;
          }
          if (!this.isWarp && e === this.script.procedureCode) {
            this.yieldNotWarp();
          }
          let i = this.localVariables.next();
          this.source += `let ${i} = `;
          if (n.yields && ((this.source += "yield* "), !this.script.yields)) {
            throw new Error(
              "Script uses yielding procedure but is not marked as yielding.",
            );
          }
          this.source += `thread.procedures["${E(t)}"](`;
          if (n.arguments.length) {
            const e = [];
            for (const t of A.arguments) {
              if (t instanceof Array) {
                const A = this.source;
                this.source = "function*(thread, target, runtime, stage) {";
                const i = this.isWarp;
                this.isWarp = n.isWarp;
                this.descendStack(t, new f(false, undefined, true));
                this.isWarp = i;
                this.source += "}";
                e.push(this.source);
                this.source = A;
              } else {
                e.push(this.descendInput(t).asSafe());
              }
            }
            this.source += e.join(",");
          }
          this.source += ");\n";
          const r = this.ir.procedures[this.script.procedureVariant];
          if (r && !r.returns) {
            this.source += `if (${i}) { return ${i}; };
`;
          }
          if (A.type === "hat") {
            throw new Error("Custom hat blocks are not supported");
          }
          this.resetVariableInputs();
          break;
        }
        case "timer.reset":
          this.source += "runtime.ioDevices.clock.resetProjectTimer();\n";
          break;
        case "tw.debugger":
          this.source += "debugger;\n";
          break;
        case "var.hide":
          this.source += `runtime.monitorBlocks.changeBlock({ id: "${E(A.variable.id)}", element: "checkbox", value: false }, runtime);
`;
          break;
        case "var.set": {
          const e = this.descendVariable(A.variable);
          const t = this.descendInput(A.value);
          e.setInput(t);
          this.source += `${e.source} = ${t.asSafe()};
`;
          if (A.variable.isCloud) {
            this.source += `runtime.ioDevices.cloud.requestUpdateVariable("${E(A.variable.name)}", ${e.source});
`;
          }
          break;
        }
        case "var.show":
          this.source += `runtime.monitorBlocks.changeBlock({ id: "${E(A.variable.id)}", element: "checkbox", value: true }, runtime);
`;
          break;
        case "visualReport": {
          const e = this.localVariables.next();
          this.source += `const ${e} = ${this.descendInput(A.input, true).asUnknown()};
`;
          this.source += `if (${e} !== undefined) runtime.visualReport("${E(this.script.topBlockId)}", ${e});
`;
          break;
        }
        case "sensing.set.of": {
          const e = this.descendInput(A.object);
          const t = this.descendInput(A.value);
          const n = A.property;
          const i = A.object.value === "_stage_";
          const r = this.localVariables.next();
          this.source += `var ${r} = ${i ? "stage" : `runtime.getSpriteTargetByName(${e.asString()})`};
`;
          this.source += `if (${r})`;
          switch (n) {
            case "volume":
              this.source += `runtime.ext_scratch3_sound._updateVolume(${t.asNumber()}, ${r});
`;
              break;
            case "x position":
              this.source += `${r}.setXY(${t.asNumber()}, ${r}.y);
`;
              break;
            case "y position":
              this.source += `${r}.setXY(${r}.x, ${t.asNumber()});
`;
              break;
            case "direction":
              this.source += `${r}.setDirection(${t.asNumber()});
`;
              break;
            case "costume":
              const A = t.type === 1 ? t.asNumber() : t.asString();
              this.source += `runtime.ext_scratch3_looks._setCostume(${r}, ${A});
`;
              break;
            case "backdrop":
              const e = t.type === 1 ? t.asNumber() : t.asString();
              this.source += `runtime.ext_scratch3_looks._setBackdrop(${r}, ${e});
`;
              break;
            case "size":
              this.source += `${r}.setSize(${t.asNumber()});
`;
              break;
            default:
              const i = this.localVariables.next();
              this.source += `{
const ${i} = ${r} ? ${r}.lookupVariableByNameAndType("${E(n)}", "", true) : "";
`;
              this.source += `if (${i}) `;
              this.source += `${i}.value = ${t.asUnknown()};
}
`;
          }
          break;
        }
        case "tempVars.set": {
          const e = this.descendInput(A.var).asString();
          const t = this.descendInput(A.val).asUnknown();
          const n = A.runtime
            ? "runtime.variables"
            : A.thread
              ? "thread.variables"
              : "tempVars";
          this.source += this.isOptimized
            ? `${n}[${e}] = ${t};
`
            : `set(${n}, ${e}, ${t});
`;
          break;
        }
        case "tempVars.change": {
          const e = this.descendInput(A.var).asString();
          const t = this.descendInput(A.val).asNumber();
          const n = A.runtime
            ? "runtime.variables"
            : A.thread
              ? "thread.variables"
              : "tempVars";
          this.source += this.isOptimized
            ? `${n}[${e}] = Number(${n}[${e}]) + ${t};
`
            : `set(${n}, ${e}, Number(get(${n}, ${e})) + ${t});
`;
          break;
        }
        case "tempVars.delete": {
          const e = this.descendInput(A.var).asString();
          const t = A.runtime
            ? "runtime.variables"
            : A.thread
              ? "thread.variables"
              : "tempVars";
          this.source += this.isOptimized
            ? `delete ${t}[${e}];
`
            : `remove(${t}, ${e});
`;
          break;
        }
        case "tempVars.deleteAll": {
          const e = A.runtime
            ? "runtime.variables"
            : A.thread
              ? "thread.variables"
              : "tempVars";
          this.source += `${e} = Object.create(null);
`;
          break;
        }
        case "tempVars.forEach": {
          const e = this.descendInput(A.var).asString();
          const t = this.descendInput(A.loops).asNumber();
          const n = A.runtime
            ? "runtime.variables"
            : A.thread
              ? "thread.variables"
              : "tempVars";
          const i = this.localVariables.next();
          const r = this.localVariables.next();
          const o = this.isOptimized ? `${n}[${e}]` : `${i}[${r}]`;
          if (!this.isOptimized) {
            this.source += `const [${i},${r}] = _resolveKeyPath(${n}, ${e}); `;
          }
          this.source += `${o} = 0; `;
          this.source += `while (${o} < ${t}) { `;
          this.source += `${o}++;
`;
          this.descendStack(A.do, new f(true, "tempVars.forEach"));
          if (this.script.yields) {
            this.yieldLoop();
          }
          this.source += "}\n";
          break;
        }
        case "control.dualBlock":
          this.source += 'console.log("dual block works");\n';
          break;
        default:
          r.warn(`JS: Unknown stacked block: ${A.kind}`, A);
          throw new Error(`JS: Unknown stacked block: ${A.kind}`);
      }
    }
  }
  descendInputRecord(A) {
    let e = "{";
    for (const t of Object.keys(A)) {
      const n = A[t];
      e += `"${E(t)}":${this.descendInput(n).asSafe()},`;
    }
    e += "}";
    return e;
  }
  resetVariableInputs() {
    this.variableInputs = {};
  }
  descendStack(A, e) {
    this.resetVariableInputs();
    e.assignData(this.currentFrame);
    this.pushFrame(e);
    for (let t = 0; t < A.length; t++) {
      e.isLastBlock = t === A.length - 1;
      this.descendStackedBlock(A[t]);
    }
    this.resetVariableInputs();
    this.popFrame();
  }
  descendVariable(A) {
    if (this.variableInputs.hasOwnProperty(A.id)) {
      return this.variableInputs[A.id];
    }
    const e = new p(`${this.referenceVariable(A)}.value`);
    this.variableInputs[A.id] = e;
    return e;
  }
  referenceVariable(A) {
    if (A.scope === "target") {
      return this.evaluateOnce(`target.variables["${E(A.id)}"]`);
    } else {
      return this.evaluateOnce(`stage.variables["${E(A.id)}"]`);
    }
  }
  evaluateOnce(A) {
    if (this._setupVariables.hasOwnProperty(A)) {
      return this._setupVariables[A];
    }
    const e = this._setupVariablesPool.next();
    this._setupVariables[A] = e;
    return e;
  }
  retire() {
    if (this.isProcedure && this.script.yields) {
      this.source += "retire(); yield;\n";
    } else {
      this.source += "retire(); return;\n";
    }
  }
  yieldLoop() {
    if (this.warpTimer) {
      this.yieldStuckOrNotWarp();
    } else {
      this.yieldNotWarp();
    }
  }
  yieldNotWarp() {
    if (!this.isWarp) {
      this.source += "yield;\n";
      this.yielded();
    }
  }
  yieldStuckOrNotWarp() {
    if (this.isWarp) {
      this.source += "if (isStuck()) yield;\n";
    } else {
      this.source += "yield;\n";
    }
    this.yielded();
  }
  yielded() {
    if (!this.script.yields) {
      throw new Error("Script yielded but is not marked as yielding.");
    }
    this.resetVariableInputs();
  }
  requestRedraw() {
    this.source += "runtime.requestRedraw();\n";
  }
  safeConstantInput(A) {
    const e = typeof A == "string" && this.namesOfCostumesAndSounds.has(A);
    return new d(A, !e);
  }
  generateCompatibilityLayerCall(A, e, t = null, n) {
    const i = A.opcode;
    let r = "yield* executeInCompatibilityLayer({";
    for (const e of Object.keys(A.inputs)) {
      const t = A.inputs[e];
      if (e.startsWith("substack")) {
        r += `"${E(e.toLowerCase())}":(function* () {
`;
        this.descendStack(t, new f(true, i));
        r += "}),";
        continue;
      }
      const n = this.descendInput(t).asSafe();
      r += `"${E(e)}":${n},`;
    }
    for (const e of Object.keys(A.fields)) {
      const t = A.fields[e];
      if (typeof t == "string") {
        r += `"${E(e)}":"${E(t)}",`;
      } else {
        r += `"${E(e)}":${JSON.stringify(t)},`;
      }
    }
    r += `"mutation":${JSON.stringify(A.mutation)},`;
    const o = this.evaluateOnce(`runtime.getOpcodeFunction("${E(i)}")`);
    r += `}, ${o}, ${this.isWarp}, ${e}, "${E(A.id)}", ${t}, ${n})`;
    return r;
  }
  getScriptFactoryName() {
    return w.next();
  }
  getScriptName(A) {
    let e = A ? I.next() : C.next();
    if (this.isProcedure) {
      const A = this.script.procedureCode
        .replace(/%[\w]/g, "")
        .replace(/[^a-zA-Z0-9]/g, "_")
        .substring(0, 20);
      e += `_${A}`;
    }
    return e;
  }
  createScriptFactory() {
    let A = "";
    A += `(function ${this.getScriptFactoryName()}(thread) { `;
    A += "let __target = thread.target; ";
    A += "let target = __target; ";
    A += "const runtime = __target.runtime; ";
    A += "const stage = runtime.getTargetForStage();\n";
    for (const e of Object.keys(this._setupVariables)) {
      const t = this._setupVariables[e];
      A += `const ${t} = ${e};
`;
    }
    A += "return ";
    if (this.script.yields) {
      A += "function* ";
    } else {
      A += "function ";
    }
    A += this.getScriptName(this.script.yields);
    A += " (";
    if (this.script.arguments.length) {
      const e = [];
      for (let A = 0; A < this.script.arguments.length; A++) {
        e.push(`p${A}`);
      }
      A += e.join(",");
    }
    A += ") {\n";
    A += "let tempVars = Object.create(null);";
    A += "let target = __target;\n";
    A += "if (thread.spoofing) {\n";
    A += "target = thread.spoofTarget;\n";
    A += "};\n";
    if (!this.isProcedure) {
      A += "try {\n";
    }
    A += this.source;
    if (!this.isProcedure) {
      A += "} catch (err) {";
      A += `console.log("${E(A)}");
`;
      A += "console.error(err);";
      A += 'runtime.emit("BLOCK_STACK_ERROR", {';
      A += `id:"${E(this.script.topBlockId)}",`;
      A += "value:String(err)";
      A += "});\n";
      A += "}\n";
      A += "retire();\n";
    }
    A += "}; })";
    return A;
  }
  compile() {
    if (this.script.stack) {
      this.descendStack(this.script.stack, new f(false));
    }
    const A = this.createScriptFactory();
    const e = B.scopedEval(A);
    if (this.debug) {
      r.info(
        `JS: ${this.target.getName()}: compiled ${this.script.procedureCode || "script"}`,
        A,
      );
    }
    if (F.testingApparatus) {
      F.testingApparatus.report(this, A);
    }
    return e;
  }
}
n = F;
i(F, "exports", {
  TypedInput: M,
  ConstantInput: d,
  VariableInput: p,
  Frame: f,
  VariablePool: a,
  TYPE_NUMBER: 1,
  TYPE_STRING: 2,
  TYPE_BOOLEAN: 3,
  TYPE_UNKNOWN: 4,
  TYPE_NUMBER_NAN: 5,
  PEN_EXT: Q,
  PEN_STATE: u,
  factoryNameVariablePool: w,
  functionNameVariablePool: C,
  generatorNameVariablePool: I,
  sanitize: E,
});
i(F, "unstable_exports", n.exports);
i(F, "_extensionJSInfo", {});
F.testingApparatus = null;
export default F;
