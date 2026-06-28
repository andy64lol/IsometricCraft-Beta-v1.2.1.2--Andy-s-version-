const n = require("./2.js");
const i = {
  SPACE: "space",
  LEFT: "left arrow",
  UP: "up arrow",
  RIGHT: "right arrow",
  DOWN: "down arrow",
  ENTER: "enter",
  BACKSPACE: "backspace",
  DELETE: "delete",
  SHIFT: "shift",
  CAPS_LOCK: "caps lock",
  SCROLL_LOCK: "scroll lock",
  CONTROL: "control",
  ESCAPE: "escape",
  INSERT: "insert",
  HOME: "home",
  END: "end",
  PAGE_UP: "page up",
  PAGE_DOWN: "page down",
};
const r = new Set(Object.values(i));
module.exports = class {
  constructor(A) {
    this._keysPressed = [];
    this._keysHit = [];
    this._keysHitOnStep = {};
    this._keyTimestamps = {};
    this.runtime = A;
    this.lastKeyPressed = "";
    this._numeralKeyCodesToStringKey = new Map();
    this.runtime.on("RUNTIME_STEP_END", () => {
      const A = [];
      for (const e of this._keysHit) {
        const t = this._keysHitOnStep[e] || -1;
        if (this.runtime.frameLoop._stepCounter <= t) {
          A.push(e);
        }
      }
      this._keysHit = A;
    });
  }
  _keyStringToScratchKey(A) {
    switch ((A = n.toString(A))) {
      case " ":
        return i.SPACE;
      case "ArrowLeft":
      case "Left":
        return i.LEFT;
      case "ArrowUp":
      case "Up":
        return i.UP;
      case "Right":
      case "ArrowRight":
        return i.RIGHT;
      case "Down":
      case "ArrowDown":
        return i.DOWN;
      case "Enter":
        return i.ENTER;
      case "Backspace":
        return i.BACKSPACE;
      case "Delete":
        return i.DELETE;
      case "Shift":
        return i.SHIFT;
      case "CapsLock":
        return i.CAPS_LOCK;
      case "ScrollLock":
        return i.SCROLL_LOCK;
      case "Control":
        return i.CONTROL;
      case "Escape":
        return i.ESCAPE;
      case "Insert":
        return i.INSERT;
      case "Home":
        return i.HOME;
      case "End":
        return i.END;
      case "PageUp":
        return i.PAGE_UP;
      case "PageDown":
        return i.PAGE_DOWN;
    }
    if (A.length > 1) {
      return "";
    } else {
      return A;
    }
  }
  _keyArgToScratchKey(A) {
    if (typeof A == "number") {
      if (A >= 48 && A <= 90) {
        return String.fromCharCode(A);
      }
      switch (A) {
        case 32:
          return i.SPACE;
        case 37:
          return i.LEFT;
        case 38:
          return i.UP;
        case 39:
          return i.RIGHT;
        case 40:
          return i.DOWN;
      }
    }
    if ((A = n.toString(A)).length > 1 && r.has(A)) {
      return A;
    } else {
      if (A.length > 1) {
        A = A[0];
      }
      if (A === " ") {
        return i.SPACE;
      } else if (A === "\r") {
        return i.ENTER;
      } else if (A === "") {
        return i.ESCAPE;
      } else {
        return A.toUpperCase();
      }
    }
  }
  postData(A) {
    if (!A.key) {
      return;
    }
    const e = this._keyStringToScratchKey(A.key);
    const t = e.length === 1 ? e.toUpperCase() : e;
    if (t === "") {
      return;
    }
    const n = this._keysPressed.indexOf(t);
    if (A.isDown) {
      this.lastKeyPressed = e;
      this.runtime.emit("KEY_PRESSED", t);
      if (n < 0) {
        this.runtime.emit("KEY_HIT", t);
        this._keysPressed.push(t);
        this._keyTimestamps[t] = Date.now();
        this._keysHit.push(t);
        this._keysHitOnStep[t] = this.runtime.frameLoop._stepCounter;
      }
    } else if (n > -1) {
      this._keysPressed.splice(n, 1);
      if (t in this._keyTimestamps) {
        delete this._keyTimestamps[t];
      }
    }
    if (A.hasOwnProperty("keyCode")) {
      const e = A.keyCode;
      if (this._numeralKeyCodesToStringKey.has(e)) {
        const A = this._numeralKeyCodesToStringKey.get(e);
        if (A !== t) {
          const e = this._keysPressed.indexOf(A);
          if (e !== -1) {
            this._keysPressed.splice(e, 1);
            if (t in this._keyTimestamps) {
              delete this._keyTimestamps[A];
            }
          }
        }
      }
      this._numeralKeyCodesToStringKey.set(e, t);
    }
  }
  getKeyIsDown(A) {
    if (A === "any") {
      return this._keysPressed.length > 0;
    }
    const e = this._keyArgToScratchKey(A);
    return this._keysPressed.indexOf(e) > -1;
  }
  getKeyIsHit(A) {
    if (A === "any") {
      return this._keysHit.length > 0;
    }
    const e = this._keyArgToScratchKey(A);
    return this._keysHit.indexOf(e) > -1;
  }
  getLastKeyPressed() {
    return this.lastKeyPressed;
  }
  getAllKeysPressed() {
    return this._keysPressed;
  }
  getKeyTimestamp(A) {
    if (A === "any") {
      let A = Infinity;
      let e = false;
      for (const t in this._keyTimestamps) {
        const n = this._keyTimestamps[t];
        if (n < A) {
          A = n;
          e = true;
        }
      }
      if (e) {
        return A;
      } else {
        return 0;
      }
    }
    const e = this._keyArgToScratchKey(A);
    if (e in this._keyTimestamps) {
      return this._keyTimestamps[e];
    } else {
      return 0;
    }
  }
  getKeyTimestamps() {
    return this._keyTimestamps;
  }
};
