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
const r = require("./2.js");
const o = require("./18.js");
const s = require("./6.js");
const a = require("./42.js");
const B = require("./16.js").validateRegex;
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this._answer = "";
    this._timer = new o();
    this._cachedLoudness = -1;
    this._cachedLoudnessTimestamp = 0;
    this._loudnessList = [];
    this._questionList = [];
    this.runtime.on("ANSWER", this._onAnswer.bind(this));
    this.runtime.on("PROJECT_START", this._resetAnswer.bind(this));
    this.runtime.on("PROJECT_STOP_ALL", this._clearAllQuestions.bind(this));
    this.runtime.on("STOP_FOR_TARGET", this._clearTargetQuestions.bind(this));
    this.runtime.on("RUNTIME_DISPOSED", this._resetAnswer.bind(this));
  }
  getPrimitives() {
    return {
      sensing_objecttouchingobject: this.objectTouchingObject,
      sensing_objecttouchingclonesprite: this.objectTouchingCloneOfSprite,
      sensing_touchingobject: this.touchingObject,
      sensing_touchingcolor: this.touchingColor,
      sensing_coloristouchingcolor: this.colorTouchingColor,
      sensing_distanceto: this.distanceTo,
      sensing_timer: this.getTimer,
      sensing_resettimer: this.resetTimer,
      sensing_of: this.getAttributeOf,
      sensing_mousex: this.getMouseX,
      sensing_mousey: this.getMouseY,
      sensing_setdragmode: this.setDragMode,
      sensing_mousedown: this.getMouseDown,
      sensing_keypressed: this.getKeyPressed,
      sensing_current: this.current,
      sensing_dayssince2000: this.daysSince2000,
      sensing_loudness: this.getLoudness,
      sensing_loud: this.isLoud,
      sensing_askandwait: this.askAndWait,
      sensing_answer: this.getAnswer,
      sensing_username: this.getUsername,
      sensing_loggedin: this.getLoggedIn,
      sensing_userid: () => {},
      sensing_regextest: this.regextest,
      sensing_thing_is_number: this.thing_is_number,
      sensing_thing_has_number: this.thing_has_number,
      sensing_mobile: this.mobile,
      sensing_thing_is_text: this.thing_is_text,
      sensing_getspritewithattrib: this.getspritewithattrib,
      sensing_directionTo: this.getDirectionToFrom,
      sensing_distanceTo: this.getDistanceToFrom,
      sensing_isUpperCase: this.isCharecterUppercase,
      sensing_mouseclicked: this.mouseClicked,
      sensing_keyhit: this.keyHit,
      sensing_mousescrolling: this.mouseScrolling,
      sensing_fingerdown: this.fingerDown,
      sensing_fingertapped: this.fingerTapped,
      sensing_fingerx: this.getFingerX,
      sensing_fingery: this.getFingerY,
      sensing_setclipboard: this.setClipboard,
      sensing_getclipboard: this.getClipboard,
      sensing_getdragmode: this.getDragMode,
      sensing_getoperatingsystem: this.getOS,
      sensing_getbrowser: this.getBrowser,
      sensing_geturl: this.getUrl,
      sensing_getxyoftouchingsprite: this.getXYOfTouchingSprite,
    };
  }
  getOS() {
    if (!("userAgent" in navigator)) {
      return "Unknown";
    }
    const A = navigator.userAgent;
    if (A.includes("Windows")) {
      return "Windows";
    } else if (A.includes("Android")) {
      return "Android";
    } else if (
      A.includes("iPad") ||
      A.includes("iPod") ||
      A.includes("iPhone")
    ) {
      return "iOS";
    } else if (A.includes("Linux")) {
      return "Linux";
    } else if (A.includes("CrOS")) {
      return "ChromeOS";
    } else if (A.includes("Mac OS")) {
      return "MacOS";
    } else {
      return "Unknown";
    }
  }
  getBrowser() {
    if (!("userAgent" in navigator)) {
      return "Unknown";
    }
    const A = navigator.userAgent;
    if ("userAgentData" in navigator) {
      const A = JSON.stringify(navigator.userAgentData.brands);
      if (A.includes("Google Chrome")) {
        return "Chrome";
      }
      if (A.includes("Opera")) {
        return "Opera";
      }
      if (A.includes("Microsoft Edge")) {
        return "Edge";
      }
    }
    if (A.includes("Chrome")) {
      return "Chrome";
    } else if (A.includes("Firefox")) {
      return "Firefox";
    } else if (A.includes("Safari")) {
      return "Safari";
    } else {
      return "Unknown";
    }
  }
  getUrl() {
    if ("href" in location) {
      return location.href;
    } else {
      return "";
    }
  }
  setClipboard(A) {
    const e = r.toString(A.ITEM);
    if (
      navigator &&
      "clipboard" in navigator &&
      "writeText" in navigator.clipboard
    ) {
      navigator.clipboard.writeText(e);
    }
  }
  getClipboard() {
    if (
      navigator &&
      "clipboard" in navigator &&
      "readText" in navigator.clipboard
    ) {
      return navigator.clipboard.readText();
    } else {
      return "";
    }
  }
  getDragMode(A, e) {
    return e.target.draggable;
  }
  mouseClicked(A, e) {
    return e.ioQuery("mouse", "getIsClicked");
  }
  keyHit(A, e) {
    return e.ioQuery("keyboard", "getKeyIsHit", [A.KEY_OPTION]);
  }
  mouseScrolling(A, e) {
    const t = e.ioQuery("mouseWheel", "getScrollDelta");
    switch (A.SCROLL_OPTION) {
      case "up":
        return t < 0;
      case "down":
        return t > 0;
      default:
        return false;
    }
  }
  isCharecterUppercase(A) {
    return /[A-Z]/g.test(A.text);
  }
  getDirectionToFrom(A, e) {
    const t = A.x2 - A.x1;
    const n = A.y2 - A.y1;
    if (e.runtime.runtimeOptions.disableDirectionClamping) {
      return 90 - s.radToDeg(Math.atan2(n, t));
    } else {
      return s.wrapClamp(90 - s.radToDeg(Math.atan2(n, t)), -179, 180);
    }
  }
  getDistanceToFrom(A) {
    const e = A.x2 - A.x1;
    const t = A.y2 - A.y1;
    return Math.sqrt(e * e + t * t);
  }
  getspritewithattrib(A, e) {
    const t = e.runtime.targets.map((A) => ({
      id: A.id,
      name: A.sprite ? A.sprite.name : "Unknown",
      variables: Object.values(A.variables).reduce(
        (A, e) => (e.name ? ((A[e.name] = String(e.value)), A) : A),
        {},
      ),
    }));
    let n = "No sprites found";
    for (let e = 1, i = t[0]; e < t.length; i = t[e++]) {
      if (i.variables[A.var] === A.val) {
        n = `{"id": "${i.id}", "name": "${i.name}"}`;
        break;
      }
    }
    return n;
  }
  thing_is_number(A) {
    return !r.toString(A.TEXT1).trim().endsWith(".") && !this.thing_is_text(A);
  }
  thing_is_text(A) {
    return isNaN(Number(A.TEXT1));
  }
  thing_has_number(A) {
    return /\d/.test(r.toString(A.TEXT1));
  }
  mobile() {
    return typeof window != "undefined" && "ontouchstart" in window;
  }
  regextest(A) {
    if (!B(A.reg, A.regrule)) {
      return false;
    }
    return new RegExp(A.reg, A.regrule).test(A.text);
  }
  getMonitored() {
    return {
      sensing_answer: {
        getId: () => "answer",
      },
      sensing_mousedown: {
        getId: () => "mousedown",
      },
      sensing_mouseclicked: {
        getId: () => "mouseclicked",
      },
      sensing_mousex: {
        getId: () => "mousex",
      },
      sensing_mousey: {
        getId: () => "mousey",
      },
      sensing_getclipboard: {
        getId: () => "getclipboard",
      },
      sensing_getdragmode: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_getdragmode`,
      },
      sensing_loudness: {
        getId: () => "loudness",
      },
      sensing_loud: {
        getId: () => "loud",
      },
      sensing_timer: {
        getId: () => "timer",
      },
      sensing_dayssince2000: {
        getId: () => "dayssince2000",
      },
      sensing_current: {
        getId: (A, e) => a("current", e),
      },
      sensing_loggedin: {
        getId: () => "loggedin",
      },
    };
  }
  _onAnswer(A) {
    this._answer = A;
    const e = this._questionList.shift();
    if (e) {
      const A = n(e, 5);
      A[0];
      const t = A[1];
      const i = A[2];
      const r = A[3];
      const o = A[4];
      if (r && !o) {
        this.runtime.emit("SAY", i, "say", "");
      }
      t();
      this._askNextQuestion();
    }
  }
  _resetAnswer() {
    this._answer = "";
  }
  _enqueueAsk(A, e, t, n, i) {
    this._questionList.push([A, e, t, n, i]);
  }
  _askNextQuestion() {
    if (this._questionList.length > 0) {
      const A = n(this._questionList[0], 5);
      const e = A[0];
      A[1];
      const t = A[2];
      const i = A[3];
      const r = A[4];
      if (i && !r) {
        this.runtime.emit("SAY", t, "say", e);
        this.runtime.emit("QUESTION", "");
      } else {
        this.runtime.emit("QUESTION", e);
      }
    }
  }
  _clearAllQuestions() {
    this._questionList = [];
    this.runtime.emit("QUESTION", null);
  }
  _clearTargetQuestions(A) {
    const e = this._questionList.length > 0 && this._questionList[0][2] === A;
    this._questionList = this._questionList.filter((e) => e[2] !== A);
    if (e) {
      this.runtime.emit("SAY", A, "say", "");
      if (this._questionList.length > 0) {
        this._askNextQuestion();
      } else {
        this.runtime.emit("QUESTION", null);
      }
    }
  }
  askAndWait(A, e) {
    const t = e.target;
    return new Promise((e) => {
      const n = this._questionList.length > 0;
      this._enqueueAsk(String(A.QUESTION), e, t, t.visible, t.isStage);
      if (!n) {
        this._askNextQuestion();
      }
    });
  }
  getAnswer() {
    return this._answer;
  }
  objectTouchingObject(A, e) {
    const t =
      A.FULLTOUCHINGOBJECTMENU === "_myself_"
        ? e.target.getName()
        : A.FULLTOUCHINGOBJECTMENU;
    const n = A.SPRITETOUCHINGOBJECTMENU;
    if (n === "_myself_") {
      return e.target.isTouchingObject(t);
    }
    const i = this.runtime.getSpriteTargetByName(n);
    return !!i && i.isTouchingObject(t);
  }
  objectTouchingCloneOfSprite(A, e) {
    const t = A.FULLTOUCHINGOBJECTMENU;
    let n = A.SPRITETOUCHINGOBJECTMENU;
    if (n === "_myself_") {
      n = e.target.getName();
    }
    if (t === "_myself_") {
      return e.target.isTouchingObject(n, true);
    }
    const i = this.runtime.getSpriteTargetByName(n);
    if (!i) {
      return false;
    }
    if (t === "_mouse_") {
      if (!this.runtime.ioDevices.mouse) {
        return false;
      }
      const A = this.runtime.ioDevices.mouse.getClientX();
      const e = this.runtime.ioDevices.mouse.getClientY();
      return (
        i.sprite.clones.filter((t) => !t.isOriginal && t.isTouchingPoint(A, e))
          .length > 0
      );
    }
    if (t === "_edge_") {
      return (
        i.sprite.clones.filter((A) => !A.isOriginal && A.isTouchingEdge())
          .length > 0
      );
    }
    const r = this.runtime.getSpriteTargetByName(t);
    return !!r && r.isTouchingObject(n, true);
  }
  touchingObject(A, e) {
    return e.target.isTouchingObject(A.TOUCHINGOBJECTMENU);
  }
  getXYOfTouchingSprite(A, e) {
    const t = A.SPRITE;
    if (t === "_mouse_") {
      const t = e.ioQuery("mouse", "getScratchX");
      const n = e.ioQuery("mouse", "getScratchY");
      if (A.XY === "y") {
        return n;
      } else {
        return t;
      }
    }
    const n = e.target.spriteTouchingPoint(t);
    if (n) {
      if (A.XY === "y") {
        return n[1];
      } else {
        return n[0];
      }
    } else {
      return "";
    }
  }
  touchingColor(A, e) {
    const t = r.toRgbColorList(A.COLOR);
    return e.target.isTouchingColor(t);
  }
  colorTouchingColor(A, e) {
    const t = r.toRgbColorList(A.COLOR);
    const n = r.toRgbColorList(A.COLOR2);
    return e.target.colorIsTouchingColor(n, t);
  }
  distanceTo(A, e) {
    if (e.target.isStage) {
      return 10000;
    }
    let t = 0;
    let n = 0;
    if (A.DISTANCETOMENU === "_mouse_") {
      t = e.ioQuery("mouse", "getScratchX");
      n = e.ioQuery("mouse", "getScratchY");
    } else {
      A.DISTANCETOMENU = r.toString(A.DISTANCETOMENU);
      const e = this.runtime.getSpriteTargetByName(A.DISTANCETOMENU);
      if (!e) {
        return 10000;
      }
      t = e.x;
      n = e.y;
    }
    const i = e.target.x - t;
    const o = e.target.y - n;
    return Math.sqrt(i * i + o * o);
  }
  setDragMode(A, e) {
    e.target.setDraggable(A.DRAG_MODE === "draggable");
  }
  getTimer(A, e) {
    return e.ioQuery("clock", "projectTimer");
  }
  resetTimer(A, e) {
    e.ioQuery("clock", "resetProjectTimer");
  }
  getMouseX(A, e) {
    return e.ioQuery("mouse", "getScratchX");
  }
  getMouseY(A, e) {
    return e.ioQuery("mouse", "getScratchY");
  }
  getMouseDown(A, e) {
    return e.ioQuery("mouse", "getIsDown");
  }
  getFingerX(A, e) {
    return e.ioQuery("touch", "getScratchX", [r.toNumber(A.FINGER_OPTION) - 1]);
  }
  getFingerY(A, e) {
    return e.ioQuery("touch", "getScratchY", [r.toNumber(A.FINGER_OPTION) - 1]);
  }
  fingerDown(A, e) {
    return e.ioQuery("touch", "getIsDown", [r.toNumber(A.FINGER_OPTION) - 1]);
  }
  fingerTapped(A, e) {
    return e.ioQuery("touch", "getIsTapped", [r.toNumber(A.FINGER_OPTION) - 1]);
  }
  current(A) {
    const e = r.toString(A.CURRENTMENU).toLowerCase();
    const t = new Date();
    switch (e) {
      case "year":
        return t.getFullYear();
      case "month":
        return t.getMonth() + 1;
      case "date":
        return t.getDate();
      case "dayofweek":
        return t.getDay() + 1;
      case "hour":
        return t.getHours();
      case "minute":
        return t.getMinutes();
      case "second":
        return t.getSeconds();
      case "timestamp":
        return Date.now();
    }
    return 0;
  }
  getKeyPressed(A, e) {
    return e.ioQuery("keyboard", "getKeyIsDown", [A.KEY_OPTION]);
  }
  daysSince2000() {
    const A = new Date(2000, 0, 1);
    const e = new Date();
    const t = e.getTimezoneOffset() - A.getTimezoneOffset();
    let n = e.valueOf() - A.valueOf();
    n += (e.getTimezoneOffset() - t) * 60 * 1000;
    return n / 86400000;
  }
  getLoudness() {
    if (this.runtime.audioEngine === undefined) {
      return -1;
    }
    if (this.runtime.currentStepTime === null) {
      return -1;
    }
    if (
      !(
        this._timer.time() - this._cachedLoudnessTimestamp <
        this.runtime.currentStepTime
      )
    ) {
      this._cachedLoudnessTimestamp = this._timer.time();
      this._cachedLoudness = this.runtime.audioEngine.getLoudness();
      this.pushLoudness(this._cachedLoudness);
    }
    return this._cachedLoudness;
  }
  isLoud() {
    this.pushLoudness();
    let A = this._loudnessList.reduce((A, e) => A + e, 0);
    A /= this._loudnessList.length;
    return this.getLoudness() > A + 15;
  }
  pushLoudness(A) {
    if (this._loudnessList.length >= 30) {
      this._loudnessList.shift();
    }
    this._loudnessList.push(A ?? this.getLoudness());
  }
  getAttributeOf(A) {
    let e;
    if (A.OBJECT === "_stage_") {
      e = this.runtime.getTargetForStage();
    } else {
      A.OBJECT = r.toString(A.OBJECT);
      e = this.runtime.getSpriteTargetByName(A.OBJECT);
    }
    if (!e) {
      return 0;
    }
    if (e.isStage) {
      switch (A.PROPERTY) {
        case "background #":
        case "backdrop #":
          return e.currentCostume + 1;
        case "backdrop name":
          return e.getCostumes()[e.currentCostume].name;
        case "volume":
          return e.volume;
      }
    } else {
      switch (A.PROPERTY) {
        case "x position":
          return e.x;
        case "y position":
          return e.y;
        case "direction":
          return e.direction;
        case "costume #":
          return e.currentCostume + 1;
        case "costume name":
          return e.getCostumes()[e.currentCostume].name;
        case "layer":
          return e.getLayerOrder();
        case "size":
          return e.size;
        case "volume":
          return e.volume;
      }
    }
    const t = A.PROPERTY;
    const n = e.lookupVariableByNameAndType(t, "", true);
    if (n) {
      return n.value;
    } else {
      return 0;
    }
  }
  getUsername(A, e) {
    return e.ioQuery("userData", "getUsername");
  }
  getLoggedIn(A, e) {
    return e.ioQuery("userData", "getLoggedIn");
  }
};
