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
const r = require("./25.js");
const o = require("./79.js");
const s = require("./22.js");
const a = require("./55.js");
const B = require("./65.js");
const c = require("./17.js");
const g = require("./5.js");
const E = require("./9.js");
const Q = require("./6.js");
const u = require("./12.js");
const l = require("./118.js");
const h = require("./7.js");
const w = require("./472.js");
const C = require("./473.js");
const I = require("./57.js").loadCostume;
const M = require("./56.js").loadSound;
const d = require("./126.js");
const p = d.deserializeCostume;
const m = d.deserializeSound;
const f = require("./474.js");
const F = Object.prototype.hasOwnProperty;
const D = [
  "argument",
  "colour",
  "control",
  "data",
  "event",
  "looks",
  "math",
  "motion",
  "operator",
  "procedures",
  "sensing",
  "sound",
];
const Y = 12;
const N = 13;
const y = {
  math_number: [4, "NUM"],
  math_positive_number: [5, "NUM"],
  math_whole_number: [6, "NUM"],
  math_integer: [7, "NUM"],
  math_angle: [8, "NUM"],
  colour_picker: [9, "COLOUR"],
  text: [10, "TEXT"],
  event_broadcast_menu: [11, "BROADCAST_OPTION"],
  data_variable: [Y, "VARIABLE"],
  data_listcontents: [N, "LIST"],
};
const U = {
  jwUnite_always: "event_always",
  jwUnite_whenanything: "event_whenanything",
  jwUnite_getspritewithattrib: "sensing_getspritewithattrib",
  jwUnite_backToGreenFlag: "control_backToGreenFlag",
  jwUnite_trueBoolean: "operator_trueBoolean",
  jwUnite_falseBoolean: "operator_falseBoolean",
  jwUnite_randomBoolean: "operator_randomBoolean",
  jwUnite_mobile: "sensing_mobile",
  jwUnite_thing_is_text: "sensing_thing_is_text",
  jwUnite_thing_is_number: "sensing_thing_is_number",
  jwUnite_if_return_else_return: "control_if_return_else_return",
  jwUnite_indexOfTextInText: "operator_indexOfTextInText",
  jwUnite_regextest: "sensing_regextest",
  jwUnite_regexmatch: "operator_regexmatch",
  jwUnite_replaceAll: "operator_replaceAll",
  jwUnite_getLettersFromIndexToIndexInText:
    "operator_getLettersFromIndexToIndexInText",
  jwUnite_readLineInMultilineText: "operator_readLineInMultilineText",
  jwUnite_newLine: "operator_newLine",
  jwUnite_stringify: "operator_stringify",
  jwUnite_lerpFunc: "operator_lerpFunc",
  jwUnite_advMath: "operator_advMath",
  jwUnite_constrainnumber: "operator_constrainnumber",
};
const T = {
  griffpatch: {
    id: "griffpatch",
    url: "https://extensions.turbowarp.org/box2d.js",
  },
  operators: (A, e) => {
    let t = e.blocks;
    const n = Object.keys(t);
    for (let A, e = 0; e < n.length; e++) {
      A = t[n[e]];
      if (typeof A == "object" && !Array.isArray(A)) {
        if (A.opcode === "operators_expandablejoininputs") {
          A.opcode = "operator_expandablejoininputs";
        }
        t[n[e]] = A;
      }
    }
    e.blocks = t;
  },
  jwUnite: (A, e, t) => {
    A.extensionIDs.delete("jwUnite");
    let n = e.blocks;
    const i = Object.keys(n);
    const r = A.patcher;
    for (let A, o = 0; o < i.length; o++) {
      A = n[i[o]];
      if (typeof A == "object" && !Array.isArray(A)) {
        if (U[A.opcode]) {
          A.opcode = U[A.opcode];
          if (
            A.opcode === "sensing_regextest" ||
            A.opcode === "operator_regexmatch"
          ) {
            A.inputs.regrule = [1, [10, "g"]];
          }
        }
        if (
          A.opcode === "jwUnite_setReplacer" ||
          A.opcode === "jwUnite_replaceWithReplacers"
        ) {
          if (!r.loaded.includes("jgJSON")) {
            t.extensionManager.loadExtensionURL("jgJSON");
            r.loaded.push("jgJSON");
          }
          n = Object.assign(n, h.simple(f.blocks));
          e.variables = Object.assign(e.variables, h.simple(f.variables));
          const i =
            A.opcode === "jwUnite_setReplacer"
              ? "setReplacerToDisplay"
              : "replaceWithReplacersDisplay";
          const o = h.simple(f.blocks[i]);
          A.opcode = "procedures_call";
          A.mutation = o.mutation;
        }
        n[i[o]] = A;
      }
    }
    e.blocks = n;
  },
};
const x = function (A) {
  const e = (function (A) {
    if (F.call(y, A.opcode)) {
      const e = y[A.opcode];
      const t = e[0];
      const n = e[1];
      const i = A.fields[n];
      const r = [t, i.value];
      if (A.opcode === "event_broadcast_menu") {
        r.push(i.id);
      } else if (
        A.opcode === "data_variable" ||
        A.opcode === "data_listcontents"
      ) {
        r.push(i.id);
        if (A.topLevel) {
          r.push(A.x ? Math.round(A.x) : 0);
          r.push(A.y ? Math.round(A.y) : 0);
        }
      }
      return r;
    }
    return null;
  })(A);
  if (e) {
    return e;
  }
  const t = Object.create(null);
  t.opcode = A.opcode;
  t.next = A.next;
  t.parent = A.parent;
  t.inputs = (function (A) {
    const e = Object.create(null);
    for (const t in A) {
      if (F.call(A, t)) {
        if (A[t].block === A[t].shadow) {
          e[t] = [1, A[t].block];
        } else if (A[t].shadow === null) {
          e[t] = [2, A[t].block];
        } else {
          e[t] = [3, A[t].block, A[t].shadow];
        }
      }
    }
    return e;
  })(A.inputs);
  t.fields = (function (A) {
    const e = Object.create(null);
    for (const t in A) {
      if (F.call(A, t)) {
        e[t] = [A[t].value];
        if (A[t].hasOwnProperty("id")) {
          e[t].push(A[t].id);
        }
        if (A[t].hasOwnProperty("variableType")) {
          e[t].push(A[t].variableType);
        }
      }
    }
    return e;
  })(A.fields);
  t.shadow = A.shadow;
  if (A.topLevel) {
    t.topLevel = true;
    t.x = A.x ? Math.round(A.x) : 0;
    t.y = A.y ? Math.round(A.y) : 0;
  } else {
    t.topLevel = false;
  }
  if (A.mutation) {
    t.mutation = A.mutation;
  }
  if (A.comment) {
    t.comment = A.comment;
  }
  return t;
};
const R = function (A, e) {
  const t = A.inputs;
  for (const A in t) {
    const n = t[A];
    for (let A = 1; A < n.length; A++) {
      if (!n[A]) {
        continue;
      }
      const t = n[A];
      const i = e[t];
      if (Array.isArray(i)) {
        n[A] = i;
        delete e[t];
      }
    }
  }
  return A;
};
const G = function (A) {
  if (typeof A != "string") {
    console.error("invalid opcode " + A);
    return "";
  }
  const e = A.indexOf("_");
  const t = A.substring(0, e).replace(/[^\w-]/g, "-");
  if (D.indexOf(t) === -1 && t !== "") {
    return t;
  } else {
    return undefined;
  }
};
const b = (A) =>
  A._blockInfo
    .map((A) => A.id)
    .filter((e) => A.extensionManager.isExtensionLoaded(e));
