const n = require("./6.js");
const i = (A) => Math.round(A * 1000) / 1000;
module.exports = class {
  constructor(A) {
    this.fingers = Array.from(Array(5).keys()).map(() => ({
      _clientX: 0,
      _clientY: 0,
      _scratchX: 0,
      _scratchY: 0,
      _isDown: false,
      _isTapped: false,
      _tapOnStep: -1,
    }));
    this.runtime = A;
    this.runtime.on("RUNTIME_STEP_END", () => {
      for (const A of this.fingers) {
        if (this.runtime.frameLoop._stepCounter > A._tapOnStep) {
          A._isTapped = false;
        }
      }
    });
  }
  postData(A) {
    A.changedTouches.forEach((e) => {
      const t = this.fingers[e.identifier];
      if (t) {
        if (typeof e.x == "number") {
          t._clientX = e.x;
          t._scratchX = n.clamp(
            this.runtime.stageWidth * (e.x / A.canvasWidth - 0.5),
            -this.runtime.stageWidth / 2,
            this.runtime.stageWidth / 2,
          );
        }
        if (typeof e.y == "number") {
          t._clientY = e.y;
          t._scratchY = n.clamp(
            -this.runtime.stageHeight * (e.y / A.canvasHeight - 0.5),
            -this.runtime.stageHeight / 2,
            this.runtime.stageHeight / 2,
          );
        }
        if (A.isDown !== undefined) {
          t._isDown = A.isDown;
        }
        if (A.isDown === true) {
          t._isTapped = true;
          t._tapOnStep = this.runtime.frameLoop._stepCounter;
        }
      }
    });
  }
  getClientX(A) {
    const e = this.fingers[A];
    if (e) {
      return e._clientX;
    } else {
      return 0;
    }
  }
  getClientY(A) {
    const e = this.fingers[A];
    if (e) {
      return e._clientY;
    } else {
      return 0;
    }
  }
  getScratchX(A) {
    const e = this.fingers[A];
    if (e) {
      if (this.runtime.runtimeOptions.miscLimits) {
        return Math.round(e._scratchX);
      } else {
        return i(e._scratchX);
      }
    } else {
      return 0;
    }
  }
  getScratchY(A) {
    const e = this.fingers[A];
    if (e) {
      if (this.runtime.runtimeOptions.miscLimits) {
        return Math.round(e._scratchY);
      } else {
        return i(e._scratchY);
      }
    } else {
      return 0;
    }
  }
  getIsDown(A) {
    const e = this.fingers[A];
    return !!e && e._isDown;
  }
  getIsTapped(A) {
    const e = this.fingers[A];
    return !!e && e._isTapped;
  }
};
