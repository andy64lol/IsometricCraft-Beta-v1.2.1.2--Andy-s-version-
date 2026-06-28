/**
 * @file scratch-vm-runtime.js
 * @tier engine
 * @origin webpack module 107.js (webcrack-extracted)
 *
 * Scratch Runtime helper module. Manages targets (sprites/stage), threads, I/O devices and the main update loop.
 */
import _mod41_0 from "../reverse-engineering/attempt2/webcrack-out/41.js";
import _mod16_1 from "../reverse-engineering/attempt2/webcrack-out/16.js";
import s from "../reverse-engineering/attempt2/webcrack-out/32.js";
import B from "../reverse-engineering/attempt2/webcrack-out/108.js";
import c from "./scratch-argument-types.js";
import g from "../reverse-engineering/attempt2/webcrack-out/25.js";
import E from "../reverse-engineering/attempt2/webcrack-out/111.js";
import Q from "./scratch-block-types.js";
import u from "../reverse-engineering/attempt2/webcrack-out/245.js";
import l from "../reverse-engineering/attempt2/webcrack-out/112.js";
import h from "../reverse-engineering/attempt2/webcrack-out/69.js";
import w from "../reverse-engineering/attempt2/webcrack-out/51.js";
import C from "../reverse-engineering/attempt2/webcrack-out/251.js";
import I from "../reverse-engineering/attempt2/webcrack-out/15.js";
import M from "../reverse-engineering/attempt2/webcrack-out/43.js";
import d from "../reverse-engineering/attempt2/webcrack-out/5.js";
import p from "../reverse-engineering/attempt2/webcrack-out/100.js";
import m from "../reverse-engineering/attempt2/webcrack-out/17.js";
import f from "../reverse-engineering/attempt2/webcrack-out/22.js";
import F from "../reverse-engineering/attempt2/webcrack-out/27.js";
import D from "../reverse-engineering/attempt2/webcrack-out/252.js";
import Y from "../reverse-engineering/attempt2/webcrack-out/253.js";
import y from "../reverse-engineering/attempt2/webcrack-out/8.js";
import U from "../reverse-engineering/attempt2/webcrack-out/255.js";
import T from "../reverse-engineering/attempt2/webcrack-out/256.js";
import x from "../reverse-engineering/attempt2/webcrack-out/6.js";
import R from "./scratch-cast.js";
import G from "../reverse-engineering/attempt2/webcrack-out/70.js";
import b from "../reverse-engineering/attempt2/webcrack-out/257.js";
import S from "../reverse-engineering/attempt2/webcrack-out/258.js";
import H from "../reverse-engineering/attempt2/webcrack-out/259.js";
import v from "../reverse-engineering/attempt2/webcrack-out/260.js";
import k from "../reverse-engineering/attempt2/webcrack-out/261.js";
import j from "../reverse-engineering/attempt2/webcrack-out/262.js";
import J from "../reverse-engineering/attempt2/webcrack-out/114.js";
import z from "../reverse-engineering/attempt2/webcrack-out/263.js";
import L from "../reverse-engineering/attempt2/webcrack-out/12.js";
import O from "../reverse-engineering/attempt2/webcrack-out/9.js";
import W from "../reverse-engineering/attempt2/webcrack-out/274.js";
import K from "../reverse-engineering/attempt2/webcrack-out/275.js";
import "../reverse-engineering/attempt2/webcrack-out/10.js";