const S = (A, e) => {
  if (!e.extensionManager) {
    return null;
  }
  const t = e.extensionManager.getExtensionURLs();
  const n = {};
  for (const e of A) {
    const A = t[e];
    if (typeof A == "string") {
      n[e] = A;
    }
  }
  if (Object.keys(n).length === 0) {
    return null;
  } else {
    return n;
  }
};
const H = function (A) {
  const e = Object.create(null);
  for (const t in A) {
    if (A.hasOwnProperty(t)) {
      e[t] = x(A[t]);
    }
  }
  for (const A in e) {
    const t = e[A];
    e[A] = R(t, e);
  }
  for (const A in e) {
    const t = e[A];
    if (Array.isArray(t) && [Y, N].indexOf(t[0]) < 0) {
      g.warn(
        `Found an unexpected top level primitive with block ID: ${A}; deleting it from serialized blocks.`,
      );
      delete e[A];
    }
  }
  return e;
};
const v = function (A) {
  const e = Object.create(null);
  e.name = A.name;
  const t = A.broken || A;
  e.bitmapResolution = t.bitmapResolution;
  e.dataFormat = t.dataFormat.toLowerCase();
  e.assetId = t.assetId;
  e.md5ext = t.md5;
  e.rotationCenterX = t.rotationCenterX;
  e.rotationCenterY = t.rotationCenterY;
  return e;
};
const k = function (A) {
  const e = Object.create(null);
  e.name = A.name;
  const t = A.broken || A;
  e.assetId = t.assetId;
  e.dataFormat = t.dataFormat.toLowerCase();
  e.format = t.format;
  e.rate = t.rate;
  e.sampleCount = t.sampleCount;
  e.md5ext = t.md5;
  return e;
};
const j = (A, e) => {
  if (e == null) {
    return "";
  }
  if (Array.isArray(e)) {
    let n = null;
    for (let i = 0; i < e.length; i++) {
      var t;
      if ((t = e[i]) !== null && t !== undefined && t.customId) {
        n ||= e.slice();
        const t = A.serializers[n[i].customId].serialize;
        n[i] = {
          customType: true,
          typeId: n[i].customId,
          serialized: t(n[i]),
        };
      } else {
      }
    }
    return n || e;
  }
  if (e.customId) {
    const t = A.serializers[e.customId].serialize;
    return {
      customType: true,
      typeId: e.customId,
      serialized: t(e),
    };
  }
  return e;
};
const J = function (A, e) {
  const t = Object.create(null);
  t.isStage = e.isStage;
  t.name = t.isStage ? "Stage" : e.name;
  (function (A, e, t) {
    A.variables = Object.create(null);
    A.lists = Object.create(null);
    A.broadcasts = Object.create(null);
    A.customVars = [];
    for (const n in t) {
      const i = t[n];
      switch (i.type) {
        case s.BROADCAST_MESSAGE_TYPE:
          A.broadcasts[n] = i.value;
          break;
        case s.LIST_TYPE:
          A.lists[n] = [i.name, j(e, i.value)];
          break;
        case s.SCALAR_TYPE:
          A.variables[n] = [i.name, j(e, i.value)];
          if (i.isCloud) {
            A.variables[n].push(true);
          }
          break;
        default:
          const t = i.serialize();
          const r = {
            type: i.type,
            id: n,
            info: t,
          };
          A.customVars.push(r);
      }
    }
  })(t, A, e.variables);
  t.blocks = H(e.blocks);
  t.comments = (function (A) {
    const e = Object.create(null);
    for (const t in A) {
      if (!A.hasOwnProperty(t)) {
        continue;
      }
      const n = A[t];
      const i = Object.create(null);
      i.blockId = n.blockId;
      i.x = n.x;
      i.y = n.y;
      i.width = n.width;
      i.height = n.height;
      i.minimized = n.minimized;
      i.text = n.text;
      e[t] = i;
    }
    return e;
  })(e.comments);
  if (e.currentCostume < 0 || e.currentCostume >= e.costumes.length) {
    g.warn(`currentCostume property for target ${e.name} is out of range`);
    e.currentCostume = Q.clamp(e.currentCostume, 0, e.costumes.length - 1);
  }
  t.currentCostume = e.currentCostume;
  t.costumes = e.costumes.map(v);
  t.sounds = e.sounds.map(k);
  t.id = e.id;
  if (e.hasOwnProperty("volume")) {
    t.volume = e.volume;
  }
  if (e.hasOwnProperty("layerOrder")) {
    t.layerOrder = e.layerOrder;
  }
  if (t.isStage) {
    if (e.hasOwnProperty("tempo")) {
      t.tempo = e.tempo;
    }
    if (e.hasOwnProperty("videoTransparency")) {
      t.videoTransparency = e.videoTransparency;
    }
    if (e.hasOwnProperty("videoState")) {
      t.videoState = e.videoState;
    }
    if (e.hasOwnProperty("textToSpeechLanguage")) {
      t.textToSpeechLanguage = e.textToSpeechLanguage;
    }
  } else {
    t.visible = e.visible;
    t.x = e.x;
    t.y = e.y;
    t.size = e.size;
    t.direction = e.direction;
    t.draggable = e.draggable;
    t.rotationStyle = e.rotationStyle;
  }
  const n = b(A);
  const i = {};
  for (let t of n) {
    if (
      `ext_${t}` in A &&
      typeof A[`ext_${t}`].serializeForTarget == "function"
    ) {
      i[t] = A[`ext_${t}`].serializeForTarget(e);
    } else if (t in (e.extensionStorage ?? {})) {
      i[t] = e.extensionStorage[t];
    }
  }
  if (i) {
    t.extensionData = i;
  }
  return t;
};
const z = function (A) {
  const e = A.map((A) => A.getLayerOrder());
  return Q.reducedSortOrdering(e);
};
const L = function (A, e) {
  const t = (e.stageWidth - 480) / 2;
  const n = (e.stageHeight - 360) / 2;
  return A.valueSeq()
    .filter((A) => !G(A.opcode) || A.visible)
    .map((A) => {
      const e = {
        id: A.id,
        mode: A.mode,
        opcode: A.opcode,
        params: A.params,
        spriteName: A.spriteName,
        value: Array.isArray(A.value) ? [] : 0,
        width: A.width,
        height: A.height,
        x: A.x - t,
        y: A.y - n,
        visible: A.visible,
        variableType: A.variableType,
        variableId: A.variableId,
      };
      if (A.mode !== "list") {
        e.sliderMin = A.sliderMin;
        e.sliderMax = A.sliderMax;
        e.isDiscrete = A.isDiscrete;
      }
      return e;
    });
};
const O = function (A, e, t, n) {
  if (!Array.isArray(A)) {
    return A;
  }
  const i = Object.create(null);
  const r = E();
  i.id = r;
  i.next = null;
  i.parent = e;
  i.shadow = t;
  i.inputs = Object.create(null);
  switch (A[0]) {
    case 4:
      i.opcode = "math_number";
      i.fields = {
        NUM: {
          name: "NUM",
          value: A[1],
        },
      };
      i.topLevel = false;
      break;
    case 5:
      i.opcode = "math_positive_number";
      i.fields = {
        NUM: {
          name: "NUM",
          value: A[1],
        },
      };
      i.topLevel = false;
      break;
    case 6:
      i.opcode = "math_whole_number";
      i.fields = {
        NUM: {
          name: "NUM",
          value: A[1],
        },
      };
      i.topLevel = false;
      break;
    case 7:
      i.opcode = "math_integer";
      i.fields = {
        NUM: {
          name: "NUM",
          value: A[1],
        },
      };
      i.topLevel = false;
      break;
    case 8:
      i.opcode = "math_angle";
      i.fields = {
        NUM: {
          name: "NUM",
          value: A[1],
        },
      };
      i.topLevel = false;
      break;
    case 9:
      i.opcode = "colour_picker";
      i.fields = {
        COLOUR: {
          name: "COLOUR",
          value: A[1],
        },
      };
      i.topLevel = false;
      break;
    case 10:
      i.opcode = "text";
      i.fields = {
        TEXT: {
          name: "TEXT",
          value: A[1],
        },
      };
      i.topLevel = false;
      break;
    case 11:
      i.opcode = "event_broadcast_menu";
      i.fields = {
        BROADCAST_OPTION: {
          name: "BROADCAST_OPTION",
          value: A[1],
          id: A[2],
          variableType: s.BROADCAST_MESSAGE_TYPE,
        },
      };
      i.topLevel = false;
      break;
    case Y:
      i.opcode = "data_variable";
      i.fields = {
        VARIABLE: {
          name: "VARIABLE",
          value: A[1],
          id: A[2],
          variableType: s.SCALAR_TYPE,
        },
      };
      if (A.length > 3) {
        i.topLevel = true;
        i.x = A[3];
        i.y = A[4];
      }
      break;
    case N:
      i.opcode = "data_listcontents";
      i.fields = {
        LIST: {
          name: "LIST",
          value: A[1],
          id: A[2],
          variableType: s.LIST_TYPE,
        },
      };
      if (A.length > 3) {
        i.topLevel = true;
        i.x = A[3];
        i.y = A[4];
      }
      break;
    case 14:
      i.opcode = A[1];
      i.fields = {
        [A[2]]: A[3],
      };
      if (A.length > 4) {
        i.topLevel = true;
        i.x = A[4];
        i.y = A[5];
      }
      break;
    default:
      g.error(
        `Found unknown primitive type during deserialization: ${JSON.stringify(A)}`,
      );
      return null;
  }
  n[r] = i;
  return r;
};
const P = function (A, e, t) {
  const n = {};
  for (const i in A) {
    if (!F.call(A, i)) {
      continue;
    }
    const r = A[i];
    if (!Array.isArray(r)) {
      continue;
    }
    let o = null;
    let s = null;
    const a = r[0];
    if (a === 1) {
      o = s = O(r[1], e, true, t);
    } else if (a === 2) {
      o = O(r[1], e, false, t);
    } else {
      o = O(r[1], e, false, t);
      s = O(r[2], e, true, t);
    }
    n[i] = {
      name: i,
      block: o,
      shadow: s,
    };
  }
  return n;
};
const V = function (A) {
  const e = {};
  for (const t in A) {
    if (!F.call(A, t)) {
      continue;
    }
    const n = A[t];
    if (Array.isArray(n)) {
      e[t] = {
        name: t,
        value: n[0],
      };
      if (n.length > 1) {
        e[t].id = n[1];
      }
      if (n.length > 2) {
        e[t].variableType = n[2];
      }
      if (t === "BROADCAST_OPTION") {
        e[t].variableType = s.BROADCAST_MESSAGE_TYPE;
      } else if (t === "VARIABLE") {
        e[t].variableType = s.SCALAR_TYPE;
      } else if (t === "LIST") {
        e[t].variableType = s.LIST_TYPE;
      }
    }
  }
  return e;
};
const W = function (A) {
  for (const e in A) {
    if (!Object.prototype.hasOwnProperty.call(A, e)) {
      continue;
    }
    const t = A[e];
    if (Array.isArray(t)) {
      delete A[e];
      O(t, null, false, A);
    } else {
      t.id = e;
      t.inputs = P(t.inputs, e, A);
      t.fields = V(t.fields);
    }
  }
  return A;
};
const K = function (A, e) {
  if (A.opcode === "procedures_return") {
    A.inputs.return = A.inputs.VALUE;
    A.inputs.return.name = "return";
    delete A.inputs.VALUE;
    let i = A;
    let r = i.parent;
    while (r !== null) {
      if (r) {
        i = e._blocks[r];
        r = i?.parent ?? null;
      }
    }
    if (i && i.opcode === "procedures_definition") {
      i.opcode = "procedures_definition_return";
      e._blocks[i.inputs.custom_block.block].mutation.returns = "true";
    }
  } else if (A.opcode === "procedures_call") {
    const t = e.getProcedureDefinition(A.mutation.proccode);
    if (t) {
      const n = e._blocks[t].inputs.custom_block.block;
      if (e._blocks[n].mutation.returns === "true") {
        A.mutation.returns = "true";
      }
    }
    const n = e._blocks[A.parent];
    if (n) {
      if (n.next === A.id) {
        A.mutation.returns = "false";
      } else {
        for (const e of Object.values(n.inputs)) {
          if (e.block === A.id && e.name.startsWith("SUBSTACK")) {
            A.mutation.returns = "false";
            break;
          }
        }
      }
    }
  }
};
module.exports = {
  serialize: function (A, e, t = {}) {
    let n = t.allowOptimization;
    let i = n === undefined || n;
    const r = Object.create(null);
    const o = b(A);
    const s = e ? [A.getTargetById(e)] : A.targets.filter((A) => A.isOriginal);
    const a = z(s);
    const B = s.map((A) => A.toJSON());
    if (A.renderer && !e) {
      B.forEach((A, e) => {
        A.layerOrder = a[e];
      });
    }
    const c = B.map((e) => J(A, e));
    const g = A.fontManager.serializeJSON();
    if (e) {
      const e = c[0];
      const t = S(o, A);
      e.extensions = o;
      if (t) {
        e.extensionURLs = t;
      }
      e.extensionData = {};
      for (const t of o) {
        if (`ext_${t}` in A && typeof A[`ext_${t}`].serialize == "function") {
          e.extensionData[t] = A[`ext_${t}`].serialize();
        } else if (t in A.extensionStorage) {
          e.extensionData[t] = A.extensionStorage[t];
        }
      }
      if (g) {
        e.customFonts = g;
      }
      return e;
    }
    r.targets = c;
    r.monitors = L(A.getMonitorState(), A);
    r.extensionData = {};
    for (const e of o) {
      if (`ext_${e}` in A && typeof A[`ext_${e}`].serialize == "function") {
        r.extensionData[e] = A[`ext_${e}`].serialize();
      } else if (e in A.extensionStorage) {
        r.extensionData[e] = A.extensionStorage[e];
      }
    }
    r.extensions = o;
    const E = S(o, A);
    if (E) {
      r.extensionURLs = E;
    }
    if (g) {
      r.customFonts = g;
    }
    const Q = Object.create(null);
    Q.semver = "3.0.0";
    Q.vm = "0.2.0";
    if (A.origin) {
      Q.origin = A.origin;
    }
    Q.agent = "";
    const u = Object.create(null);
    u.name = "PenguinMod";
    u.url = "https://penguinmod.com/";
    u.version = "stable";
    Q.platform = u;
    r.meta = Q;
    if (i) {
      w(r);
    }
    return r;
  },
  deserialize: function (A, e, t, n) {
    const i = new C(e);
    i.registerExtensions(T);
    const E = {
      extensionIDs: new Set(A.extensions),
      extensionURLs: new Map(),
      extensionData: {},
      patcher: i,
    };
    if (A.meta) {
      if (A.meta.origin) {
        e.origin = A.meta.origin;
      } else if (A.meta.platform) {
        e.origin = A.meta.platform.name;
      } else {
        e.origin = null;
      }
    } else {
      e.origin = null;
    }
    if (A.extensionURLs) {
      E.extensionURLs = new Map(Object.entries(A.extensionURLs));
    }
    if (A.extensionData || A.extensionStorage) {
      E.extensionData = Object.assign(
        A.extensionStorage ?? {},
        A.extensionData,
      );
    }
    let w;
    w = A.customFonts
      ? e.fontManager.deserialize(A.customFonts, t, n)
      : Promise.resolve();
    const d = ((n ? [A] : A.targets) || [])
      .map((A, e) =>
        Object.assign(A, {
          targetPaneOrder: e,
        }),
      )
      .sort((A, e) => A.layerOrder - e.layerOrder);
    const f = A.monitors || [];
    return w
      .then(() =>
        d.map((A) =>
          (function (A, e, t) {
            if (!A.hasOwnProperty("name")) {
              return Promise.resolve(null);
            }
            const n = {
              costumePromises: null,
              soundPromises: null,
              soundBank: e.audioEngine && e.audioEngine.createBank(),
            };
            n.costumePromises = (A.costumes || []).map((A) => {
              const n = {
                asset: A.asset,
                assetId: A.assetId,
                skinId: null,
                name: A.name,
                bitmapResolution: A.bitmapResolution,
                rotationCenterX: A.rotationCenterX,
                rotationCenterY: A.rotationCenterY,
              };
              const i =
                A.dataFormat ||
                (A.assetType && A.assetType.runtimeFormat) ||
                "png";
              const r = A.hasOwnProperty("md5ext")
                ? A.md5ext
                : `${A.assetId}.${i}`;
              n.md5 = r;
              n.dataFormat = i;
              return p(n, e, t).then(() => I(r, n, e));
            });
            n.soundPromises = (A.sounds || []).map((A) => {
              const i = {
                assetId: A.assetId,
                format: A.format,
                rate: A.rate,
                sampleCount: A.sampleCount,
                name: A.name,
                md5: A.md5ext,
                dataFormat: A.dataFormat,
                data: null,
              };
              return m(i, e, t).then(() => M(i, e, n.soundBank));
            });
            return n;
          })(A, e, t),
        ),
      )
      .then((A) => Promise.resolve(A))
      .then((A) =>
        Promise.all(
          d.map((t, i) =>
            (function (A, e, t, n, i, B) {
              if (!A.hasOwnProperty("name")) {
                return Promise.resolve(null);
              }
              const g = new r(e);
              const E = new o(g, e);
              if (A.hasOwnProperty("name")) {
                E.name = A.name;
              }
              if (A.hasOwnProperty("blocks")) {
                for (const e in A.blocks) {
                  if (!A.blocks.hasOwnProperty(e)) {
                    continue;
                  }
                  const n = A.blocks[e];
                  if (typeof n != "object" || Array.isArray(n)) {
                    continue;
                  }
                  const i = G(n.opcode);
                  if (t.patcher.patchExists(i)) {
                    t.patcher.runExtensionPatch(i, t, A);
                  }
                }
                W(A.blocks);
                const n = [];
                for (const t in A.blocks) {
                  if (!A.blocks.hasOwnProperty(t)) {
                    continue;
                  }
                  const i = A.blocks[t];
                  if (B && e._stageTarget) {
                    const A = e._stageTarget;
                    if (i.opcode === "event_broadcast_menu") {
                      const e = i.fields.BROADCAST_OPTION;
                      if (!A.lookupBroadcastMsg("", e.value)) {
                        A.createVariable(e.id, e.value, "broadcast_msg", false);
                      }
                    }
                  }
                  if (e.origin === "TurboWarp") {
                    if (
                      i.opcode === "procedures_call" ||
                      i.opcode === "procedures_return"
                    ) {
                      n.push(i);
                    }
                  }
                  g.createBlock(i);
                }
                if (e.origin === "TurboWarp") {
                  for (const A of n) {
                    K(A, g);
                  }
                }
              }
              const u = i.costumePromises;
              const l = i.soundBank;
              const h = i.soundPromises;
              const w = E.createClone(
                A.isStage ? c.BACKGROUND_LAYER : c.SPRITE_LAYER,
              );
              if (A.hasOwnProperty("tempo")) {
                w.tempo = A.tempo;
              }
              if (A.hasOwnProperty("volume")) {
                w.volume = A.volume;
              }
              if (A.hasOwnProperty("videoTransparency")) {
                w.videoTransparency = A.videoTransparency;
              }
              if (A.hasOwnProperty("videoState")) {
                w.videoState = A.videoState;
              }
              if (A.hasOwnProperty("textToSpeechLanguage")) {
                w.textToSpeechLanguage = A.textToSpeechLanguage;
              }
              if (A.hasOwnProperty("variables")) {
                for (const t in A.variables) {
                  const n = A.variables[t];
                  const i =
                    n.length === 3 &&
                    n[2] &&
                    A.isStage &&
                    e.canAddCloudVariable();
                  const r = new s(t, n[0], s.SCALAR_TYPE, i);
                  if (i) {
                    e.addCloudVariable();
                  }
                  r.value = n[1];
                  w.variables[r.id] = r;
                }
              }
              if (A.hasOwnProperty("lists")) {
                for (const e in A.lists) {
                  const t = A.lists[e];
                  const n = new s(e, t[0], s.LIST_TYPE, false);
                  n.value = t[1];
                  w.variables[n.id] = n;
                }
              }
              if (A.hasOwnProperty("broadcasts")) {
                for (const e in A.broadcasts) {
                  const t = A.broadcasts[e];
                  const n = new s(e, t, s.BROADCAST_MESSAGE_TYPE, false);
                  w.variables[n.id] = n;
                }
              }
              if (A.hasOwnProperty("customVars")) {
                for (const t of A.customVars) {
                  if (Array.isArray(t)) {
                    const A = e.newVariableInstance(...t);
                    w.variables[t[1]] = A;
                    continue;
                  }
                  const A = e.newVariableInstance(t.type, ...t.info);
                  w.variables[t.id] = A;
                }
              }
              if (A.hasOwnProperty("comments")) {
                for (const e in A.comments) {
                  const t = A.comments[e];
                  const n = new a(
                    e,
                    t.text,
                    t.x,
                    t.y,
                    t.width,
                    t.height,
                    t.minimized,
                  );
                  if (t.blockId) {
                    n.blockId = t.blockId;
                  }
                  w.comments[n.id] = n;
                }
              }
              if (A.hasOwnProperty("x")) {
                w.x = A.x;
              }
              if (A.hasOwnProperty("y")) {
                w.y = A.y;
              }
              if (A.hasOwnProperty("direction")) {
                w.direction = A.direction;
              }
              if (A.hasOwnProperty("size")) {
                w.size = A.size;
              }
              if (A.hasOwnProperty("visible")) {
                w.visible = A.visible;
              }
              if (A.hasOwnProperty("currentCostume")) {
                w.currentCostume = Q.clamp(
                  A.currentCostume,
                  0,
                  A.costumes.length - 1,
                );
              }
              if (A.hasOwnProperty("rotationStyle")) {
                w.rotationStyle = A.rotationStyle;
              }
              if (A.hasOwnProperty("isStage")) {
                w.isStage = A.isStage;
              }
              if (A.hasOwnProperty("targetPaneOrder")) {
                w.targetPaneOrder = A.targetPaneOrder;
              }
              if (A.hasOwnProperty("draggable")) {
                w.draggable = A.draggable;
              }
              const C = e.targets.map((A) => A.id);
              if (A.hasOwnProperty("id") && !C.includes(A.id)) {
                w.id = A.id;
              }
              if (
                A.hasOwnProperty("extensionData") ||
                A.hasOwnProperty("extensionStorage")
              ) {
                w.extensionData = Object.assign(
                  A.extensionStorage ?? {},
                  A.extensionData,
                );
              }
              Promise.all(u).then((A) => {
                E.costumes = A;
              });
              Promise.all(h).then((A) => {
                E.sounds = A;
                E.soundBank = l || null;
              });
              return Promise.all(u.concat(h)).then(() => w);
            })(t, e, E, 0, A[i], n),
          ),
        ),
      )
      .then((A) =>
        A.map((A, e) => {
          A.layerOrder = e;
          return A;
        })
          .sort((A, e) => A.targetPaneOrder - e.targetPaneOrder)
          .map((A) => {
            delete A.targetPaneOrder;
            return A;
          }),
      )
      .then((A) =>
        (function (A) {
          const e = l.getAllVarRefsForTargets(A, true);
          A.forEach((A) => {
            Object.keys(A.variables).forEach((e) => {
              const t = u.replaceUnsafeChars(e);
              if (t !== e) {
                A.variables[e].id = t;
                A.variables[t] = A.variables[e];
                delete A.variables[e];
              }
            });
          });
          for (const A in e) {
            const t = u.replaceUnsafeChars(A);
            if (A !== t) {
              l.updateVariableIdentifiers(e[A], t);
            }
          }
          return A;
        })(A),
      )
      .then((A) => {
        if (e.origin === "TurboWarp") {
          e.origin = null;
        }
        const t = A.find((A) => A.isStage);
        if (t) {
          let A;
          for (const e of Object.values(t == null ? undefined : t.comments)) {
            if (e.text.includes(" // _twconfig_")) {
              A = e;
              break;
            }
          }
          if (A) {
            e.parseProjectOptions(A);
          }
        }
        f.map((t) =>
          (function (A, e, t, n) {
            const i = (e.stageWidth - 480) / 2;
            const r = (e.stageHeight - 360) / 2;
            A.x += i;
            A.y += r;
            A.x = Q.clamp(A.x, 0, e.stageWidth);
            A.y = Q.clamp(A.y, 0, e.stageHeight);
            if (A.spriteName) {
              const e = t.filter((e) => e.sprite.name === A.spriteName);
              if (e && e.length > 0) {
                A.targetId = e[0].id;
              } else {
                g.warn(
                  `Tried to deserialize sprite specific monitor ${A.opcode} but could not find sprite ${A.spriteName}.`,
                );
              }
            }
            const o = e.monitorBlockInfo[A.opcode];
            if (A.opcode === "data_listcontents") {
              const e = A.targetId
                ? t.find((e) => e.id === A.targetId)
                : t.find((A) => A.isStage);
              if (
                e &&
                Object.prototype.hasOwnProperty.call(e.variables, A.id)
              ) {
                A.params.LIST = e.variables[A.id].name;
              }
            }
            const a = {};
            for (const e in A.params) {
              const t = {
                name: e,
                value: A.params[e],
              };
              if (typeof A.params[e] == "object") {
                t.id = A.params[e].id;
                t.value = A.params[e].name;
              }
              a[e] = t;
            }
            if (
              A.opcode !== "data_variable" &&
              A.opcode !== "data_listcontents" &&
              o &&
              o.isSpriteSpecific
            ) {
              A.id = o.getId(A.targetId, a);
            } else {
              A.id = u.replaceUnsafeChars(A.id);
            }
            const c = e.monitorBlocks._blocks[A.id];
            if (c) {
              c.isMonitored = A.visible;
              c.targetId = A.targetId;
            } else {
              const t = {
                id: A.id,
                opcode: A.opcode,
                inputs: {},
                fields: a,
                topLevel: true,
                next: null,
                parent: null,
                shadow: false,
                x: 0,
                y: 0,
                isMonitored: A.visible,
                targetId: A.targetId,
              };
              if (A.opcode === "data_variable") {
                const e = t.fields.VARIABLE;
                e.id = A.id;
                e.variableType = s.SCALAR_TYPE;
              } else if (A.opcode === "data_listcontents") {
                const e = t.fields.LIST;
                e.id = A.id;
                e.variableType = s.LIST_TYPE;
              } else if (A.variableId) {
                const e = Object.values(t.fields)[0];
                e.id = A.variableId;
                e.variableType = A.variableType;
              }
              e.monitorBlocks.createBlock(t);
            }
            e.requestAddMonitor(B(A));
          })(t, e, A),
        );
        return A;
      })
      .then((A) => ({
        targets: A,
        extensions: E,
      }));
  },
  deserializeBlocks: W,
  serializeBlocks: H,
  deserializeStandaloneBlocks: (A) => {
    if ((A = JSON.parse(JSON.stringify(A))).extensionURLs) {
      const t = new Map();
      for (const i of Object.entries(A.extensionURLs)) {
        var e = n(i, 2);
        const A = e[0];
        const r = e[1];
        t.set(A, r);
      }
      return {
        blocks: A.blocks,
        extensionURLs: t,
      };
    }
    return {
      blocks: A,
      extensionURLs: new Map(),
    };
  },
  serializeStandaloneBlocks: (A, e) => {
    const t = new Set(b(e));
    const n = S(t, e);
    if (n) {
      return {
        blocks: A,
        extensionURLs: n,
      };
    } else {
      return A;
    }
  },
  getExtensionIdForOpcode: G,
};
