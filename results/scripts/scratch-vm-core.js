/**
 * @file scratch-vm-core.js
 * @tier engine
 * @origin webpack module 152.js (webcrack-extracted)
 *
 * Scratch VirtualMachine class. Controls project loading, green flag, pause/resume, threads, and target management.
 */
import _mod23_0 from "./node-buffer-polyfill.js";
import _mod57_1 from "../reverse-engineering/attempt2/webcrack-out/57.js";
import _mod56_2 from "../reverse-engineering/attempt2/webcrack-out/56.js";
import _mod124_3 from "../reverse-engineering/attempt2/webcrack-out/124.js";
import s from "../reverse-engineering/attempt2/webcrack-out/32.js";
import a from "./jszip.js";
import c from "../reverse-engineering/attempt2/webcrack-out/98.js";
import g from "../reverse-engineering/attempt2/webcrack-out/168.js";
import E from "../reverse-engineering/attempt2/webcrack-out/5.js";
import Q from "../reverse-engineering/attempt2/webcrack-out/6.js";
import u from "./scratch-vm-runtime.js";
import l from "../reverse-engineering/attempt2/webcrack-out/12.js";
import h from "../reverse-engineering/attempt2/webcrack-out/76.js";
import w from "../reverse-engineering/attempt2/webcrack-out/17.js";
import C from "../reverse-engineering/attempt2/webcrack-out/79.js";
import I from "../reverse-engineering/attempt2/webcrack-out/25.js";
import M from "../reverse-engineering/attempt2/webcrack-out/55.js";
import d from "../reverse-engineering/attempt2/webcrack-out/4.js";
import p from "../reverse-engineering/attempt2/webcrack-out/70.js";
import m from "../reverse-engineering/attempt2/webcrack-out/22.js";
import f from "../reverse-engineering/attempt2/webcrack-out/125.js";
import Y from "../reverse-engineering/attempt2/webcrack-out/468.js";
import T from "../reverse-engineering/attempt2/webcrack-out/26.js";
import G from "../reverse-engineering/attempt2/webcrack-out/66.js";
import b from "./penguinmod-drawing-ext.js";
import S from "../reverse-engineering/attempt2/webcrack-out/51.js";
import "../reverse-engineering/attempt2/webcrack-out/469.js";

const B = _mod23_0.Buffer;
const F = _mod57_1.loadCostume;
const D = _mod56_2.loadSound;
const U = _mod124_3.exportCostume;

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
let o;
o =
  typeof TextEncoder == "undefined"
    ? require("./38.js").TextEncoder
    : TextEncoder;
