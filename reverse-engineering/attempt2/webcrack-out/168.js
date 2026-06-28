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
const r = require("./98.js");
const o = require("./5.js");
const s = require("./100.js");
const a = require("./1.js");
const B = require("./171.js");
const c = require("./2.js");
const g = require("./104.js");
const E = new URLSearchParams(location.search);
const Q = String(window.location.href).startsWith("http://localhost:");
const u = E.has("livetests");
const l = {
  coreExample: () => require("./172.js"),
  pen: () => require("./173.js"),
  wedo2: () => require("./174.js"),
  music: () => require("./177.js"),
  microbit: () => require("./240.js"),
  text2speech: () => require("./241.js"),
  translate: () => require("./242.js"),
  videoSensing: () => require("./243.js"),
  ev3: () => require("./278.js"),
  makeymakey: () => require("./280.js"),
  boost: () => require("./281.js"),
  gdxfor: () => require("./282.js"),
  text: () => require("./285.js"),
  tw: () => require("./286.js"),
  twFiles: () => require("./287.js"),
  pmMotionExpansion: () => require("./288.js"),
  pmOperatorsExpansion: () => require("./289.js"),
  pmSensingExpansion: () => require("./291.js"),
  pmControlsExpansion: () => require("./292.js"),
  pmEventsExpansion: () => require("./294.js"),
  pmInlineBlocks: () => require("./295.js"),
  jgFiles: () => require("./296.js"),
  jgWebsiteRequests: () => require("./297.js"),
  jgJSON: () => require("./298.js"),
  jgRuntime: () => require("./299.js"),
  jgPrism: () => require("./300.js"),
  jgIframe: () => require("./303.js"),
  jgExtendedAudio: () => require("./304.js"),
  jgScratchAuthenticate: () => require("./307.js"),
  JgPermissionBlocks: () => require("./310.js"),
  jgClones: () => require("./312.js"),
  jgTween: () => require("./313.js"),
  jgDebugging: () => require("./314.js"),
  jgEasySave: () => require("./315.js"),
  jgPackagerApplications: () => require("./316.js"),
  jgTailgating: () => require("./318.js"),
  jgScripts: () => require("./319.js"),
  jg3d: () => require("./320.js"),
  jg3dVr: () => require("./333.js"),
  jgVr: () => require("./336.js"),
  jgInterfaces: () => require("./337.js"),
  jgJavascript: () => require("./349.js"),
  jgPathfinding: () => require("./350.js"),
  jgAnimation: () => require("./370.js"),
  jgStorage: () => require("./371.js"),
  jgTimers: () => require("./372.js"),
  jgDev: () => require("./374.js"),
  jgDooDoo: () => require("./376.js"),
  jgBestExtension: () => require("./379.js"),
  jgChristmas: () => require("./380.js"),
  jwUnite: () => require("./385.js"),
  jwProto: () => require("./386.js"),
  jwPostLit: () => require("./387.js"),
  jwReflex: () => require("./388.js"),
  blockly2math: () => require("./389.js"),
  jwXml: () => require("./390.js"),
  jwVector: () => require("./391.js"),
  jwArray: () => require("./392.js"),
  jwTargets: () => require("./393.js"),
  jwPsychic: () => require("./394.js"),
  jwLambda: () => require("./396.js"),
  jwNum: () => require("./397.js"),
  jwColor: () => require("./399.js"),
  jwStorage: () => require("./400.js"),
  jwDate: () => require("./401.js"),
  jwScope: () => require("./402.js"),
  jwXML: () => require("./403.js"),
  jwPointer: () => require("./405.js"),
  jwInt: () => require("./406.js"),
  jwStructs: () => require("./407.js"),
  Gamepad: () => require("./408.js"),
  theshovelcanvaseffects: () => require("./409.js"),
  shovellzcompresss: () => require("./410.js"),
  shovelColorPicker: () => require("./412.js"),
  shovelcss: () => require("./413.js"),
  profanityAPI: () => require("./414.js"),
  canvas: () => require("./415.js"),
  newCanvas: () => require("./417.js"),
  tempVars: () => require("./419.js"),
  colors: () => require("./420.js"),
  pmCamera: () => require("./421.js"),
  sharkpoolPrinting: () => require("./422.js"),
  SPjavascriptV2: () => require("./423.js"),
  oddMessage: () => require("./424.js"),
  lmsutilsblocks: () => require("./425.js"),
  lmsTempVars2: () => require("./426.js"),
  xeltallivclipblend: () => require("./427.js"),
  DTcameracontrols: () => require("./428.js"),
  iygPerlin: () => require("./429.js"),
  fr3d: () => require("./432.js"),
};
const h = [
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
const w = Object.getOwnPropertyNames(l);
const C = [];
if (Q || u) {
  C.push("jgDev");
}
module.exports = class {
  constructor(A) {
    this.nextExtensionWorker = 0;
    this.pendingExtensions = [];
    this.pendingWorkers = [];
    this.workerURLs = [];
    this._loadedExtensions = new Map();
    this.securityManager = new B();
    this.vm = A;
    this.runtime = A.runtime;
    this.loadingAsyncExtensions = 0;
    this.asyncExtensionsLoadedCallbacks = [];
    this.builtinExtensions = Object.assign({}, l);
    r.setService(
      "extensions",
      ((A) => {
        const e = {};
        e.registerExtensionServiceSync = A.registerExtensionServiceSync.bind(A);
        e.allocateWorker = A.allocateWorker.bind(A);
        e.onWorkerInit = A.onWorkerInit.bind(A);
        e.registerExtensionService = A.registerExtensionService.bind(A);
        return e;
      })(this),
    ).catch((A) => {
      o.error(
        `ExtensionManager was unable to register extension service: ${JSON.stringify(A)}`,
      );
    });
    C.forEach((A) => {
      this.loadExtensionURL(A);
    });
    this.extUrlCodes = {};
    this.keepOlder = [];
    this.extensionHashes = {};
  }
  getCoreExtensionList() {
    return w;
  }
  getBuiltInExtensionsList() {
    return this.builtinExtensions;
  }
  getAddonBlockSwitches() {
    return g(this.vm);
  }
  isExtensionLoaded(A) {
    return this._loadedExtensions.has(A);
  }
  isBuiltinExtension(A) {
    return Object.prototype.hasOwnProperty.call(this.builtinExtensions, A);
  }
  loadExtensionIdSync(A) {
    if (!this.isBuiltinExtension(A)) {
      o.warn(`Could not find extension ${A} in the built in extensions.`);
      return;
    }
    if (this.isExtensionLoaded(A)) {
      const e = `Rejecting attempt to load a second extension with ID ${A}`;
      o.warn(e);
      return;
    }
    const e = new (this.builtinExtensions[A]())(this.runtime);
    const t = this._registerInternalExtension(e);
    const n = e.getInfo().id;
    this._loadedExtensions.set(A, t);
    this.runtime.compilerRegisterExtension(n, e);
  }
  addBuiltinExtension(A, e) {
    this.builtinExtensions[A] = () => e;
  }
  _isValidExtensionURL(A) {
    try {
      const e = new URL(A);
      return (
        e.protocol === "https:" ||
        e.protocol === "http:" ||
        e.protocol === "data:" ||
        e.protocol === "file:"
      );
    } catch (A) {
      return false;
    }
  }
  async loadExtensionURL(A, e = "") {
    if (this.isBuiltinExtension(A)) {
      this.loadExtensionIdSync(A);
      return [A];
    }
    if (this.isExtensionURLLoaded(A)) {
      return [];
    }
    if (!this._isValidExtensionURL(A)) {
      throw new Error(`Invalid extension URL: ${A}`);
    }
    if (A.includes("penguinmod.site")) {
      alert(
        "Extensions using penguinmod.site are deprecated, please swap them over to use penguinmod.com instead.",
      );
    }
    const n = A.replace("penguinmod.site", "penguinmod.com");
    this.runtime.setExternalCommunicationMethod("customExtensions", true);
    this.loadingAsyncExtensions++;
    const i = await this.securityManager.getSandboxMode(n);
    const o = await this.securityManager.rewriteExtensionURL(n);
    const s = await fetch(o).then((A) => A.blob());
    const a = URL.createObjectURL(s);
    const B = await new Promise((e) => {
      const t = new FileReader();
      t.onload = async (t) => {
        let n = t.target.result;
        console.log(n);
        this.extUrlCodes[A] = n;
        e(
          await (async function (A) {
            const e = new TextEncoder().encode(A);
            const t = await crypto.subtle.digest("SHA-256", e);
            return [...new Uint8Array(t)]
              .map((A) => A.toString(16).padStart(2, "0"))
              .join("");
          })(n),
        );
      };
      t.onerror = (A) => {
        console.error("couldnt read the contents of url", url, A);
      };
      t.readAsText(s);
    });
    this.extensionHashes[A] = B;
    if (e && e !== B && this.securityManager.shouldUseLocal(A)) {
      return Promise.reject("useLocal");
    }
    if (i === "unsandboxed") {
      const A = require("./435.js").load;
      const e = await A(a, this.vm).catch((A) =>
        this._failedLoadingExtensionScript(A),
      );
      const i = this.nextExtensionWorker++;
      const o = [];
      this.workerURLs[i] = n;
      for (const A of e) {
        const e = A.getInfo();
        const t = `unsandboxed.${i}.${e.id}`;
        r.setServiceSync(t, A);
        r.callSync("extensions", "registerExtensionServiceSync", t);
        this._loadedExtensions.set(e.id, t);
        o.push(e.id);
        this.runtime.compilerRegisterExtension(e.id, A);
      }
      this._finishedLoadingExtensionScript();
      return o;
    }
    let c;
    if (i === "worker") {
      c = require("./440.js");
    } else {
      if (i !== "iframe") {
        throw new Error(`Invalid sandbox mode: ${i}`);
      }
      c = (await require.e(1).then(require.t.bind(null, 560, 7))).default;
    }
    return new Promise((A, e) => {
      this.pendingExtensions.push({
        extensionURL: o,
        resolve: A,
        reject: e,
      });
      r.addWorker(new c());
    }).catch((A) => this._failedLoadingExtensionScript(A));
  }
  allAsyncExtensionsLoaded() {
    if (this.loadingAsyncExtensions !== 0) {
      return new Promise((A, e) => {
        this.asyncExtensionsLoadedCallbacks.push({
          resolve: A,
          reject: e,
        });
      });
    }
  }
  refreshDynamicCategorys(A) {
    const e = (A) =>
      r
        .call(A, "getInfo")
        .then((e) => {
          if ((e = this._prepareExtensionInfo(A, e)).isDynamic) {
            r.call("runtime", "_refreshExtensionPrimitives", e);
          }
        })
        .catch((A) => {
          o.error(`Failed to refresh built-in extension primitives: ${A}`);
        });
    if (!this._loadedExtensions) {
      return Promise.reject("_loadedExtensions is not readable yet");
    }
    if (!A) {
      const A = Array.from(this._loadedExtensions.values()).map(e);
      return Promise.all(A);
    }
    if (this._loadedExtensions.has(A)) {
      return e(this._loadedExtensions.get(A));
    } else {
      return Promise.reject(new Error(`Unknown extension: ${A}`));
    }
  }
  refreshBlocks(A) {
    const e = (A) =>
      r
        .call(A, "getInfo")
        .then((e) => {
          e = this._prepareExtensionInfo(A, e);
          r.call("runtime", "_refreshExtensionPrimitives", e);
        })
        .catch((A) => {
          o.error(`Failed to refresh built-in extension primitives: ${A}`);
        });
    if (!A) {
      const A = Array.from(this._loadedExtensions.values()).map(e);
      return Promise.all(A);
    }
    if (this._loadedExtensions.has(A)) {
      return e(this._loadedExtensions.get(A));
    } else {
      return Promise.reject(new Error(`Unknown extension: ${A}`));
    }
  }
  prepareSwap(A) {
    const e = this._loadedExtensions.get(A);
    const t = r._getServiceProvider(e);
    const n = t.provider;
    if (t.isRemote || typeof n.dispose == "function") {
      r.call(e, "dispose");
    }
    delete r.services[e];
    delete this.runtime[`ext_${A}`];
    this._loadedExtensions.delete(A);
    const i = +e.split(".")[1];
    delete this.workerURLs[i];
  }
  removeExtension(A) {
    const e = this._loadedExtensions.get(A);
    const t = r._getServiceProvider(e);
    const n = t.provider;
    if (t.isRemote || typeof n.dispose == "function") {
      r.call(e, "dispose");
    }
    delete r.services[e];
    delete this.runtime[`ext_${A}`];
    this._loadedExtensions.delete(A);
    const i = +e.split(".")[1];
    delete this.workerURLs[i];
    r.call("runtime", "_removeExtensionPrimitive", A);
    this.refreshBlocks();
  }
  getExtensionIdFromOpcode(A) {
    if (typeof A != "string") {
      console.error("invalid opcode " + A);
      return "";
    }
    const e = A.indexOf("_");
    const t = A.substring(0, e).replace(/[^\w-]/g, "-");
    if (h.indexOf(t) === -1 && t !== "") {
      return t;
    } else {
      return undefined;
    }
  }
  findUsedExtensions() {
    const A = [];
    for (const e of this.runtime.targets) {
      for (const t in e.blocks._blocks) {
        const n = e.blocks.getBlock(t);
        const i = this.getExtensionIdFromOpcode(n.opcode);
        A.push(i);
      }
    }
    return A;
  }
  removeUnusedExtensions() {
    const A = [...this._loadedExtensions.keys()];
    const e = this.findUsedExtensions();
    const t = A.filter((A) => !e.includes(A));
    for (const A of t) {
      this.removeExtension(A);
    }
  }
  allocateWorker() {
    const A = this.nextExtensionWorker++;
    const e = this.pendingExtensions.shift();
    this.pendingWorkers[A] = e;
    this.workerURLs[A] = e.extensionURL;
    return [A, e.extensionURL];
  }
  registerExtensionServiceSync(A) {
    const e = r.callSync(A, "getInfo");
    this._registerExtensionInfo(A, e);
  }
  registerExtensionService(A) {
    r.call(A, "getInfo").then((e) => {
      this._loadedExtensions.set(e.id, A);
      this._registerExtensionInfo(A, e);
      this._finishedLoadingExtensionScript();
    });
  }
  _finishedLoadingExtensionScript() {
    this.loadingAsyncExtensions--;
    if (this.loadingAsyncExtensions === 0) {
      this.asyncExtensionsLoadedCallbacks.forEach((A) => A.resolve());
      this.asyncExtensionsLoadedCallbacks = [];
    }
  }
  _failedLoadingExtensionScript(A) {
    this.loadingAsyncExtensions--;
    this.asyncExtensionsLoadedCallbacks.forEach((e) => e.reject(A));
    this.asyncExtensionsLoadedCallbacks = [];
    throw A;
  }
  onWorkerInit(A, e) {
    const t = this.pendingWorkers[A];
    delete this.pendingWorkers[A];
    if (e) {
      t.reject(e);
    } else {
      t.resolve();
    }
  }
  _registerInternalExtension(A) {
    const e = A.getInfo();
    const t = this.nextExtensionWorker++;
    const n = `extension_${t}_${e.id}`;
    r.setServiceSync(n, A);
    r.callSync("extensions", "registerExtensionServiceSync", n);
    return n;
  }
  _registerExtensionInfo(A, e) {
    e = this._prepareExtensionInfo(A, e);
    r.call("runtime", "_registerExtensionPrimitives", e).catch((e) => {
      o.error(
        `Failed to register primitives for extension on service ${A}:`,
        e,
      );
    });
  }
  _prepareExtensionInfo(A, e) {
    e = Object.assign({}, e);
    if (!/^[a-z0-9]+$/i.test(e.id)) {
      throw new Error("Invalid extension id");
    }
    e.name = e.name || e.id;
    e.blocks = e.blocks || [];
    e.targetTypes = e.targetTypes || [];
    e.menus = e.menus || {};
    e.menus = this._prepareMenuInfo(A, e.menus);
    e.blocks = e.blocks.reduce((t, n) => {
      try {
        let i;
        switch (n) {
          case "---":
            i = "---";
            break;
          default:
            i = this._prepareBlockInfo(A, n, e.menus);
        }
        t.push(i);
      } catch (A) {
        o.error(
          `Error processing block: ${A.message}, Block:
${JSON.stringify(n)}`,
          A,
        );
      }
      return t;
    }, []);
    return e;
  }
  _prepareMenuInfo(A, e) {
    const t = Object.getOwnPropertyNames(e);
    for (let n = 0; n < t.length; n++) {
      const i = t[n];
      let o = e[i];
      if (!o.items && typeof o.variableType != "string") {
        o = {
          items: o,
        };
        e[i] = o;
      }
      if (typeof o.items == "string") {
        const e = o.items;
        const t = r.services[A];
        o.items = this._getExtensionMenuItems.bind(this, t, e);
      }
    }
    return e;
  }
  _getExtensionMenuItems(A, e) {
    const t =
      this.runtime.getEditingTarget() || this.runtime.getTargetForStage();
    const n = t ? t.id : null;
    const i = this.runtime.makeMessageContextForTarget(t);
    const r = A[e].call(A, n).map((A) => {
      switch (typeof (A = s(A, i))) {
        case "object":
          if (Array.isArray(A)) {
            return A.slice(0, 2);
          } else {
            return [s(A.text, i), A.value];
          }
        case "string":
          return [A, A];
        default:
          return A;
      }
    });
    if (!r || r.length < 1) {
      throw new Error(`Extension menu returned no items: ${e}`);
    }
    return r;
  }
  _normalize(A, e) {
    switch (e) {
      case "string":
        return c.toString(A);
      case "bigint":
      case "number":
        return c.toNumber(A);
      case "boolean":
        return c.toBoolean(A);
      case "function":
        return new Function(A);
      default:
        return c.toString(A);
    }
  }
  _prepareBlockInfo(A, e, t) {
    if (e.blockType === a.XML) {
      (e = Object.assign({}, e)).xml = String(e.xml) || "";
      return e;
    }
    (e = Object.assign(
      {},
      {
        blockType: a.COMMAND,
        terminal: false,
        blockAllThreads: false,
        arguments: {},
      },
      e,
    )).text = e.text || e.opcode;
    switch (e.blockType) {
      case a.EVENT:
        if (e.func) {
          o.warn(`Ignoring function "${e.func}" for event block ${e.opcode}`);
        }
        break;
      case a.BUTTON:
        if (!e.opcode && !e.func) {
          throw new Error(`Missing opcode or func for button: ${e.text}`);
        }
        if (e.func && !e.opcode) {
          e.opcode = e.func;
        }
        const n = e.opcode;
        const i = function () {
          for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) {
            t[i] = arguments[i];
          }
          return r.call(A, n, ...t);
        };
        e.func = i;
        break;
      case a.LABEL:
        break;
      default: {
        if (!e.opcode) {
          throw new Error("Missing opcode for block");
        }
        const n = e.func || e.opcode;
        const i = e.isDynamic
          ? (A) => A && A.mutation && A.mutation.blockInfo
          : () => e;
        const s = (() => {
          if (r._isRemoteService(A)) {
            return (e, t, i) =>
              r
                .call(A, n, e, t, i)
                .then((A) =>
                  typeof A == "number" ||
                  typeof A == "string" ||
                  typeof A == "boolean"
                    ? A
                    : `${A}`,
                )
                .catch((A) => {
                  console.error("Custom extension block error", A);
                  return `${A}`;
                });
          }
          const e = r.services[A];
          if (e) {
            if (!e[n]) {
              o.warn(`Could not find extension block function called ${n}`);
            }
            return (A, t, i) => e[n](A, t, i);
          } else {
            return () => {};
          }
        })();
        e.func = (A, e, n) => {
          var r;
          var o;
          const a = {
            angle: "number",
            Boolean: "boolean",
            color: "string",
            number: "number",
            string: "string",
            matrix: "string",
            note: "number",
            image: "string",
            polygon: "object",
            list: "exception",
            broadcast: "exception",
          };
          const B = i(A);
          for (const e in B.arguments) {
            const n = a[B.arguments[e].type];
            if (B.arguments[e].exemptFromNormalization !== true) {
              if (
                n !== "exception" &&
                n &&
                typeof t[B.arguments[e].menu]?.variableType != "string" &&
                typeof A[e] !== n
              ) {
                A[e] = this._normalize(A[e], n);
              }
            }
          }
          const g = s(A, e, B);
          if (
            (r = g == null ? undefined : g.value) !== null &&
            r !== undefined &&
            r
          ) {
            if (g != null && (o = g.constructor) !== null && o !== undefined) {
              o.name;
            }
          }
          return g;
        };
        break;
      }
    }
    return e;
  }
  extensionUrlFromId(A) {
    for (const t of this._loadedExtensions.entries()) {
      var e = n(t, 2);
      const i = e[0];
      const r = e[1];
      if (i !== A) {
        continue;
      }
      const o = +r.split(".")[1];
      return this.workerURLs[o];
    }
  }
  getExtensionURLs() {
    const A = {};
    for (const t of this._loadedExtensions.entries()) {
      var e = n(t, 2);
      const i = e[0];
      const r = +e[1].split(".")[1];
      const o = this.workerURLs[r];
      if (typeof o == "string") {
        A[i] = o;
      }
    }
    return A;
  }
  isExtensionURLLoaded(A) {
    return this.workerURLs.includes(A);
  }
};