const a = _mod41_0.OrderedMap;
const N = _mod16_1.validateJSON;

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
function o(A, e, t) {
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
const P = [f.SCALAR_TYPE, f.LIST_TYPE, f.BROADCAST_MESSAGE_TYPE];
const V = {
  scratch3_control: require("./264.js"),
  scratch3_event: require("./265.js"),
  scratch3_looks: require("./266.js"),
  scratch3_motion: require("./267.js"),
  scratch3_operators: require("./268.js"),
  scratch3_sound: require("./269.js"),
  scratch3_sensing: require("./270.js"),
  scratch3_data: require("./271.js"),
  scratch3_procedures: require("./272.js"),
  pm_liveTests: require("./273.js"),
};
const _ = (() => {
  const A = {
    [c.ANGLE]: {
      shadow: {
        type: "math_angle",
        fieldName: "NUM",
      },
    },
    [c.COLOR]: {
      shadow: {
        type: "colour_picker",
        fieldName: "COLOUR",
      },
    },
    [c.NUMBER]: {
      shadow: {
        type: "math_number",
        fieldName: "NUM",
      },
    },
    [c.STRING]: {
      shadow: {
        type: "text",
        fieldName: "TEXT",
      },
    },
    [c.BOOLEAN]: {
      check: "Boolean",
      shadow: {
        type: "checkbox",
        fieldName: "CHECKBOX",
      },
    },
    [c.MATRIX]: {
      shadow: {
        type: "matrix",
        fieldName: "MATRIX",
      },
    },
    [c.NOTE]: {
      shadow: {
        type: "note",
        fieldName: "NOTE",
      },
    },
    [c.IMAGE]: {
      fieldType: "field_image",
    },
    [c.POLYGON]: {
      check: "math_polygon",
      shadow: {
        type: "polygon",
      },
    },
    [c.CUSTOM]: {
      fieldType: "field_customInput",
    },
    [c.COSTUME]: {
      shadow: {
        type: "looks_costume",
        fieldName: "COSTUME",
      },
    },
    [c.SOUND]: {
      shadow: {
        type: "sound_sounds_menu",
        fieldName: "SOUND_MENU",
      },
    },
    [c.VARIABLE]: {
      fieldType: "field_variable",
      fieldName: "VARIABLE",
    },
    [c.LIST]: {
      fieldType: "field_variable",
      fieldName: "LIST",
      variableType: "list",
    },
    [c.BROADCAST]: {
      fieldType: "field_variable",
      fieldName: "BROADCAST",
      variableType: "broadcast_msg",
    },
    [c.SEPERATOR]: {
      fieldType: "field_vertical_separator",
    },
  };
  return A;
})();
const Z = (A) => {
  let e = 0;
  return {
    canAddCloudVariable: () => e < A.limit,
    addCloudVariable: () => {
      e++;
    },
    removeCloudVariable: () => {
      e--;
    },
    hasCloudVariables: () => e > 0,
    getNumberOfCloudVariables: () => e,
  };
};
let q = -1;
let $ = -1;
let AA = -1;
class eA extends s {
  constructor() {
    super();
    this.targets = [];
    this.executableTargets = [];
    this.threads = [];
    this.threadMap = new Map();
    this.sequencer = new l(this);
    this.flyoutBlocks = new g(this, true);
    this.monitorBlocks = new g(this, true);
    this._editingTarget = null;
    this._primitives = {};
    this._blockInfo = [];
    this._hats = {};
    this._scriptGlowsPreviousFrame = [];
    this._nonMonitorThreadCount = 0;
    this._lastStepDoneThreads = null;
    this.tabManager = new U(this);
    this.modalManager = new T(this);
    this._cloneCounter = 0;
    this._refreshTargets = false;
    this.monitorBlockInfo = {};
    this._monitorState = a({});
    this._prevMonitorState = a({});
    this.turboMode = false;
    this.frameLoop = new K(this);
    this.currentStepTime = 1000 / 30;
    this.updateCurrentMSecs();
    this.redrawRequested = false;
    this._registerBlockPackages();
    this.ioDevices = {
      clock: new b(this),
      cloud: new S(this),
      keyboard: new H(this),
      mouse: new v(this),
      mouseWheel: new k(this),
      userData: new j(),
      video: new J(this),
      touch: new z(this),
    };
    this.peripheralExtensions = {};
    this.profiler = null;
    this.cloudOptions = {
      limit: 10,
    };
    this.extensionRuntimeOptions = {
      javascriptUnsandboxed: false,
    };
    const A = Z(this.cloudOptions);
    this.hasCloudData = A.hasCloudVariables;
    this.canAddCloudVariable = A.canAddCloudVariable;
    this.getNumberOfCloudVariables = A.getNumberOfCloudVariables;
    this.addCloudVariable = this._initializeAddCloudVariable(A);
    this.removeCloudVariable = this._initializeRemoveCloudVariable(A);
    this.origin = null;
    this._stageTarget = null;
    this.addonBlocks = {};
    this.stageWidth = eA.STAGE_WIDTH;
    this.stageHeight = eA.STAGE_HEIGHT;
    this.runtimeOptions = {
      maxClones: eA.MAX_CLONES,
      miscLimits: true,
      fencing: true,
      dangerousOptimizations: false,
      disableOffscreenRendering: false,
      disableDirectionClamping: false,
    };
    this.compilerOptions = {
      enabled: true,
      warpTimer: false,
    };
    this.optimizationUtil = {
      sin: new Array(360),
      cos: new Array(360),
    };
    for (let A = 0; A < 360; A++) {
      this.optimizationUtil.sin[A] =
        Math.round(Math.sin((Math.PI * A) / 180) * 10000000000) / 10000000000;
      this.optimizationUtil.cos[A] =
        Math.round(Math.cos((Math.PI * A) / 180) * 10000000000) / 10000000000;
    }
    this.debug = false;
    this._lastStepTime = Date.now();
    this.interpolationEnabled = false;
    this.interpolate = W;
    this._defaultStoredSettings = this._generateAllProjectOptions();
    this.isPackaged = false;
    this.isProjectPermissionManagerDisabled = true;
    this.isPackagedProject = false;
    this.externalCommunicationMethods = {
      cloudVariables: false,
      customExtensions: false,
    };
    this.on(eA.HAS_CLOUD_DATA_UPDATE, (A) => {
      this.setExternalCommunicationMethod("cloudVariables", A);
    });
    this.setMaxListeners(50);
    this.enforcePrivacy = true;
    this.extensionButtons = new Map();
    this._extensionAudioObjects = new Map();
    this.fontManager = new Y(this);
    this.cameraStates = {
      default: {
        pos: [0, 0],
        dir: 0,
        scale: 1,
      },
    };
    this._extensionVariables = {};
    this.serializers = {
      "pm-rendered-target": {
        serialize: (A) => ({
          id: A.id,
          name: A.getName(),
        }),
        deserialize: (A) => {
          let t = A.id;
          let n = A.name;
          return this.getTargetById(t) ?? this.getSpriteTargetByName(n);
        },
      },
      "pm-costume-asset": {
        serialize: (A) => ({
          id: A.assetId,
          name: A.name,
        }),
        deserialize: (A) => {
          let e = A.assetId;
          let t = A.name;
          for (let A = 0; A < this.targets.length; A++) {
            const n = this.targets[A].getCostumes().find(
              (A) => A.assetId === e || A.name === t,
            );
            if (n) {
              return n;
            }
          }
        },
      },
      "pm-sound-asset": {
        serialize: (A) => ({
          id: A.assetId,
          name: A.name,
        }),
        deserialize: (A) => {
          let e = A.assetId;
          let t = A.name;
          for (let A = 0; A < this.targets.length; A++) {
            const n = this.targets[A].getSounds().find(
              (A) => A.assetId === e || A.name === t,
            );
            if (n) {
              return n;
            }
          }
        },
      },
    };
    this.variables = Object.create(null);
    this.extensionStorage = G();
  }
  static get STAGE_WIDTH() {
    return 480;
  }
  static get STAGE_HEIGHT() {
    return 360;
  }
  static get SCRIPT_GLOW_ON() {
    return "SCRIPT_GLOW_ON";
  }
  static get SCRIPT_GLOW_OFF() {
    return "SCRIPT_GLOW_OFF";
  }
  static get BLOCK_GLOW_ON() {
    return "BLOCK_GLOW_ON";
  }
  static get BLOCK_GLOW_OFF() {
    return "BLOCK_GLOW_OFF";
  }
  static get HAS_CLOUD_DATA_UPDATE() {
    return "HAS_CLOUD_DATA_UPDATE";
  }
  static get TURBO_MODE_ON() {
    return "TURBO_MODE_ON";
  }
  static get TURBO_MODE_OFF() {
    return "TURBO_MODE_OFF";
  }
  static get RUNTIME_OPTIONS_CHANGED() {
    return "RUNTIME_OPTIONS_CHANGED";
  }
  static get COMPILER_OPTIONS_CHANGED() {
    return "COMPILER_OPTIONS_CHANGED";
  }
  static get FRAMERATE_CHANGED() {
    return "FRAMERATE_CHANGED";
  }
  static get INTERPOLATION_CHANGED() {
    return "INTERPOLATION_CHANGED";
  }
  static get BEFORE_INTERPOLATE() {
    return "BEFORE_INTERPOLATE";
  }
  static get AFTER_INTERPOLATE() {
    return "AFTER_INTERPOLATE";
  }
  static get BEFORE_EXECUTE() {
    return "BEFORE_EXECUTE";
  }
  static get AFTER_EXECUTE() {
    return "AFTER_EXECUTE";
  }
  static get STAGE_SIZE_CHANGED() {
    return "STAGE_SIZE_CHANGED";
  }
  static get MOUSE_SCROLLED() {
    return "MOUSE_SCROLLED";
  }
  static get COMPILE_ERROR() {
    return "COMPILE_ERROR";
  }
  static get PROJECT_START() {
    return "PROJECT_START";
  }
  static get PROJECT_START_BEFORE_RESET() {
    return "PROJECT_START_BEFORE_RESET";
  }
  static get PROJECT_RUN_START() {
    return "PROJECT_RUN_START";
  }
  static get PROJECT_RUN_STOP() {
    return "PROJECT_RUN_STOP";
  }
  static get PROJECT_STOP_ALL() {
    return "PROJECT_STOP_ALL";
  }
  static get STOP_FOR_TARGET() {
    return "STOP_FOR_TARGET";
  }
  static get VISUAL_REPORT() {
    return "VISUAL_REPORT";
  }
  static get BLOCK_STACK_ERROR() {
    return "BLOCK_STACK_ERROR";
  }
  static get PROJECT_LOADED() {
    return "PROJECT_LOADED";
  }
  static get PROJECT_CHANGED() {
    return "PROJECT_CHANGED";
  }
  static get TOOLBOX_EXTENSIONS_NEED_UPDATE() {
    return "TOOLBOX_EXTENSIONS_NEED_UPDATE";
  }
  static get TARGETS_UPDATE() {
    return "TARGETS_UPDATE";
  }
  static get MONITORS_UPDATE() {
    return "MONITORS_UPDATE";
  }
  static get BLOCK_DRAG_UPDATE() {
    return "BLOCK_DRAG_UPDATE";
  }
  static get BLOCK_DRAG_END() {
    return "BLOCK_DRAG_END";
  }
  static get EXTENSION_ADDED() {
    return "EXTENSION_ADDED";
  }
  static get EXTENSION_REMOVED() {
    return "EXTENSION_REMOVED";
  }
  static get EXTENSION_FIELD_ADDED() {
    return "EXTENSION_FIELD_ADDED";
  }
  static get PERIPHERAL_LIST_UPDATE() {
    return "PERIPHERAL_LIST_UPDATE";
  }
  static get USER_PICKED_PERIPHERAL() {
    return "USER_PICKED_PERIPHERAL";
  }
  static get PERIPHERAL_CONNECTED() {
    return "PERIPHERAL_CONNECTED";
  }
  static get PERIPHERAL_DISCONNECTED() {
    return "PERIPHERAL_DISCONNECTED";
  }
  static get PERIPHERAL_REQUEST_ERROR() {
    return "PERIPHERAL_REQUEST_ERROR";
  }
  static get PERIPHERAL_CONNECTION_LOST_ERROR() {
    return "PERIPHERAL_CONNECTION_LOST_ERROR";
  }
  static get PERIPHERAL_SCAN_TIMEOUT() {
    return "PERIPHERAL_SCAN_TIMEOUT";
  }
  static get MIC_LISTENING() {
    return "MIC_LISTENING";
  }
  static get BLOCKSINFO_UPDATE() {
    return "BLOCKSINFO_UPDATE";
  }
  static get RUNTIME_STARTED() {
    return "RUNTIME_STARTED";
  }
  static get RUNTIME_STOPPED() {
    return "RUNTIME_STOPPED";
  }
  static get RUNTIME_PAUSED() {
    return "RUNTIME_PAUSED";
  }
  static get RUNTIME_PRE_PAUSED() {
    return "RUNTIME_PRE_PAUSED";
  }
  static get RUNTIME_UNPAUSED() {
    return "RUNTIME_UNPAUSED";
  }
  static get RUNTIME_DISPOSED() {
    return "RUNTIME_DISPOSED";
  }
  static get RUNTIME_STEP_START() {
    return "RUNTIME_STEP_START";
  }
  static get RUNTIME_STEP_END() {
    return "RUNTIME_STEP_END";
  }
  static get EDITOR_TABS_NEW() {
    return "EDITOR_TABS_NEW";
  }
  static get EDITOR_TABS_UPDATE() {
    return "EDITOR_TABS_UPDATE";
  }
  static get BLOCKS_NEED_UPDATE() {
    return "BLOCKS_NEED_UPDATE";
  }
  static get CAMERA_CHANGED() {
    return "CAMERA_CHANGED";
  }
  static get HATS_STARTED() {
    return "HATS_STARTED";
  }
  static get THREAD_STARTED() {
    return "THREAD_STARTED";
  }
  static get THREAD_FINISHED() {
    return "THREAD_FINISHED";
  }
  static get BEFORE_TICK() {
    return "BEFORE_TICK";
  }
  static get AFTER_TICK() {
    return "AFTER_TICK";
  }
  static get BEFORE_THREAD_CONSIDERED() {
    return "BEFORE_THREAD_CONSIDERED";
  }
  static get AFTER_THREAD_CONSIDERED() {
    return "AFTER_THREAD_CONSIDERED";
  }
  static get BEFORE_THREAD_STEP() {
    return "BEFORE_THREAD_STEP";
  }
  static get AFTER_THREAD_STEP() {
    return "AFTER_THREAD_STEP";
  }
  static get SPRITE_RENAMED() {
    return "SPRITE_RENAMED";
  }
  static get COSTUME_RENAMED() {
    return "COSTUME_RENAMED";
  }
  static get SOUND_RENAMED() {
    return "SOUND_RENAMED";
  }
  static get THREAD_STEP_INTERVAL() {
    return 1000 / 60;
  }
  static get THREAD_STEP_INTERVAL_COMPATIBILITY() {
    return 1000 / 30;
  }
  static get MAX_CLONES() {
    return 300;
  }
  _initializeAddCloudVariable(A) {
    return () => {
      const e = this.hasCloudData();
      A.addCloudVariable();
      if (!e && this.hasCloudData()) {
        this.emit(eA.HAS_CLOUD_DATA_UPDATE, true);
      }
    };
  }
  _initializeRemoveCloudVariable(A) {
    return () => {
      const e = this.hasCloudData();
      A.removeCloudVariable();
      if (e && !this.hasCloudData()) {
        this.emit(eA.HAS_CLOUD_DATA_UPDATE, false);
      }
    };
  }
  _registerBlockPackages() {
    for (const A in V) {
      if (V.hasOwnProperty(A)) {
        const e = new V[A](this);
        if (e.getPrimitives) {
          const A = e.getPrimitives();
          for (const t in A) {
            if (A.hasOwnProperty(t)) {
              this._primitives[t] = A[t].bind(e);
            }
          }
        }
        if (e.getHats) {
          const A = e.getHats();
          for (const e in A) {
            if (A.hasOwnProperty(e)) {
              this._hats[e] = A[e];
            }
          }
        }
        if (e.getMonitored) {
          this.monitorBlockInfo = Object.assign(
            {},
            this.monitorBlockInfo,
            e.getMonitored(),
          );
        }
        this.compilerRegisterExtension(A, e);
      }
    }
  }
  compilerRegisterExtension(A, e) {
    this[`ext_${A}`] = e;
  }
  registerCompiledExtensionBlocks(A, e) {
    if (!e) {
      return;
    }
    if (!e.ir) {
      return;
    }
    if (!e.js) {
      return;
    }
    const n = require("./68.js");
    require("./66.js").setExtensionIr(A, e.ir);
    n.setExtensionJs(A, e.js);
  }
  registerExtensionAudioContext(A, e, t) {
    if (typeof A != "string") {
      throw new TypeError("Extension ID must be string");
    }
    if (!A) {
      throw new Error("No extension ID specified");
    }
    const n = {};
    if (e) {
      n.audioContext = e;
    }
    if (t) {
      n.gainNode = t;
    }
    this._extensionAudioObjects.set(A, n);
  }
  getMonitorState() {
    return this._monitorState;
  }
  _makeExtensionMenuId(A, e) {
    return `${e}_menu_${A}`;
  }
  makeMessageContextForTarget(A) {
    const e = {};
    if ((A = A || this.getEditingTarget() || this.getTargetForStage())) {
      e.targetType = A.isStage ? I.STAGE : I.SPRITE;
    }
  }
  _registerExtensionPrimitives(A) {
    const e = {
      id: A.id,
      name: p(A.name),
      showStatusButton: A.showStatusButton,
      blockIconURI: A.blockIconURI,
      menuIconURI: A.menuIconURI,
    };
    if (A.color1) {
      const t = y.hexToRgb(A.color1);
      e.color1 = A.color1;
      e.color2 = A.color2;
      if (!A.color2) {
        const A = y.mixRgb(t, y.RGB_BLACK, 0.1);
        e.color2 = y.rgbToHex(A);
      }
      e.color3 = A.color3;
      if (!A.color3) {
        const A = y.mixRgb(t, y.RGB_BLACK, 0.2);
        e.color3 = y.rgbToHex(A);
      }
    } else {
      e.color1 = "#0FBD8C";
      e.color2 = "#0DA57A";
      e.color3 = "#0B8E69";
    }
    e.blockText = A.blockText;
    if (A.isDynamic) {
      e.isDynamic = A.isDynamic;
      e.orderBlocks = A.orderBlocks;
    }
    e.tbShow = A.tbShow || false;
    this._blockInfo.push(e);
    this._fillExtensionCategory(e, A);
    for (const t in e.customFieldTypes) {
      if (A.customFieldTypes.hasOwnProperty(t)) {
        const A = e.customFieldTypes[t];
        this.emit(eA.EXTENSION_FIELD_ADDED, {
          name: `field_${A.extendedName}`,
          implementation: A.fieldImplementation,
        });
      }
    }
    this.emit(eA.EXTENSION_ADDED, e);
  }
  _refreshExtensionPrimitives(A) {
    const e = this._blockInfo.find((e) => e.id === A.id);
    if (e) {
      e.name = p(A.name);
      this._fillExtensionCategory(e, A);
      this.emit(eA.BLOCKSINFO_UPDATE, e);
    }
  }
  _removeExtensionPrimitive(A) {
    const e = this._blockInfo.findIndex((e) => e.id === A);
    const t = this._blockInfo[e];
    this._blockInfo.splice(e, 1);
    this.emit(eA.EXTENSION_REMOVED, A);
    for (const A of this.targets) {
      for (const e in A.blocks._blocks) {
        const n = A.blocks.getBlock(e).opcode;
        if (
          t.blocks.find((A) => {
            return A.json?.type === n;
          })
        ) {
          A.blocks.deleteBlock(e, true);
        }
      }
    }
    this.emit(eA.BLOCKS_NEED_UPDATE);
  }
  _fillExtensionCategory(A, e) {
    A.blocks = [];
    A.customFieldTypes = {};
    A.menus = [];
    A.menuInfo = {};
    for (const t in e.menus) {
      if (e.menus.hasOwnProperty(t)) {
        const n = e.menus[t];
        const i = this._buildMenuForScratchBlocks(t, n, A);
        A.menus.push(i);
        A.menuInfo[t] = n;
      }
    }
    for (const t in e.customFieldTypes) {
      if (e.customFieldTypes.hasOwnProperty(t)) {
        const n = e.customFieldTypes[t];
        const i = this._buildCustomFieldInfo(t, n, e.id, A);
        A.customFieldTypes[t] = i;
      }
    }
    if (e.docsURI) {
      const t = {
        info: {},
        xml: `<button text="${F(
          p({
            id: "tw.blocks.openDocs",
            default: "Open Documentation",
            description:
              "Button that opens site with more documentation about an extension",
          }),
        )}" callbackKey="OPEN_EXTENSION_DOCS" callbackData="${F(e.docsURI)}"></button>`,
      };
      A.blocks.push(t);
    }
    for (const t of e.blocks) {
      try {
        const e = this._convertForScratchBlocks(t, A);
        A.blocks.push(e);
        if (e.json) {
          const A = e.json.type;
          if (t.blockType !== Q.EVENT && t.blockType !== Q.BUTTON) {
            this._primitives[A] = e.info.func;
          }
          if (t.blockType === Q.EVENT || t.blockType === Q.HAT) {
            this._hats[A] = {
              edgeActivated: t.isEdgeActivated,
              restartExistingThreads: t.shouldRestartExistingThreads,
            };
          }
        }
      } catch (A) {
        d.error("Error parsing block: ", {
          block: t,
          error: A,
        });
      }
    }
  }
  _convertMenuItems(A) {
    if (Array.isArray(A)) {
      const e = this.makeMessageContextForTarget();
      return A.map((A) => {
        const t = p(A, e);
        switch (typeof t) {
          case "string":
            return [t, t];
          case "object":
            if (Array.isArray(A)) {
              return A.slice(0, 2);
            } else {
              return [p(A.text, e), A.value];
            }
          default:
            throw new Error(`Can't interpret menu item: ${JSON.stringify(A)}`);
        }
      });
    }
    return A;
  }
  _buildMenuForScratchBlocks(A, e, t) {
    const n = this._makeExtensionMenuId(A, t.id);
    const i = this._convertMenuItems(e.items);
    return {
      json: {
        message0: "%1",
        type: n,
        inputsInline: true,
        output: "String",
        colour: e.isTypeable ? "#FFFFFF" : t.color1,
        colourSecondary: e.isTypeable ? "#FFFFFF" : t.color2,
        colourTertiary: e.isTypeable ? "#FFFFFF" : t.color3,
        outputShape:
          e.acceptReporters || e.isTypeable
            ? C.OUTPUT_SHAPE_ROUND
            : C.OUTPUT_SHAPE_SQUARE,
        args0: [
          e.variableType !== undefined
            ? {
                type: "field_variable",
                name: A,
                variableTypes: [
                  e.variableType === "scalar" ? f.SCALAR_TYPE : e.variableType,
                ],
                variable: e.defaultName,
              }
            : e.isTypeable
              ? {
                  type: e.isNumeric
                    ? "field_numberdropdown"
                    : "field_textdropdown",
                  name: A,
                  options: i,
                }
              : {
                  type: "field_dropdown",
                  name: A,
                  options: i,
                },
        ],
      },
    };
  }
  _buildCustomFieldInfo(A, e, t, n) {
    const i = `${t}_${A}`;
    return {
      fieldName: A,
      extendedName: i,
      argumentTypeInfo: {
        shadow: {
          type: i,
          fieldName: `field_${i}`,
        },
      },
      scratchBlocksDefinition: this._buildCustomFieldTypeForScratchBlocks(
        i,
        e.output,
        e.outputShape,
        n,
      ),
      fieldImplementation: e.implementation,
    };
  }
  _buildCustomFieldTypeForScratchBlocks(A, e, t, n) {
    return {
      json: {
        type: A,
        message0: "%1",
        inputsInline: true,
        output: e,
        colour: n.color1,
        colourSecondary: n.color2,
        colourTertiary: n.color3,
        outputShape: t,
        args0: [
          {
            name: `field_${A}`,
            type: `field_${A}`,
          },
        ],
      },
    };
  }
  _convertForScratchBlocks(A, e) {
    if (A === "---") {
      return this._convertSeparatorForScratchBlocks(A);
    } else if (A.blockType === Q.LABEL) {
      return this._convertLabelForScratchBlocks(A);
    } else if (A.blockType === Q.BUTTON) {
      return this._convertButtonForScratchBlocks(A);
    } else if (A.blockType === Q.XML) {
      return this._convertXmlForScratchBlocks(A);
    } else {
      return this._convertBlockForScratchBlocks(A, e);
    }
  }
  _convertBlockForScratchBlocks(A, e) {
    const B = `${e.id}_${A.opcode}`;
    const c = {
      type: B,
      inputsInline: true,
      category: e.name,
      extensions: A.extensions ?? [],
      colour: A.color1 ?? e.color1,
      colourSecondary: A.color2 ?? e.color2,
      colourTertiary: A.color3 ?? e.color3,
      blockText: A.blockText ?? e.blockText,
      canDragDuplicate: A.canDragDuplicate === true,
    };
    const g = {
      argsMap: {},
      blockJSON: c,
      categoryInfo: e,
      blockInfo: A,
      inputList: [],
    };
    const E = A.blockIconURI || e.blockIconURI;
    if (E) {
      if (!c.extensions.includes("scratch_extension")) {
        c.extensions.push("scratch_extension");
      }
      c.message0 = "%1 %2";
      const A = {
        type: "field_image",
        src: E,
        width: 40,
        height: 40,
      };
      const e = {
        type: "field_vertical_separator",
      };
      c.args0 = [A, e];
    }
    let u = A.notchAccepts ?? "normal";
    switch (A.blockType) {
      case Q.COMMAND:
        c.outputShape = C.OUTPUT_SHAPE_SQUARE;
        c.previousStatement = u;
        if (!A.isTerminal) {
          c.nextStatement = u;
        }
        break;
      case Q.REPORTER:
        c.output = A.allowDropAnywhere ? null : "String";
        c.outputShape = C.OUTPUT_SHAPE_ROUND;
        break;
      case Q.BOOLEAN:
        c.output = "Boolean";
        c.outputShape = C.OUTPUT_SHAPE_HEXAGONAL;
        break;
      case Q.HAT:
      case Q.EVENT:
        if (!A.hasOwnProperty("isEdgeActivated")) {
          A.isEdgeActivated = true;
        }
        c.outputShape = C.OUTPUT_SHAPE_SQUARE;
        c.nextStatement = u;
        break;
      case Q.CONDITIONAL:
      case Q.LOOP:
        A.branchCount = A.branchCount ?? 1;
        c.outputShape = C.OUTPUT_SHAPE_SQUARE;
        c.previousStatement = u;
        if (!A.isTerminal) {
          c.nextStatement = u;
        }
    }
    A.branches = A.branches || Array(Math.max(A.branchCount || 0, 0)).fill({});
    const l = Array.isArray(A.text) ? A.text : [A.text];
    let h = 0;
    let w = 0;
    let I = 0;
    const M = this._convertPlaceholders.bind(this, g);
    const d = this.makeMessageContextForTarget();
    while (h < l.length || w < A.branches.length) {
      if (h < l.length) {
        g.outLineNum = I;
        const A = p(l[h], d).replace(/\[(.+?)]/g, M);
        if (c[`message${I}`]) {
          c[`message${I}`] += A;
        } else {
          c[`message${I}`] = A;
        }
        ++h;
        ++I;
      }
      if (w < A.branches.length) {
        c[`message${I}`] = "%1";
        c[`args${I}`] = [
          {
            type: "input_statement",
            name: `SUBSTACK${w > 0 ? w + 1 : ""}`,
            check: A.branches[w].accepts ?? "normal",
          },
        ];
        ++w;
        ++I;
      }
    }
    if (
      (A.blockType === Q.REPORTER || A.blockType === Q.BOOLEAN) &&
      !A.disableMonitor &&
      g.inputList.length === 0
    ) {
      c.checkboxInFlyout = true;
    }
    if (
      (A.blockType === Q.LOOP ||
        "branchIndicator" in A ||
        "branchIconURI" in A) &&
      A.branchIndicator !== ""
    ) {
      c[`lastDummyAlign${I}`] = "RIGHT";
      c[`message${I}`] = "%1";
      c[`args${I}`] = [
        {
          type: "field_image",
          src:
            A.branchIndicator ??
            A.branchIconURI ??
            "./static/blocks-media/repeat.svg",
          width: A.branchIndicatorWidth ?? 24,
          height: A.branchIndicatorHeight ?? 24,
          alt: "*",
          flip_rtl: true,
        },
      ];
      ++I;
    }
    if (Array.isArray(A.alignments)) {
      let e = 0;
      for (const t of A.alignments) {
        if (typeof t == "string") {
          c[`lastDummyAlign${e}`] = t.toUpperCase();
        }
        e++;
      }
    }
    const y = A.blockShape;
    if (typeof y == "number") {
      c.outputShape = y;
    } else if (typeof y == "string") {
      if (y.startsWith("custom-")) {
        c.outputShape = y;
      } else {
        c.outputShape = "custom-" + y;
      }
    }
    if (A.forceOutputType) {
      c.output = A.forceOutputType;
    }
    const U = A.mutations;
    if (
      typeof U == "object" &&
      typeof U.serialize == "function" &&
      typeof U.deserialize == "function"
    ) {
      c.mutations = {
        serialize: U.serialize,
        deserialize: U.deserialize,
        init: typeof U.init == "function" ? U.init : undefined,
      };
    }
    const T = A.isDynamic
      ? `<mutation blockInfo="${F.escapeAttribute(JSON.stringify(A))}"/>`
      : "";
    const x = g.inputList.join("");
    const R = A.isSpriteSpecific
      ? `id="${F.escapeAttribute(this.vm.editingTarget.id + "_" + B)}"`
      : "";
    const G = `<block type="${F.escapeAttribute(B)}" ${R}>${T}${x}</block>`;
    return {
      info: g.blockInfo,
      json: g.blockJSON,
      xml: G,
    };
  }
  _convertSeparatorForScratchBlocks(A) {
    return {
      info: A,
      xml: '<sep gap="36"/>',
    };
  }
  _convertLabelForScratchBlocks(A) {
    const e = F.escapeAttribute(A.text);
    return {
      info: A,
      xml: `<label text="${e}"></label>`,
    };
  }
  _convertButtonForScratchBlocks(A) {
    const e = this.makeMessageContextForTarget();
    const t = F.escapeAttribute(p(A.text, e));
    const n = F.escapeAttribute(A.opcode ? A.opcode : A.func);
    return {
      info: A,
      xml: `<button text="${t}" callbackKey="${n}"></button>`,
    };
  }
  _convertXmlForScratchBlocks(A) {
    return {
      info: A,
      xml: A.xml,
    };
  }
  _constructInlineImageJson(A) {
    if (!A.dataURI) {
      d.warn("Missing data URI in extension block with argument type IMAGE");
    }
    return {
      type: "field_image",
      src: A.dataURI || "",
      width: A.width ?? 24,
      height: A.height ?? 24,
      flip_rtl: A.flipRTL || false,
    };
  }
  _constructVariableDropdown(A, e) {
    const t = A.type === "list";
    const n = A.type === "broadcast";
    return {
      type: "field_variable",
      name: e,
      variableTypes: t ? ["list"] : n ? ["broadcast_msg"] : [""],
      variable: n ? "message1" : null,
    };
  }
  _convertPlaceholders(A, e, t) {
    const n = A.blockInfo.arguments[t] || {};
    let i;
    let r = _[n.type] || {};
    if (!_[n.type] && A.categoryInfo.customFieldTypes[n.type]) {
      r = A.categoryInfo.customFieldTypes[n.type].argumentTypeInfo;
    }
    if (r.fieldType === "field_image") {
      i = this._constructInlineImageJson(n);
    } else if (r.fieldType === "field_variable") {
      i = this._constructVariableDropdown(n, t);
    } else if (r.fieldType === "field_vertical_separator") {
      i = {
        type: "field_vertical_separator",
      };
    } else if (r.fieldType === "field_customInput") {
      i = {
        type: "field_customInput",
        name: t,
        id: n.id,
        value: n.defaultValue,
      };
    } else {
      i = {
        type: "input_value",
        name: t,
      };
      const e =
        n.defaultValue === undefined
          ? ""
          : F.escapeAttribute(
              p(n.defaultValue, this.makeMessageContextForTarget()).toString(),
            );
      if (r.check || n.check) {
        i.check = n.check || r.check;
      }
      const B = r.shape || n.shape;
      let c;
      let g;
      let E;
      let Q;
      let u;
      let l;
      let h;
      if (B) {
        if (typeof B == "number" || B.startsWith("custom-")) {
          i.shape = B;
        } else {
          i.shape = "custom-" + B;
        }
      }
      if (n.menu) {
        const e = A.categoryInfo.menuInfo[n.menu];
        if (e.acceptReporters || e.isTypeable) {
          c = t;
          g = this._makeExtensionMenuId(n.menu, A.categoryInfo.id);
          Q = n.menu;
        } else if (e.variableType !== undefined) {
          const r = Object.keys(A.blockInfo.arguments);
          const B = A.blockInfo.text.toString();
          const E = r.length === 1 && B.length === r[0].length + 2;
          var s;
          var a;
          if (E) {
            if (
              (a = (s = A.blockJSON).extensions) === null ||
              a === undefined
            ) {
              s.extensions = [];
            }
            A.blockJSON.extensions.push("contextMenu_getVariableBlockAnyType");
          }
          i.type = E ? "field_variable_getter" : "field_variable";
          i.variableTypes = [
            e.variableType === "scalar" ? f.SCALAR_TYPE : e.variableType,
          ];
          i.variableType = i.variableTypes[0];
          i.variable = e.defaultName;
          c = null;
          g = null;
          Q = t;
          h = e.variableType === "scalar" ? f.SCALAR_TYPE : e.variableType;
          const w = n.defaultValue ?? [];
          u = w[0];
          l = w[1];
        } else {
          i.type = "field_dropdown";
          i.options = this._convertMenuItems(e.items);
          c = null;
          g = null;
          Q = t;
        }
      } else {
        c = t;
        g = (r.shadow && r.shadow.type) || null;
        Q = (r.shadow && r.shadow.fieldName) || null;
      }
      if (n.fillIn || n.fillInGlobal) {
        g = n.fillInGlobal || `${A.categoryInfo.id}_${n.fillIn}`;
      }
      if (c) {
        A.inputList.push(`<value name="${F.escapeAttribute(t)}">`);
      }
      if (g) {
        A.inputList.push(`<shadow type="${F.escapeAttribute(g)}">`);
      }
      if (E) {
        A.inputList.push(`<block type="${F.escapeAttribute(E)}">`);
      }
      if (g === "polygon") {
        A.inputList.push(
          `<mutation expanded="false" points="${n.nodes}" color="${A.blockJSON.colour}" midle="[0,0]" scale="${n.defaultSize || 30}"/>`,
        );
      }
      if (g === "matrix") {
        A.inputList.push(
          `<mutation width="${n.matrixWidth || 5}" height="${n.matrixHeight || 5}"/>`,
        );
      }
      if (Q && !u && (e || (n.type === "string" && !n.menu))) {
        A.inputList.push(`<field name="${Q}">${e}</field>`);
      }
      if (u) {
        A.inputList.push(
          `<field name="${Q}" id="${u}" variableType="${h}">${l}</field>`,
        );
      }
      if (E) {
        A.inputList.push("</block>");
      }
      if (g) {
        A.inputList.push("</shadow>");
      }
      if (c) {
        A.inputList.push("</value>");
      }
    }
    const B = `args${A.outLineNum}`;
    const c = (A.blockJSON[B] = A.blockJSON[B] || []);
    if (i) {
      c.push(i);
    }
    const g = c.length;
    A.argsMap[t] = g;
    return `%${g}`;
  }
  getBlocksXML(A) {
    return this._blockInfo.map((e) => {
      const t = e.name;
      const n = e.color1;
      const i = e.color2;
      let r = e.orderBlocks;
      const o = e.blocks.filter((e) => {
        let t = true;
        if (A && e.info.filter) {
          t = e.info.filter.includes(A.isStage ? I.STAGE : I.SPRITE);
        }
        return t && !e.info.hideFromPalette;
      });
      r = r || ((A) => A);
      const s = `colour="${F(n)}" secondaryColour="${F(i)}"`;
      let a = "";
      if (e.menuIconURI) {
        a = e.menuIconURI;
      } else if (e.blockIconURI) {
        a = e.blockIconURI;
      }
      const B = a ? `iconURI="${F(a)}"` : "";
      let c = "";
      if (e.showStatusButton) {
        c = 'showStatusButton="true"';
      }
      let g = `<category name="${F.escapeAttribute(t)}"`;
      g += ` id="${F.escapeAttribute(e.id)}"`;
      g += ' options="extensionControls"';
      g += ` ${c}`;
      g += ` ${s}`;
      g += ` ${B}>`;
      g += r(o.map((A) => A.xml)).join("");
      g += "</category>";
      return {
        id: e.id,
        xml: g,
      };
    });
  }
  getBlocksJSON() {
    return this._blockInfo.reduce(
      (A, e) => A.concat(e.blocks.map((A) => A.json)),
      [],
    );
  }
  getScratchLinkSocket(A) {
    return (this._linkSocketFactory || this._defaultScratchLinkSocketFactory)(
      A,
    );
  }
  configureScratchLinkSocketFactory(A) {
    this._linkSocketFactory = A;
  }
  _defaultScratchLinkSocketFactory(A) {
    return new D(A);
  }
  registerPeripheralExtension(A, e) {
    this.peripheralExtensions[A] = e;
  }
  scanForPeripheral(A) {
    if (this.peripheralExtensions[A]) {
      this.peripheralExtensions[A].scan();
    }
  }
  connectPeripheral(A, e) {
    if (this.peripheralExtensions[A]) {
      this.peripheralExtensions[A].connect(e);
    }
  }
  disconnectPeripheral(A) {
    if (this.peripheralExtensions[A]) {
      this.peripheralExtensions[A].disconnect();
    }
  }
  getPeripheralIsConnected(A) {
    let e = false;
    if (this.peripheralExtensions[A]) {
      e = this.peripheralExtensions[A].isConnected();
    }
    return e;
  }
  emitMicListening(A) {
    this.emit(eA.MIC_LISTENING, A);
  }
  getOpcodeFunction(A) {
    return this._primitives[A];
  }
  getIsHat(A) {
    return this._hats.hasOwnProperty(A);
  }
  getIsEdgeActivatedHat(A) {
    return this._hats.hasOwnProperty(A) && this._hats[A].edgeActivated;
  }
  attachAudioEngine(A) {
    this.audioEngine = A;
  }
  attachRenderer(A) {
    this.renderer = A;
    this.renderer.setLayerGroupOrdering(m.LAYER_GROUPS);
    this.renderer.offscreenTouching = !this.runtimeOptions.fencing;
    this.renderer.renderOffscreen =
      this.runtimeOptions.disableOffscreenRendering;
    this.updatePrivacy();
  }
  registerSerializer(A, e, t) {
    if (typeof e != "function") {
      throw new TypeError("serialize must be of type function");
    }
    if (typeof t != "function") {
      throw new TypeError("deserialize must be of type function");
    }
    this.serializers[A] = {
      serialize: e,
      deserialize: t,
    };
  }
  registerVariable(A, e) {
    this._extensionVariables[A] = e;
  }
  unregisterVariable(A) {
    if (!this._extensionVariables[A]) {
      throw new Error(
        `can not remove a variable type that does not exist. removing ${A}`,
      );
    }
    delete this._extensionVariables[A];
  }
  newVariableInstance(A) {
    for (
      var e = arguments.length, t = new Array(e > 1 ? e - 1 : 0), n = 1;
      n < e;
      n++
    ) {
      t[n - 1] = arguments[n];
    }
    if (P.includes(A)) {
      t.splice(2, 0, A);
      return new f(...t);
    }
    const i = this._extensionVariables[A];
    if (i) {
      return new i(this, ...t);
    } else {
      return {
        type: A,
        value: t,
        mustRecreate: true,
      };
    }
  }
  attachV2BitmapAdapter(A) {
    this.v2BitmapAdapter = A;
  }
  attachStorage(A) {
    this.storage = A;
    if (this.isPackaged) {
      const e = A.createAsset;
      let t = 0;
      A.createAsset = function (A, n, i, r, o) {
        r ||= (++t).toString();
        return e.call(this, A, n, i, r, false);
      };
    }
  }
  _pushThread(A, e, t) {
    const n = new M(A);
    n.target = e;
    n.stackClick = Boolean(t && t.stackClick);
    n.updateMonitor = Boolean(t && t.updateMonitor);
    n.blockContainer = n.updateMonitor
      ? this.monitorBlocks
      : (t && t.targetBlockLocation) || e.blocks;
    n.pushStack(A);
    this.threads.push(n);
    if (!n.stackClick && !n.updateMonitor) {
      this.threadMap.set(n.getId(), n);
    }
    if ((!t || !t.updateMonitor) && !!this.compilerOptions.enabled) {
      n.tryCompile();
    }
    this.emit(eA.THREAD_STARTED, n);
    return n;
  }
  _stopThread(A) {
    A.isKilled = true;
    this.sequencer.retireThread(A);
  }
  _restartThread(A) {
    const e = new M(A.topBlock);
    e.target = A.target;
    e.stackClick = A.stackClick;
    e.updateMonitor = A.updateMonitor;
    e.blockContainer = A.blockContainer;
    e.pushStack(A.topBlock);
    if (A.triedToCompile && this.compilerOptions.enabled) {
      e.tryCompile();
    }
    if (!e.stackClick && !e.updateMonitor) {
      this.threadMap.set(e.getId(), e);
    }
    const t = this.threads.indexOf(A);
    if (t > -1) {
      this.threads[t] = e;
      return e;
    } else {
      this.threads.push(A);
      return A;
    }
  }
  emitCompileError(A, e) {
    this.emit(eA.COMPILE_ERROR, A, e);
  }
  isActiveThread(A) {
    return (
      A.stack.length > 0 &&
      A.status !== M.STATUS_DONE &&
      this.threads.indexOf(A) > -1
    );
  }
  isWaitingThread(A) {
    return (
      A.status === M.STATUS_PROMISE_WAIT ||
      A.status === M.STATUS_YIELD_TICK ||
      !this.isActiveThread(A)
    );
  }
  toggleScript(A, e) {
    e = Object.assign(
      {
        target: this._editingTarget,
        stackClick: false,
      },
      e,
    );
    for (let t = 0; t < this.threads.length; t++) {
      if (
        this.threads[t].topBlock === A &&
        this.threads[t].status !== M.STATUS_DONE
      ) {
        const n = e.target.blocks;
        const i = n.getOpcode(n.getBlock(A));
        if (
          this.getIsEdgeActivatedHat(i) &&
          this.threads[t].stackClick !== e.stackClick
        ) {
          continue;
        }
        this._stopThread(this.threads[t]);
        return;
      }
    }
    this._pushThread(A, e.target, e);
  }
  addMonitorScript(A, e) {
    e ||= this._editingTarget;
    for (let e = 0; e < this.threads.length; e++) {
      if (
        this.threads[e].topBlock === A &&
        this.threads[e].status !== M.STATUS_DONE &&
        this.threads[e].updateMonitor
      ) {
        return;
      }
    }
    this._pushThread(A, e, {
      updateMonitor: true,
    });
  }
  allScriptsDo(A, e) {
    let t = this.executableTargets;
    if (e) {
      t = [e];
    }
    for (let e = t.length - 1; e >= 0; e--) {
      const n = t[e];
      const i = n.blocks.getScripts();
      for (let e = 0; e < i.length; e++) {
        A(i[e], n);
      }
    }
  }
  allScriptsByOpcodeDo(A, e, t) {
    let n = this.executableTargets;
    if (t) {
      n = [t];
    }
    for (let t = n.length - 1; t >= 0; t--) {
      const i = n[t];
      const r = E.getScripts(i.blocks, A);
      for (let A = 0; A < r.length; A++) {
        e(r[A], i);
      }
    }
  }
  startHats(A, e, t) {
    if (!this._hats.hasOwnProperty(A)) {
      return;
    }
    const n = [];
    const i = this._hats[A];
    for (const A in e) {
      if (e.hasOwnProperty(A)) {
        e[A] = R.toString(e[A]).toUpperCase();
      }
    }
    const r = this.threads.length;
    this.allScriptsByOpcodeDo(
      A,
      (A, t) => {
        const o = A.blockId;
        const s = A.fieldsOfInputs;
        for (const A in e) {
          if (s[A].value !== e[A]) {
            return;
          }
        }
        if (i.restartExistingThreads) {
          const A = this.threadMap.get(M.getIdFromTargetAndBlock(t, o));
          if (A) {
            n.push(this._restartThread(A));
            return;
          }
        } else {
          for (let A = 0; A < r; A++) {
            if (
              this.threads[A].target === t &&
              this.threads[A].topBlock === o &&
              !this.threads[A].stackClick &&
              this.threads[A].status !== M.STATUS_DONE
            ) {
              return;
            }
          }
        }
        n.push(this._pushThread(o, t));
      },
      t,
    );
    n.forEach((A) => {
      if (this.paused) {
        A.pause();
      }
      if (A.isCompiled) {
        if (A.executableHat) {
          w.saveGlobalState();
          w(A);
          w.restoreGlobalState();
        }
      } else {
        h(this.sequencer, A);
        A.goToNextBlock();
      }
    });
    this.emit(eA.HATS_STARTED, A, e, t, n);
    return n;
  }
  dispose() {
    this.stopAll();
    this.targets.forEach((A) => {
      if (A.isOriginal) {
        A.deleteMonitors();
      }
    });
    this.targets.map(this.disposeTarget, this);
    const A = a({});
    if (!A.equals(this._monitorState)) {
      this._monitorState = A;
      this.emit(eA.MONITORS_UPDATE, this._monitorState);
    }
    this.emit(eA.RUNTIME_DISPOSED);
    this.ioDevices.clock.resetProjectTimer();
    this.fontManager.clear();
    if (this.hasCloudData()) {
      this.emit(eA.HAS_CLOUD_DATA_UPDATE, false);
    }
    this.ioDevices.cloud.clear();
    const e = Z(this.cloudOptions);
    this.hasCloudData = e.hasCloudVariables;
    this.canAddCloudVariable = e.canAddCloudVariable;
    this.getNumberOfCloudVariables = e.getNumberOfCloudVariables;
    this.addCloudVariable = this._initializeAddCloudVariable(e);
    this.removeCloudVariable = this._initializeRemoveCloudVariable(e);
  }
  addTarget(A) {
    for (const e in A.variables) {
      const t = A.variables[e];
      if (t.mustRecreate) {
        const n = this.newVariableInstance(t.type, ...t.value);
        if (n.mustRecreate) {
          delete A.variables[e];
          continue;
        }
        A.variables[e] = n;
      }
    }
    this.targets.push(A);
    this.executableTargets.push(A);
    if (A.isStage && !this._stageTarget) {
      this._stageTarget = A;
    }
  }
  moveExecutable(A, e) {
    const t = this.executableTargets.indexOf(A);
    this.executableTargets.splice(t, 1);
    let n = t + e;
    if (n > this.executableTargets.length) {
      n = this.executableTargets.length;
    }
    if (n <= 0) {
      n =
        this.executableTargets.length > 0 && this.executableTargets[0].isStage
          ? 1
          : 0;
    }
    this.executableTargets.splice(n, 0, A);
    return n;
  }
  setExecutablePosition(A, e) {
    const t = this.executableTargets.indexOf(A);
    return this.moveExecutable(A, e - t);
  }
  removeExecutable(A) {
    const e = this.executableTargets.indexOf(A);
    if (e > -1) {
      this.executableTargets.splice(e, 1);
    }
  }
  disposeTarget(A) {
    this.targets = this.targets.filter((e) => A !== e || (e.dispose(), false));
    if (this._stageTarget === A) {
      this._stageTarget = null;
    }
  }
  stopForTarget(A, e) {
    this.emit(eA.STOP_FOR_TARGET, A, e);
    for (let t = 0; t < this.threads.length; t++) {
      if (this.threads[t] !== e && this.threads[t].target === A) {
        this._stopThread(this.threads[t]);
      }
    }
  }
  greenFlag() {
    this.emit(eA.PROJECT_START_BEFORE_RESET);
    this.stopAll();
    this.emit(eA.PROJECT_START);
    this.updateCurrentMSecs();
    this.ioDevices.clock.resetProjectTimer();
    this.targets.forEach((A) => A.clearEdgeActivatedValues());
    for (let A = 0; A < this.targets.length; A++) {
      this.targets[A].onGreenFlag();
    }
    this.startHats("event_whenflagclicked");
  }
  pause() {
    if (!this.paused) {
      this.emit(eA.RUNTIME_PRE_PAUSED);
      this.paused = true;
      this.audioEngine.audioContext.suspend();
      for (const A of this._extensionAudioObjects.values()) {
        if (A.audioContext) {
          A.audioContext.suspend();
        }
      }
      this.ioDevices.clock.pause();
      for (const A of this.threads) {
        A.pause();
      }
      this.emit(eA.RUNTIME_PAUSED);
    }
  }
  play() {
    if (this.paused) {
      this.paused = false;
      this.audioEngine.audioContext.resume();
      for (const A of this._extensionAudioObjects.values()) {
        if (A.audioContext) {
          A.audioContext.resume();
        }
      }
      this.ioDevices.clock.resume();
      for (const A of this.threads) {
        A.play();
      }
      this.emit(eA.RUNTIME_UNPAUSED);
    }
  }
  stopAll() {
    this.play();
    this.emit(eA.PROJECT_STOP_ALL);
    this.variables = Object.create(null);
    const A = [];
    for (let e = 0; e < this.targets.length; e++) {
      this.targets[e].onStopAll();
      if (
        this.targets[e].hasOwnProperty("isOriginal") &&
        !this.targets[e].isOriginal
      ) {
        this.targets[e].dispose();
      } else {
        A.push(this.targets[e]);
      }
    }
    this.targets = A;
    if (this.sequencer.activeThread !== null) {
      this._stopThread(this.sequencer.activeThread);
    }
    this.threads.forEach(
      (A) => A.status !== M.STATUS_DONE && this.emit(eA.THREAD_FINISHED, A),
    );
    this.threads = [];
    this.threadMap.clear();
  }
  _renderInterpolatedPositions() {
    const A = this._lastStepTime;
    const e = Date.now() - A;
    const t = Math.min(1, Math.max(0, e / this.currentStepTime));
    W.interpolate(this, t);
    if (this.renderer) {
      this.renderer.draw();
    }
  }
  updateThreadMap() {
    this.threadMap.clear();
    for (const A of this.threads) {
      if (!A.stackClick && !A.updateMonitor) {
        this.threadMap.set(A.getId(), A);
      }
    }
  }
  _step() {
    this.frameLoop._stepCounter++;
    this.emit(eA.RUNTIME_STEP_START);
    if (this.interpolationEnabled) {
      W.setupInitialState(this);
    }
    if (this.profiler !== null) {
      if (q === -1) {
        q = this.profiler.idByName("Runtime._step");
      }
      this.profiler.start(q);
    }
    this.threads = this.threads.filter((A) => !A.isKilled);
    this.updateThreadMap();
    for (const A in this._hats) {
      if (!this._hats.hasOwnProperty(A)) {
        continue;
      }
      if (this._hats[A].edgeActivated) {
        this.startHats(A);
      }
    }
    this.redrawRequested = false;
    this._pushMonitors();
    if (this.profiler !== null) {
      if ($ === -1) {
        $ = this.profiler.idByName("Sequencer.stepThreads");
      }
      this.profiler.start($);
    }
    this.emit(eA.BEFORE_EXECUTE);
    const A = this.sequencer.stepThreads();
    if (this.profiler !== null) {
      this.profiler.stop();
    }
    this.emit(eA.AFTER_EXECUTE);
    this._updateGlows(A);
    this._emitProjectRunStatus(
      this.threads.length +
        A.length -
        this._getMonitorThreadCount([...this.threads, ...A]),
    );
    this._lastStepDoneThreads = A;
    if (this.renderer) {
      if (this.profiler !== null) {
        if (AA === -1) {
          AA = this.profiler.idByName("RenderWebGL.draw");
        }
        this.profiler.start(AA);
      }
      if (!document.hidden && !this.frameLoop._interpolationAnimation) {
        this.renderer.draw();
      }
      if (this.profiler !== null) {
        this.profiler.stop();
      }
    }
    if (this._refreshTargets) {
      this.emit(eA.TARGETS_UPDATE, false);
      this._refreshTargets = false;
    }
    let e = false;
    if (
      this._monitorState.some(
        (A) =>
          typeof A.get("value") == "object" &&
          "_monitorUpToDate" in A.get("value") &&
          !A.get("value")._monitorUpToDate,
      )
    ) {
      const A = this._monitorState;
      this._monitorState = this._monitorState.toOrderedMap();
      if (A === this._monitorState) {
        throw new Error(
          "Expected OrderedMap.toOrderedMap() to produce a truly unique value",
        );
      }
      e = true;
    }
    if (!this._prevMonitorState.equals(this._monitorState) || !!e) {
      this.emit(eA.MONITORS_UPDATE, this._monitorState);
      this._prevMonitorState = this._monitorState;
    }
    if (this.profiler !== null) {
      this.profiler.stop();
      this.profiler.reportFrames();
    }
    if (this.interpolationEnabled) {
      this._lastStepTime = Date.now();
    }
    this.emit(eA.RUNTIME_STEP_END);
  }
  _getMonitorThreadCount(A) {
    let e = 0;
    A.forEach((A) => {
      if (A.updateMonitor) {
        e++;
      }
    });
    return e;
  }
  _pushMonitors() {
    this.monitorBlocks.runAllMonitored(this);
  }
  setEditingTarget(A) {
    const e = this._editingTarget;
    this._editingTarget = A;
    this._scriptGlowsPreviousFrame = [];
    this._updateGlows();
    if (e !== this._editingTarget) {
      this.requestToolboxExtensionsUpdate();
    }
  }
  setCompatibilityMode(A) {
    if (A) {
      this.setFramerate(30);
    } else {
      this.setFramerate(60);
    }
  }
  setFramerate(A) {
    if (A > 250) {
      A = 250;
    }
    if (A < 0) {
      A = 1;
    }
    this.frameLoop.setFramerate(A);
    this.emit(eA.FRAMERATE_CHANGED, A);
  }
  setInterpolation(A) {
    this.interpolationEnabled = A;
    this.frameLoop.setInterpolation(this.interpolationEnabled);
    this.emit(eA.INTERPOLATION_CHANGED, A);
  }
  setRuntimeOptions(A) {
    this.runtimeOptions = Object.assign({}, this.runtimeOptions, A);
    this.emit(eA.RUNTIME_OPTIONS_CHANGED, this.runtimeOptions);
    if (this.renderer) {
      this.renderer.offscreenTouching = !this.runtimeOptions.fencing;
      if (
        this.runtimeOptions.disableOffscreenRendering ===
        this.renderer.renderOffscreen
      ) {
        this.renderer.setRenderOffscreen(
          !this.runtimeOptions.disableOffscreenRendering,
        );
      }
    }
  }
  setCompilerOptions(A) {
    this.compilerOptions = Object.assign({}, this.compilerOptions, A);
    this.resetAllCaches();
    this.emit(eA.COMPILER_OPTIONS_CHANGED, this.compilerOptions);
  }
  setStageSize(A, e) {
    A = Math.round(Math.max(1, A));
    e = Math.round(Math.max(1, e));
    if (this.stageWidth !== A || this.stageHeight !== e) {
      const t = A - this.stageWidth;
      const n = e - this.stageHeight;
      if (this._monitorState.size > 0) {
        const A = t / 2;
        const e = n / 2;
        for (const t of this._monitorState.valueSeq()) {
          const n = t.set("x", t.get("x") + A).set("y", t.get("y") + e);
          this.requestUpdateMonitor(n);
        }
        this.emit(eA.MONITORS_UPDATE, this._monitorState);
      }
      this.stageWidth = A;
      this.stageHeight = e;
      if (this.renderer) {
        this.renderer.setStageSize(-A / 2, A / 2, -e / 2, e / 2);
      }
      this.emit(eA.STAGE_SIZE_CHANGED, A, e);
    }
  }
  setInEditor(A) {}
  convertToPackagedRuntime() {
    if (this.storage) {
      throw new Error(
        "convertToPackagedRuntime must be called before attachStorage",
      );
    }
    this.isPackaged = true;
  }
  resetAllCaches() {
    for (const A of this.targets) {
      if (A.isOriginal) {
        A.blocks.resetCache();
      }
    }
    this.flyoutBlocks.resetCache();
    this.monitorBlocks.resetCache();
  }
  addAddonBlock(A) {
    const e = A.procedureCode;
    const t = A.arguments;
    const n = A.arguments.map((A, e) => `arg${e}`);
    const i = A.arguments.map(() => "");
    this.addonBlocks[e] = (function (A) {
      for (var e = 1; e < arguments.length; e++) {
        var t = arguments[e] ?? {};
        if (e % 2) {
          r(Object(t), true).forEach(function (e) {
            o(A, e, t[e]);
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
    })(
      {
        namesIdsDefaults: [t, n, i],
      },
      A,
    );
    if (!A.hidden) {
      const A = "a-b";
      let r = this._blockInfo.find((e) => e.id === A);
      if (!r) {
        r = {
          id: A,
          name: "Addons",
          color1: "#29beb8",
          color2: "#3aa8a4",
          color3: "#3aa8a4",
          menuIconURI: `data:image/svg+xml;,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><path d="M14.92 1.053A13.835 13.835 0 0 0 1.052 14.919v18.162a13.835 13.835 0 0 0 13.866 13.866h18.162a13.835 13.835 0 0 0 13.866-13.866V14.919A13.835 13.835 0 0 0 33.081 1.053zm16.6 12.746L41.72 24 31.52 34.201l-3.276-3.275L35.17 24l-6.926-6.926Zm-15.116.073 3.278 3.278L12.83 24l6.926 6.926L16.48 34.2 6.28 24Z" style="fill:#29beb8;fill-opacity:1;stroke:none;stroke-width:1.51371;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1"/></svg>')}`,
          blocks: [],
          customFieldTypes: {},
          menus: [],
        };
        this._blockInfo.unshift(r);
      }
      r.blocks.push({
        info: {},
        xml: `<block type="procedures_call" gap="16"><mutation generateshadows="true" warp="false" proccode="${F(e)}" argumentnames="${F(JSON.stringify(t))}" argumentids="${F(JSON.stringify(n))}" argumentdefaults="${F(JSON.stringify(i))}"></mutation></block>`,
      });
    }
    this.resetAllCaches();
  }
  getAddonBlock(A) {
    if (Object.prototype.hasOwnProperty.call(this.addonBlocks, A)) {
      return this.addonBlocks[A];
    } else {
      return null;
    }
  }
  findProjectOptionsComment() {
    const A = this.getTargetForStage().comments;
    for (const e of Object.values(A)) {
      if (e.text.includes(" // _twconfig_")) {
        return e;
      }
    }
    return null;
  }
  parseProjectOptions(A) {
    const e = A ?? this.findProjectOptionsComment();
    if (!e) {
      return;
    }
    const t = e.text.split("\n").find((A) => A.endsWith(" // _twconfig_"));
    if (!t) {
      d.warn("Config comment does not contain valid line");
      return;
    }
    const n = t.slice(0, t.length - " // _twconfig_".length);
    let i;
    try {
      i = B.parse(n);
      if (!i || typeof i != "object") {
        throw new Error("Invalid object");
      }
    } catch (A) {
      d.warn("Config comment has invalid JSON", A);
      return;
    }
    if (typeof i.framerate == "number") {
      this.setFramerate(i.framerate);
    }
    if (i.turbo) {
      this.turboMode = true;
      this.emit(eA.TURBO_MODE_ON);
    }
    if (i.interpolation) {
      this.setInterpolation(true);
    }
    if (i.runtimeOptions) {
      this.setRuntimeOptions(i.runtimeOptions);
    }
    if (typeof i.hq == "boolean" && this.renderer) {
      this.renderer.setUseHighQualityRender(i.hq);
    }
    const r = +i.width || this.stageWidth;
    const o = +i.height || this.stageHeight;
    if (r !== this.stageWidth || o !== this.stageHeight) {
      this.setStageSize(r, o);
    }
  }
  _generateAllProjectOptions() {
    return {
      framerate: this.frameLoop.framerate,
      runtimeOptions: this.runtimeOptions,
      interpolation: this.interpolationEnabled,
      turbo: this.turboMode,
      hq: !this.renderer || this.renderer.useHighQualityRender,
      width: this.stageWidth,
      height: this.stageHeight,
    };
  }
  generateDifferingProjectOptions() {
    const A = (e, t) => {
      const n = {};
      for (const i of Object.keys(t)) {
        const r = t[i];
        const o = e[i];
        if (typeof r == "object" && r) {
          const e = A(o, r);
          if (Object.keys(e).length > 0) {
            n[i] = e;
          }
        } else if (r !== o) {
          n[i] = r;
        }
      }
      return n;
    };
    return A(this._defaultStoredSettings, this._generateAllProjectOptions());
  }
  storeProjectOptions() {
    const A = this.generateDifferingProjectOptions();
    const e = `Configuration for https://penguinmod.com/
You can move, resize, and minimize this comment, but don't edit it by hand. This comment can be deleted to remove the stored settings.
${B.stringify(A)} // _twconfig_`;
    const t = this.findProjectOptionsComment();
    if (t) {
      t.text = e;
    } else {
      this.getTargetForStage().createComment(
        O(),
        null,
        e,
        50,
        50,
        350,
        170,
        false,
      );
    }
    this.emitProjectChanged();
  }
  precompile() {
    this.allScriptsDo((A, e) => {
      const t = e.blocks.getBlock(A);
      if (this.getIsHat(t.opcode)) {
        const t = new M(A);
        t.target = e;
        t.blockContainer = e.blocks;
        t.tryCompile();
      }
    });
  }
  enableDebug() {
    this.resetAllCaches();
    this.debug = true;
  }
  _updateGlows(A) {
    const e = [];
    e.push.apply(e, this.threads);
    if (A) {
      e.push.apply(e, A);
    }
    const t = [];
    const n = [];
    for (let A = 0; A < e.length; A++) {
      const n = e[A];
      const i = n.target;
      if (i === this._editingTarget) {
        const A = n.blockGlowInFrame;
        if (n.requestScriptGlowInFrame || n.stackClick) {
          let e = i.blocks.getTopLevelScript(A);
          e ||= this.flyoutBlocks.getTopLevelScript(A);
          if (e) {
            t.push(e);
          }
        }
      }
    }
    for (let A = 0; A < this._scriptGlowsPreviousFrame.length; A++) {
      const e = this._scriptGlowsPreviousFrame[A];
      if (t.indexOf(e) < 0) {
        this.glowScript(e, false);
      } else {
        n.push(e);
      }
    }
    for (let A = 0; A < t.length; A++) {
      const e = t[A];
      if (this._scriptGlowsPreviousFrame.indexOf(e) < 0) {
        this.glowScript(e, true);
        n.push(e);
      }
    }
    this._scriptGlowsPreviousFrame = n;
  }
  _emitProjectRunStatus(A) {
    if (this._nonMonitorThreadCount === 0 && A > 0) {
      this.emit(eA.PROJECT_RUN_START);
    }
    if (this._nonMonitorThreadCount > 0 && A === 0) {
      this.emit(eA.PROJECT_RUN_STOP);
    }
    this._nonMonitorThreadCount = A;
  }
  quietGlow(A) {
    const e = this._scriptGlowsPreviousFrame.indexOf(A);
    if (e > -1) {
      this._scriptGlowsPreviousFrame.splice(e, 1);
    }
  }
  glowBlock(A, e) {
    if (e) {
      this.emit(eA.BLOCK_GLOW_ON, {
        id: A,
      });
    } else {
      this.emit(eA.BLOCK_GLOW_OFF, {
        id: A,
      });
    }
  }
  glowScript(A, e) {
    if (e) {
      this.emit(eA.SCRIPT_GLOW_ON, {
        id: A,
      });
    } else {
      this.emit(eA.SCRIPT_GLOW_OFF, {
        id: A,
      });
    }
  }
  emitBlockDragUpdate(A) {
    this.emit(eA.BLOCK_DRAG_UPDATE, A);
  }
  emitBlockEndDrag(A, e) {
    this.emit(eA.BLOCK_DRAG_END, A, e);
  }
  visualReport(A, e) {
    this.emit(eA.VISUAL_REPORT, {
      id: A,
      value: e,
    });
  }
  requestAddMonitor(A) {
    const e = A.get("id");
    if (!this.requestUpdateMonitor(A)) {
      this._monitorState = this._monitorState.set(e, A);
    }
  }
  requestUpdateMonitor(A) {
    const e = A.get("id");
    return (
      !!this._monitorState.has(e) &&
      ((this._monitorState = this._monitorState.set(
        e,
        this._monitorState.get(e).mergeWith((A, e) => (e == null ? A : e), A),
      )),
      true)
    );
  }
  requestRemoveMonitor(A) {
    this._monitorState = this._monitorState.delete(A);
  }
  requestHideMonitor(A) {
    return this.requestUpdateMonitor(
      new Map([
        ["id", A],
        ["visible", false],
      ]),
    );
  }
  requestShowMonitor(A) {
    return this.requestUpdateMonitor(
      new Map([
        ["id", A],
        ["visible", true],
      ]),
    );
  }
  requestRemoveMonitorByTargetId(A) {
    this._monitorState = this._monitorState.filterNot((e) => e.targetId === A);
  }
  getTargetById(A) {
    for (let e = 0; e < this.targets.length; e++) {
      const t = this.targets[e];
      if (t.id === A) {
        return t;
      }
    }
  }
  getSpriteTargetByName(A) {
    const e = N(A);
    if (e.id) {
      return this.getTargetById(e.id);
    }
    for (let e = 0; e < this.targets.length; e++) {
      const t = this.targets[e];
      if (!t.isStage && t.sprite && t.sprite.name === A) {
        return t;
      }
    }
  }
  getTargetByDrawableId(A) {
    for (let e = 0; e < this.targets.length; e++) {
      const t = this.targets[e];
      if (t.drawableID === A) {
        return t;
      }
    }
  }
  changeCloneCounter(A) {
    this._cloneCounter += A;
  }
  clonesAvailable() {
    return this._cloneCounter < this.runtimeOptions.maxClones;
  }
  emitProjectLoaded() {
    for (const e of this.targets) {
      for (const t in e.variables) {
        var A;
        const n = e.variables[t];
        if (n.type === f.LIST_TYPE) {
          for (const A in n.value) {
            const t = n.value[A];
            if (t.customType) {
              const i = this.serializers[t.typeId].deserialize;
              n.value[A] = i(t.serialized, e, n);
            }
          }
        }
        if ((A = n.value) !== null && A !== undefined && A.customType) {
          const A = n.value;
          const t = this.serializers[A.typeId].deserialize;
          n.value = t(A.serialized, e, n);
        }
      }
    }
    this.emit(eA.PROJECT_LOADED);
  }
  emitProjectChanged() {
    this.emit(eA.PROJECT_CHANGED);
  }
  fireTargetWasCreated(A, e) {
    this.emit("targetWasCreated", A, e);
  }
  fireTargetWasRemoved(A) {
    this.emit("targetWasRemoved", A);
  }
  getBranchAndTarget(A, e) {
    for (const t of this.targets) {
      const n = t.blocks.getBranch(A, e);
      if (n) {
        return [n, t];
      }
    }
    return null;
  }
  getCamera(A) {
    if (typeof this.cameraStates[A] != "object") {
      this.cameraStates[A] = {
        pos: [0, 0],
        dir: 0,
        scale: 1,
      };
    }
    return this.cameraStates[A];
  }
  updateCamera(A, e, t) {
    e.dir &&= x.wrapClamp(e.dir, -179, 180);
    if (typeof this.cameraStates[A] != "object") {
      this.cameraStates[A] = {
        pos: [0, 0],
        dir: 0,
        scale: 1,
      };
    }
    this.cameraStates[A] = e = Object.assign(this.cameraStates[A], e);
    if (!(t ?? e.silent)) {
      this.emitCameraChanged(A);
    }
  }
  emitCameraChanged(A) {
    for (let e = 0; e < this.targets.length; e++) {
      if (this.targets[e].cameraBound === A) {
        this.targets[e].cameraUpdateEvent();
      }
    }
    this.emit(eA.CAMERA_CHANGED, A);
    this.requestRedraw();
  }
  getTargetForStage() {
    if (this._stageTarget) {
      return this._stageTarget;
    }
    for (let A = 0; A < this.targets.length; A++) {
      const e = this.targets[A];
      if (e.isStage) {
        this._stageTarget = e;
        return e;
      }
    }
  }
  getEditingTarget() {
    return this._editingTarget;
  }
  getAllVarNamesOfType(A) {
    let e = [];
    for (const t of this.targets) {
      const n = t.getAllVariableNamesInScopeByType(A, true);
      e = e.concat(n);
    }
    return e;
  }
  getLabelForOpcode(A) {
    const r = n(L.splitFirst(A, "_"), 2);
    const o = r[0];
    const s = r[1];
    if (!o || !s) {
      return;
    }
    const a = this._blockInfo.find((A) => A.id === o);
    if (!a) {
      return;
    }
    const B = a.blocks.find((A) => A.info.opcode === s);
    if (!B) {
      return;
    }
    const c = this[`ext_${o}`];
    let g = B.info.labelFn ? c[B.info.labelFn] : undefined;
    return {
      category: B.info.color1 ?? a.color1 ?? "extension",
      label: B.info.label ?? `${a.name}: ${B.info.text}`,
      labelFn: g,
    };
  }
  createNewGlobalVariable(A, e, t) {
    const n = typeof t == "string" ? t : f.SCALAR_TYPE;
    const i = this.getAllVarNamesOfType(n);
    const r = L.unusedName(A, i);
    const o = this.newVariableInstance(n, e || O(), r);
    this.getTargetForStage().variables[o.id] = o;
    return o;
  }
  requestRedraw() {
    this.redrawRequested = true;
  }
  requestTargetsUpdate(A) {
    if (A.isOriginal) {
      this._refreshTargets = true;
    }
  }
  requestBlocksUpdate() {
    this.emit(eA.BLOCKS_NEED_UPDATE);
  }
  requestToolboxExtensionsUpdate() {
    this.emit(eA.TOOLBOX_EXTENSIONS_NEED_UPDATE);
  }
  start() {
    if (!this.frameLoop.running) {
      this.frameLoop.start();
      this.emit(eA.RUNTIME_STARTED);
    }
  }
  stop() {
    if (this.frameLoop.running) {
      this.frameLoop.stop();
      this.emit(eA.RUNTIME_STOPPED);
    }
  }
  enableProfiling(A) {
    if (u.available()) {
      this.profiler = new u(A);
    }
  }
  disableProfiling() {
    this.profiler = null;
  }
  updateCurrentMSecs() {
    this.currentMSecs = Date.now();
  }
  updatePrivacy() {
    const A =
      this.enforcePrivacy &&
      Object.values(this.externalCommunicationMethods).some((A) => A);
    if (this.renderer && this.renderer.setPrivateSkinAccess) {
      this.renderer.setPrivateSkinAccess(!A);
    }
  }
  setEnforcePrivacy(A) {
    this.enforcePrivacy = A;
    this.updatePrivacy();
  }
  setExternalCommunicationMethod(A, e) {
    if (
      !Object.prototype.hasOwnProperty.call(
        this.externalCommunicationMethods,
        A,
      )
    ) {
      throw new Error(`Unknown method: ${A}`);
    }
    this.externalCommunicationMethods[A] = e;
    this.updatePrivacy();
  }
}
export default eA;