const N = Y.serializeSounds;
const y = Y.serializeCostumes;
const x = ["_mouse_", "_stage_", "_edge_", "_myself_", "_random_"];
const R = "https://library.penguinmod.com/";
require("./470.js").SyntheticModule;
const H = [];
d.setup({
  missingTranslation: "ignore",
});
export default class extends s {
  constructor() {
    super();
    r(this, "_projectZip", new a());
    this.runtime = new u();
    c.setService(
      "runtime",
      ((A) => {
        const e = {};
        e._refreshExtensionPrimitives = A._refreshExtensionPrimitives.bind(A);
        e._registerExtensionPrimitives = A._registerExtensionPrimitives.bind(A);
        e._removeExtensionPrimitive = A._removeExtensionPrimitive.bind(A);
        return e;
      })(this.runtime),
    ).catch((A) => {
      E.error(`Failed to register runtime service: ${JSON.stringify(A)}`);
    });
    this.editingTarget = null;
    this._dragTarget = null;
    this.runtime.on(u.SCRIPT_GLOW_ON, (A) => {
      this.emit(u.SCRIPT_GLOW_ON, A);
    });
    this.runtime.on(u.SCRIPT_GLOW_OFF, (A) => {
      this.emit(u.SCRIPT_GLOW_OFF, A);
    });
    this.runtime.on(u.BLOCK_GLOW_ON, (A) => {
      this.emit(u.BLOCK_GLOW_ON, A);
    });
    this.runtime.on(u.BLOCK_GLOW_OFF, (A) => {
      this.emit(u.BLOCK_GLOW_OFF, A);
    });
    this.runtime.on(u.PROJECT_START, () => {
      this.emit(u.PROJECT_START);
    });
    this.runtime.on(u.PROJECT_RUN_START, () => {
      this.emit(u.PROJECT_RUN_START);
    });
    this.runtime.on(u.PROJECT_RUN_STOP, () => {
      this.emit(u.PROJECT_RUN_STOP);
    });
    this.runtime.on(u.PROJECT_CHANGED, () => {
      this.emit(u.PROJECT_CHANGED);
    });
    this.runtime.on(u.VISUAL_REPORT, (A) => {
      this.emit(u.VISUAL_REPORT, A);
    });
    this.runtime.on(u.BLOCK_STACK_ERROR, (A) => {
      this.emit(u.BLOCK_STACK_ERROR, A);
    });
    this.runtime.on(u.TARGETS_UPDATE, (A) => {
      this.emitTargetsUpdate(A);
    });
    this.runtime.on(u.MONITORS_UPDATE, (A) => {
      this.emit(u.MONITORS_UPDATE, A);
    });
    this.runtime.on(u.BLOCK_DRAG_UPDATE, (A) => {
      this.emit(u.BLOCK_DRAG_UPDATE, A);
    });
    this.runtime.on(u.BLOCK_DRAG_END, (A, e) => {
      this.emit(u.BLOCK_DRAG_END, A, e);
    });
    this.runtime.on(u.EXTENSION_ADDED, (A) => {
      this.emit(u.EXTENSION_ADDED, A);
    });
    this.runtime.on(u.EXTENSION_REMOVED, () => {
      this.emit(u.EXTENSION_REMOVED);
    });
    this.runtime.on(u.EXTENSION_FIELD_ADDED, (A, e) => {
      this.emit(u.EXTENSION_FIELD_ADDED, A, e);
    });
    this.runtime.on(u.BLOCKSINFO_UPDATE, (A) => {
      this.emit(u.BLOCKSINFO_UPDATE, A);
    });
    this.runtime.on(u.BLOCKS_NEED_UPDATE, () => {
      this.emitWorkspaceUpdate();
    });
    this.runtime.on(u.TOOLBOX_EXTENSIONS_NEED_UPDATE, () => {
      this.extensionManager.refreshBlocks();
    });
    this.runtime.on(u.PERIPHERAL_LIST_UPDATE, (A) => {
      this.emit(u.PERIPHERAL_LIST_UPDATE, A);
    });
    this.runtime.on(u.USER_PICKED_PERIPHERAL, (A) => {
      this.emit(u.USER_PICKED_PERIPHERAL, A);
    });
    this.runtime.on(u.PERIPHERAL_CONNECTED, () =>
      this.emit(u.PERIPHERAL_CONNECTED),
    );
    this.runtime.on(u.PERIPHERAL_REQUEST_ERROR, () =>
      this.emit(u.PERIPHERAL_REQUEST_ERROR),
    );
    this.runtime.on(u.PERIPHERAL_DISCONNECTED, () =>
      this.emit(u.PERIPHERAL_DISCONNECTED),
    );
    this.runtime.on(u.PERIPHERAL_CONNECTION_LOST_ERROR, (A) =>
      this.emit(u.PERIPHERAL_CONNECTION_LOST_ERROR, A),
    );
    this.runtime.on(u.PERIPHERAL_SCAN_TIMEOUT, () =>
      this.emit(u.PERIPHERAL_SCAN_TIMEOUT),
    );
    this.runtime.on(u.MIC_LISTENING, (A) => {
      this.emit(u.MIC_LISTENING, A);
    });
    this.runtime.on(u.RUNTIME_STARTED, () => {
      this.emit(u.RUNTIME_STARTED);
    });
    this.runtime.on(u.RUNTIME_PAUSED, () => {
      this.emit(u.RUNTIME_PAUSED);
    });
    this.runtime.on(u.RUNTIME_UNPAUSED, () => {
      this.emit(u.RUNTIME_UNPAUSED);
    });
    this.runtime.on(u.RUNTIME_STOPPED, () => {
      this.emit(u.RUNTIME_STOPPED);
    });
    this.runtime.on(u.HAS_CLOUD_DATA_UPDATE, (A) => {
      this.emit(u.HAS_CLOUD_DATA_UPDATE, A);
    });
    this.runtime.on(u.RUNTIME_OPTIONS_CHANGED, (A) => {
      this.emit(u.RUNTIME_OPTIONS_CHANGED, A);
    });
    this.runtime.on(u.COMPILER_OPTIONS_CHANGED, (A) => {
      this.emit(u.COMPILER_OPTIONS_CHANGED, A);
    });
    this.runtime.on(u.FRAMERATE_CHANGED, (A) => {
      this.emit(u.FRAMERATE_CHANGED, A);
    });
    this.runtime.on(u.INTERPOLATION_CHANGED, (A) => {
      this.emit(u.INTERPOLATION_CHANGED, A);
    });
    this.runtime.on(u.BEFORE_INTERPOLATE, (A) => {
      this.emit(u.BEFORE_INTERPOLATE, A);
    });
    this.runtime.on(u.AFTER_INTERPOLATE, (A) => {
      this.emit(u.AFTER_INTERPOLATE, A);
    });
    this.runtime.on(u.STAGE_SIZE_CHANGED, (A, e) => {
      this.emit(u.STAGE_SIZE_CHANGED, A, e);
    });
    this.runtime.on(u.COMPILE_ERROR, (A, e) => {
      this.emit(u.COMPILE_ERROR, A, e);
    });
    this.runtime.on(u.TURBO_MODE_OFF, () => {
      this.emit(u.TURBO_MODE_OFF);
    });
    this.runtime.on(u.TURBO_MODE_ON, () => {
      this.emit(u.TURBO_MODE_ON);
    });
    this.extensionManager = new g(this);
    this.securityManager = this.extensionManager.securityManager;
    this.runtime.extensionManager = this.extensionManager;
    this.runtime.vm = this;
    for (const A of H) {
      this.extensionManager.loadExtensionIdSync(A);
    }
    this.blockListener = this.blockListener.bind(this);
    this.flyoutBlockListener = this.flyoutBlockListener.bind(this);
    this.monitorBlockListener = this.monitorBlockListener.bind(this);
    this.variableListener = this.variableListener.bind(this);
    this.addListener("workspaceUpdate", () => {
      this.extensionManager.refreshDynamicCategorys();
    });
    this.exports = {
      Sprite: C,
      RenderedTarget: h,
      JSZip: a,
      JSGenerator: b,
      IRGenerator: G,
      jsexecute: S,
      loadCostume: F,
      loadSound: D,
      Blocks: I,
      Comment: M,
      StageLayering: w,
      Variable: m,
      Thread: require("./43.js"),
      execute: require("./69.js"),
      centralDispatch: c,
    };
    this.exports.i_will_not_ask_for_help_when_these_break = () => {
      console.info(
        "Note on i_will_not_ask_for_help_when_these_break: this function is only included for compatibility with TurboWarp, and you should avoid using it when possible.\nAll indexes are able to be accessed from the regular vm.exports property. Below is a map of all elements here to their vm.exports counterpart:\nIRGenerator -> IRGenerator\nJSGenerator -> JSGenerator\nThread -> Thread\nexecute -> execute\nScriptTreeGenerator -> IRGenerator.exports.ScriptTreeGenerator",
      );
      return {
        IRGenerator: G,
        JSGenerator: b,
        ScriptTreeGenerator: G.exports.ScriptTreeGenerator,
        Thread: this.exports.Thread,
        execute: this.exports.execute,
      };
    };
  }
  start() {
    this.runtime.start();
  }
  stop() {
    this.runtime.stop();
  }
  greenFlag() {
    this.runtime.greenFlag();
  }
  setTurboMode(A) {
    this.runtime.turboMode = !!A;
    if (this.runtime.turboMode) {
      this.emit(u.TURBO_MODE_ON);
    } else {
      this.emit(u.TURBO_MODE_OFF);
    }
  }
  setCompatibilityMode(A) {
    this.runtime.setCompatibilityMode(!!A);
  }
  setFramerate(A) {
    this.runtime.setFramerate(A);
  }
  setInterpolation(A) {
    this.runtime.setInterpolation(A);
  }
  setRuntimeOptions(A) {
    this.runtime.setRuntimeOptions(A);
  }
  setCompilerOptions(A) {
    this.runtime.setCompilerOptions(A);
  }
  setStageSize(A, e) {
    this.runtime.setStageSize(A, e);
  }
  setInEditor(A) {
    this.runtime.setInEditor(A);
  }
  convertToPackagedRuntime() {
    this.runtime.convertToPackagedRuntime();
  }
  addAddonBlock(A) {
    this.runtime.addAddonBlock(A);
  }
  getAddonBlock(A) {
    return this.runtime.getAddonBlock(A);
  }
  storeProjectOptions() {
    this.runtime.storeProjectOptions();
    if (this.editingTarget.isStage) {
      this.emitWorkspaceUpdate();
    }
  }
  enableDebug() {
    this.runtime.enableDebug();
    return "enabled debug mode";
  }
  stopAll() {
    this.runtime.stopAll();
  }
  clear() {
    this.runtime.dispose();
    this.editingTarget = null;
    this.emitTargetsUpdate(false);
  }
  getPlaygroundData() {
    const A = this;
    const e = this.runtime.threads.filter((e) => e.target === A.editingTarget);
    const t = JSON.stringify(
      e,
      (A, e) => {
        if (A !== "target" && A !== "blockContainer") {
          return e;
        }
      },
      2,
    );
    this.emit("playgroundData", {
      blocks: this.editingTarget.blocks,
      threads: t,
    });
  }
  postIOData(A, e) {
    if (this.runtime.ioDevices[A]) {
      this.runtime.ioDevices[A].postData(e);
    }
  }
  setVideoProvider(A) {
    this.runtime.ioDevices.video.setProvider(A);
  }
  setCloudProvider(A) {
    this.runtime.ioDevices.cloud.setProvider(A);
  }
  scanForPeripheral(A) {
    this.runtime.scanForPeripheral(A);
  }
  connectPeripheral(A, e) {
    this.runtime.connectPeripheral(A, e);
  }
  disconnectPeripheral(A) {
    this.runtime.disconnectPeripheral(A);
  }
  getPeripheralIsConnected(A) {
    return this.runtime.getPeripheralIsConnected(A);
  }
  isSB2(A) {
    return Array.isArray(A.children) && !Array.isArray(A.targets);
  }
  loadProject(A) {
    this.emit("DESERIALIZE", "project");
    return new Promise(async (e, n) => {
      try {
        const i = [...new Uint8Array(A).slice(0, 7)]
          .map((A) => String.fromCharCode(A))
          .join("");
        if (i === "Scratch") {
          const n = require("./556.js");
          const i = new (0, n.SB1File)(A);
          const r = i.json;
          r.projectVersion = 2;
          return e([r, i.zip]);
        }
        if (typeof A == "string") {
          A = JSON.parse(A);
        }
        if (A.toString() === "[object Object]") {
          A.projectVersion = this.isSB2(A) ? 2 : 3;
          return e([A, null]);
        }
        if (i.slice(0, 2) !== "PK") {
          const t = new TextDecoder("UTF-8");
          if (typeof (A = t.decode(A)) == "string") {
            A = JSON.parse(A);
          }
          if (A.toString() === "[object Object]") {
            A.projectVersion = this.isSB2(A) ? 2 : 3;
            return e([A, null]);
          }
        }
        const r = await a.loadAsync(A);
        const o = r.file("project.json");
        if (!o) {
          return n("No project.json file inside the given project");
        }
        const s = JSON.parse(await o.async("string"));
        s.projectVersion = this.isSB2(s) ? 2 : 3;
        this._projectZip = r;
        return e([s, r]);
      } catch (A) {
        n(A.toString());
      }
    })
      .then((A) => this.deserializeProject(A[0], A[1]))
      .then(() => this.runtime.emitProjectLoaded())
      .catch((A) => {
        console.error(A);
        if (A.hasOwnProperty("validationError")) {
          return Promise.reject(JSON.stringify(A, null, 4));
        } else {
          return Promise.reject(A);
        }
      });
  }
  downloadProjectId(A) {
    const e = this.runtime.storage;
    if (!e) {
      E.error("No storage module present; cannot load project: ", A);
      return;
    }
    const t = this;
    e.load(e.AssetType.Project, A).then((e) =>
      e
        ? t.loadProject(e.data)
        : (E.error(`Failed to fetch project with id: ${A}`), null),
    );
  }
  _saveProjectZip(A) {
    const e = this.toJSON(null, {}, A);
    const t = new a();
    t.file("project.json", e);
    this._addFileDescsToZip(this.serializeAssets(), t);
    if (this._projectZip) {
      try {
        t.files = i(
          i({}, t.files),
          Object.fromEntries(
            Object.entries(this._projectZip.files).filter((A) =>
              A[0].startsWith("extraAssets/"),
            ),
          ),
        );
      } catch (A) {
        console.warn("unable to get extra assets", A);
      }
    }
    const n = new Date(1591657163000);
    for (const A of Object.values(t.files)) {
      A.date = n;
    }
    const r = [".json", ".svg", ".wav", ".ttf", ".otf"];
    for (const A of Object.values(t.files)) {
      if (r.some((e) => A.name.endsWith(e))) {
        A.options.compression = "DEFLATE";
      } else {
        A.options.compression = "STORE";
      }
    }
    return t;
  }
  saveProjectSb3(A) {
    return this._saveProjectZip().generateAsync({
      type: A || "blob",
      mimeType: "application/x.scratch.sb3",
      compression: "DEFLATE",
    });
  }
  saveProjectSb3Stream(A) {
    return this._saveProjectZip().generateInternalStream({
      type: A || "arraybuffer",
      mimeType: "application/x.scratch.sb3",
      compression: "DEFLATE",
    });
  }
  saveProjectSb3DontZip() {
    const A = this.toJSON();
    const e = {
      "project.json": new o().encode(A),
    };
    for (const A of this.serializeAssets()) {
      e[A.fileName] = A.fileContent;
    }
    return e;
  }
  get assets() {
    return [
      ...this.runtime.targets.reduce(
        (A, e) =>
          A.concat(e.sprite.sounds.map((A) => A.asset)).concat(
            e.sprite.costumes.map((A) => A.asset),
          ),
        [],
      ),
      ...this.runtime.fontManager.serializeAssets(),
    ];
  }
  serializeAssets(A) {
    return [
      ...y(this.runtime, A),
      ...N(this.runtime, A),
      ...this.runtime.fontManager.serializeAssets().map((A) => ({
        fileName: `${A.assetId}.${A.dataFormat}`,
        fileContent: A.data,
      })),
    ];
  }
  _addFileDescsToZip(A, e) {
    for (let t = 0; t < A.length; t++) {
      const n = A[t];
      e.file(n.fileName, n.fileContent);
    }
  }
  exportSprite(A, e) {
    const t = this.toJSON(A);
    const n = new a();
    n.file("sprite.json", t);
    this._addFileDescsToZip(this.serializeAssets(A), n);
    return n.generateAsync({
      type: typeof e == "string" ? e : "blob",
      mimeType: "application/x.scratch.sprite3",
      compression: "DEFLATE",
      compressionOptions: {
        level: 6,
      },
    });
  }
  toJSON(A, e, n) {
    this.emit("SERIALIZE", A);
    const i = require("./45.js");
    return l.stringify(i.serialize(this.runtime, A, e), n);
  }
  fromJSON(A) {
    E.warning(
      "fromJSON is now just a wrapper around loadProject, please use that function instead.",
    );
    return this.loadProject(A);
  }
  deserializeProject(A, e) {
    this.clear();
    if (typeof performance != "undefined") {
      performance.mark("scratch-vm-deserialize-start");
    }
    const n = this.runtime;
    return (function () {
      const i = A.projectVersion;
      if (i === 2) {
        return require("./127.js").deserialize(A, n, false, e);
      }
      if (i === 3) {
        return require("./45.js").deserialize(A, n, e, false, this);
      }
      return Promise.reject("Unable to verify Scratch Project version.");
    })().then((A) => {
      let e = A.targets;
      let t = A.extensions;
      if (typeof performance != "undefined") {
        performance.mark("scratch-vm-deserialize-end");
        try {
          performance.measure(
            "scratch-vm-deserialize",
            "scratch-vm-deserialize-start",
            "scratch-vm-deserialize-end",
          );
        } catch (A) {
          E.error(A);
        }
      }
      return this.installTargets(e, t, true);
    });
  }
  async _loadExtensions(A, e = new Map()) {
    const n = require("./476.js");
    const i = [];
    for (const t of A) {
      let A = e.get(t);
      if (!A && Object.prototype.hasOwnProperty.call(n, t)) {
        A = n[t];
      }
      if (this.extensionManager.isExtensionLoaded(t));
      else if (A) {
        if (!(await this.securityManager.canLoadExtensionFromProject(A))) {
          throw new Error(`Permission to load extension denied: ${t}`);
        }
        i.push(this.extensionManager.loadExtensionURL(A));
      } else {
        if (!this.extensionManager.isBuiltinExtension(t)) {
          throw new Error(`Unknown extension: ${t}`);
        }
        this.extensionManager.loadExtensionIdSync(t);
      }
    }
    return Promise.all(i);
  }
  async installTargets(A, e, t) {
    await this.extensionManager.allAsyncExtensionsLoaded();
    A = A.filter((A) => !!A);
    return this._loadExtensions(e.extensionIDs, e.extensionURLs).then(() => {
      const n = {};
      for (const A of e.extensionIDs) {
        if (e.extensionData[A]) {
          if (
            `ext_${A}` in this.runtime &&
            typeof this.runtime[`ext_${A}`].deserialize == "function"
          ) {
            this.runtime[`ext_${A}`].deserialize(e.extensionData[A]);
          } else {
            n[A] = e.extensionData[A];
          }
        }
      }
      if (n) {
        this.runtime.extensionStorage = p(n);
      }
      A.forEach((A) => {
        this.runtime.addTarget(A);
        A.updateAllDrawableProperties();
        if (A.isSprite()) {
          this.renameSprite(A.id, A.getName());
        }
        if (!("extensionData" in A)) {
          return;
        }
        const t = {};
        for (const n of e.extensionIDs) {
          if (n in A.extensionData) {
            if (
              `ext_${n}` in this.runtime &&
              typeof this.runtime[`ext_${n}`].deserializeForTarget == "function"
            ) {
              this.runtime[`ext_${n}`].deserializeForTarget(
                A.extensionData[n],
                A,
              );
            } else {
              t[n] = A.extensionData[n];
            }
          }
        }
        if (n) {
          A.extensionStorage = p(t);
        }
        delete A.extensionData;
      });
      this.runtime.executableTargets.sort(
        (A, e) => A.layerOrder - e.layerOrder,
      );
      A.forEach((A) => {
        delete A.layerOrder;
      });
      if (t && A.length > 1) {
        this.editingTarget = A[1];
      } else {
        this.editingTarget = A[0];
      }
      if (!t) {
        this.editingTarget.fixUpVariableReferences();
      }
      if (t) {
        this.runtime.parseProjectOptions();
      }
      this.emitTargetsUpdate(false);
      this.emitWorkspaceUpdate();
      this.runtime.setEditingTarget(this.editingTarget);
      this.runtime.ioDevices.cloud.setStage(this.runtime.getTargetForStage());
    });
  }
  addSprite(A) {
    if (
      typeof A == "object" &&
      !(A instanceof ArrayBuffer) &&
      !ArrayBuffer.isView(A)
    ) {
      A = JSON.stringify(A);
    }
    return new Promise((e, n) => {
      require("./477.js")(A, true, (A, t) => {
        if (A) {
          return n(A);
        }
        e(t);
      });
    })
      .then((A) => {
        const e = A[0].projectVersion;
        if (e === 2) {
          return this._addSprite2(A[0], A[1]);
        } else if (e === 3) {
          return this._addSprite3(A[0], A[1]);
        } else {
          return Promise.reject(
            `Sprite Upload Error: Unable to verify sprite version.`,
          );
        }
      })
      .then(() => this.runtime.emitProjectChanged())
      .catch((A) =>
        A.hasOwnProperty("validationError")
          ? Promise.reject(JSON.stringify(A))
          : Promise.reject(`Sprite Upload Error: ${A}`),
      );
  }
  _addSprite2(A, e) {
    return require("./127.js")
      .deserialize(A, this.runtime, true, e)
      .then((A) => {
        let e = A.targets;
        let t = A.extensions;
        return this.installTargets(e, t, false);
      });
  }
  _addSprite3(A, e) {
    return require("./45.js")
      .deserialize(A, this.runtime, e, true)
      .then((A) => {
        let e = A.targets;
        let t = A.extensions;
        return this.installTargets(e, t, false);
      });
  }
  addCostume(A, e, t, n) {
    const i = t ? this.runtime.getTargetById(t) : this.editingTarget;
    if (i) {
      if (e.fromPenguinModLibrary === true) {
        return new Promise((A, t) => {
          fetch(`${R}files/${e.libraryId}`)
            .then((A) => A.arrayBuffer())
            .then((t) => {
              const r = e.dataFormat;
              const o = this.runtime.storage;
              const s = new o.Asset(
                o.AssetType[r === "svg" ? "ImageVector" : "ImageBitmap"],
                null,
                o.DataFormat[r.toUpperCase()],
                new Uint8Array(t),
                true,
              );
              const a = {
                md5: s.assetId + "." + s.dataFormat,
                asset: s,
                name: e.name,
              };
              F(a.md5, a, this.runtime, n).then((e) => {
                i.addCostume(a);
                i.setCostume(i.getCostumes().length - 1);
                this.runtime.emitProjectChanged();
                A(e, a);
              });
            })
            .catch(t);
        });
      } else {
        return F(A, e, this.runtime, n).then((A) => {
          i.addCostume(A);
          i.setCostume(i.getCostumes().length - 1);
          this.runtime.emitProjectChanged();
        });
      }
    } else {
      return Promise.reject();
    }
  }
  addCostumeFromLibrary(A, e) {
    if (this.editingTarget) {
      return this.addCostume(A, e, this.editingTarget.id, 2);
    } else {
      return Promise.reject();
    }
  }
  duplicateCostume(A) {
    const e = this.editingTarget.getCostumes()[A];
    const t = Object.assign({}, e);
    const n = `${t.assetId}.${t.dataFormat}`;
    return F(n, t, this.runtime).then(() => {
      this.editingTarget.addCostume(t, A + 1);
      this.editingTarget.setCostume(A + 1);
      this.emitTargetsUpdate();
    });
  }
  duplicateSound(A) {
    const e = this.editingTarget.getSounds()[A];
    const t = Object.assign({}, e);
    return D(t, this.runtime, this.editingTarget.sprite.soundBank).then(() => {
      this.editingTarget.addSound(t, A + 1);
      this.emitTargetsUpdate();
    });
  }
  renameCostume(A, e) {
    this.editingTarget.renameCostume(A, e);
    this.emitTargetsUpdate();
  }
  deleteCostume(A) {
    const e = this.editingTarget.deleteCostume(A);
    if (e) {
      const A = this.editingTarget;
      this.runtime.emitProjectChanged();
      return () => {
        A.addCostume(e);
        this.emitTargetsUpdate();
      };
    }
    return null;
  }
  pause() {
    this.runtime.pause();
  }
  play() {
    this.runtime.play();
  }
  addSound(A, e) {
    const t = e ? this.runtime.getTargetById(e) : this.editingTarget;
    if (t) {
      if (A.fromPenguinModLibrary === true) {
        return new Promise((e, n) => {
          fetch(`${R}files/${A.libraryId}`)
            .then((A) => A.arrayBuffer())
            .then((n) => {
              const i = this.runtime.storage;
              const r = new i.Asset(
                i.AssetType.Sound,
                null,
                i.DataFormat.MP3,
                new Uint8Array(n),
                true,
              );
              const o = {
                md5: r.assetId + "." + r.dataFormat,
                asset: r,
                name: A.name,
              };
              D(o, this.runtime, t.sprite.soundBank).then((A) => {
                t.addSound(o);
                this.emitTargetsUpdate();
                e(A, o);
              });
            })
            .catch(n);
        });
      } else {
        return D(A, this.runtime, t.sprite.soundBank).then(() => {
          t.addSound(A);
          this.emitTargetsUpdate();
        });
      }
    } else {
      return Promise.reject(new Error(`No target with ID: ${e}`));
    }
  }
  renameSound(A, e) {
    this.editingTarget.renameSound(A, e);
    this.emitTargetsUpdate();
  }
  getSoundBuffer(A) {
    const t = this.editingTarget.sprite.sounds[A]?.soundId;
    if (t && this.runtime && this.runtime.audioEngine) {
      return this.editingTarget.sprite.soundBank.getSoundPlayer(t).buffer;
    } else {
      return null;
    }
  }
  updateSoundBuffer(A, e, t) {
    const n = this.editingTarget.sprite.sounds[A];
    if (n && n.broken) {
      delete n.broken;
    }
    const i = n ? n.soundId : null;
    if (i && this.runtime && this.runtime.audioEngine) {
      this.editingTarget.sprite.soundBank.getSoundPlayer(i).buffer = e;
    }
    if (t) {
      n.format = "";
      const A = this.runtime.storage;
      n.asset = A.createAsset(
        A.AssetType.Sound,
        A.DataFormat.WAV,
        t,
        null,
        true,
      );
      n.assetId = n.asset.assetId;
      n.dataFormat = A.DataFormat.WAV;
      n.md5 = `${n.assetId}.${n.dataFormat}`;
      n.sampleCount = e.length;
      n.rate = e.sampleRate;
    }
    this.emitTargetsUpdate();
  }
  deleteSound(A) {
    const e = this.editingTarget;
    const t = this.editingTarget.deleteSound(A);
    if (t) {
      this.runtime.emitProjectChanged();
      return () => {
        e.addSound(t);
        this.emitTargetsUpdate();
      };
    }
    return null;
  }
  getCostume(A) {
    const e = this.editingTarget.getCostumes()[A].asset;
    if (!e || !this.runtime || !this.runtime.storage) {
      return null;
    }
    const t = e.dataFormat;
    if (t === this.runtime.storage.DataFormat.SVG) {
      return e.decodeText();
    } else if (
      t === this.runtime.storage.DataFormat.PNG ||
      t === this.runtime.storage.DataFormat.JPG
    ) {
      return e.encodeDataURI();
    } else {
      E.error(`Unhandled format: ${e.dataFormat}`);
      return null;
    }
  }
  getExportedCostume(A, e) {
    return U(A, e);
  }
  getExportedCostumeBase64(A, e) {
    const t = this.getExportedCostume(A, e);
    return T.uint8ArrayToBase64(t);
  }
  updateBitmap(A, e, t, n, i) {
    return this._updateBitmap(this.editingTarget.getCostumes()[A], e, t, n, i);
  }
  _updateBitmap(A, e, t, n, i) {
    if (!A || !this.runtime || !this.runtime.renderer) {
      return;
    }
    if (A && A.broken) {
      delete A.broken;
    }
    A.rotationCenterX = t;
    A.rotationCenterY = n;
    const r = e.sourceWidth === 0 ? 0 : e.width;
    const o = e.sourceHeight === 0 ? 0 : e.height;
    const s = document.createElement("canvas");
    s.width = r;
    s.height = o;
    s.getContext("2d").putImageData(e, 0, 0);
    this.runtime.renderer.updateBitmapSkin(A.skinId, s, i, [t / i, n / i]);
    s.toBlob((e) => {
      const t = new FileReader();
      t.addEventListener("loadend", () => {
        const e = this.runtime.storage;
        A.dataFormat = e.DataFormat.PNG;
        A.bitmapResolution = i;
        A.size = [r, o];
        A.asset = e.createAsset(
          e.AssetType.ImageBitmap,
          A.dataFormat,
          B.from(t.result),
          null,
          true,
        );
        A.assetId = A.asset.assetId;
        A.md5 = `${A.assetId}.${A.dataFormat}`;
        this.emitTargetsUpdate();
      });
      if (e) {
        t.readAsArrayBuffer(e);
      }
    });
  }
  updateSvg(A, e, t, n) {
    return this._updateSvg(this.editingTarget.getCostumes()[A], e, t, n);
  }
  _updateSvg(A, e, t, n) {
    if (A && A.broken) {
      delete A.broken;
    }
    if (A && this.runtime && this.runtime.renderer) {
      A.rotationCenterX = t;
      A.rotationCenterY = n;
      this.runtime.renderer.updateSVGSkin(A.skinId, e, [t, n]);
      A.size = this.runtime.renderer.getSkinSize(A.skinId);
    }
    const i = this.runtime.storage;
    A.dataFormat = i.DataFormat.SVG;
    A.bitmapResolution = 1;
    A.asset = i.createAsset(
      i.AssetType.ImageVector,
      A.dataFormat,
      new o().encode(e),
      null,
      true,
    );
    A.assetId = A.asset.assetId;
    A.md5 = `${A.assetId}.${A.dataFormat}`;
    this.emitTargetsUpdate();
  }
  addBackdrop(A, e) {
    if (e.fromPenguinModLibrary === true) {
      return new Promise((A, t) => {
        fetch(`${R}files/${e.libraryId}`)
          .then((A) => A.arrayBuffer())
          .then((t) => {
            const n = e.dataFormat;
            const i = this.runtime.storage;
            const r = new i.Asset(
              i.AssetType[n === "svg" ? "ImageVector" : "ImageBitmap"],
              null,
              i.DataFormat[n.toUpperCase()],
              new Uint8Array(t),
              true,
            );
            const o = {
              md5: r.assetId + "." + r.dataFormat,
              asset: r,
              name: e.name,
            };
            F(o.md5, o, this.runtime).then((e) => {
              const t = this.runtime.getTargetForStage();
              t.addCostume(o);
              t.setCostume(t.getCostumes().length - 1);
              this.runtime.emitProjectChanged();
              A(e, o);
            });
          })
          .catch(t);
      });
    } else {
      return F(A, e, this.runtime).then(() => {
        const A = this.runtime.getTargetForStage();
        A.addCostume(e);
        A.setCostume(A.getCostumes().length - 1);
        this.runtime.emitProjectChanged();
      });
    }
  }
  renameSprite(A, e) {
    const t = this.runtime.getTargetById(A);
    if (!t) {
      throw new Error("No target with the provided id.");
    }
    {
      if (!t.isSprite()) {
        throw new Error("Cannot rename non-sprite targets.");
      }
      const A = t.sprite;
      if (!A) {
        throw new Error("No sprite associated with this target.");
      }
      if (e && x.indexOf(e) === -1) {
        const n = this.runtime.targets
          .filter((A) => A.isSprite() && A.id !== t.id)
          .map((A) => A.sprite.name);
        const i = A.name;
        const r = l.unusedName(e, n);
        A.name = r;
        if (i === r) {
          return;
        }
        const o = this.runtime.targets;
        for (let A = 0; A < o.length; A++) {
          o[A].blocks.updateAssetName(i, e, "sprite");
        }
        if (r !== i) {
          this.emitTargetsUpdate();
        }
      }
    }
  }
  deleteSprite(A) {
    const e = this.runtime.getTargetById(A);
    if (e) {
      const t = this.runtime.targets.map((A) => A.id).indexOf(e.id);
      if (!e.isSprite()) {
        throw new Error("Cannot delete non-sprite targets.");
      }
      const n = e.sprite;
      if (!n) {
        throw new Error("No sprite associated with this target.");
      }
      const i = this.exportSprite(A, "uint8array");
      const r = () => i.then((A) => this.addSprite(A));
      e.deleteMonitors();
      const o = this.editingTarget;
      for (let A = 0; A < n.clones.length; A++) {
        const e = n.clones[A];
        this.runtime.stopForTarget(n.clones[A]);
        this.runtime.disposeTarget(n.clones[A]);
        if (e === o) {
          const A = Math.min(this.runtime.targets.length - 1, t);
          if (this.runtime.targets.length > 0) {
            this.setEditingTarget(this.runtime.targets[A].id);
          } else {
            this.editingTarget = null;
          }
        }
      }
      this.emitTargetsUpdate();
      return r;
    }
    throw new Error("No target with the provided id.");
  }
  deleteSpriteInternal(A) {
    const e = this.runtime.getTargetById(A);
    if (e) {
      const t = this.runtime.targets.map((A) => A.id).indexOf(e.id);
      if (!e.isSprite()) {
        throw new Error("Cannot delete non-sprite targets.");
      }
      const n = e.sprite;
      if (!n) {
        throw new Error("No sprite associated with this target.");
      }
      const i = this.exportSprite(A, "uint8array");
      const r = () => i.then((A) => this.addSprite(A));
      e.deleteMonitors();
      const o = this.editingTarget;
      for (let A = 0; A < n.clones.length; A++) {
        const e = n.clones[A];
        this.runtime.stopForTarget(n.clones[A]);
        this.runtime.disposeTarget(n.clones[A]);
        if (e === o) {
          const A = Math.min(this.runtime.targets.length - 1, t);
          if (this.runtime.targets.length > 0) {
            this.setEditingTarget(this.runtime.targets[A].id);
          } else {
            this.editingTarget = null;
          }
        }
      }
      this.emitTargetsUpdate();
      return r;
    }
    throw new Error("No target with the provided id.");
  }
  duplicateSprite(A) {
    const e = this.runtime.getTargetById(A);
    if (!e) {
      throw new Error("No target with the provided id.");
    }
    if (!e.isSprite()) {
      throw new Error("Cannot duplicate non-sprite targets.");
    }
    if (!e.sprite) {
      throw new Error("No sprite associated with this target.");
    }
    return e.duplicate().then((A) => {
      this.runtime.addTarget(A);
      A.goBehindOther(e);
      this.setEditingTarget(A.id);
    });
  }
  attachAudioEngine(A) {
    this.runtime.attachAudioEngine(A);
  }
  attachRenderer(A) {
    this.runtime.attachRenderer(A);
  }
  get renderer() {
    return this.runtime && this.runtime.renderer;
  }
  attachV2SVGAdapter() {}
  attachV2BitmapAdapter(A) {
    this.runtime.attachV2BitmapAdapter(A);
  }
  attachStorage(A) {
    this.runtime.attachStorage(A);
  }
  setLocale(A, e) {
    if (A !== d.setup().locale) {
      d.setup({
        locale: A,
        translations: {
          [A]: e,
        },
      });
    }
    this.emit("LOCALE_CHANGED", A);
    return this.extensionManager.refreshBlocks();
  }
  getLocale() {
    return d.setup().locale;
  }
  blockListener(A) {
    if (this.editingTarget) {
      this.editingTarget.blocks.blocklyListen(A);
    }
  }
  flyoutBlockListener(A) {
    this.runtime.flyoutBlocks.blocklyListen(A);
  }
  monitorBlockListener(A) {
    if (["create", "change"].indexOf(A.type) !== -1) {
      this.runtime.monitorBlocks.blocklyListen(A);
    }
  }
  variableListener(A) {
    if (["var_create", "var_rename", "var_delete"].indexOf(A.type) !== -1) {
      this.runtime.getTargetForStage().blocks.blocklyListen(A);
    }
  }
  setEditingTarget(A) {
    if (this.editingTarget && A === this.editingTarget.id) {
      return;
    }
    const e = this.runtime.getTargetById(A);
    if (e) {
      this.editingTarget = e;
      this.emitTargetsUpdate(false);
      this.emitWorkspaceUpdate();
      this.runtime.setEditingTarget(e);
    }
  }
  exportStandaloneBlocks(A) {
    return require("./45.js").serializeStandaloneBlocks(A, this.runtime);
  }
  shareBlocksToTarget(A, e, n) {
    const i = require("./45.js");
    const r = i.deserializeStandaloneBlocks(A);
    const o = r.blocks;
    const s = r.extensionURLs;
    f(o);
    const a = this.runtime.getTargetById(e);
    if (n) {
      this.runtime
        .getTargetById(n)
        .resolveVariableSharingConflictsWithTarget(o, a);
    }
    const B = new Set(
      o
        .map((A) => i.getExtensionIdForOpcode(A.opcode))
        .filter((A) => !!A)
        .filter((A) => !this.extensionManager.isExtensionLoaded(A)),
    );
    return this._loadExtensions(B, s).then(() => {
      o.forEach((A) => {
        a.blocks.createBlock(A);
      });
      a.blocks.updateTargetSpecificBlocks(a.isStage);
    });
  }
  shareCostumeToTarget(A, e) {
    const t = this.editingTarget.getCostumes()[A];
    const n = Object.assign({}, t);
    const i = `${n.assetId}.${n.dataFormat}`;
    return F(i, n, this.runtime).then(() => {
      const A = this.runtime.getTargetById(e);
      if (A) {
        A.addCostume(n);
        A.setCostume(A.getCostumes().length - 1);
      }
    });
  }
  shareSoundToTarget(A, e) {
    const t = this.editingTarget.getSounds()[A];
    const n = Object.assign({}, t);
    const i = this.runtime.getTargetById(e);
    return D(n, this.runtime, i.sprite.soundBank).then(() => {
      if (i) {
        i.addSound(n);
        this.emitTargetsUpdate();
      }
    });
  }
  refreshWorkspace() {
    if (this.editingTarget) {
      this.emitWorkspaceUpdate();
      this.runtime.setEditingTarget(this.editingTarget);
      this.emitTargetsUpdate(false);
    }
  }
  emitTargetsUpdate(A) {
    let e;
    if (A === undefined) {
      A = true;
    }
    const t = () => {
      e ||= this.runtime.targets
        .filter((A) => !A.hasOwnProperty("isOriginal") || A.isOriginal)
        .map((A) => A.toJSON());
      return e;
    };
    this.emit("targetsUpdate", {
      get targetList() {
        return t();
      },
      editingTarget: this.editingTarget ? this.editingTarget.id : null,
    });
    if (A) {
      this.runtime.emitProjectChanged();
    }
  }
  emitWorkspaceUpdate() {
    const A = this.runtime.getTargetForStage().variables;
    let e = [];
    for (const t in A) {
      if (A[t].type === m.BROADCAST_MESSAGE_TYPE) {
        e.push(t);
      }
    }
    for (let A = 0; A < this.runtime.targets.length; A++) {
      const t = this.runtime.targets[A].blocks._blocks;
      for (const A in t) {
        if (t[A].fields.BROADCAST_OPTION) {
          const n = t[A].fields.BROADCAST_OPTION.id;
          const i = e.indexOf(n);
          if (i !== -1) {
            e = e.slice(0, i).concat(e.slice(i + 1));
          }
        }
      }
    }
    for (let A = 0; A < e.length; A++) {
      const t = e[A];
      delete this.runtime.getTargetForStage().variables[t];
    }
    const t = Object.assign({}, this.runtime.getTargetForStage().variables);
    const n = this.editingTarget.isStage
      ? Object.create(null)
      : Object.assign({}, this.editingTarget.variables);
    const i = Object.keys(t).map((A) => t[A]);
    const r = Object.keys(n).map((A) => n[A]);
    const o = Object.keys(this.editingTarget.comments)
      .map((A) => this.editingTarget.comments[A])
      .filter((A) => A.blockId === null);
    const s = `<xml xmlns="http://www.w3.org/1999/xhtml">
                            <variables>
                                ${i.map((A) => A.toXML()).join()}
                                ${r.map((A) => A.toXML(true)).join()}
                            </variables>
                            ${o.map((A) => A.toXML()).join()}
                            ${this.editingTarget.blocks.toXML(this.editingTarget.comments)}
                        </xml>`;
    this.emit("workspaceUpdate", {
      xml: s,
    });
  }
  getTargetIdForDrawableId(A) {
    const e = this.runtime.getTargetByDrawableId(A);
    if (
      e &&
      e.hasOwnProperty("id") &&
      e.hasOwnProperty("isStage") &&
      !e.isStage
    ) {
      return e.id;
    } else {
      return null;
    }
  }
  reorderTarget(A, e) {
    let t = this.runtime.targets;
    if (
      (A = Q.clamp(A, 0, t.length - 1)) === (e = Q.clamp(e, 0, t.length - 1))
    ) {
      return false;
    }
    const n = t[A];
    t = t.slice(0, A).concat(t.slice(A + 1));
    t.splice(e, 0, n);
    this.runtime.targets = t;
    this.emitTargetsUpdate();
    return true;
  }
  reorderCostume(A, e, t) {
    const n = this.runtime.getTargetById(A);
    if (n) {
      const A = n.reorderCostume(e, t);
      if (A) {
        this.runtime.emitProjectChanged();
      }
      return A;
    }
    return false;
  }
  reorderSound(A, e, t) {
    const n = this.runtime.getTargetById(A);
    if (n) {
      const A = n.reorderSound(e, t);
      if (A) {
        this.runtime.emitProjectChanged();
      }
      return A;
    }
    return false;
  }
  startDrag(A) {
    const e = this.runtime.getTargetById(A);
    if (e) {
      this._dragTarget = e;
      e.startDrag();
    }
  }
  stopDrag(A) {
    const e = this.runtime.getTargetById(A);
    if (e) {
      this._dragTarget = null;
      e.stopDrag();
      this.setEditingTarget(
        e.sprite && e.sprite.clones[0] ? e.sprite.clones[0].id : e.id,
      );
    }
  }
  postSpriteInfo(A) {
    if (this._dragTarget) {
      this._dragTarget.postSpriteInfo(A);
    } else {
      this.editingTarget.postSpriteInfo(A);
    }
    this.runtime.emitProjectChanged();
  }
  setVariableValue(A, e, t) {
    const n = this.runtime.getTargetById(A);
    if (n) {
      const A = n.lookupVariableById(e);
      if (A) {
        A.value = t;
        if (A.isCloud) {
          this.runtime.ioDevices.cloud.requestUpdateVariable(A.name, A.value);
        }
        return true;
      }
    }
    return false;
  }
  getVariableValue(A, e) {
    const t = this.runtime.getTargetById(A);
    if (t) {
      const A = t.lookupVariableById(e);
      if (A) {
        return A.value;
      }
    }
    return null;
  }
  configureScratchLinkSocketFactory(A) {
    this.runtime.configureScratchLinkSocketFactory(A);
  }
};
