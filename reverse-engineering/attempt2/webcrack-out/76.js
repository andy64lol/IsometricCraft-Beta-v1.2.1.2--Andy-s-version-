const n = require("./6.js");
const i = require("./12.js");
const r = require("./2.js");
const o = require("./7.js");
const s = require("./49.js").translateForCamera;
const a = require("./441.js");
const B = require("./17.js");
const c = require("./442.js");
const g = require("./27.js");
class E extends a {
  constructor(A, e) {
    super(e, A.blocks);
    this.customId = "pm-rendered-target";
    this.sprite = A;
    this.renderer = null;
    if (this.runtime) {
      this.renderer = this.runtime.renderer;
    }
    this.drawableID = null;
    this.dragging = false;
    this.effects = {
      color: 0,
      fisheye: 0,
      whirl: 0,
      pixelate: 0,
      mosaic: 0,
      brightness: 0,
      ghost: 0,
      red: 0,
      green: 0,
      blue: 0,
      opaque: 0,
      saturation: 0,
      repeat_x: 0,
      repeat_y: 0,
      tintColor: 16777216,
      horizontal_shear: 0,
      vertical_shear: 0,
    };
    this.isOriginal = true;
    this.isStage = false;
    this.isDisposed = false;
    this.x = 0;
    this.y = 0;
    this.transform = [0, 0];
    this.direction = 90;
    this.draggable = false;
    this.visible = true;
    this.size = 100;
    this.stretch = [100, 100];
    this.currentCostume = 0;
    this.rotationStyle = E.ROTATION_STYLE_ALL_AROUND;
    this.volume = 100;
    this.tempo = 60;
    this.videoTransparency = 50;
    this.videoState = E.VIDEO_STATE.ON;
    this.textToSpeechLanguage = null;
    this.onTargetMoved = null;
    this.onTargetVisualChange = null;
    this.interpolationData = null;
    this.cameraBound = "default";
  }
  cameraUpdateEvent() {
    const A = this._getRenderedDirectionAndScale();
    const e = A.direction;
    const t = A.scale;
    const n = this._translatePossitionToCamera();
    this.renderer.updateDrawablePosition(this.drawableID, n);
    this.renderer.updateDrawableDirectionScale(
      this.drawableID,
      e,
      t,
      this.transform,
    );
    this.renderer.updateDrawableVisible(this.drawableID, this.visible);
  }
  initDrawable(A) {
    if (this.renderer) {
      this.drawableID = this.renderer.createDrawable(A);
    }
    if (!this.isOriginal) {
      this.runtime.startHats("control_start_as_clone", null, this);
    }
  }
  get audioPlayer() {
    console.warn(
      "get audioPlayer deprecated, please update to use .sprite.soundBank methods",
    );
    console.warn(new Error("stack for debug").stack);
    const A = this.sprite.soundBank;
    const e = {
      playSound: (e) => A.play(this, e),
    };
    Object.defineProperty(this, "audioPlayer", {
      configurable: false,
      enumerable: true,
      writable: false,
      value: e,
    });
    return e;
  }
  initAudio() {}
  static get ROTATION_STYLE_ALL_AROUND() {
    return "all around";
  }
  static get ROTATION_STYLE_LOOK_AT() {
    return "look at";
  }
  static get ROTATION_STYLE_LEFT_RIGHT() {
    return "left-right";
  }
  static get ROTATION_STYLE_UP_DOWN() {
    return "up-down";
  }
  static get ROTATION_STYLE_NONE() {
    return "don't rotate";
  }
  static get VIDEO_STATE() {
    return {
      OFF: "off",
      ON: "on",
      ON_FLIPPED: "on-flipped",
    };
  }
  emitVisualChange() {
    if (this.onTargetVisualChange) {
      this.onTargetVisualChange(this);
    }
  }
  bindToCamera(A) {
    this.cameraBound = A;
    this.updateAllDrawableProperties();
  }
  removeCameraBinding() {
    this.cameraBound = null;
    this.updateAllDrawableProperties();
  }
  _translatePossitionToCamera() {
    if (this.cameraBound) {
      return s(this.runtime, this.cameraBound, this.x, this.y);
    } else {
      return [this.x, this.y];
    }
  }
  setXY(A, e, t, n) {
    if (this.isStage) {
      return;
    }
    if (this.dragging && !t) {
      return;
    }
    const i = this.x;
    const r = this.y;
    if (this.renderer) {
      const t =
        this.runtime.runtimeOptions.fencing && !n
          ? this.renderer.getFencedPositionOfDrawable(this.drawableID, [A, e])
          : [A, e];
      this.x = t[0];
      this.y = t[1];
      this.renderer.updateDrawablePosition(
        this.drawableID,
        this._translatePossitionToCamera(),
      );
      if (this.visible) {
        this.emitVisualChange();
        this.runtime.requestRedraw();
      }
    } else {
      this.x = A;
      this.y = e;
    }
    if (this.onTargetMoved) {
      this.onTargetMoved(this, i, r, t);
    }
    this.runtime.requestTargetsUpdate(this);
  }
  _getRenderedDirectionAndScale() {
    const A = this.runtime.getCamera(this.cameraBound);
    let e = this.direction;
    let t = [this.size, this.size];
    if (this.rotationStyle === E.ROTATION_STYLE_NONE) {
      e = 90;
    } else if (this.rotationStyle === E.ROTATION_STYLE_LEFT_RIGHT) {
      e = 90;
      t = [(this.direction < 0 ? -1 : 1) * this.size, this.size];
    } else if (this.rotationStyle === E.ROTATION_STYLE_UP_DOWN) {
      e = 90;
      const A = this.direction > 90 || this.direction < -90 ? -1 : 1;
      t = [this.size, A * this.size];
    } else if (this.rotationStyle === E.ROTATION_STYLE_LOOK_AT) {
      const A = this.direction < 0 ? -1 : 1;
      t = [this.size, A * this.size];
    }
    t[0] *= this.stretch[0] / 100;
    t[1] *= this.stretch[1] / 100;
    if (this.cameraBound) {
      t[0] *= A.scale;
      t[1] *= A.scale;
      e -= A.dir;
    }
    return {
      direction: e,
      scale: t,
      stretch: this.stretch,
    };
  }
  setStretch(A, e) {
    if (!this.isStage) {
      this.stretch = [A, e];
      if (this.renderer) {
        const A = this._getRenderedDirectionAndScale();
        const e = A.direction;
        const t = A.scale;
        this.renderer.updateDrawableDirectionScale(
          this.drawableID,
          e,
          t,
          this.transform,
        );
        if (this.visible) {
          this.emitVisualChange();
          this.runtime.requestRedraw();
        }
      }
      this.runtime.requestTargetsUpdate(this);
    }
  }
  setDirection(A) {
    if (!this.isStage && isFinite(A)) {
      this.direction = this.runtime.runtimeOptions.disableDirectionClamping
        ? A
        : n.wrapClamp(A, -179, 180);
      if (this.renderer) {
        const A = this._getRenderedDirectionAndScale();
        const e = A.direction;
        const t = A.scale;
        this.renderer.updateDrawableDirectionScale(
          this.drawableID,
          e,
          t,
          this.transform,
        );
        if (this.visible) {
          this.emitVisualChange();
          this.runtime.requestRedraw();
        }
      }
      this.runtime.requestTargetsUpdate(this);
    }
  }
  setDraggable(A) {
    if (!this.isStage) {
      this.draggable = !!A;
      this.runtime.requestTargetsUpdate(this);
    }
  }
  setVisible(A) {
    if (!this.isStage) {
      this.visible = !!A;
      if (this.renderer) {
        this.renderer.updateDrawableVisible(this.drawableID, this.visible);
        if (this.visible) {
          this.emitVisualChange();
          this.runtime.requestRedraw();
        }
      }
      this.runtime.requestTargetsUpdate(this);
    }
  }
  setSize(A) {
    if (!this.isStage) {
      if (this.renderer) {
        this.size = Math.max(0, A);
        const e = this._getRenderedDirectionAndScale();
        const t = e.direction;
        const n = e.scale;
        this.renderer.updateDrawableDirectionScale(
          this.drawableID,
          t,
          n,
          this.transform,
        );
        if (this.visible) {
          this.emitVisualChange();
          this.runtime.requestRedraw();
        }
      } else {
        this.size = A;
      }
      this.runtime.requestTargetsUpdate(this);
    }
  }
  setEffect(A, e) {
    if (this.effects.hasOwnProperty(A)) {
      this.effects[A] = e;
      if (this.renderer) {
        this.renderer.updateDrawableEffect(this.drawableID, A, e);
        if (this.visible) {
          this.emitVisualChange();
          this.runtime.requestRedraw();
        }
      }
    }
  }
  clearEffects() {
    for (const A in this.effects) {
      if (this.effects.hasOwnProperty(A)) {
        this.effects[A] = 0;
      }
    }
    if (this.renderer) {
      for (const A in this.effects) {
        if (this.effects.hasOwnProperty(A)) {
          this.renderer.updateDrawableEffect(this.drawableID, A, 0);
        }
      }
      if (this.visible) {
        this.emitVisualChange();
        this.runtime.requestRedraw();
      }
    }
  }
  setCostume(A) {
    if ((A = Math.round(A)) === Infinity || A === -Infinity || !A) {
      A = 0;
    }
    this.currentCostume = n.wrapClamp(A, 0, this.sprite.costumes.length - 1);
    if (this.renderer) {
      const A = this.sprite.costumes[this.currentCostume];
      this.renderer.updateDrawableSkinId(this.drawableID, A.skinId);
      if (this.visible) {
        this.emitVisualChange();
        this.runtime.requestRedraw();
      }
    }
    this.runtime.requestTargetsUpdate(this);
  }
  addCostume(A, e) {
    if (typeof e != "number" || isNaN(e)) {
      this.sprite.addCostumeAt(A, this.sprite.costumes.length);
    } else {
      this.sprite.addCostumeAt(A, e);
    }
  }
  renameCostume(A, e) {
    const t = this.sprite.costumes.filter((e, t) => A !== t).map((A) => A.name);
    const n = this.getCostumes()[A].name;
    const r = i.unusedName(e, t);
    this.getCostumes()[A].name = r;
    if (this.isStage) {
      const A = this.runtime.targets;
      for (let e = 0; e < A.length; e++) {
        A[e].blocks.updateAssetName(n, r, "backdrop");
      }
    } else {
      this.blocks.updateAssetName(n, r, "costume");
    }
  }
  deleteCostume(A) {
    const e = this.sprite.costumes.length;
    if (e === 1) {
      return null;
    }
    if (A < 0 || A >= e) {
      return null;
    }
    const t = this.sprite.deleteCostumeAt(A);
    if (A === this.currentCostume && A === e - 1) {
      this.setCostume(A - 1);
    } else if (A < this.currentCostume) {
      this.setCostume(this.currentCostume - 1);
    } else {
      this.setCostume(this.currentCostume);
    }
    this.runtime.requestTargetsUpdate(this);
    return t;
  }
  addSound(A, e) {
    const t = this.sprite.sounds.map((A) => A.name);
    A.name = i.unusedName(A.name, t);
    if (typeof e != "number" || isNaN(e)) {
      this.sprite.sounds.push(A);
    } else {
      this.sprite.sounds.splice(e, 0, A);
    }
  }
  renameSound(A, e) {
    const t = this.sprite.sounds.filter((e, t) => A !== t).map((A) => A.name);
    const n = this.sprite.sounds[A].name;
    const r = i.unusedName(e, t);
    this.sprite.sounds[A].name = r;
    this.blocks.updateAssetName(n, r, "sound");
  }
  deleteSound(A) {
    if (A < 0 || A >= this.sprite.sounds.length) {
      return null;
    }
    const e = this.sprite.sounds.splice(A, 1)[0];
    this.runtime.requestTargetsUpdate(this);
    return e;
  }
  setRotationStyle(A) {
    if (A === E.ROTATION_STYLE_NONE) {
      this.rotationStyle = E.ROTATION_STYLE_NONE;
    } else if (A === E.ROTATION_STYLE_ALL_AROUND) {
      this.rotationStyle = E.ROTATION_STYLE_ALL_AROUND;
    } else if (A === E.ROTATION_STYLE_LEFT_RIGHT) {
      this.rotationStyle = E.ROTATION_STYLE_LEFT_RIGHT;
    } else if (A === E.ROTATION_STYLE_UP_DOWN) {
      this.rotationStyle = E.ROTATION_STYLE_UP_DOWN;
    } else if (A === E.ROTATION_STYLE_LOOK_AT) {
      this.rotationStyle = E.ROTATION_STYLE_LOOK_AT;
    }
    if (this.renderer) {
      const A = this._getRenderedDirectionAndScale();
      const e = A.direction;
      const t = A.scale;
      this.renderer.updateDrawableDirectionScale(
        this.drawableID,
        e,
        t,
        this.transform,
      );
      if (this.visible) {
        this.emitVisualChange();
        this.runtime.requestRedraw();
      }
    }
    this.runtime.requestTargetsUpdate(this);
  }
  getCostumeIndexByName(A) {
    const e = this.getCostumes();
    for (let t = 0; t < e.length; t++) {
      if (e[t].name === A) {
        return t;
      }
    }
    return -1;
  }
  getCurrentCostume() {
    return this.getCostumes()[this.currentCostume];
  }
  getCostumes() {
    return this.sprite.costumes;
  }
  reorderCostume(A, e) {
    if (
      (e = n.clamp(e, 0, this.sprite.costumes.length - 1)) ===
      (A = n.clamp(A, 0, this.sprite.costumes.length - 1))
    ) {
      return false;
    }
    const t = this.getCurrentCostume();
    const i = this.sprite.costumes[A];
    this.sprite.deleteCostumeAt(A);
    this.addCostume(i, e);
    this.currentCostume = this.getCostumeIndexByName(t.name);
    return true;
  }
  reorderSound(A, e) {
    if (
      (e = n.clamp(e, 0, this.sprite.sounds.length - 1)) ===
      (A = n.clamp(A, 0, this.sprite.sounds.length - 1))
    ) {
      return false;
    }
    const t = this.sprite.sounds[A];
    this.deleteSound(A);
    this.addSound(t, e);
    return true;
  }
  getSounds() {
    return this.sprite.sounds;
  }
  getSoundIndexByName(A) {
    const e = this.getSounds();
    for (let t = 0; t < e.length; t++) {
      if (e[t].name === A) {
        return t;
      }
    }
    return -1;
  }
  updateAllDrawableProperties() {
    if (this.renderer) {
      const A = this._getRenderedDirectionAndScale();
      const e = A.direction;
      const t = A.scale;
      const n = this._translatePossitionToCamera();
      this.renderer.updateDrawablePosition(this.drawableID, n);
      this.renderer.updateDrawableDirectionScale(
        this.drawableID,
        e,
        t,
        this.transform,
      );
      this.renderer.updateDrawableVisible(this.drawableID, this.visible);
      const i = this.getCostumes()[this.currentCostume];
      this.renderer.updateDrawableSkinId(this.drawableID, i.skinId);
      for (const A in this.effects) {
        if (this.effects.hasOwnProperty(A)) {
          this.renderer.updateDrawableEffect(
            this.drawableID,
            A,
            this.effects[A],
          );
        }
      }
      if (this.visible) {
        this.emitVisualChange();
        this.runtime.requestRedraw();
      }
    }
    this.runtime.requestTargetsUpdate(this);
  }
  getName() {
    return this.sprite.name;
  }
  isSprite() {
    return !this.isStage && this.isOriginal;
  }
  getBounds() {
    if (this.renderer) {
      return this.runtime.renderer.getBounds(this.drawableID);
    } else {
      return null;
    }
  }
  getBoundsForBubble() {
    if (this.renderer) {
      return this.runtime.renderer.getBoundsForBubble(this.drawableID);
    } else {
      return null;
    }
  }
  isTouchingObject(A, e) {
    if (A === "_mouse_") {
      if (!this.runtime.ioDevices.mouse) {
        return false;
      }
      const A = this.runtime.ioDevices.mouse.getClientX();
      const e = this.runtime.ioDevices.mouse.getClientY();
      return this.isTouchingPoint(A, e);
    }
    if (A === "_edge_") {
      return this.isTouchingEdge();
    } else if (e) {
      return this.isTouchingSpriteUnoriginals(A);
    } else {
      return this.isTouchingSprite(A);
    }
  }
  isTouchingPoint(A, e) {
    return (
      !!this.renderer && this.renderer.drawableTouching(this.drawableID, A, e)
    );
  }
  isTouchingEdge() {
    if (this.renderer) {
      const A = this.runtime.stageWidth;
      const e = this.runtime.stageHeight;
      const t = this.getBounds();
      if (
        t.left < -A / 2 ||
        t.right > A / 2 ||
        t.top > e / 2 ||
        t.bottom < -e / 2
      ) {
        return true;
      }
    }
    return false;
  }
  isTouchingSprite(A) {
    A = r.toString(A);
    const e = this.runtime.getSpriteTargetByName(A);
    if (!e || !this.renderer) {
      return false;
    }
    const t = e.sprite.clones
      .filter((A) => !A.dragging)
      .map((A) => A.drawableID);
    return this.renderer.isTouchingDrawables(this.drawableID, t);
  }
  isTouchingTarget(A) {
    A = r.toString(A);
    const e = this.runtime.getTargetById(A);
    return (
      !!e &&
      !!this.renderer &&
      !e.dragging &&
      this.renderer.isTouchingDrawables(this.drawableID, [e.drawableID])
    );
  }
  isTouchingSpriteUnoriginals(A) {
    A = r.toString(A);
    const e = this.runtime.getSpriteTargetByName(A);
    if (!e || !this.renderer) {
      return false;
    }
    const t = e.sprite.clones
      .filter((A) => !A.dragging && !A.isOriginal)
      .map((A) => A.drawableID);
    return this.renderer.isTouchingDrawables(this.drawableID, t);
  }
  spriteTouchingPoint(A) {
    A = r.toString(A);
    const e = this.runtime.getSpriteTargetByName(A);
    if (!e || !this.renderer) {
      return null;
    }
    const t = e.sprite.clones
      .filter((A) => !A.dragging)
      .map((A) => A.drawableID);
    return this.renderer.getTouchingDrawablesPoint(this.drawableID, t);
  }
  isTouchingColor(A) {
    return !!this.renderer && this.renderer.isTouchingColor(this.drawableID, A);
  }
  colorIsTouchingColor(A, e) {
    return (
      !!this.renderer && this.renderer.isTouchingColor(this.drawableID, A, e)
    );
  }
  getLayerOrder() {
    if (this.renderer) {
      return this.renderer.getDrawableOrder(this.drawableID);
    } else {
      return null;
    }
  }
  goToFront() {
    if (this.renderer) {
      this.renderer.setDrawableOrder(this.drawableID, Infinity, B.SPRITE_LAYER);
    }
    this.runtime.setExecutablePosition(this, Infinity);
  }
  goToBack() {
    if (this.renderer) {
      this.renderer.setDrawableOrder(
        this.drawableID,
        -Infinity,
        B.SPRITE_LAYER,
        false,
      );
    }
    this.runtime.setExecutablePosition(this, -Infinity);
  }
  goForwardLayers(A) {
    if (this.renderer) {
      this.renderer.setDrawableOrder(this.drawableID, A, B.SPRITE_LAYER, true);
    }
    this.runtime.moveExecutable(this, A);
  }
  goBackwardLayers(A) {
    if (this.renderer) {
      this.renderer.setDrawableOrder(this.drawableID, -A, B.SPRITE_LAYER, true);
    }
    this.runtime.moveExecutable(this, -A);
  }
  goBehindOther(A) {
    if (this.renderer) {
      const e = this.renderer.setDrawableOrder(
        A.drawableID,
        0,
        B.SPRITE_LAYER,
        true,
      );
      this.renderer.setDrawableOrder(this.drawableID, e, B.SPRITE_LAYER);
    }
    const e = this.runtime.executableTargets.indexOf(A);
    this.runtime.setExecutablePosition(this, e);
  }
  keepInFence(A, e, t) {
    let n = t;
    n ||= {
      left: -this.runtime.stageWidth / 2,
      right: this.runtime.stageWidth / 2,
      top: this.runtime.stageHeight / 2,
      bottom: -this.runtime.stageHeight / 2,
    };
    const i = this.getBounds();
    if (!i) {
      return;
    }
    i.left += A - this.x;
    i.right += A - this.x;
    i.top += e - this.y;
    i.bottom += e - this.y;
    let r = 0;
    let o = 0;
    if (i.left < n.left) {
      r += n.left - i.left;
    }
    if (i.right > n.right) {
      r += n.right - i.right;
    }
    if (i.top > n.top) {
      o += n.top - i.top;
    }
    if (i.bottom < n.bottom) {
      o += n.bottom - i.bottom;
    }
    return [A + r, e + o];
  }
  makeClone() {
    if (!this.runtime.clonesAvailable() || this.isStage) {
      return null;
    }
    this.runtime.changeCloneCounter(1);
    const A = this.sprite.createClone();
    A.x = this.x;
    A.y = this.y;
    A.direction = this.direction;
    A.draggable = this.draggable;
    A.visible = this.visible;
    A.size = this.size;
    A.stretch = this.stretch;
    A.currentCostume = this.currentCostume;
    A.rotationStyle = this.rotationStyle;
    A.effects = o.simple(this.effects);
    A.variables = this.duplicateVariables();
    A.cameraBound = this.cameraBound;
    A._edgeActivatedHatValues = o.simple(this._edgeActivatedHatValues);
    A.initDrawable(B.SPRITE_LAYER);
    A.updateAllDrawableProperties();
    return A;
  }
  duplicate() {
    return this.sprite.duplicate().then((A) => {
      const e = A.createClone();
      e.x = ((Math.random() - 0.5) * 400) / 2;
      e.y = ((Math.random() - 0.5) * 300) / 2;
      e.direction = this.direction;
      e.draggable = this.draggable;
      e.visible = this.visible;
      e.size = this.size;
      e.stretch = this.stretch;
      e.currentCostume = this.currentCostume;
      e.rotationStyle = this.rotationStyle;
      e.effects = JSON.parse(JSON.stringify(this.effects));
      e.variables = this.duplicateVariables(e.blocks);
      e.cameraBound = this.cameraBound;
      e.updateAllDrawableProperties();
      return e;
    });
  }
  onGreenFlag() {
    this.clearEffects();
  }
  onStopAll() {
    this.clearEffects();
  }
  postSpriteInfo(A) {
    const e = A.hasOwnProperty("force") ? A.force : null;
    const t = A.hasOwnProperty("x");
    const n = A.hasOwnProperty("y");
    if (t || n) {
      this.setXY(t ? A.x : this.x, n ? A.y : this.y, e);
    }
    if (A.hasOwnProperty("direction")) {
      this.setDirection(A.direction);
    }
    if (A.hasOwnProperty("draggable")) {
      this.setDraggable(A.draggable);
    }
    if (A.hasOwnProperty("rotationStyle")) {
      this.setRotationStyle(A.rotationStyle);
    }
    if (A.hasOwnProperty("visible")) {
      this.setVisible(A.visible);
    }
    if (A.hasOwnProperty("size")) {
      this.setSize(A.size);
    }
  }
  startDrag() {
    this.dragging = true;
  }
  stopDrag() {
    this.dragging = false;
  }
  toJSON() {
    const A = this.getCostumes();
    return {
      id: this.id,
      name: this.getName(),
      isStage: this.isStage,
      isDisposed: this.isDisposed,
      x: this.x,
      y: this.y,
      size: this.size,
      direction: this.direction,
      draggable: this.draggable,
      currentCostume: this.currentCostume,
      costume: A[this.currentCostume],
      costumeCount: A.length,
      visible: this.visible,
      rotationStyle: this.rotationStyle,
      comments: this.comments,
      blocks: this.blocks._blocks,
      variables: this.variables,
      costumes: A,
      sounds: this.getSounds(),
      textToSpeechLanguage: this.textToSpeechLanguage,
      tempo: this.tempo,
      volume: this.volume,
      videoTransparency: this.videoTransparency,
      videoState: this.videoState,
      extensionStorage: this.extensionStorage,
    };
  }
  dispose() {
    this.runtime.removeListener("CAMERA_CHANGED", this.cameraUpdateEvent);
    if (!this.isOriginal) {
      this.runtime.changeCloneCounter(-1);
    }
    this.isDisposed = true;
    this.runtime.stopForTarget(this);
    this.runtime.removeExecutable(this);
    this.sprite.removeClone(this);
    if (this.renderer && this.drawableID !== null) {
      this.renderer.destroyDrawable(
        this.drawableID,
        this.isStage ? B.BACKGROUND_LAYER : B.SPRITE_LAYER,
      );
      if (this.visible) {
        this.emitVisualChange();
        this.runtime.requestRedraw();
      }
    }
  }
  getCostumeType(A) {
    const e = this;
    const t = this.getCostumes()[A];
    if (t) {
      t.customId = "pm-costume-asset";
      Object.defineProperty(t, "_monitorUpToDate", {
        get() {
          return (
            this._oldName === this.name &&
            this._oldSizeX === this.size[0] &&
            this._oldSizeY === this.size[1] &&
            this._oldAssetId === this.assetId &&
            this._oldIndex === e.getCostumeIndexByName(this.name)
          );
        },
      });
      t.toReporterContent = function () {
        this._oldName = this.name;
        this._oldSizeX = this.size[0];
        this._oldSizeY = this.size[1];
        this._oldAssetId = this.assetId;
        this._oldIndex = e.getCostumeIndexByName(this.name);
        const A = document.createElement("div");
        A.innerHTML = `<div style="
                box-sizing: border-box;
                width: 5rem;
                height: 5rem;
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                font-size: 0.625rem;
                overflow: hidden;
                border: 2px solid hsla(0, 0%, 0%, 0.15);
                border-radius: 0.5rem;
                color: hsla(225, 15%, 40%, 1);
                user-select: none;
            ">
                <div style="
                    width: 100%; 
                    height: 100%; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center;
                ">
                    <div style="
                        position: absolute; 
                        font-weight: bold; 
                        left: 0.45rem; 
                        top: 0.55rem; 
                        width: 1em; 
                        height: 1em;
                        white-space: nowrap;
                    ">
                        ${g((e.getCostumeIndexByName(this.name) + 1 || "X").toString())}
                    </div>
                    <img 
                        style="max-width: 32px; max-height: 32px;" 
                        src="${g(c(this.asset))}"
                    ></img>
                </div>
                <div style="padding: 0.25rem; text-overflow: ellipsis; white-space: nowrap;">
                    ${g(this.name)}
                    <div style="font-size: 0.5rem; margin-top: 0.125rem">
                        ${g(Math.round(this.size[0]).toString())} x ${g(Math.round(this.size[1]).toString())}
                    </div>
                </div>
            </div>`;
        return A;
      };
      return t;
    }
  }
  getSoundType(A) {
    const e = this;
    const t = this.getSounds()[A];
    if (t) {
      t.customId = "pm-sound-asset";
      Object.defineProperty(t, "_monitorUpToDate", {
        get() {
          return (
            this._oldName === this.name &&
            this._oldAssetId === this.assetId &&
            this._oldSampleRate === this.rate &&
            this._oldSampleCount === this.sampleCount &&
            this._oldIndex === e.getSoundIndexByName(this.name)
          );
        },
      });
      t.toReporterContent = function () {
        this._oldName = this.name;
        this._oldAssetId = this.assetId;
        this._oldSampleRate = this.rate;
        this._oldSampleCount = this.sampleCount;
        this._oldIndex = e.getSoundIndexByName(this.name);
        const A = document.createElement("div");
        A.innerHTML = `<div style="
                box-sizing: border-box;
                width: 5rem;
                height: 5rem;
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                font-size: 0.625rem;
                overflow: hidden;
                border: 2px solid hsla(0, 0%, 0%, 0.15);
                border-radius: 0.5rem;
                color: hsla(225, 15%, 40%, 1);
                user-select: none;
            ">
                <div style="
                    width: 100%; 
                    height: 100%; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center;
                ">
                    <div style="
                        position: absolute; 
                        font-weight: bold; 
                        left: 0.45rem; 
                        top: 0.55rem; 
                        width: 1em; 
                        height: 1em;
                        white-space: nowrap;
                    ">
                        ${g((e.getSoundIndexByName(this.name) + 1 || "X").toString())}
                    </div>
                    <img 
                        style="max-width: 32px; max-height: 32px;" 
                        src="static/assets/63e5827c1506216bd7c9927a4e5eb558.svg"
                    ></img>
                </div>
                <div style="padding: 0.25rem; text-overflow: ellipsis; white-space: nowrap;">
                    ${g(this.name)}
                    <div style="font-size: 0.5rem; margin-top: 0.125rem">
                        ${g((this.sampleCount / this.rate).toFixed(2))}
                    </div>
                </div>
            </div>`;
        return A;
      };
      return t;
    }
  }
  get _monitorUpToDate() {
    return (
      this._oldName === this.getName() &&
      this._oldCostumeIdx === this.currentCostume &&
      this._oldCostumeAssetId === this.getCurrentCostume().assetId
    );
  }
  toString() {
    return this.getName();
  }
  toReporterContent() {
    this._oldName = this.getName();
    this._oldCostumeIdx = this.currentCostume;
    this._oldCostumeAssetId = this.getCurrentCostume().assetId;
    const A = document.createElement("div");
    A.innerHTML = `<div style="
            box-sizing: border-box;
            width: 4rem;
            height: 4rem;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            font-size: 0.625rem;
            overflow: hidden;
            cursor: pointer;
            border: 2px solid hsla(0, 0%, 0%, 0.15);
            border-radius: 0.5rem;
            color: hsla(225, 15%, 40%, 1);
            user-select: none;
        ">
            <div style="
                width: 100%; 
                height: 100%; 
                display: flex; 
                align-items: center; 
                justify-content: center;
            ">
                <img 
                    style="max-width: 32px; max-height: 32px;" 
                    src="${g(c(this.getCurrentCostume().asset))}"
                ></img>
            </div>
            <div style="padding: 0.25rem; text-overflow: ellipsis; white-space: nowrap;">
                ${g(this.getName())}
            </div>
        </div>`;
    A.onclick = () => this.runtime.vm.setEditingTarget(this.id);
    return A;
  }
}
module.exports = E;
