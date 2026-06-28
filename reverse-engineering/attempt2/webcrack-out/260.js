const n = require("./6.js");
const i = require("./49.js").translateScreenPos;
const r = (A) => Math.round(A * 1000) / 1000;
module.exports = class {
  constructor(A) {
    this._clientX = 0;
    this._clientY = 0;
    this._scratchX = 0;
    this._scratchY = 0;
    this._buttons = new Set();
    this._isDown = false;
    this.usesRightClickDown = false;
    this._isClicked = false;
    this._clickOnStep = -1;
    this.runtime = A;
    this.cameraBound = null;
    this.runtime.on("RUNTIME_STEP_END", () => {
      if (this.runtime.frameLoop._stepCounter > this._clickOnStep) {
        this._isClicked = false;
      }
    });
  }
  bindToCamera(A) {
    this.cameraBound = A;
  }
  removeCameraBinding() {
    this.cameraBound = null;
  }
  _activateClickHats(A) {
    this.runtime.startHats("event_whenthisspriteclicked", null, A);
    this.runtime.startHats("event_whenstageclicked", null, A);
    if (A.isStage) {
      this.runtime.startHats("pmEventsExpansion_whenSpriteClicked", {
        SPRITE: "_stage_",
      });
    } else if (A.sprite) {
      this.runtime.startHats("pmEventsExpansion_whenSpriteClicked", {
        SPRITE: A.sprite.name,
      });
    }
  }
  _pickTarget(A, e) {
    if (this.runtime.renderer) {
      const t = this.runtime.renderer.pick(A, e);
      for (let A = 0; A < this.runtime.targets.length; A++) {
        const e = this.runtime.targets[A];
        if (e.hasOwnProperty("drawableID") && e.drawableID === t) {
          return e;
        }
      }
    }
    return this.runtime.getTargetForStage();
  }
  postData(A) {
    if (typeof A.x == "number") {
      this._clientX = A.x;
      this._scratchX = n.clamp(
        this.runtime.stageWidth * (A.x / A.canvasWidth - 0.5),
        -this.runtime.stageWidth / 2,
        this.runtime.stageWidth / 2,
      );
    }
    if (typeof A.y == "number") {
      this._clientY = A.y;
      this._scratchY = n.clamp(
        -this.runtime.stageHeight * (A.y / A.canvasHeight - 0.5),
        -this.runtime.stageHeight / 2,
        this.runtime.stageHeight / 2,
      );
    }
    if (A.isDown !== undefined) {
      const e = A.button === undefined ? 0 : A.button;
      if (A.isDown) {
        this._buttons.add(e);
      } else {
        this._buttons.delete(e);
      }
      const t = this._isDown;
      this._isDown = A.isDown;
      if (A.isDown) {
        this._isClicked = true;
        this._clickOnStep = this.runtime.frameLoop._stepCounter;
      }
      if (t === this._isDown) {
        return;
      }
      if (A.wasDragged) {
        return;
      }
      if (
        !(A.x > 0) ||
        !(A.x < A.canvasWidth) ||
        !(A.y > 0) ||
        !(A.y < A.canvasHeight)
      ) {
        return;
      }
      const n = this._pickTarget(A.x, A.y);
      const i = !t && this._isDown;
      const r = t && !this._isDown;
      if ((n.draggable && r) || (!n.draggable && i)) {
        this._activateClickHats(n);
      }
    }
  }
  getClientX() {
    return this._clientX;
  }
  getClientY() {
    return this._clientY;
  }
  getScratchX() {
    const A = this.cameraBound
      ? i(this.runtime, this.cameraBound, this._scratchX, this._scratchY)[0]
      : this._scratchX;
    if (this.runtime.runtimeOptions.miscLimits) {
      return Math.round(A);
    } else {
      return r(A);
    }
  }
  getScratchY() {
    const A = this.cameraBound
      ? i(this.runtime, this.cameraBound, this._scratchX, this._scratchY)[1]
      : this._scratchY;
    if (this.runtime.runtimeOptions.miscLimits) {
      return Math.round(A);
    } else {
      return r(A);
    }
  }
  getIsDown() {
    return this._isDown;
  }
  getIsClicked() {
    return this._isClicked;
  }
  getButtonIsDown(A) {
    if (A === 2) {
      this.usesRightClickDown = true;
    }
    return this._buttons.has(A);
  }
};
