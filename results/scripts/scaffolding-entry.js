/**
 * @file scaffolding-entry.js
 * @tier engine
 * @origin webpack module index.js (webcrack-extracted)
 *
 * Scaffolding entry point. Re-exports VM, Renderer, AudioEngine, JSZip and Storage. This is what index.html boots.
 */

var n = {};
export let VM = r.a;
export let Renderer = s.a;
export let AudioEngine = Q.a;
export let JSZip = h.a;
import * as i from "./93.js";
var r = i;
import * as o from "./94.js";
var s = o;
import * as a from "./146.js";
var B = a;
class c extends B {
  constructor() {
    super();
    this._totalAssets = 0;
    this._loadedAssets = 0;
  }
  _updateProgress() {
    if (this.onprogress) {
      this.onprogress(this._totalAssets, this._loadedAssets);
    }
  }
  load(A, e, t) {
    if (
      A === this.AssetType.ImageBitmap ||
      A === this.AssetType.ImageVector ||
      A === this.AssetType.Sound ||
      A === this.AssetType.Font
    ) {
      this._totalAssets++;
      this._updateProgress();
      return super.load(A, e, t).then((A) => {
        this._loadedAssets++;
        this._updateProgress();
        return A;
      });
    } else {
      return super.load(A, e, t);
    }
  }
}
export var Storage = c;
import * as E from "./95.js";
var Q = E;
import * as u from "./39.js";
import * as l from "./33.js";
var h = l;
function w(A, e) {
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
          return C(A, e);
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
          return C(A, e);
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
function C(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
const I = [];
const M = (A) => {
  let e;
  var t;
  if (I.length === 0) {
    t = {
      audio: false,
      video: A,
    };
    e = navigator.mediaDevices
      ? navigator.mediaDevices.getUserMedia(t)
      : Promise.reject(
          new Error(
            "video is not supported in this context (insecure domain?)",
          ),
        );
    I.push(e);
  } else if (I.length > 0) {
    e = I[0];
    I.push(true);
  }
  return e;
};
class d {
  constructor() {
    this.mirror = true;
    this._frameCacheTimeout = 16;
    this._video = null;
    this._track = null;
    this._workspace = [];
  }
  static get FORMAT_IMAGE_DATA() {
    return "image-data";
  }
  static get FORMAT_CANVAS() {
    return "canvas";
  }
  static get DIMENSIONS() {
    return [480, 360];
  }
  static get ORDER() {
    return 1;
  }
  get video() {
    return this._video;
  }
  enableVideo() {
    this.enabled = true;
    return this._setupVideo();
  }
  disableVideo() {
    this.enabled = false;
    if (this._singleSetup) {
      this._singleSetup
        .then(this._teardown.bind(this))
        .catch((A) => this.onError(A));
    }
  }
  _teardown() {
    if (this.enabled === false) {
      I.pop();
      const A = !(I.length > 0);
      this._singleSetup = null;
      this._video = null;
      if (this._track && A) {
        this._track.stop();
      }
      this._track = null;
    }
  }
  getFrame(A) {
    let e = A.dimensions;
    let t = e === undefined ? d.DIMENSIONS : e;
    let n = A.mirror;
    let i = n === undefined ? this.mirror : n;
    let r = A.format;
    let o = r === undefined ? d.FORMAT_IMAGE_DATA : r;
    let s = A.cacheTimeout;
    let a = s === undefined ? this._frameCacheTimeout : s;
    if (!this.videoReady) {
      return null;
    }
    const B = w(t, 2);
    const c = B[0];
    const g = B[1];
    const E = this._getWorkspace({
      dimensions: t,
      mirror: Boolean(i),
    });
    const Q = this._video;
    const u = Q.videoWidth;
    const l = Q.videoHeight;
    const h = E.canvas;
    const C = E.context;
    const I = E.lastUpdate;
    const M = E.cacheData;
    const p = Date.now();
    if (I + a < p) {
      if (i) {
        C.scale(-1, 1);
        C.translate(c * -1, 0);
      }
      C.drawImage(this._video, 0, 0, u, l, 0, 0, c, g);
      C.setTransform(1, 0, 0, 1, 0, 0);
      E.lastUpdate = p;
    }
    M[o] ||= {
      lastUpdate: 0,
    };
    const m = M[o];
    if (m.lastUpdate + a < p) {
      if (o === d.FORMAT_IMAGE_DATA) {
        m.lastData = C.getImageData(0, 0, c, g);
      } else if (o === d.FORMAT_CANVAS) {
        m.lastUpdate = Infinity;
        m.lastData = h;
      } else {
        console.error(`video io error - unimplemented format ${o}`);
        m.lastUpdate = Infinity;
        m.lastData = null;
      }
      m.lastUpdate = Math.max(E.lastUpdate, m.lastUpdate);
    }
    return m.lastData;
  }
  onError(A) {
    console.error("Unhandled video io device error", A);
  }
  _setupVideo() {
    this._singleSetup ||= M({
      width: {
        min: 480,
        ideal: 640,
      },
      height: {
        min: 360,
        ideal: 480,
      },
    })
      .then((A) => {
        this._video = document.createElement("video");
        try {
          this._video.srcObject = A;
        } catch (e) {
          this._video.src = window.URL.createObjectURL(A);
        }
        this._video.play();
        this._track = A.getTracks()[0];
        return this;
      })
      .catch((A) => {
        this._singleSetup = null;
        this.onError(A);
      });
    return this._singleSetup;
  }
  get videoReady() {
    if (!this.enabled) {
      return false;
    }
    if (!this._video) {
      return false;
    }
    if (!this._track) {
      return false;
    }
    const A = this._video;
    const e = A.videoWidth;
    const t = A.videoHeight;
    return typeof e == "number" && typeof t == "number" && e !== 0 && t !== 0;
  }
  _getWorkspace(A) {
    let e = A.dimensions;
    let t = A.mirror;
    let n = this._workspace.find(
      (A) => A.dimensions.join("-") === e.join("-") && A.mirror === t,
    );
    if (!n) {
      n = {
        dimensions: e,
        mirror: t,
        canvas: document.createElement("canvas"),
        lastUpdate: 0,
        cacheData: {},
      };
      n.canvas.width = e[0];
      n.canvas.height = e[1];
      n.context = n.canvas.getContext("2d");
      this._workspace.push(n);
    }
    return n;
  }
}
var p = d;
export var Cloud = {
  CloudManager: class {
    constructor(A) {
      this.parent = A;
      this.providers = [];
      this.overrides = new Map();
    }
    hasCloudData() {
      return this.parent.vm.runtime.hasCloudData();
    }
    projectReady() {
      if (this.hasCloudData()) {
        for (const A of this.providers) {
          A.enable();
        }
      }
    }
    setVariable(A, e, t) {
      if (!this.overrides.has(e) || this.overrides.get(e) === A) {
        this.parent.vm.postIOData("cloud", {
          varUpdate: {
            name: e,
            value: t,
          },
        });
      }
    }
    getUsername() {
      return this.parent._username;
    }
    addProvider(A) {
      A.manager = this;
      if (this.hasCloudData()) {
        A.enable();
      }
      this.providers.push(A);
    }
    requestCloseConnection() {}
    createVariable(A, e) {}
    renameVariable(A, e) {}
    deleteVariable(A) {}
    addProviderOverride(A, e) {
      if (e && !this.providers.includes(e)) {
        throw new Error("Manager is not aware of this provider");
      }
      this.overrides.set(A, e);
    }
    updateVariable(A, e) {
      if (this.overrides.has(A)) {
        const t = this.overrides.get(A);
        if (t) {
          t.handleUpdateVariable(A, e);
        }
      } else {
        for (const t of this.providers) {
          t.handleUpdateVariable(A, e);
        }
      }
    }
  },
  WebSocketProvider: class {
    constructor(A, e) {
      this.cloudHosts = Array.isArray(A) ? A : [A];
      this.projectId = e;
      this.attemptedConnections = 0;
      this.bufferedMessages = [];
      this.scheduledBufferedSend = null;
      this.reconnectTimeout = null;
      this.openConnection = this.openConnection.bind(this);
      this._scheduledSendBufferedMessages =
        this._scheduledSendBufferedMessages.bind(this);
    }
    enable() {
      this.openConnection();
    }
    setProjectId(A) {
      this.projectId = A;
      this.closeAndReconnect();
    }
    openConnection() {
      this.currentCloudHost =
        this.cloudHosts[this.attemptedConnections % this.cloudHosts.length];
      this.attemptedConnections++;
      console.log(
        `Connecting to ${this.currentCloudHost} with ID ${this.projectId}, username ${this.manager.getUsername()}`,
      );
      try {
        this.ws = new WebSocket(this.currentCloudHost);
      } catch (A) {
        console.error(A);
        throw new Error(`Cloud host ${this.currentCloudHost} is invalid: ${A}`);
      }
      this.ws.onerror = this.onerror.bind(this);
      this.ws.onmessage = this.onmessage.bind(this);
      this.ws.onopen = this.onopen.bind(this);
      this.ws.onclose = this.onclose.bind(this);
    }
    onerror(A) {
      console.error("WebSocket error", A);
    }
    onmessage(A) {
      for (const e of A.data.split("\n")) {
        if (e) {
          const A = JSON.parse(e);
          if (A.method === "set") {
            this.manager.setVariable(this, A.name, A.value);
          }
        }
      }
    }
    onopen() {
      this.attemptedConnections = 0;
      this.writeToServer({
        method: "handshake",
      });
      this.sendBufferedMessages();
      console.log("WebSocket connected");
    }
    onclose(A) {
      if (A && A.code === 4002) {
        console.log("Username is invalid; not reconnecting.");
        return;
      }
      if (A && A.code === 4003) {
        console.log("Cloud variable server is full; not reconnecting.");
        return;
      }
      if (A && A.code === 4004) {
        console.log("Project is blocked; not reconnecting.");
        return;
      }
      const e =
        Math.random() *
        (Math.pow(2, Math.min(this.attemptedConnections + 1, 5)) - 1) *
        1000;
      console.log(`Connection lost; reconnecting in ${Math.round(e)}ms`);
      this.reconnectTimeout = setTimeout(this.openConnection, e);
    }
    closeAndReconnect() {
      console.log("Closing connection and reconnecting.");
      if (this.ws) {
        this.ws.onclose = null;
        this.ws.onerror = null;
        this.ws.close();
      }
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = setTimeout(this.openConnection, 1000 / 30);
    }
    canWriteToServer() {
      return this.ws && this.ws.readyState === WebSocket.OPEN;
    }
    scheduleBufferedSend() {
      if (!this.scheduledBufferedSend) {
        this.scheduledBufferedSend = true;
        Promise.resolve().then(this._scheduledSendBufferedMessages);
      }
    }
    _scheduledSendBufferedMessages() {
      this.scheduledBufferedSend = false;
      if (this.canWriteToServer()) {
        this.sendBufferedMessages();
      }
    }
    sendBufferedMessages() {
      for (const A of this.bufferedMessages) {
        this.writeToServer(A);
      }
      this.bufferedMessages.length = 0;
    }
    bufferedWriteToServer(A) {
      this.bufferedMessages.push(A);
      this.scheduleBufferedSend();
    }
    writeToServer(A) {
      A.project_id = this.projectId;
      A.user = this.manager.getUsername();
      this.ws.send(JSON.stringify(A));
    }
    handleUpdateVariable(A, e) {
      for (const t of this.bufferedMessages) {
        if (t.name === A) {
          t.value = e;
          return;
        }
      }
      this.bufferedWriteToServer({
        method: "set",
        name: A,
        value: e,
      });
    }
  },
  LocalStorageProvider: class {
    constructor(A = "p4:cloudvariables") {
      this.key = A;
      this.variables = {};
      this.handleStorageEvent = this.handleStorageEvent.bind(this);
    }
    readFromLocalStorage() {
      let A;
      try {
        A = JSON.parse(localStorage.getItem(this.key));
        if (!A || typeof A != "object") {
          return;
        }
      } catch (A) {
        return;
      }
      this.variables = A;
      for (const A of Object.keys(this.variables)) {
        this.manager.setVariable(this, A, this.variables[A]);
      }
    }
    storeToLocalStorage() {
      try {
        localStorage.setItem(this.key, JSON.stringify(this.variables));
      } catch (A) {}
    }
    handleStorageEvent(A) {
      if (A.key === this.key && A.storageArea === localStorage) {
        this.readFromLocalStorage();
      }
    }
    enable() {
      this.readFromLocalStorage();
      window.addEventListener("storage", this.handleStorageEvent);
    }
    handleUpdateVariable(A, e) {
      this.variables[A] = e;
      this.storeToLocalStorage();
    }
  },
};
import * as f from "./147.js";
var F = f;
import * as D from "./96.js";
var Y = {
  insert: (A) => {
    var e = document.head || document.body || document.documentElement;
    e.insertBefore(A, e.firstChild);
  },
  singleton: false,
};
F(D.a, Y);
var N = D.a.locals || {};
const y = (A) =>
  new Promise((e, t) => {
    const n = new FileReader();
    n.onload = () => e(n.result);
    n.onerror = () => t(new Error(`Cannot read as text: ${n.error}`));
    n.readAsText(A);
  });
var U = class {
  constructor(A, e) {
    this.el = A;
    this.callback = e;
    this.el.addEventListener("dragover", this.ondragover.bind(this));
    this.el.addEventListener("dragleave", this.ondragleave.bind(this));
    this.el.addEventListener("drop", this.ondrop.bind(this));
  }
  ondragover(A) {
    if (A.dataTransfer.types.includes("Files")) {
      A.preventDefault();
      A.dataTransfer.dropEffect = "copy";
      this.el.classList.add(N.dropping);
    }
  }
  ondragleave(A) {
    A.preventDefault();
    this.el.classList.remove(N.dropping);
  }
  ondrop(A) {
    A.preventDefault();
    this.el.classList.remove(N.dropping);
    if (
      A.dataTransfer.types.includes("Files") &&
      A.dataTransfer.files.length > 0
    ) {
      Promise.all(Array.from(A.dataTransfer.files).map(y)).then((A) => {
        this.callback(A);
      });
    }
  }
};
var T = class {
  constructor(A, e) {
    this.parent = A;
    this.text = e;
    this.root = document.createElement("div");
    this.root.className = N.questionRoot;
    this.inner = document.createElement("div");
    this.inner.className = N.questionInner;
    if (e) {
      this.textElement = document.createElement("div");
      this.textElement.textContent = e;
      this.textElement.className = N.questionText;
    }
    this.inputContainer = document.createElement("div");
    this.inputContainer.className = N.questionInputOuter;
    this.input = document.createElement("input");
    this.input.className = N.questionInput;
    this.input.addEventListener("keypress", this.onkeypress.bind(this));
    this.dropper = new U(this.input, this.dropperCallback.bind(this));
    this.submitButton = document.createElement("button");
    this.submitButton.className = N.questionSubmitButton;
    this.submitButton.addEventListener(
      "click",
      this.onsubmitpressclick.bind(this),
    );
    this.inputContainer.appendChild(this.input);
    this.inputContainer.appendChild(this.submitButton);
    if (this.textElement) {
      this.inner.appendChild(this.textElement);
    }
    this.inner.appendChild(this.inputContainer);
    this.root.appendChild(this.inner);
    this.parent._addLayer(this.root);
    this.input.focus();
    this.answerCallback = new Promise((A) => {
      this.callback = A;
    });
  }
  answer() {
    return this.answerCallback;
  }
  submit() {
    this.callback(this.input.value);
    this.destroy();
  }
  onkeypress(A) {
    if (A.key === "Enter") {
      this.submit();
    }
  }
  dropperCallback(A) {
    const e = A.join("").replace(/\r?\n/g, " ");
    this.input.value = e;
  }
  onsubmitpressclick() {
    this.submit();
  }
  destroy() {
    this.root.remove();
    this.parent.question = null;
  }
};
var x = class {
  constructor(A) {
    this.parent = A;
    this.root = document.createElement("div");
    this.root.className = N.contextMenu;
    this._onmousedown = this._onmousedown.bind(this);
    this._onresize = this._onresize.bind(this);
    this._onblur = this._onblur.bind(this);
  }
  _onmousedown(A) {
    if (!this.root.contains(A.target)) {
      this.destroy();
    }
  }
  _onresize() {
    this.destroy();
  }
  _onblur() {
    this.destroy();
  }
  add(A) {
    const e = document.createElement("button");
    e.className = N.contextMenuItem;
    e.textContent = A.text;
    e.addEventListener("click", () => {
      this.destroy();
      A.callback();
    });
    e.addEventListener("contextmenu", (A) => {
      A.preventDefault();
    });
    this.root.appendChild(e);
  }
  show(A) {
    document.addEventListener("mousedown", this._onmousedown);
    window.addEventListener("resize", this._onresize);
    window.addEventListener("blur", this._onblur);
    this.parent._addLayer(this.root);
    const e = this.parent.layersRect;
    const t = this.root.getBoundingClientRect();
    let n = A.clientX - e.left;
    let i = A.clientY - e.top;
    if (n + t.width > e.width) {
      n -= t.width;
    }
    if (i + t.height > e.height) {
      i -= t.height;
    }
    this.root.style.transform = `translate(${n}px, ${i}px)`;
    getComputedStyle(this.root).opacity;
    this.root.style.opacity = "1";
  }
  destroy() {
    document.removeEventListener("mousedown", this._onmousedown);
    window.removeEventListener("resize", this._onresize);
    window.removeEventListener("blur", this._onblur);
    this.root.style.opacity = "0";
    this.root.style.pointerEvents = "none";
    setTimeout(() => {
      this.root.remove();
    }, 200);
  }
};
var R = (A, e) => {
  if (typeof ExternalDownloadHelper != "undefined") {
    ExternalDownloadHelper.download(A, e);
    return;
  }
  const t = document.createElement("a");
  document.body.appendChild(t);
  if (navigator.msSaveOrOpenBlob) {
    navigator.msSaveOrOpenBlob(e, A);
  } else if ("download" in HTMLAnchorElement.prototype) {
    const n = window.URL.createObjectURL(e);
    t.href = n;
    t.download = A;
    t.type = e.type;
    t.click();
    window.setTimeout(() => {
      document.body.removeChild(t);
      window.URL.revokeObjectURL(n);
    }, 1000);
  } else {
    let A = window.open("", "_blank");
    const t = new FileReader();
    t.onloadend = function () {
      A.location.href = t.result;
      A = null;
    };
    t.readAsDataURL(e);
  }
};
class G {
  constructor(A, e) {
    this.parent = A;
    this.id = e.get("id");
    this.spriteName = e.get("spriteName");
    this.targetId = e.get("targetId");
    this.opcode = e.get("opcode");
    this.params = e.get("params");
    this.root = document.createElement("div");
    this.root.className = N.monitorRoot;
    this.root.dataset.id = this.id;
    this.root.dataset.opcode = this.opcode;
    this.parent._monitorOverlay.appendChild(this.root);
  }
  getLabel() {
    let A;
    if (this.opcode === "data_variable") {
      A = this.params.VARIABLE;
    } else if (this.opcode === "data_listcontents") {
      A = this.params.LIST;
    } else if (this.opcode === "motion_xposition") {
      A = this.parent.getMessage("var-x");
    } else if (this.opcode === "motion_yposition") {
      A = this.parent.getMessage("var-y");
    } else if (this.opcode === "motion_direction") {
      A = this.parent.getMessage("var-direction");
    } else if (this.opcode === "sensing_username") {
      A = this.parent.getMessage("var-username");
    } else if (this.opcode === "looks_costumenumbername") {
      A =
        this.params.NUMBER_NAME === "number"
          ? this.parent.getMessage("var-costume-number")
          : this.parent.getMessage("var-costume-name");
    } else if (this.opcode === "looks_backdropnumbername") {
      A =
        this.params.NUMBER_NAME === "number"
          ? this.parent.getMessage("var-backdrop-number")
          : this.parent.getMessage("var-backdrop-name");
    } else if (this.opcode === "looks_size") {
      A = this.parent.getMessage("var-size");
    } else if (this.opcode === "looks_stretchGetX") {
      A = this.parent.getMessage("var-stretch-x");
    } else if (this.opcode === "looks_stretchGetY") {
      A = this.parent.getMessage("var-stretch-y");
    } else if (this.opcode === "looks_sayWidth") {
      A = this.parent.getMessage("var-say-width");
    } else if (this.opcode === "looks_sayHeight") {
      A = this.parent.getMessage("var-say-height");
    } else if (this.opcode === "looks_getEffectValue") {
      const e = this.params.EFFECT.toLowerCase();
      A =
        this.parent.getMessage(`var-${e}-effect`) ||
        this.parent.getMessage("var-effect");
    } else if (this.opcode === "looks_tintColor") {
      A = this.parent.getMessage("var-tint-color");
    } else if (this.opcode === "looks_getSpriteVisible") {
      A = this.parent.getMessage("var-visible");
    } else if (this.opcode === "looks_layersGetLayer") {
      A = this.parent.getMessage("var-layer");
    } else if (this.opcode === "looks_size") {
      A = this.parent.getMessage("var-size");
    } else if (this.opcode === "sound_getEffectValue") {
      const e = this.params.EFFECT.toLowerCase();
      A =
        this.parent.getMessage(`var-${e}-sound-effect`) ||
        this.parent.getMessage("var-sound-effect");
    } else if (this.opcode === "control_get_counter") {
      A = this.parent.getMessage("var-get_counter");
    } else if (this.opcode === "sensing_answer") {
      A = this.parent.getMessage("var-answer");
    } else if (this.opcode === "sensing_mousedown") {
      A = this.parent.getMessage("var-mousedown");
    } else if (this.opcode === "sensing_mouseclicked") {
      A = this.parent.getMessage("var-mouseclicked");
    } else if (this.opcode === "sensing_mousex") {
      A = this.parent.getMessage("var-mousex");
    } else if (this.opcode === "sensing_mousey") {
      A = this.parent.getMessage("var-mousey");
    } else if (this.opcode === "sensing_loudness") {
      A = this.parent.getMessage("var-loudness");
    } else if (this.opcode === "sensing_timer") {
      A = this.parent.getMessage("var-timer");
    } else if (this.opcode === "sensing_dayssince2000") {
      A = this.parent.getMessage("var-dayssince2000");
    } else if (this.opcode === "sensing_getclipboard") {
      A = this.parent.getMessage("var-getclipboard");
    } else if (this.opcode === "sensing_getdragmode") {
      A = this.parent.getMessage("var-getdragmode");
    } else if (this.opcode === "sensing_loud") {
      A = this.parent.getMessage("var-loud");
    } else if (this.opcode === "sensing_loggedin") {
      A = this.parent.getMessage("var-loggedin");
    } else if (this.opcode === "sound_volume") {
      A = this.parent.getMessage("var-volume");
    } else if (this.opcode === "sensing_current") {
      const e = this.params.CURRENTMENU.toLowerCase();
      if (e === "year") {
        A = this.parent.getMessage("var-year");
      } else if (e === "month") {
        A = this.parent.getMessage("var-month");
      } else if (e === "date") {
        A = this.parent.getMessage("var-date");
      } else if (e === "dayofweek") {
        A = this.parent.getMessage("var-day-of-week");
      } else if (e === "hour") {
        A = this.parent.getMessage("var-hour");
      } else if (e === "minute") {
        A = this.parent.getMessage("var-minute");
      } else if (e === "second") {
        A = this.parent.getMessage("var-second");
      }
    } else {
      const e = this.parent.vm.runtime.getLabelForOpcode(this.opcode);
      A = e ? e.label : this.opcode;
    }
    if (this.spriteName) {
      return `${this.spriteName}: ${A}`;
    } else {
      return A;
    }
  }
  getTarget() {
    if (this.targetId) {
      return this.parent.vm.runtime.getTargetById(this.targetId);
    } else {
      return this.parent.vm.runtime.getTargetForStage();
    }
  }
  getVmVariable() {
    return this.getTarget().variables[this.id];
  }
  update(A) {
    this.x = A.get("x");
    this.y = A.get("y");
    this.visible = A.get("visible");
    this.root.style.transform = `translate(${Math.round(this.x)}px, ${Math.round(this.y)}px)`;
    this.root.style.display = this.visible ? "" : "none";
  }
}
class b extends G {
  constructor(A, e) {
    super(A, e);
    this.mode = e.get("mode");
    if (this.mode === "large") {
      this.valueElement = document.createElement("div");
      this.valueElement.className =
        N.monitorLargeValue + " " + N.monitorValueColor;
      this.root.appendChild(this.valueElement);
    } else {
      this.inner = document.createElement("div");
      this.inner.className = N.monitorInner;
      this.valueRow = document.createElement("div");
      this.valueRow.className = N.monitorRow;
      this.label = document.createElement("div");
      this.label.className = N.monitorLabel;
      this.label.textContent = this.getLabel();
      this.valueElement = document.createElement("div");
      this.valueElement.className = N.monitorValue + " " + N.monitorValueColor;
      this.valueRow.appendChild(this.label);
      this.valueRow.appendChild(this.valueElement);
      this.inner.appendChild(this.valueRow);
      if (this.mode === "slider") {
        this.sliderRow = document.createElement("div");
        this.sliderRow.className = N.monitorRow;
        this.slider = document.createElement("input");
        this.slider.className = N.monitorSlider;
        this.slider.type = "range";
        this.slider.min = e.get("sliderMin");
        this.slider.max = e.get("sliderMax");
        this.slider.step = e.get("isDiscrete") ? 1 : 0.01;
        this.slider.addEventListener("input", this.onsliderchange.bind(this));
        this.sliderRow.appendChild(this.slider);
        this.inner.appendChild(this.sliderRow);
      }
      this.root.appendChild(this.inner);
    }
    this.parent._monitorOverlay.appendChild(this.root);
    this._value = "";
  }
  setVariableValue(A) {
    const e = this.getVmVariable();
    e.value = A;
    if (e.isCloud) {
      this.parent.vm.runtime.ioDevices.cloud.requestUpdateVariable(
        e.name,
        e.value,
      );
    }
    this._value = A;
    this.valueElement.textContent = A;
  }
  onsliderchange(A) {
    this.setVariableValue(+A.target.value);
  }
  update(A) {
    super.update(A);
    if (!this.visible) {
      return;
    }
    let e = A.get("value");
    if (typeof e == "number") {
      e = Number(e.toFixed(6));
    }
    if (this._value !== e) {
      this._value = e;
      this.valueElement.textContent = e;
      if (this.slider) {
        this.slider.value = e;
      }
    }
  }
}
class S {
  constructor(A) {
    this.monitor = A;
    this.index = -1;
    this.value = "";
    this.locked = false;
    this.root = document.createElement("label");
    this.root.className = N.monitorRowRoot;
    this.indexEl = document.createElement("div");
    this.indexEl.className = N.monitorRowIndex;
    this.valueOuter = document.createElement("div");
    this.valueOuter.className = N.monitorRowValueOuter;
    this.editable = this.monitor.editable;
    if (this.editable) {
      this.valueInner = document.createElement("input");
      this.valueInner.tabIndex = -1;
      this.valueInner.className = N.monitorRowValueInner;
      this.valueInner.readOnly = true;
      this.valueInner.addEventListener("click", this._onclickinput.bind(this));
      this.valueInner.addEventListener("blur", this._onblurinput.bind(this));
      this.valueInner.addEventListener(
        "keypress",
        this._onkeypressinput.bind(this),
      );
      this.valueInner.addEventListener(
        "keydown",
        this._onkeypressdown.bind(this),
      );
      this.valueInner.addEventListener(
        "contextmenu",
        this._oncontextmenu.bind(this),
      );
      this.valueInner.addEventListener("input", this._oninput.bind(this));
      this.valueOuter.appendChild(this.valueInner);
      this.deleteButton = document.createElement("button");
      this.deleteButton.className = N.monitorRowDelete;
      this.deleteButton.textContent = "×";
      this.deleteButton.addEventListener(
        "mousedown",
        this._onclickdelete.bind(this),
      );
      this.valueOuter.appendChild(this.deleteButton);
    } else {
      this.valueInner = document.createElement("div");
      this.valueInner.className = N.monitorRowValueInner;
      this.valueOuter.appendChild(this.valueInner);
      this.valueInner.addEventListener(
        "contextmenu",
        this._oncontextmenuuneditable.bind(this),
      );
    }
    this.root.appendChild(this.indexEl);
    this.root.appendChild(this.valueOuter);
  }
  _onclickinput() {
    this.valueInner.focus();
    if (!this.locked) {
      this.valueInner.select();
      this.valueInner.readOnly = false;
      this.locked = true;
      this.root.classList.add(N.monitorRowValueEditing);
      this.addNewValue = false;
      this.deleteValue = false;
      this.valueWasChanged = false;
    }
  }
  _onblurinput() {
    if (this.locked) {
      this.unfocus();
      if (this.deleteValue) {
        const A = [...this.monitor.value];
        A.splice(this.index, 1);
        this.monitor.setValue(A);
        this.monitor.tryToFocusRow(Math.min(A.length - 1, this.index));
      } else if (this.valueWasChanged || this.addNewValue) {
        const A = [...this.monitor.value];
        A[this.index] = this.valueInner.value;
        if (this.addNewValue) {
          A.splice(this.index + 1, 0, "");
        }
        this.monitor.setValue(A);
        if (this.addNewValue) {
          this.monitor.tryToFocusRow(this.index + 1);
        }
      }
    }
  }
  _oninput() {
    this.valueWasChanged = true;
  }
  _onkeypressinput(A) {
    if (A.key === "Enter") {
      this.addNewValue = true;
      this.valueInner.blur();
    }
  }
  _onkeypressdown(A) {
    if (A.key === "Escape") {
      this.valueInner.blur();
    } else if (
      A.key === "ArrowUp" ||
      A.key === "ArrowDown" ||
      A.key === "Tab"
    ) {
      A.preventDefault();
      let e = this.index;
      if (A.key === "ArrowUp" || (A.key === "Tab" && A.shiftKey)) {
        e--;
        if (e < 0) {
          e = this.monitor.value.length - 1;
        }
      } else {
        e++;
        if (e >= this.monitor.value.length) {
          e = 0;
        }
      }
      this.monitor.tryToFocusRow(e);
    }
  }
  _onclickdelete(A) {
    A.preventDefault();
    this.deleteValue = true;
    this.valueInner.blur();
  }
  _oncontextmenu(A) {
    if (this.locked) {
      A.stopPropagation();
    } else {
      A.preventDefault();
    }
  }
  _oncontextmenuuneditable(A) {
    const e = getSelection();
    if (this.valueInner.contains(e.anchorNode) && !e.isCollapsed) {
      A.stopPropagation();
    }
  }
  setIndex(A) {
    if (this.index !== A) {
      this.index = A;
      this.root.dataset.index = A;
      this.root.style.transform = `translateY(${A * 24}px)`;
      this.indexEl.textContent = A + 1;
    }
  }
  setValue(A) {
    if (this.value !== A && !this.locked) {
      this.value = A;
      if (this.editable) {
        this.valueInner.value = A;
      } else {
        this.valueInner.textContent = A;
      }
    }
  }
  focus() {
    this.valueInner.click();
    if (document.activeElement !== this.valueInner) {
      setTimeout(() => this.valueInner.click());
    }
  }
  unfocus() {
    if (this.locked) {
      this.locked = false;
      this.valueInner.readOnly = true;
      this.root.classList.remove(N.monitorRowValueEditing);
    }
  }
}
class H extends G {
  constructor(A, e) {
    super(A, e);
    this.editable = A.editableLists;
    this.rows = new Map();
    this.cachedRows = [];
    this.scrollTop = 0;
    this.oldLength = -1;
    this.label = document.createElement("div");
    this.label.className = N.monitorListLabel;
    this.label.textContent = this.getLabel();
    this.footer = document.createElement("div");
    this.footer.className = N.monitorListFooter;
    this.footerText = document.createElement("div");
    this.footerText.className = N.monitorListFooterText;
    this.rowsOuter = document.createElement("div");
    this.rowsOuter.className = N.monitorRowsOuter;
    this.rowsInner = document.createElement("div");
    this.rowsInner.className = N.monitorRowsInner;
    this.rowsInner.addEventListener("scroll", this._onscroll.bind(this), {
      passive: true,
    });
    this.endPoint = document.createElement("div");
    this.endPoint.className = N.monitorRowsEndpoint;
    this.emptyLabel = document.createElement("div");
    this.emptyLabel.textContent = A.getMessage("list-empty");
    this.emptyLabel.className = N.monitorEmpty;
    if (this.editable) {
      this.addButton = document.createElement("button");
      this.addButton.className = N.monitorListAdd;
      this.addButton.textContent = "+";
      this.addButton.addEventListener(
        "click",
        this._onclickaddbutton.bind(this),
      );
      this.footer.appendChild(this.addButton);
    }
    this.rowsInner.appendChild(this.endPoint);
    this.rowsInner.appendChild(this.emptyLabel);
    this.rowsOuter.appendChild(this.rowsInner);
    this.footer.appendChild(this.footerText);
    this.root.appendChild(this.label);
    this.root.appendChild(this.rowsOuter);
    this.root.appendChild(this.footer);
    this.dropper = new U(this.rowsOuter, this.dropperCallback.bind(this));
    this.handleImport = this.handleImport.bind(this);
    this.handleExport = this.handleExport.bind(this);
    this.root.addEventListener("contextmenu", this._oncontextmenu.bind(this));
  }
  _onclickaddbutton(A) {
    this.setValue([...this.value, ""]);
    this.tryToFocusRow(this.value.length - 1);
  }
  unfocusAllRows() {
    for (const A of this.rows.values()) {
      A.unfocus();
    }
  }
  tryToFocusRow(A) {
    if (A >= 0 && A < this.value.length) {
      this.unfocusAllRows();
      let e = this.rows.get(A);
      e ||= this.createRow(A);
      e.focus();
    }
  }
  _onscroll(A) {
    this.scrollTop = A.target.scrollTop;
    this.updateValue(this.value);
  }
  _oncontextmenu(A) {
    A.preventDefault();
    const e = new x(this.parent);
    e.add({
      text: this.parent.getMessage("list-import"),
      callback: this.handleImport,
    });
    e.add({
      text: this.parent.getMessage("list-export"),
      callback: this.handleExport,
    });
    e.show(A);
  }
  handleImport() {
    const A = document.createElement("input");
    A.type = "file";
    A.accept = ".txt,.csv,.tsv";
    A.style.display = "none";
    document.body.appendChild(A);
    A.addEventListener("change", (A) => {
      const e = A.target.files;
      if (e.length === 0) {
        return;
      }
      const t = e[0];
      y(t).then((A) => this.import(A));
    });
    A.click();
  }
  import(A) {
    const e = A.split(/\r?\n/);
    this.setValue(e);
  }
  handleExport() {
    const A = this.getValue().join("\n");
    const e = new Blob([A], {
      type: "text/plain",
    });
    R(`${this.getLabel()}.txt`, e);
  }
  dropperCallback(A) {
    this.import(A.join("\n"));
  }
  getValue() {
    return this.getVmVariable().value;
  }
  setValue(A) {
    this.getVmVariable().value = A;
    this.updateValue(A);
  }
  update(A) {
    super.update(A);
    if (this.visible) {
      this.width = A.get("width") || 100;
      this.height = A.get("height") || 200;
      this.root.style.width = `${this.width}px`;
      this.root.style.height = `${this.height}px`;
      this.updateValue(A.get("value"));
    }
  }
  createRow(A) {
    const e = this.cachedRows.pop() || new S(this);
    e.setIndex(A);
    e.setValue(this.value[A]);
    this.rows.set(A, e);
    let t = false;
    for (const n of this.rowsInner.children) {
      const i = n.dataset.index;
      if (!i) {
        continue;
      }
      if (+i > A) {
        this.rowsInner.insertBefore(e.root, n);
        t = true;
        break;
      }
    }
    if (!t) {
      this.rowsInner.appendChild(e.root);
    }
    return e;
  }
  updateValue(A) {
    this.value = A;
    if (A.length !== this.oldLength) {
      this.oldLength = A.length;
      this.footerText.textContent = this.parent
        .getMessage("list-length")
        .replace("{n}", A.length);
      this.endPoint.style.transform = `translateY(${A.length * 24}px)`;
      this.emptyLabel.style.display = A.length ? "none" : "";
    }
    let e = Math.floor(this.scrollTop / 24) - 5;
    if (e < 0) {
      e = 0;
    }
    let t = Math.ceil((this.scrollTop + this.height) / 24) + 3;
    if (t > A.length - 1) {
      t = A.length - 1;
    }
    for (const n of this.rows.keys()) {
      if (n < e || n > t) {
        const e = this.rows.get(n);
        if (!e.locked || n >= A.length) {
          e.unfocus();
          e.root.remove();
          this.rows.delete(n);
          if (this.cachedRows.length < 10) {
            this.cachedRows.push(e);
          }
        }
      }
    }
    for (let n = e; n <= t; n++) {
      const e = this.rows.get(n);
      if (e) {
        e.setValue(A[n]);
      } else {
        this.createRow(n);
      }
    }
  }
}
var v = class {
  constructor() {
    this.hasItem = false;
    this.root = document.createElement("div");
    this.root.className = N.controlsBar;
    this.start = document.createElement("div");
    this.end = document.createElement("div");
    this.root.appendChild(this.start);
    this.root.appendChild(this.end);
  }
  addToStart(A) {
    this.hasItem = true;
    this.start.appendChild(A);
  }
  addToEnd(A) {
    this.hasItem = true;
    this.end.appendChild(A);
  }
  computeHeight() {
    if (this.hasItem) {
      return this.root.getBoundingClientRect().height;
    } else {
      return 0;
    }
  }
};
const k = (A) =>
  typeof A == "number" || typeof A == "string" || typeof A == "boolean";
import * as j from "./151.js";
function J(A, e) {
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
          return z(A, e);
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
          return z(A, e);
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
function z(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
const L = (A) =>
  A.touches && A.touches[0]
    ? {
        x: A.touches[0].clientX,
        y: A.touches[0].clientY,
      }
    : A.changedTouches && A.changedTouches[0]
      ? {
          x: A.changedTouches[0].clientX,
          y: A.changedTouches[0].clientY,
        }
      : {
          x: A.clientX,
          y: A.clientY,
        };
const O = (A) => (typeof A == "function" ? A : () => A);
export class Scaffolding extends class {
  constructor() {
    this._events = {};
  }
  addEventListener(A, e) {
    this._events[A] ||= [];
    this._events[A].push(e);
  }
  removeEventListener(A, e) {
    const t = this._events[A];
    if (t) {
      this._events[A] = t.filter((A) => A !== e);
    }
  }
  dispatchEvent(A) {
    const e = this._events[A.type];
    if (e) {
      for (const t of e) {
        t(A);
      }
    }
  }
} {
  constructor() {
    super();
    this.width = 480;
    this.height = 360;
    this.resizeMode = "preserve-ratio";
    this.editableLists = false;
    this.shouldConnectPeripherals = true;
    this.usePackagedRuntime = false;
    this.messages = j;
    this._monitors = new Map();
    this._mousedownPosition = null;
    this._draggingId = null;
    this._draggingStartMousePosition = null;
    this._draggingStartSpritePosition = null;
    this._offsetFromTop = 0;
    this._offsetFromBottom = 0;
    this._offsetFromLeft = 0;
    this._offsetFromRight = 0;
    this._root = document.createElement("div");
    this._root.className = N.root;
    this._layers = document.createElement("div");
    this._layers.className = N.layers;
    this._root.appendChild(this._layers);
    this._canvas = document.createElement("canvas");
    this._canvas.className = N.canvas;
    this._addLayer(this._canvas);
    this._overlays = document.createElement("div");
    this._overlays.className = N.scaledOverlaysInner;
    this._overlaysOuter = document.createElement("div");
    this._overlaysOuter.className = N.scaledOverlaysOuter;
    this._overlaysOuter.appendChild(this._overlays);
    this._addLayer(this._overlaysOuter);
    this._monitorOverlay = document.createElement("div");
    this._monitorOverlay.className = N.monitorOverlay;
    this._overlays.appendChild(this._monitorOverlay);
    this._topControls = new v();
    this._layers.appendChild(this._topControls.root);
    document.addEventListener("mousemove", this._onmousemove.bind(this));
    this._canvas.addEventListener("mousedown", this._onmousedown.bind(this));
    document.addEventListener("mouseup", this._onmouseup.bind(this));
    this._canvas.addEventListener("touchstart", this._ontouchstart.bind(this));
    document.addEventListener("touchmove", this._ontouchmove.bind(this));
    document.addEventListener("touchend", this._ontouchend.bind(this));
    this._canvas.addEventListener(
      "contextmenu",
      this._oncontextmenu.bind(this),
    );
    this._canvas.addEventListener("wheel", this._onwheel.bind(this));
    document.addEventListener("keydown", this._onkeydown.bind(this));
    document.addEventListener("keyup", this._onkeyup.bind(this));
    window.addEventListener("resize", this._onresize.bind(this));
  }
  _addLayer(A) {
    this._layers.appendChild(A);
  }
  _scratchCoordinates(A, e) {
    return {
      x: (this.width / this.layersRect.width) * (A - this.layersRect.width / 2),
      y:
        (-this.height / this.layersRect.height) *
        (e - this.layersRect.height / 2),
    };
  }
  _onmousemove(A) {
    const e = L(A);
    const t = e.x;
    const n = e.y;
    const i = {
      x: t - this.layersRect.left,
      y: n - this.layersRect.top,
      canvasWidth: this.layersRect.width,
      canvasHeight: this.layersRect.height,
    };
    if (this._mousedownPosition && !this._draggingId) {
      if (
        Math.sqrt(
          Math.pow(i.x - this._mousedownPosition.x, 2) +
            Math.pow(i.y - this._mousedownPosition.y, 2),
        ) > 3
      ) {
        this._startDragging(i.x, i.y);
        this._cancelDragTimeout();
      }
    } else if (this._draggingId) {
      const A = this._scratchCoordinates(i.x, i.y);
      this.vm.postSpriteInfo({
        x:
          A.x -
          this._draggingStartMousePosition.x +
          this._draggingStartSpritePosition.x,
        y:
          A.y -
          this._draggingStartMousePosition.y +
          this._draggingStartSpritePosition.y,
        force: true,
      });
    }
    this.vm.postIOData("mouse", i);
  }
  _startDragging(A, e) {
    if (this._draggingId) {
      return;
    }
    const t = this.renderer.pick(A, e);
    if (t === null) {
      return;
    }
    const n = this.vm.getTargetIdForDrawableId(t);
    if (n === null) {
      return;
    }
    const i = this.vm.runtime.getTargetById(n);
    if (i.draggable) {
      i.goToFront();
      this._draggingId = n;
      this._draggingStartMousePosition = this._scratchCoordinates(A, e);
      this._draggingStartSpritePosition = {
        x: i.x,
        y: i.y,
      };
      this.vm.startDrag(n);
    }
  }
  _cancelDragTimeout() {
    clearTimeout(this._dragTimeout);
    this._dragTimeout = null;
  }
  _onmousedown(A) {
    const e = L(A);
    const t = e.x;
    const n = e.y;
    const i = {
      x: t - this.layersRect.left,
      y: n - this.layersRect.top,
      button: A.button,
      canvasWidth: this.layersRect.width,
      canvasHeight: this.layersRect.height,
      isDown: true,
    };
    const r = typeof TouchEvent != "undefined" && A instanceof TouchEvent;
    if (A.button === 0 || r) {
      this._dragTimeout = setTimeout(
        this._startDragging.bind(this, i.x, i.y),
        400,
      );
    }
    if (r) {
      A.preventDefault();
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
    }
    this._mousedownPosition = {
      x: i.x,
      y: i.y,
    };
    this.vm.postIOData("mouse", i);
  }
  _onmouseup(A) {
    this._cancelDragTimeout();
    const e = L(A);
    const t = e.x;
    const n = e.y;
    const i = {
      x: t - this.layersRect.left,
      y: n - this.layersRect.top,
      button: A.button,
      canvasWidth: this.layersRect.width,
      canvasHeight: this.layersRect.height,
      isDown: false,
      wasDragged: this._draggingId !== null,
    };
    this._mousedownPosition = null;
    this.vm.postIOData("mouse", i);
    if (this._draggingId) {
      this.vm.stopDrag(this._draggingId);
      this._draggingStartMousePosition = null;
      this._draggingStartSpritePosition = null;
      this._draggingId = null;
    }
  }
  _ontouchstart(A) {
    this._onmousedown(A);
  }
  _ontouchmove(A) {
    this._onmousemove(A);
  }
  _ontouchend(A) {
    this._onmouseup(A);
  }
  _oncontextmenu(A) {
    A.preventDefault();
  }
  _onwheel(A) {
    const e = {
      deltaX: A.deltaX,
      deltaY: A.deltaY,
    };
    this.vm.postIOData("mouseWheel", e);
  }
  _onkeydown(A) {
    if (A.target !== document && A.target !== document.body) {
      return;
    }
    const e = {
      key: A.key,
      keyCode: A.keyCode,
      isDown: true,
    };
    this.vm.postIOData("keyboard", e);
    if (
      A.keyCode === 32 ||
      (A.keyCode >= 37 && A.keyCode <= 40) ||
      A.keyCode === 8 ||
      A.keyCode === 222 ||
      A.keyCode === 191
    ) {
      A.preventDefault();
    }
  }
  _onkeyup(A) {
    const e = {
      key: A.key,
      keyCode: A.keyCode,
      isDown: false,
    };
    this.vm.postIOData("keyboard", e);
    if (A.target !== document && A.target !== document.body) {
      A.preventDefault();
    }
  }
  _onresize() {
    this.relayout();
  }
  relayout() {
    const A = Math.max(1, this._root.offsetWidth);
    const e = Math.max(1, this._root.offsetHeight);
    const t = this._offsetFromTop + this._topControls.computeHeight();
    const n = this._offsetFromBottom;
    const i = this._offsetFromLeft;
    const r = this._offsetFromRight;
    const o = Math.max(1, A - i - r);
    const s = Math.max(1, e - t - n);
    if (this.resizeMode === "dynamic-resize") {
      if (this.vm.setStageSize) {
        this.width = o;
        this.height = s;
        this.vm.setStageSize(this.width, this.height);
      } else {
        console.warn(
          "dynamic-resize not supported: vm does not implement setStageSize",
        );
      }
    }
    let a = o;
    let B = s;
    if (this.resizeMode !== "stretch") {
      a = (B / this.height) * this.width;
      if (a > o) {
        B = (o / this.width) * this.height;
        a = o;
      }
    }
    const c = e - B;
    const g = A - a;
    const E = (g - i - r) / 2 + i - g / 2;
    const Q = (c - t - n) / 2 + t - c / 2;
    this._layers.style.transform = `translate(${E}px, ${Q}px)`;
    this._layers.style.width = `${a}px`;
    this._layers.style.height = `${B}px`;
    this._overlays.style.transform = `scale(${a / this.width}, ${B / this.height})`;
    this.renderer.resize(a, B);
    this.layersRect = this._layers.getBoundingClientRect();
  }
  appendTo(A) {
    A.appendChild(this._root);
    this.relayout();
  }
  setup() {
    this.vm = new r();
    this.vm.setCompatibilityMode(true);
    this.vm.setLocale(navigator.language);
    this.vm.on("MONITORS_UPDATE", this._onmonitorsupdate.bind(this));
    this.vm.runtime.on("QUESTION", this._onquestion.bind(this));
    this.vm.on("PROJECT_RUN_START", () =>
      this.dispatchEvent(new Event("PROJECT_RUN_START")),
    );
    this.vm.on("PROJECT_RUN_STOP", () =>
      this.dispatchEvent(new Event("PROJECT_RUN_STOP")),
    );
    if (this.usePackagedRuntime && this.vm.convertToPackagedRuntime) {
      this.vm.convertToPackagedRuntime();
    }
    if (this.vm.setStageSize) {
      this.vm.setStageSize(this.width, this.height);
    }
    if (this.vm.runtime.cloudOptions) {
      this.vm.runtime.cloudOptions.limit = Infinity;
    }
    this.vm.on("STAGE_SIZE_CHANGED", (A, e) => {
      if (this.width !== A || this.height !== e) {
        this.width = A;
        this.height = e;
        this.relayout();
      }
    });
    this.cloudManager = new Cloud.CloudManager(this);
    this.renderer = new s(
      this._canvas,
      -this.width / 2,
      this.width / 2,
      -this.height / 2,
      this.height / 2,
    );
    this.vm.attachRenderer(this.renderer);
    if (this.renderer.overlayContainer) {
      this._layers.insertBefore(
        this.renderer.overlayContainer,
        this._overlaysOuter,
      );
    }
    this.storage = new Storage();
    this.vm.attachStorage(this.storage);
    if (
      typeof AudioContext != "undefined" ||
      typeof webkitAudioContext != "undefined"
    ) {
      this.audioEngine = new Q();
      this.vm.attachAudioEngine(this.audioEngine);
    } else {
      console.warn("AudioContext not supported. Sound will not work.");
    }
    this.bitmapAdapter = new u.BitmapAdapter();
    this.vm.attachV2BitmapAdapter(this.bitmapAdapter);
    this.videoProvider = new p();
    this.vm.setVideoProvider(this.videoProvider);
  }
  async _connectPeripherals() {
    const A = (A) =>
      new Promise((e) => {
        const t = (e) => {
          const t = Object.keys(e).map((A) => e[A]);
          if (t.length > 0) {
            const e = t[0];
            console.log("Connecting to peripheral", e);
            this.vm.connectPeripheral(A, e.peripheralId);
          } else {
            console.error("No peripherals found for", A);
          }
          i();
        };
        const n = () => {
          console.error("Peripheral scan timed out for", A);
          i();
        };
        const i = () => {
          this.vm.removeListener("PERIPHERAL_LIST_UPDATE", t);
          this.vm.removeListener("PERIPHERAL_SCAN_TIMEOUT", n);
          e();
        };
        this.vm.on("PERIPHERAL_LIST_UPDATE", t);
        this.vm.on("PERIPHERAL_SCAN_TIMEOUT", n);
        this.vm.scanForPeripheral(A);
      });
    for (const e of Object.keys(this.vm.runtime.peripheralExtensions)) {
      await A(e);
    }
  }
  _onmonitorsupdate(A) {
    for (const e of A.valueSeq()) {
      const A = e.get("id");
      if (!this._monitors.has(A)) {
        if (!e.get("visible")) {
          continue;
        }
        if (e.get("mode") === "list") {
          this._monitors.set(A, new H(this, e));
        } else {
          this._monitors.set(A, new b(this, e));
        }
      }
      this._monitors.get(A).update(e);
    }
  }
  ask(A) {
    this._question = new T(this, A);
    return this._question.answer();
  }
  _onquestion(A) {
    if (this._question) {
      this._question.destroy();
    }
    if (A !== null) {
      this.ask(A).then((A) => {
        this.vm.runtime.emit("ANSWER", A);
      });
    }
  }
  loadProject(A) {
    return this.vm.loadProject(A).then(() => {
      this.vm.setCloudProvider(this.cloudManager);
      this.cloudManager.projectReady();
      this.renderer.draw();
      setTimeout(() => {
        this.renderer.draw();
      });
      if (this.shouldConnectPeripherals) {
        this._connectPeripherals();
      }
    });
  }
  setUsername(A) {
    this._username = A;
    this.vm.postIOData("userData", {
      username: A,
    });
  }
  addCloudProvider(A) {
    this.cloudManager.addProvider(A);
  }
  addCloudProviderOverride(A, e) {
    this.cloudManager.addProviderOverride(A, e);
  }
  addControlButton(A) {
    let e = A.element;
    let t = A.where;
    if (t === "top-left") {
      this._topControls.addToStart(e);
    } else {
      if (t !== "top-right") {
        throw new Error(`Unknown 'where': ${t}`);
      }
      this._topControls.addToEnd(e);
    }
    this.relayout();
  }
  getMessage(A) {
    return this.messages[A] || A;
  }
  setAccentColor(A) {
    this._root.style.setProperty("--sc-accent-color", A);
    this._root.style.setProperty("--sc-accent-color-transparent", `${A}59`);
  }
  start() {
    this.vm.start();
    this.vm.greenFlag();
  }
  greenFlag() {
    this.start();
  }
  stopAll() {
    this.vm.stopAll();
  }
  _lookupVariable(A, e) {
    const t = this.vm.runtime
      .getTargetForStage()
      .lookupVariableByNameAndType(A, e);
    if (!t) {
      throw new Error(`Global ${e || "variable"} does not exist: ${A}`);
    }
    return t;
  }
  setExtensionSecurityManager(A) {
    const e = this.vm.extensionManager.securityManager;
    if (e) {
      for (const n of Object.entries(A)) {
        var t = J(n, 2);
        const A = t[0];
        const i = t[1];
        e[A] = O(i);
      }
    } else {
      console.warn(
        "setExtensionSecurityManager not supported: there is no security manager",
      );
    }
  }
  getVariable(A) {
    return this._lookupVariable(A, "").value;
  }
  setVariable(A, e) {
    if (!k(e)) {
      throw new Error("Invalid variable value");
    }
    this._lookupVariable(A, "").value = e;
  }
  getList(A) {
    return this._lookupVariable(A, "list").value;
  }
  setList(A, e) {
    if (
      !((A) => {
        if (!Array.isArray(A)) {
          return false;
        }
        for (let e = 0; e < A.length; e++) {
          if (!k(A[e])) {
            return false;
          }
        }
        return true;
      })(e)
    ) {
      throw new Error("Invalid list value");
    }
    this._lookupVariable(A, "list").value = e;
  }
}
if (window.Scaffolding) {
  throw new Error("Scaffolding already exists on this page");
}
window.Scaffolding = n;
