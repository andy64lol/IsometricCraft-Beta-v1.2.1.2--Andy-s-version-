function n(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return i(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return i(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function i(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
function r(A, e) {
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
function o(A) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] ?? {};
    if (e % 2) {
      r(Object(t), true).forEach(function (e) {
        s(A, e, t[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(t));
    } else {
      r(Object(t)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(t, e));
      });
    }
  }
  return A;
}
function s(A, e, t) {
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
const a = require("./2.js");
const B = require("./12.js");
const c = require("./1.js");
require("./112.js");
const g = require("./67.js");
require("./22.js");
require("./8.js");
const E = require("./5.js");
const Q = require("./7.js");
const u = require("./113.js");
const l = u.IntermediateScript;
const h = u.IntermediateRepresentation;
const w = require("./247.js");
const C = (A, e) => ({
  scope: A,
  id: e.id,
  name: e.name,
  isCloud: e.isCloud,
});
const I = (A, e) => (e ? `W${A}` : `Z${A}`);
const M = (A) => A.substring(1);
class d {
  constructor(A) {
    this.thread = A;
    this.target = A.target;
    this.blocks = A.blockContainer;
    this.runtime = this.target.runtime;
    this.stage = this.runtime.getTargetForStage();
    this.util = new g(this.runtime.sequencer, this.thread);
    this.script = new l();
    this.script.warpTimer = this.target.runtime.compilerOptions.warpTimer;
    this.script.isOptimized =
      this.target.runtime.runtimeOptions.dangerousOptimizations;
    this.script.optimizationUtil = this.target.runtime.optimizationUtil;
    this.variableCache = {};
    this.usesTimer = false;
    this.debug = this.runtime.debug;
  }
  static addCompilerInfo(A = {}, e = {}) {
    A = o({}, A);
    if (A.compilerInfo) {
      A.compilerInfo = o(o({}, A.compilerInfo), e);
    } else {
      A.compilerInfo = e;
    }
    return A;
  }
  setProcedureVariant(A) {
    const e = M(A);
    this.script.procedureVariant = A;
    this.script.procedureCode = e;
    this.script.isProcedure = true;
    this.script.yields = false;
    const t = this.blocks.getProcedureParamNamesIdsAndDefaults(e);
    if (t === null) {
      throw new Error(`IR: cannot find procedure: ${A}`);
    }
    const i = n(t, 3);
    const r = i[0];
    i[1];
    i[2];
    this.script.arguments = r;
  }
  enableWarp() {
    this.script.isWarp = true;
  }
  getBlockById(A) {
    return (
      this.blocks.getBlock(A) || this.blocks.runtime.flyoutBlocks.getBlock(A)
    );
  }
  getBlockInfo(A) {
    const e = n(B.splitFirst(A, "_"), 2);
    const t = e[0];
    const i = e[1];
    if (!t || !i) {
      return null;
    }
    const r = this.runtime._blockInfo.find((A) => A.id === t);
    if (!r) {
      return null;
    }
    const o = r.blocks.find((A) => A.info.opcode === i);
    return o || null;
  }
  descendInputOfBlock(A, e) {
    const t = A.inputs[e];
    if (!t) {
      return {
        kind: "constant",
        value: null,
      };
    }
    const n = t.block;
    const i = this.getBlockById(n);
    if (i) {
      return this.descendInput(i);
    } else {
      E.warn(`IR: ${A.opcode}: could not find input ${e} with ID ${n}`);
      return {
        kind: "constant",
        value: null,
      };
    }
  }
  descendInput(A) {
    const e = String(A.opcode).split("_")[0];
    const t = String(A.opcode).replace(e + "_", "");
    if (p.hasExtensionIr(e) && p.getExtensionIr(e)[t]) {
      const n = p.getExtensionIr(e)[t];
      let i = null;
      try {
        i = n(this, A);
      } catch (A) {
        E.warn(e + "_" + t, "failed to create IR data;", A);
      }
      if (i && i.kind === "input") {
        i.kind = e + "." + t;
        return i;
      }
    }
    switch (A.opcode) {
      case "colour_picker":
        return {
          kind: "constant",
          value: A.fields.COLOUR.value,
        };
      case "math_angle":
      case "math_integer":
      case "math_number":
      case "math_positive_number":
      case "math_whole_number":
        return {
          kind: "constant",
          value: A.fields.NUM.value,
        };
      case "text":
        return {
          kind: "constant",
          value: A.fields.TEXT.value,
        };
      case "operator_checkboxBoolean":
      case "checkbox":
        return {
          kind: "constant",
          value: A.fields.CHECKBOX.value == "TRUE",
        };
      case "polygon":
        const e = [];
        for (let t = 1; t <= A.mutation.points; t++) {
          const n = `x${t}`;
          const i = `y${t}`;
          e.push({
            x: this.descendInputOfBlock(A, n),
            y: this.descendInputOfBlock(A, i),
          });
        }
        return {
          kind: "math.polygon",
          points: e,
        };
      case "argument_reporter_string_number": {
        const e = A.fields.VALUE.value;
        const t = this.script.arguments.lastIndexOf(e);
        if (t === -1 && e.toLowerCase() === "last key pressed") {
          return {
            kind: "tw.lastKeyPressed",
          };
        } else if (t === -1) {
          return {
            kind: "constant",
            value: 0,
          };
        } else {
          return {
            kind: "args.stringNumber",
            index: t,
          };
        }
      }
      case "argument_reporter_boolean": {
        const e = A.fields.VALUE.value;
        const t = this.script.arguments.lastIndexOf(e);
        if (t === -1) {
          const A = e.toLowerCase();
          return {
            kind: "constant",
            value:
              A === "is compiled?" ||
              A === "is penguinmod?" ||
              A === "is penguinmod or turbowarp?",
          };
        }
        return {
          kind: "args.boolean",
          index: t,
        };
      }
      case "control_get_counter":
        return {
          kind: "counter.get",
        };
      case "control_error":
        return {
          kind: "control.error",
        };
      case "control_is_clone":
        return {
          kind: "control.isclone",
        };
      case "control_from_to_index":
        return {
          kind: "control.fromToIndex",
        };
      case "data_variable":
        return {
          kind: "var.get",
          variable: this.descendVariable(A, "VARIABLE", ""),
        };
      case "data_itemoflist":
        return {
          kind: "list.get",
          list: this.descendVariable(A, "LIST", "list"),
          index: this.descendInputOfBlock(A, "INDEX"),
        };
      case "data_lengthoflist":
        return {
          kind: "list.length",
          list: this.descendVariable(A, "LIST", "list"),
        };
      case "data_listcontainsitem":
        return {
          kind: "list.contains",
          list: this.descendVariable(A, "LIST", "list"),
          item: this.descendInputOfBlock(A, "ITEM"),
        };
      case "data_itemnumoflist":
        return {
          kind: "list.indexOf",
          list: this.descendVariable(A, "LIST", "list"),
          item: this.descendInputOfBlock(A, "ITEM"),
        };
      case "data_amountinlist":
        return {
          kind: "list.amountOf",
          list: this.descendVariable(A, "LIST", "list"),
          value: this.descendInputOfBlock(A, "VALUE"),
        };
      case "data_listcontents":
        return {
          kind: "list.contents",
          list: this.descendVariable(A, "LIST", "list"),
        };
      case "data_filterlistitem":
        return {
          kind: "list.filteritem",
        };
      case "data_filterlistindex":
        return {
          kind: "list.filterindex",
        };
      case "event_broadcast_menu": {
        const e = A.fields.BROADCAST_OPTION;
        const t = this.target.lookupBroadcastMsg(e.id, e.value);
        return {
          kind: "constant",
          value: t ? t.name : "",
        };
      }
      case "pmEventsExpansion_broadcastFunction":
        this.script.yields = true;
        return {
          kind: "pmEventsExpansion.broadcastFunction",
          broadcast: this.descendInputOfBlock(A, "BROADCAST"),
        };
      case "pmEventsExpansion_broadcastFunctionArgs":
        this.script.yields = true;
        return {
          kind: "pmEventsExpansion.broadcastFunctionArgs",
          broadcast: this.descendInputOfBlock(A, "BROADCAST"),
          args: this.descendInputOfBlock(A, "ARGS"),
        };
      case "control_inline_stack_output":
        return {
          kind: "control.inlineStackOutput",
          code: this.descendSubstack(A, "SUBSTACK"),
        };
      case "looks_backdropnumbername":
        if (A.fields.NUMBER_NAME.value === "number") {
          return {
            kind: "looks.backdropNumber",
          };
        } else {
          return {
            kind: "looks.backdropName",
          };
        }
      case "looks_costumenumbername":
        if (A.fields.NUMBER_NAME.value === "number") {
          return {
            kind: "looks.costumeNumber",
          };
        } else {
          return {
            kind: "looks.costumeName",
          };
        }
      case "looks_size":
        return {
          kind: "looks.size",
        };
      case "looks_tintColor":
        return {
          kind: "looks.tintColor",
        };
      case "motion_direction":
        return {
          kind: "motion.direction",
        };
      case "motion_xposition":
        return {
          kind: "motion.x",
        };
      case "motion_yposition":
        return {
          kind: "motion.y",
        };
      case "operator_add":
        return {
          kind: "op.add",
          left: this.descendInputOfBlock(A, "NUM1"),
          right: this.descendInputOfBlock(A, "NUM2"),
        };
      case "operator_and":
        return {
          kind: "op.and",
          left: this.descendInputOfBlock(A, "OPERAND1"),
          right: this.descendInputOfBlock(A, "OPERAND2"),
        };
      case "operator_contains":
        return {
          kind: "op.contains",
          string: this.descendInputOfBlock(A, "STRING1"),
          contains: this.descendInputOfBlock(A, "STRING2"),
        };
      case "operator_divide":
        return {
          kind: "op.divide",
          left: this.descendInputOfBlock(A, "NUM1"),
          right: this.descendInputOfBlock(A, "NUM2"),
        };
      case "operator_power":
        return {
          kind: "op.power",
          left: this.descendInputOfBlock(A, "NUM1"),
          right: this.descendInputOfBlock(A, "NUM2"),
        };
      case "operator_expandableMath": {
        const e = A.mutation.menuvalues;
        const t = Number(A.mutation.inputcount);
        const n = [];
        for (let i = 1; i <= t; i++) {
          const t = A.inputs["NUM" + i];
          if (t.block == null) {
            delete A.inputs[t.name];
          } else {
            n.push([this.descendInputOfBlock(A, t.name), e[i - 1]]);
          }
        }
        return {
          kind: "op.expandmath",
          operations: n,
        };
      }
      case "operator_equals":
        return {
          kind: "op.equals",
          left: this.descendInputOfBlock(A, "OPERAND1"),
          right: this.descendInputOfBlock(A, "OPERAND2"),
        };
      case "operator_gt":
        return {
          kind: "op.greater",
          left: this.descendInputOfBlock(A, "OPERAND1"),
          right: this.descendInputOfBlock(A, "OPERAND2"),
        };
      case "operator_join":
        return {
          kind: "op.join",
          left: this.descendInputOfBlock(A, "STRING1"),
          right: this.descendInputOfBlock(A, "STRING2"),
        };
      case "operators_expandablejoininputs":
      case "operator_expandablejoininputs": {
        const e = [];
        const t = Number(A.mutation.inputcount);
        for (let n = 1; n <= t; n++) {
          const t = A.inputs["INPUT" + n];
          if (t.block == null) {
            delete A.inputs[t.name];
          } else {
            e.push(this.descendInputOfBlock(A, t.name));
          }
        }
        return {
          kind: "op.expandjoin",
          strings: e,
        };
      }
      case "operator_length":
        return {
          kind: "op.length",
          string: this.descendInputOfBlock(A, "STRING"),
        };
      case "operator_letter_of":
        return {
          kind: "op.letterOf",
          letter: this.descendInputOfBlock(A, "LETTER"),
          string: this.descendInputOfBlock(A, "STRING"),
        };
      case "operator_lt":
        return {
          kind: "op.less",
          left: this.descendInputOfBlock(A, "OPERAND1"),
          right: this.descendInputOfBlock(A, "OPERAND2"),
        };
      case "operator_mathop": {
        const e = this.descendInputOfBlock(A, "NUM");
        switch (A.fields.OPERATOR.value.toLowerCase()) {
          case "abs":
            return {
              kind: "op.abs",
              value: e,
            };
          case "floor":
            return {
              kind: "op.floor",
              value: e,
            };
          case "ceiling":
            return {
              kind: "op.ceiling",
              value: e,
            };
          case "sign":
            return {
              kind: "op.sign",
              value: e,
            };
          case "sqrt":
            return {
              kind: "op.sqrt",
              value: e,
            };
          case "sin":
            return {
              kind: "op.sin",
              value: e,
            };
          case "cos":
            return {
              kind: "op.cos",
              value: e,
            };
          case "tan":
            return {
              kind: "op.tan",
              value: e,
            };
          case "asin":
            return {
              kind: "op.asin",
              value: e,
            };
          case "acos":
            return {
              kind: "op.acos",
              value: e,
            };
          case "atan":
            return {
              kind: "op.atan",
              value: e,
            };
          case "ln":
            return {
              kind: "op.ln",
              value: e,
            };
          case "log":
            return {
              kind: "op.log",
              value: e,
            };
          case "log2":
            return {
              kind: "op.log2",
              value: e,
            };
          case "e ^":
            return {
              kind: "op.e^",
              value: e,
            };
          case "10 ^":
            return {
              kind: "op.10^",
              value: e,
            };
          default:
            return {
              kind: "constant",
              value: 0,
            };
        }
      }
      case "operator_advlog":
        return {
          kind: "op.advlog",
          left: this.descendInputOfBlock(A, "NUM1"),
          right: this.descendInputOfBlock(A, "NUM2"),
        };
      case "operator_mod":
        return {
          kind: "op.mod",
          left: this.descendInputOfBlock(A, "NUM1"),
          right: this.descendInputOfBlock(A, "NUM2"),
        };
      case "operator_multiply":
        return {
          kind: "op.multiply",
          left: this.descendInputOfBlock(A, "NUM1"),
          right: this.descendInputOfBlock(A, "NUM2"),
        };
      case "operator_not":
        return {
          kind: "op.not",
          operand: this.descendInputOfBlock(A, "OPERAND"),
        };
      case "operator_or":
        return {
          kind: "op.or",
          left: this.descendInputOfBlock(A, "OPERAND1"),
          right: this.descendInputOfBlock(A, "OPERAND2"),
        };
      case "operator_random": {
        const e = this.descendInputOfBlock(A, "FROM");
        const t = this.descendInputOfBlock(A, "TO");
        if (e.kind === "constant" && t.kind === "constant") {
          const A = e.value;
          const n = t.value;
          const i = a.toNumber(A);
          const r = a.toNumber(n);
          if (i === r) {
            return {
              kind: "constant",
              value: i,
            };
          } else if (a.isInt(A) && a.isInt(n)) {
            return {
              kind: "op.random",
              low: i <= r ? e : t,
              high: i <= r ? t : e,
              useInts: true,
              useFloats: false,
            };
          } else {
            return {
              kind: "op.random",
              low: i <= r ? e : t,
              high: i <= r ? t : e,
              useInts: false,
              useFloats: true,
            };
          }
        }
        if (e.kind === "constant") {
          if (!a.isInt(a.toNumber(e.value))) {
            return {
              kind: "op.random",
              low: e,
              high: t,
              useInts: false,
              useFloats: true,
            };
          }
        } else if (t.kind === "constant" && !a.isInt(a.toNumber(t.value))) {
          return {
            kind: "op.random",
            low: e,
            high: t,
            useInts: false,
            useFloats: true,
          };
        }
        return {
          kind: "op.random",
          low: e,
          high: t,
          useInts: false,
          useFloats: false,
        };
      }
      case "operator_round":
        return {
          kind: "op.round",
          value: this.descendInputOfBlock(A, "NUM"),
        };
      case "operator_subtract":
        return {
          kind: "op.subtract",
          left: this.descendInputOfBlock(A, "NUM1"),
          right: this.descendInputOfBlock(A, "NUM2"),
        };
      case "operator_expandableBool":
      case "operator_expandableCompare": {
        const e = A.mutation;
        const t = e.menuvalues;
        const n = A.opcode.endsWith("Compare");
        const i = (A) => {
          switch (A) {
            case "n":
            case "a":
              return "&&";
            case "N":
            case "o":
              return "||";
            case "X":
            case "x":
              return "!=";
            default:
              return "&&";
          }
        };
        const r = (A) => {
          switch (A) {
            case "l":
              return "<";
            case "L":
              return "<=";
            case "m":
              return ">";
            case "M":
              return ">=";
            case "e":
              return "==";
            case "E":
              return "===";
            case "n":
              return "!==";
            default:
              return ">";
          }
        };
        const o = [];
        const s = [];
        for (let a = 1; a <= parseInt(e.inputcount); a++) {
          o.push(this.descendInputOfBlock(A, (n ? "INPUT" : "BOOL") + a));
          const e = t[a - 1];
          s.push([n ? r(e) : i(e), e]);
        }
        s[s.length - 1] = ["", ""];
        return {
          kind: n ? "op.expandCompare" : "op.expandBool",
          isOptimized: e.optimize === "true",
          isNormal: !t.includes("n") && !t.includes("N") && !t.includes("X"),
          bools: o,
          operators: s,
        };
      }
      case "sensing_answer":
        return {
          kind: "sensing.answer",
        };
      case "sensing_coloristouchingcolor":
        return {
          kind: "sensing.colorTouchingColor",
          target: this.descendInputOfBlock(A, "COLOR2"),
          mask: this.descendInputOfBlock(A, "COLOR"),
        };
      case "sensing_current":
        switch (A.fields.CURRENTMENU.value.toLowerCase()) {
          case "year":
            return {
              kind: "sensing.year",
            };
          case "month":
            return {
              kind: "sensing.month",
            };
          case "date":
            return {
              kind: "sensing.date",
            };
          case "dayofweek":
            return {
              kind: "sensing.dayofweek",
            };
          case "hour":
            return {
              kind: "sensing.hour",
            };
          case "minute":
            return {
              kind: "sensing.minute",
            };
          case "second":
            return {
              kind: "sensing.second",
            };
          case "timestamp":
            return {
              kind: "sensing.timestamp",
            };
        }
        return {
          kind: "constant",
          value: 0,
        };
      case "sensing_dayssince2000":
        return {
          kind: "sensing.daysSince2000",
        };
      case "sensing_distanceto":
        return {
          kind: "sensing.distance",
          target: this.descendInputOfBlock(A, "DISTANCETOMENU"),
        };
      case "sensing_keypressed":
        return {
          kind: "keyboard.pressed",
          key: this.descendInputOfBlock(A, "KEY_OPTION"),
        };
      case "sensing_mousedown":
        return {
          kind: "mouse.down",
        };
      case "sensing_mousex":
        return {
          kind: "mouse.x",
        };
      case "sensing_mousey":
        return {
          kind: "mouse.y",
        };
      case "sensing_of":
        return {
          kind: "sensing.of",
          property: A.fields.PROPERTY.value,
          object: this.descendInputOfBlock(A, "OBJECT"),
        };
      case "sensing_timer":
        this.usesTimer = true;
        return {
          kind: "timer.get",
        };
      case "sensing_touchingcolor":
        return {
          kind: "sensing.touchingColor",
          color: this.descendInputOfBlock(A, "COLOR"),
        };
      case "sensing_touchingobject":
        return {
          kind: "sensing.touching",
          object: this.descendInputOfBlock(A, "TOUCHINGOBJECTMENU"),
        };
      case "sensing_username":
        return {
          kind: "sensing.username",
        };
      case "sensing_loggedin":
        return {
          kind: "sensing.loggedin",
        };
      case "operator_trueBoolean":
        return {
          kind: "op.true",
        };
      case "operator_falseBoolean":
        return {
          kind: "op.false",
        };
      case "operator_randomBoolean":
        return {
          kind: "op.randbool",
        };
      case "sound_sounds_menu":
        return {
          kind: "constant",
          value: A.fields.SOUND_MENU.value,
        };
      case "lmsTempVars2_getRuntimeVariable":
        return {
          kind: "tempVars.get",
          var: this.descendInputOfBlock(A, "VAR"),
          runtime: true,
        };
      case "lmsTempVars2_getThreadVariable":
        return {
          kind: "tempVars.get",
          var: this.descendInputOfBlock(A, "VAR"),
          thread: true,
        };
      case "tempVars_getVariable":
        return {
          kind: "tempVars.get",
          var: this.descendInputOfBlock(A, "name"),
        };
      case "lmsTempVars2_runtimeVariableExists":
        return {
          kind: "tempVars.exists",
          var: this.descendInputOfBlock(A, "VAR"),
          runtime: true,
        };
      case "lmsTempVars2_threadVariableExists":
        return {
          kind: "tempVars.exists",
          var: this.descendInputOfBlock(A, "VAR"),
          thread: true,
        };
      case "tempVars_variableExists":
        return {
          kind: "tempVars.exists",
          var: this.descendInputOfBlock(A, "name"),
        };
      case "lmsTempVars2_listRuntimeVariables":
        return {
          kind: "tempVars.all",
          runtime: true,
        };
      case "lmsTempVars2_listThreadVariables":
        return {
          kind: "tempVars.all",
          thread: true,
        };
      case "tempVars_allVariables":
        return {
          kind: "tempVars.all",
        };
      case "procedures_call_return":
      case "procedures_call": {
        const e = A.mutation.proccode;
        if (e === "tw:debugger;") {
          return {
            kind: "tw.debugger",
          };
        }
        const t = this.blocks.getProcedureParamNamesIdsAndDefaults(e);
        if (t === null) {
          return {
            kind: "noop",
          };
        }
        const i = n(t, 3);
        const r = i[0];
        const o = i[1];
        const s = i[2];
        if (this.runtime.getAddonBlock(e)) {
          this.script.yields = true;
          const t = {};
          for (let e = 0; e < o.length; e++) {
            let n;
            n =
              A.inputs[o[e]] && A.inputs[o[e]].block
                ? this.descendInputOfBlock(A, o[e])
                : {
                    kind: "constant",
                    value: s[e],
                  };
            t[r[e]] = n;
          }
          return {
            kind: "addons.call",
            code: e,
            arguments: t,
            blockId: A.id,
          };
        }
        const a = this.blocks.getProcedureDefinition(e);
        const B = this.blocks.getBlock(a);
        if (!B) {
          return {
            kind: "noop",
          };
        }
        const c = this.blocks.getBlock(B.inputs.custom_block.block);
        let g = this.script.isWarp;
        if (!g && c && c.mutation) {
          const A = c.mutation.warp;
          if (typeof A == "boolean") {
            g = A;
          } else if (typeof A == "string") {
            g = JSON.parse(A);
          }
        }
        const E = I(e, g);
        if (!this.script.dependedProcedures.includes(E)) {
          this.script.dependedProcedures.push(E);
        }
        if (!this.script.isWarp) {
          if (e === this.script.procedureCode) {
            this.script.yields = true;
          }
        }
        const Q = [];
        for (let e = 0; e < o.length; e++) {
          let t;
          t =
            A.inputs[o[e]] && A.inputs[o[e]].block
              ? o[e].startsWith("SUBSTACK")
                ? this.descendSubstack(A, o[e])
                : this.descendInputOfBlock(A, o[e])
              : {
                  kind: "constant",
                  value: s[e],
                };
          Q.push(t);
        }
        return {
          kind: "procedures.call",
          code: e,
          variant: E,
          returns: true,
          arguments: Q,
          type: JSON.parse(A.mutation.opType || '"string"'),
        };
      }
      case "tw_getLastKeyPressed":
        return {
          kind: "tw.lastKeyPressed",
        };
      case "control_dualblock":
        return {
          kind: "control.dualBlock",
        };
      default: {
        if (this.runtime.getOpcodeFunction(A.opcode)) {
          if (w.outputBlocks.includes(A.opcode)) {
            return this.descendCompatLayer(A);
          }
          const e = this.getBlockInfo(A.opcode);
          if (e) {
            const t = e.info.blockType;
            const n = this.descendCompatLayer(A);
            n.block = A;
            if (A.mutation) {
              n.mutation = A.mutation;
            }
            if (t === c.REPORTER || t === c.BOOLEAN) {
              return n;
            }
          }
        }
        const e = Object.keys(A.inputs);
        const t = Object.keys(A.fields);
        if (e.length === 0 && t.length === 1) {
          return {
            kind: "constant",
            value: A.fields[t[0]].value,
          };
        }
        E.warn(`IR: Unknown input: ${A.opcode}`, A);
        throw new Error(`IR: Unknown input: ${A.opcode}`);
      }
    }
  }
  descendStackedBlock(A) {
    const e = String(A.opcode).split("_")[0];
    const t = String(A.opcode).replace(e + "_", "");
    if (p.hasExtensionIr(e) && p.getExtensionIr(e)[t]) {
      const n = p.getExtensionIr(e)[t];
      let i = null;
      try {
        i = n(this, A);
      } catch (A) {
        E.warn(e + "_" + t, "failed to create IR data;", A);
      }
      if (i && i.kind === "stack") {
        i.kind = e + "." + t;
        return i;
      }
    }
    switch (A.opcode) {
      case "your_mom":
        return {
          kind: "your mom",
        };
      case "argument_reporter_command": {
        const e = A.fields.VALUE.value;
        const t = this.script.arguments.lastIndexOf(e);
        this.script.yields = true;
        return {
          kind: "args.command",
          index: t,
        };
      }
      case "control_switch":
        return {
          kind: "control.switch",
          test: this.descendInputOfBlock(A, "CONDITION"),
          conditions: this.descendSubstack(A, "SUBSTACK"),
          default: [],
        };
      case "control_switch_default":
        return {
          kind: "control.switch",
          test: this.descendInputOfBlock(A, "CONDITION"),
          conditions: this.descendSubstack(A, "SUBSTACK1"),
          default: this.descendSubstack(A, "SUBSTACK2"),
        };
      case "control_case_next":
        return {
          kind: "control.case",
          condition: this.descendInputOfBlock(A, "CONDITION"),
          code: this.descendSubstack(A, "SUBSTACK"),
          runsNext: true,
        };
      case "control_case":
        return {
          kind: "control.case",
          condition: this.descendInputOfBlock(A, "CONDITION"),
          code: this.descendSubstack(A, "SUBSTACK"),
          runsNext: false,
        };
      case "control_exitCase":
        return {
          kind: "control.exitCase",
        };
      case "control_exitLoop":
        return {
          kind: "control.exitLoop",
          id: A.id,
        };
      case "control_continueLoop":
        return {
          kind: "control.continueLoop",
          id: A.id,
        };
      case "control_all_at_once":
        return {
          kind: "control.allAtOnce",
          condition: {
            kind: "constant",
            value: true,
          },
          code: this.descendSubstack(A, "SUBSTACK"),
        };
      case "control_clear_counter":
        return {
          kind: "counter.clear",
        };
      case "control_create_clone_of":
        return {
          kind: "control.createClone",
          target: this.descendInputOfBlock(A, "CLONE_OPTION"),
        };
      case "control_delete_this_clone":
        this.script.yields = true;
        return {
          kind: "control.deleteClone",
        };
      case "control_forever":
        this.analyzeLoop();
        return {
          kind: "control.while",
          condition: {
            kind: "constant",
            value: true,
          },
          do: this.descendSubstack(A, "SUBSTACK"),
        };
      case "control_for_each":
        this.analyzeLoop();
        return {
          kind: "control.for",
          variable: this.descendVariable(A, "VARIABLE", ""),
          count: this.descendInputOfBlock(A, "VALUE"),
          do: this.descendSubstack(A, "SUBSTACK"),
        };
      case "control_if":
        return {
          kind: "control.if",
          condition: this.descendInputOfBlock(A, "CONDITION"),
          whenTrue: this.descendSubstack(A, "SUBSTACK"),
          whenFalse: [],
        };
      case "control_if_else":
        return {
          kind: "control.if",
          condition: this.descendInputOfBlock(A, "CONDITION"),
          whenTrue: this.descendSubstack(A, "SUBSTACK"),
          whenFalse: this.descendSubstack(A, "SUBSTACK2"),
        };
      case "control_expandableIf": {
        const e = Number(A.mutation.branches);
        const t = A.mutation["ends-in-else"] === "true";
        const n = Array(e).fill(null);
        if (e < 3 && (e === 1 || t)) {
          return {
            kind: "control.if",
            condition: this.descendInputOfBlock(A, "BOOL1"),
            whenTrue: this.descendSubstack(A, "SUBSTACK1"),
            whenFalse: t ? this.descendSubstack(A, "SUBSTACK2") : [],
          };
        }
        for (var i = 1; i < e + 1; i++) {
          const r = "SUBSTACK" + i;
          const o = "BOOL" + i;
          const s = this.descendInputOfBlock(A, o);
          if (s.value === null) {
            s.value = i === e && !!t && null;
          }
          n[i - 1] = [s, this.descendSubstack(A, r)];
        }
        return {
          kind: "control.expandableIf",
          branches: n,
        };
      }
      case "control_try_catch":
        return {
          kind: "control.trycatch",
          try: this.descendSubstack(A, "SUBSTACK"),
          catch: this.descendSubstack(A, "SUBSTACK2"),
        };
      case "control_throw_error":
        return {
          kind: "control.throwError",
          error: this.descendInputOfBlock(A, "ERROR"),
        };
      case "control_incr_counter":
        return {
          kind: "counter.increment",
        };
      case "control_decr_counter":
        return {
          kind: "counter.decrement",
        };
      case "control_set_counter":
        return {
          kind: "counter.set",
          value: this.descendInputOfBlock(A, "VALUE"),
        };
      case "control_repeat":
        this.analyzeLoop();
        return {
          kind: "control.repeat",
          times: this.descendInputOfBlock(A, "TIMES"),
          do: this.descendSubstack(A, "SUBSTACK"),
        };
      case "control_repeatForSeconds":
        this.analyzeLoop();
        return {
          kind: "control.repeatForSeconds",
          times: this.descendInputOfBlock(A, "TIMES"),
          do: this.descendSubstack(A, "SUBSTACK"),
        };
      case "control_repeat_until": {
        this.analyzeLoop();
        this.usesTimer = false;
        const e = this.descendInputOfBlock(A, "CONDITION");
        const t = this.usesTimer;
        if (t) {
          this.script.yields = true;
        }
        return {
          kind: "control.while",
          condition: {
            kind: "op.not",
            operand: e,
          },
          do: this.descendSubstack(A, "SUBSTACK"),
          warpTimer: t,
        };
      }
      case "control_stop": {
        const e = A.fields.STOP_OPTION.value;
        if (e === "all") {
          this.script.yields = true;
          return {
            kind: "control.stopAll",
          };
        } else if (
          e === "other scripts in sprite" ||
          e === "other scripts in stage"
        ) {
          return {
            kind: "control.stopOthers",
          };
        } else if (e === "this script") {
          return {
            kind: "control.stopScript",
          };
        } else {
          return {
            kind: "noop",
          };
        }
      }
      case "control_wait":
        this.script.yields = true;
        return {
          kind: "control.wait",
          seconds: this.descendInputOfBlock(A, "DURATION"),
        };
      case "control_waittick":
        this.script.yields = true;
        return {
          kind: "control.waitTick",
        };
      case "control_wait_until":
        this.script.yields = true;
        return {
          kind: "control.waitUntil",
          condition: this.descendInputOfBlock(A, "CONDITION"),
        };
      case "control_waitsecondsoruntil":
        this.script.yields = true;
        return {
          kind: "control.waitOrUntil",
          seconds: this.descendInputOfBlock(A, "DURATION"),
          condition: this.descendInputOfBlock(A, "CONDITION"),
        };
      case "control_while":
        this.analyzeLoop();
        return {
          kind: "control.while",
          condition: this.descendInputOfBlock(A, "CONDITION"),
          do: this.descendSubstack(A, "SUBSTACK"),
          warpTimer: false,
        };
      case "control_run_as_sprite":
        return {
          kind: "control.runAsSprite",
          sprite: this.descendInputOfBlock(A, "RUN_AS_OPTION"),
          substack: this.descendSubstack(A, "SUBSTACK"),
        };
      case "control_new_script":
        return {
          kind: "control.newScript",
          substack: this.descendSubstack(A, "SUBSTACK"),
        };
      case "control_from_to":
        this.analyzeLoop();
        return {
          kind: "control.fromTo",
          from: this.descendInputOfBlock(A, "FROM"),
          to: this.descendInputOfBlock(A, "TO"),
          do: this.descendSubstack(A, "SUBSTACK"),
        };
      case "data_addtolist":
        return {
          kind: "list.add",
          list: this.descendVariable(A, "LIST", "list"),
          item: this.descendInputOfBlock(A, "ITEM"),
        };
      case "data_changevariableby": {
        const e = this.descendVariable(A, "VARIABLE", "");
        return {
          kind: "var.set",
          variable: e,
          value: {
            kind: "op.add",
            left: {
              kind: "var.get",
              variable: e,
            },
            right: this.descendInputOfBlock(A, "VALUE"),
          },
        };
      }
      case "data_deletealloflist":
        return {
          kind: "list.deleteAll",
          list: this.descendVariable(A, "LIST", "list"),
        };
      case "data_listforeachnum":
        this.analyzeLoop();
        return {
          kind: "list.forEach",
          num: true,
          list: this.descendVariable(A, "LIST", "list"),
          variable: this.descendVariable(A, "VARIABLE", ""),
          do: this.descendSubstack(A, "SUBSTACK"),
        };
      case "data_listforeachitem":
        this.analyzeLoop();
        return {
          kind: "list.forEach",
          num: false,
          list: this.descendVariable(A, "LIST", "list"),
          variable: this.descendVariable(A, "VARIABLE", ""),
          do: this.descendSubstack(A, "SUBSTACK"),
        };
      case "data_deleteoflist": {
        const e = this.descendInputOfBlock(A, "INDEX");
        if (e.kind === "constant" && e.value === "all") {
          return {
            kind: "list.deleteAll",
            list: this.descendVariable(A, "LIST", "list"),
          };
        } else {
          return {
            kind: "list.delete",
            list: this.descendVariable(A, "LIST", "list"),
            index: e,
          };
        }
      }
      case "data_shiftlist":
        return {
          kind: "list.shift",
          list: this.descendVariable(A, "LIST", "list"),
          index: this.descendInputOfBlock(A, "INDEX"),
        };
      case "data_hidelist":
        return {
          kind: "list.hide",
          list: this.descendVariable(A, "LIST", "list"),
        };
      case "data_hidevariable":
        return {
          kind: "var.hide",
          variable: this.descendVariable(A, "VARIABLE", ""),
        };
      case "data_insertatlist":
        return {
          kind: "list.insert",
          list: this.descendVariable(A, "LIST", "list"),
          index: this.descendInputOfBlock(A, "INDEX"),
          item: this.descendInputOfBlock(A, "ITEM"),
        };
      case "data_replaceitemoflist":
        return {
          kind: "list.replace",
          list: this.descendVariable(A, "LIST", "list"),
          index: this.descendInputOfBlock(A, "INDEX"),
          item: this.descendInputOfBlock(A, "ITEM"),
        };
      case "data_setvariableto":
        return {
          kind: "var.set",
          variable: this.descendVariable(A, "VARIABLE", ""),
          value: this.descendInputOfBlock(A, "VALUE"),
        };
      case "data_showlist":
        return {
          kind: "list.show",
          list: this.descendVariable(A, "LIST", "list"),
        };
      case "data_showvariable":
        return {
          kind: "var.show",
          variable: this.descendVariable(A, "VARIABLE", ""),
        };
      case "data_filterlist":
        return {
          kind: "list.filter",
          list: this.descendVariable(A, "LIST", "list"),
          bool: this.descendInputOfBlock(A, "BOOL"),
        };
      case "event_broadcast":
        return {
          kind: "event.broadcast",
          broadcast: this.descendInputOfBlock(A, "BROADCAST_INPUT"),
        };
      case "event_broadcastandwait":
        this.script.yields = true;
        return {
          kind: "event.broadcastAndWait",
          broadcast: this.descendInputOfBlock(A, "BROADCAST_INPUT"),
        };
      case "looks_changeeffectby":
        return {
          kind: "looks.changeEffect",
          effect: A.fields.EFFECT.value.toLowerCase(),
          value: this.descendInputOfBlock(A, "CHANGE"),
        };
      case "looks_changesizeby":
        return {
          kind: "looks.changeSize",
          size: this.descendInputOfBlock(A, "CHANGE"),
        };
      case "looks_cleargraphiceffects":
        return {
          kind: "looks.clearEffects",
        };
      case "looks_goforwardbackwardlayers":
        if (A.fields.FORWARD_BACKWARD.value === "forward") {
          return {
            kind: "looks.forwardLayers",
            layers: this.descendInputOfBlock(A, "NUM"),
          };
        } else {
          return {
            kind: "looks.backwardLayers",
            layers: this.descendInputOfBlock(A, "NUM"),
          };
        }
      case "looks_goTargetLayer":
        if (A.fields.FORWARD_BACKWARD.value === "infront") {
          return {
            kind: "looks.targetFront",
            layers: this.descendInputOfBlock(A, "VISIBLE_OPTION"),
          };
        } else {
          return {
            kind: "looks.targetBack",
            layers: this.descendInputOfBlock(A, "VISIBLE_OPTION"),
          };
        }
      case "looks_gotofrontback":
        if (A.fields.FRONT_BACK.value === "front") {
          return {
            kind: "looks.goToFront",
          };
        } else {
          return {
            kind: "looks.goToBack",
          };
        }
      case "looks_hide":
        return {
          kind: "looks.hide",
        };
      case "looks_nextbackdrop":
        return {
          kind: "looks.nextBackdrop",
        };
      case "looks_nextcostume":
        return {
          kind: "looks.nextCostume",
        };
      case "looks_seteffectto":
        return {
          kind: "looks.setEffect",
          effect: A.fields.EFFECT.value.toLowerCase(),
          value: this.descendInputOfBlock(A, "VALUE"),
        };
      case "looks_setsizeto":
        return {
          kind: "looks.setSize",
          size: this.descendInputOfBlock(A, "SIZE"),
        };
      case "looks_setFont":
        return {
          kind: "looks.setFont",
          font: this.descendInputOfBlock(A, "font"),
          size: this.descendInputOfBlock(A, "size"),
        };
      case "looks_setColor":
        return {
          kind: "looks.setColor",
          prop: A.fields.prop.value,
          color: this.descendInputOfBlock(A, "color"),
        };
      case "looks_setTintColor":
        return {
          kind: "looks.setTintColor",
          color: this.descendInputOfBlock(A, "color"),
        };
      case "looks_setShape":
        return {
          kind: "looks.setShape",
          prop: A.fields.prop.value,
          value: this.descendInputOfBlock(A, "color"),
        };
      case "looks_show":
        return {
          kind: "looks.show",
        };
      case "looks_switchbackdropto":
        return {
          kind: "looks.switchBackdrop",
          backdrop: this.descendInputOfBlock(A, "BACKDROP"),
        };
      case "looks_switchcostumeto":
        return {
          kind: "looks.switchCostume",
          costume: this.descendInputOfBlock(A, "COSTUME"),
        };
      case "motion_changexby":
        return {
          kind: "motion.changeX",
          dx: this.descendInputOfBlock(A, "DX"),
        };
      case "motion_changeyby":
        return {
          kind: "motion.changeY",
          dy: this.descendInputOfBlock(A, "DY"),
        };
      case "motion_gotoxy":
        return {
          kind: "motion.setXY",
          x: this.descendInputOfBlock(A, "X"),
          y: this.descendInputOfBlock(A, "Y"),
        };
      case "motion_ifonedgebounce":
        return {
          kind: "motion.ifOnEdgeBounce",
        };
      case "motion_movesteps":
        return {
          kind: "motion.step",
          steps: this.descendInputOfBlock(A, "STEPS"),
        };
      case "motion_pointindirection":
        return {
          kind: "motion.setDirection",
          direction: this.descendInputOfBlock(A, "DIRECTION"),
        };
      case "motion_setrotationstyle":
        return {
          kind: "motion.setRotationStyle",
          style: A.fields.STYLE.value,
        };
      case "motion_setx":
        return {
          kind: "motion.setX",
          x: this.descendInputOfBlock(A, "X"),
        };
      case "motion_sety":
        return {
          kind: "motion.setY",
          y: this.descendInputOfBlock(A, "Y"),
        };
      case "motion_turnleft":
        return {
          kind: "motion.setDirection",
          direction: {
            kind: "op.subtract",
            left: {
              kind: "motion.direction",
            },
            right: this.descendInputOfBlock(A, "DEGREES"),
          },
        };
      case "motion_turnright":
        return {
          kind: "motion.setDirection",
          direction: {
            kind: "op.add",
            left: {
              kind: "motion.direction",
            },
            right: this.descendInputOfBlock(A, "DEGREES"),
          },
        };
      case "pen_clear":
        return {
          kind: "pen.clear",
        };
      case "pen_changePenColorParamBy":
        return {
          kind: "pen.changeParam",
          param: this.descendInputOfBlock(A, "COLOR_PARAM"),
          value: this.descendInputOfBlock(A, "VALUE"),
        };
      case "pen_changePenHueBy":
        return {
          kind: "pen.legacyChangeHue",
          hue: this.descendInputOfBlock(A, "HUE"),
        };
      case "pen_changePenShadeBy":
        return {
          kind: "pen.legacyChangeShade",
          shade: this.descendInputOfBlock(A, "SHADE"),
        };
      case "pen_penDown":
        return {
          kind: "pen.down",
        };
      case "pen_penUp":
        return {
          kind: "pen.up",
        };
      case "pen_setPenColorParamTo":
        return {
          kind: "pen.setParam",
          param: this.descendInputOfBlock(A, "COLOR_PARAM"),
          value: this.descendInputOfBlock(A, "VALUE"),
        };
      case "pen_setPenColorToColor":
        return {
          kind: "pen.setColor",
          color: this.descendInputOfBlock(A, "COLOR"),
        };
      case "pen_setPenHueToNumber":
        return {
          kind: "pen.legacySetHue",
          hue: this.descendInputOfBlock(A, "HUE"),
        };
      case "pen_setPenShadeToNumber":
        return {
          kind: "pen.legacySetShade",
          shade: this.descendInputOfBlock(A, "SHADE"),
        };
      case "pen_setPenSizeTo":
        return {
          kind: "pen.setSize",
          size: this.descendInputOfBlock(A, "SIZE"),
        };
      case "pen_changePenSizeBy":
        return {
          kind: "pen.changeSize",
          size: this.descendInputOfBlock(A, "SIZE"),
        };
      case "pen_stamp":
        return {
          kind: "pen.stamp",
        };
      case "procedures_return": {
        const e = this.getBlockById(this.thread.topBlock);
        return {
          kind: "procedures.return",
          return: this.descendInputOfBlock(A, "return"),
          isDefineClicked:
            e &&
            this.thread.topBlock === this.script.topBlockId &&
            (e.opcode === "procedures_return" ||
              e.opcode.startsWith("procedures_definition")),
          compilerInfo: {
            jwArrayUnmodified: true,
          },
        };
      }
      case "procedures_set":
        return {
          kind: "procedures.set",
          param: this.descendInputOfBlock(A, "PARAM"),
          val: this.descendInputOfBlock(A, "VALUE"),
        };
      case "procedures_call": {
        if (A.mutation.returns === "true") {
          const e = Q.simple(A);
          e.opcode = "procedures_call_return";
          return this.descendStackedBlock(e);
        }
        const e = A.mutation.proccode;
        if (e === "tw:debugger;") {
          return {
            kind: "tw.debugger",
          };
        }
        const t = this.blocks.getProcedureParamNamesIdsAndDefaults(e);
        if (t === null) {
          return {
            kind: "noop",
          };
        }
        const i = n(t, 3);
        const r = i[0];
        const o = i[1];
        const s = i[2];
        if (this.runtime.getAddonBlock(e)) {
          this.script.yields = true;
          const t = {};
          for (let e = 0; e < o.length; e++) {
            let n;
            n =
              A.inputs[o[e]] && A.inputs[o[e]].block
                ? this.descendInputOfBlock(A, o[e])
                : {
                    kind: "constant",
                    value: s[e],
                  };
            t[r[e]] = n;
          }
          return {
            kind: "addons.call",
            code: e,
            arguments: t,
            blockId: A.id,
          };
        }
        const a = this.blocks.getProcedureDefinition(e);
        const B = this.blocks.getBlock(a);
        if (!B) {
          return {
            kind: "noop",
          };
        }
        const c = this.blocks.getBlock(B.inputs.custom_block.block);
        let g = this.script.isWarp;
        if (!g && c && c.mutation) {
          const A = c.mutation.warp;
          if (typeof A == "boolean") {
            g = A;
          } else if (typeof A == "string") {
            g = JSON.parse(A);
          }
        }
        const E = I(e, g);
        if (!this.script.dependedProcedures.includes(E)) {
          this.script.dependedProcedures.push(E);
        }
        if (!this.script.isWarp) {
          if (e === this.script.procedureCode) {
            this.script.yields = true;
          }
        }
        const u = [];
        for (let e = 0; e < o.length; e++) {
          let t;
          t =
            A.inputs[o[e]] && A.inputs[o[e]].block
              ? o[e].startsWith("SUBSTACK")
                ? this.descendSubstack(A, o[e])
                : this.descendInputOfBlock(A, o[e])
              : {
                  kind: "constant",
                  value: s[e],
                };
          u.push(t);
        }
        return {
          kind: "procedures.call",
          code: e,
          variant: E,
          returns: false,
          arguments: u,
          type: JSON.parse(A.mutation.optype || '"statement"'),
        };
      }
      case "sensing_set_of":
        return {
          kind: "sensing.set.of",
          property: A.fields.PROPERTY.value,
          object: this.descendInputOfBlock(A, "OBJECT"),
          value: this.descendInputOfBlock(A, "VALUE"),
        };
      case "sensing_resettimer":
        return {
          kind: "timer.reset",
        };
      case "lmsTempVars2_setRuntimeVariable":
        return {
          kind: "tempVars.set",
          var: this.descendInputOfBlock(A, "VAR"),
          val: this.descendInputOfBlock(A, "STRING"),
          runtime: true,
        };
      case "lmsTempVars2_setThreadVariable":
        return {
          kind: "tempVars.set",
          var: this.descendInputOfBlock(A, "VAR"),
          val: this.descendInputOfBlock(A, "STRING"),
          thread: true,
        };
      case "lmsTempVars2_changeRuntimeVariable":
        return {
          kind: "tempVars.change",
          var: this.descendInputOfBlock(A, "VAR"),
          val: this.descendInputOfBlock(A, "NUM"),
          runtime: true,
        };
      case "lmsTempVars2_changeThreadVariable":
        return {
          kind: "tempVars.change",
          var: this.descendInputOfBlock(A, "VAR"),
          val: this.descendInputOfBlock(A, "NUM"),
          thread: true,
        };
      case "lmsTempVars2_deleteRuntimeVariable":
        return {
          kind: "tempVars.delete",
          var: this.descendInputOfBlock(A, "VAR"),
          runtime: true,
        };
      case "lmsTempVars2_deleteAllRuntimeVariables":
        return {
          kind: "tempVars.deleteAll",
          runtime: true,
        };
      case "lmsTempVars2_forEachThreadVariable":
        return {
          kind: "tempVars.forEach",
          var: this.descendInputOfBlock(A, "VAR"),
          loops: this.descendInputOfBlock(A, "NUM"),
          do: this.descendSubstack(A, "SUBSTACK"),
          thread: true,
        };
      case "tempVars_setVariable":
        return {
          kind: "tempVars.set",
          var: this.descendInputOfBlock(A, "name"),
          val: this.descendInputOfBlock(A, "value"),
        };
      case "tempVars_changeVariable":
        return {
          kind: "tempVars.change",
          var: this.descendInputOfBlock(A, "name"),
          val: this.descendInputOfBlock(A, "value"),
        };
      case "tempVars_deleteVariable":
        return {
          kind: "tempVars.delete",
          var: this.descendInputOfBlock(A, "name"),
        };
      case "tempVars_deleteAllVariables":
        return {
          kind: "tempVars.deleteAll",
        };
      case "tempVars_forEachTempVar":
        this.analyzeLoop();
        return {
          kind: "tempVars.forEach",
          var: this.descendInputOfBlock(A, "NAME"),
          loops: this.descendInputOfBlock(A, "REPEAT"),
          do: this.descendSubstack(A, "SUBSTACK"),
        };
      case "control_dualblock":
        return {
          kind: "control.dualBlock",
        };
      default:
        if (this.runtime.getOpcodeFunction(A.opcode)) {
          if (w.statementBlocks.includes(A.opcode)) {
            return this.descendCompatLayer(A);
          }
          const e = this.getBlockInfo(A.opcode);
          if (e) {
            const t = e.info.blockType;
            const n = this.descendCompatLayer(A, e.info);
            n.block = A;
            if (A.mutation) {
              n.mutation = A.mutation;
            }
            if (t === c.COMMAND || t === c.CONDITIONAL || t === c.LOOP) {
              return n;
            }
          }
        }
        if (this.thread.stackClick) {
          try {
            return {
              kind: "visualReport",
              input: this.descendInput(A),
            };
          } catch (A) {}
        }
        E.warn(`IR: Unknown stacked block: ${A.opcode}`, A);
        throw new Error(`IR: Unknown stacked block: ${A.opcode}`);
    }
  }
  descendSubstack(A, e) {
    const t = A.inputs[e];
    if (!t) {
      return [];
    }
    const n = t.block;
    return this.walkStack(n);
  }
  walkStack(A) {
    const e = [];
    let t = A;
    while (t !== null) {
      const A = this.getBlockById(t);
      if (!A) {
        break;
      }
      const n = this.descendStackedBlock(A);
      e.push(n);
      t = A.next;
    }
    return e;
  }
  descendVariable(A, e, t) {
    const n = A.fields[e];
    const i = n.id;
    if (this.variableCache.hasOwnProperty(i)) {
      return this.variableCache[i];
    }
    const r = this._descendVariable(i, n.value, t);
    this.variableCache[i] = r;
    return r;
  }
  _descendVariable(A, e, t) {
    const n = this.target;
    const i = this.stage;
    if (n.variables.hasOwnProperty(A)) {
      return C("target", n.variables[A]);
    }
    if (!n.isStage && i && i.variables.hasOwnProperty(A)) {
      return C("stage", i.variables[A]);
    }
    for (const A in n.variables) {
      if (n.variables.hasOwnProperty(A)) {
        const i = n.variables[A];
        if (i.name === e && i.type === t) {
          return C("target", i);
        }
      }
    }
    if (!n.isStage && i) {
      for (const A in i.variables) {
        if (i.variables.hasOwnProperty(A)) {
          const n = i.variables[A];
          if (n.name === e && n.type === t) {
            return C("stage", n);
          }
        }
      }
    }
    const r = this.runtime.newVariableInstance(t, A, e, false);
    n.variables[A] = r;
    if (n.sprite) {
      for (const i of n.sprite.clones) {
        if (!i.variables.hasOwnProperty(A)) {
          i.variables[A] = this.runtime.newVariableInstance(t, A, e, false);
        }
      }
    }
    return C("target", r);
  }
  descendCompatLayer(A, e) {
    this.script.yields = true;
    e ||= (e = this.getBlockInfo(A.opcode)) ? e.info : null;
    const t = {};
    for (const n of Object.keys(A.inputs)) {
      if (!n.startsWith("SUBSTACK")) {
        t[n] = this.descendInputOfBlock(A, n);
        if (e && e.arguments[n]) {
          t[n].compilerInfo = d.addCompilerInfo(
            t[n],
            e.arguments[n].compilerInfo,
          );
        }
      }
    }
    const n = {};
    const i = [];
    const r = (e && e.blockType) || c.COMMAND;
    if (r === c.CONDITIONAL || r === c.LOOP) {
      for (let t in e.branches || []) {
        const e = t === "0" ? "SUBSTACK" : `SUBSTACK${Number(t) + 1}`;
        i.push(this.descendSubstack(A, e));
      }
    }
    for (const e of Object.keys(A.fields)) {
      const t = A.fields[e].variableType;
      if (t === undefined) {
        n[e] = A.fields[e].value;
      } else {
        const i = this.descendVariable(A, e, t);
        n[e] = i;
      }
    }
    return {
      kind: "compat",
      id: A.id,
      opcode: A.opcode,
      blockType: r,
      inputs: t,
      fields: n,
      substacks: i,
      compilerInfo: (e && e.compilerInfo) || {},
    };
  }
  analyzeLoop() {
    if (!this.script.isWarp || !!this.script.warpTimer) {
      this.script.yields = true;
    }
  }
  readTopBlockComment(A) {
    const e = this.target.comments[A];
    if (!e) {
      return;
    }
    const t = e.text;
    for (const A of t.split("\n")) {
      if (!/^tw\b/.test(A)) {
        continue;
      }
      const e = A.split(" ");
      for (const A of e) {
        switch (A) {
          case "nocompile":
            throw new Error("Script explicitly disables compilation");
          case "stuck":
            this.script.warpTimer = true;
        }
      }
      break;
    }
  }
  walkHat(A) {
    const e = A.next;
    const t = A.opcode;
    const n = this.runtime._hats[t];
    if (this.thread.stackClick) {
      if (this.runtime.getOpcodeFunction(t)) {
        return [this.descendCompatLayer(A), ...this.walkStack(e)];
      } else {
        return this.walkStack(e);
      }
    }
    if (n.edgeActivated) {
      this.script.yields = true;
      this.script.executableHat = true;
      return [
        {
          kind: "hat.edge",
          id: A.id,
          condition: this.descendCompatLayer(A),
        },
        ...this.walkStack(e),
      ];
    }
    if (this.runtime.getOpcodeFunction(t)) {
      this.script.yields = true;
      this.script.executableHat = true;
      return [
        {
          kind: "hat.predicate",
          condition: this.descendCompatLayer(A),
        },
        ...this.walkStack(e),
      ];
    } else {
      return this.walkStack(e);
    }
  }
  generate(A) {
    this.blocks.populateProcedureCache();
    this.script.topBlockId = A;
    const e = this.getBlockById(A);
    if (!e) {
      if (this.script.isProcedure) {
        return this.script;
      }
      throw new Error("Cannot find top block");
    }
    if (e.comment) {
      this.readTopBlockComment(e.comment);
    }
    if (this.runtime._hats[e.opcode]) {
      this.script.stack = this.walkHat(e);
    } else {
      let t;
      t =
        e.opcode === "procedures_definition" ||
        e.opcode === "procedures_definition_return"
          ? e.next
          : A;
      if (t) {
        this.script.stack = this.walkStack(t);
      }
    }
    if (this.debug) {
      E.info(
        `IR: ${this.target.getName()}: compiled ${this.script.procedureCode || "script"}`,
        this.script.stack,
      );
    }
    return this.script;
  }
}
class p {
  constructor(A) {
    this.thread = A;
    this.blocks = A.blockContainer;
    this.proceduresToCompile = new Map();
    this.compilingProcedures = new Map();
    this.procedures = {};
    this.analyzedProcedures = [];
  }
  static setExtensionIr(A, e) {
    p._extensionIRInfo[A] = e;
  }
  static hasExtensionIr(A) {
    return Boolean(p._extensionIRInfo[A]);
  }
  static getExtensionIr(A) {
    return p._extensionIRInfo[A];
  }
  addProcedureDependencies(A) {
    for (const e of A) {
      if (this.procedures.hasOwnProperty(e)) {
        continue;
      }
      if (this.compilingProcedures.has(e)) {
        continue;
      }
      if (this.proceduresToCompile.has(e)) {
        continue;
      }
      const A = M(e);
      const t = this.blocks.getProcedureDefinition(A);
      this.proceduresToCompile.set(e, t);
    }
  }
  generateScriptTree(A, e) {
    const t = A.generate(e);
    this.addProcedureDependencies(t.dependedProcedures);
    return t;
  }
  analyzeScript(A) {
    let e = false;
    for (const t of A.dependedProcedures) {
      const n = this.procedures[t];
      if (!this.analyzedProcedures.includes(t)) {
        this.analyzedProcedures.push(t);
        if (this.analyzeScript(n)) {
          e = true;
        }
        this.analyzedProcedures.pop();
      }
      if (n.yields && !A.yields) {
        A.yields = true;
        e = true;
      }
    }
    return e;
  }
  generate() {
    const A = this.generateScriptTree(new d(this.thread), this.thread.topBlock);
    const e = this.blocks._cache.compiledProcedures;
    while (this.proceduresToCompile.size > 0) {
      this.compilingProcedures = this.proceduresToCompile;
      this.proceduresToCompile = new Map();
      for (const A of this.compilingProcedures.entries()) {
        var t = n(A, 2);
        const i = t[0];
        const r = t[1];
        if (e[i]) {
          const A = e[i];
          this.procedures[i] = A;
          this.addProcedureDependencies(A.dependedProcedures);
        } else {
          const A = i.charAt(0) === "W";
          const t = new d(this.thread);
          t.setProcedureVariant(i);
          if (A) {
            t.enableWarp();
          }
          const n = this.generateScriptTree(t, r);
          this.procedures[i] = n;
          e[i] = n;
        }
      }
    }
    while (this.analyzeScript(A));
    const i = new h();
    i.entry = A;
    i.procedures = this.procedures;
    return i;
  }
}
s(p, "_extensionIRInfo", {});
s(p, "exports", {
  ScriptTreeGenerator: d,
});
module.exports = p;
