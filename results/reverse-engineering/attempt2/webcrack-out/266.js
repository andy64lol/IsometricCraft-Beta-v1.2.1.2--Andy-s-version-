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
const o = require("./8.js");
const s = require("./7.js");
const a = require("./9.js");
const B = require("./17.js");
const c = require("./42.js");
const g = require("./6.js");
class E {
  constructor(A) {
    this.runtime = A;
    this._onTargetChanged = this._onTargetChanged.bind(this);
    this._onResetBubbles = this._onResetBubbles.bind(this);
    this._onTargetWillExit = this._onTargetWillExit.bind(this);
    this._updateBubble = this._updateBubble.bind(this);
    this.SAY_BUBBLE_LIMITdefault = 330;
    this.SAY_BUBBLE_LIMIT = this.SAY_BUBBLE_LIMITdefault;
    this.defaultBubble = {
      MAX_LINE_WIDTH: 170,
      MIN_WIDTH: 50,
      STROKE_WIDTH: 4,
      PADDING: 10,
      CORNER_RADIUS: 16,
      TAIL_HEIGHT: 12,
      FONT: "Helvetica",
      FONT_SIZE: 14,
      FONT_HEIGHT_RATIO: 0.9,
      LINE_HEIGHT: 16,
      COLORS: {
        BUBBLE_FILL: "white",
        BUBBLE_STROKE: "rgba(0, 0, 0, 0.15)",
        TEXT_FILL: "#575E75",
      },
    };
    this.runtime.on("PROJECT_STOP_ALL", this._onResetBubbles);
    this.runtime.on("targetWasRemoved", this._onTargetWillExit);
    this.runtime.on(E.SAY_OR_THINK, this._updateBubble);
  }
  static get DEFAULT_BUBBLE_STATE() {
    return {
      drawableId: null,
      onSpriteRight: true,
      skinId: null,
      text: "",
      type: "say",
      usageId: null,
      props: this.defaultBubble,
    };
  }
  static get STATE_KEY() {
    return "Scratch.looks";
  }
  static get SAY_OR_THINK() {
    return "SAY";
  }
  static get EFFECT_GHOST_LIMIT() {
    return {
      min: 0,
      max: 100,
    };
  }
  static get EFFECT_BRIGHTNESS_LIMIT() {
    return {
      min: -100,
      max: 100,
    };
  }
  _getBubbleState(A) {
    let e = A.getCustomState(E.STATE_KEY);
    if (!e) {
      e = s.simple(E.DEFAULT_BUBBLE_STATE);
      A.setCustomState(E.STATE_KEY, e);
    }
    return e;
  }
  _resetBubbles(A) {
    const e = this._getBubbleState(A);
    this.SAY_BUBBLE_LIMIT = this.SAY_BUBBLE_LIMITdefault;
    e.props = structuredClone(this.defaultBubble);
  }
  _setBubbleProperty(A, e, t) {
    const n = this._getBubbleState(A);
    n.props ||= structuredClone(this.defaultBubble);
    e.forEach((A, e) => {
      if (A.startsWith("COLORS")) {
        n.props.COLORS[A.split(".")[1]] = t[e];
      } else {
        n.props[A] = t[e];
      }
    });
    A.setCustomState(E.STATE_KEY, n);
  }
  _onTargetChanged(A) {
    if (this._getBubbleState(A).drawableId) {
      this._positionBubble(A);
    }
  }
  _onTargetWillExit(A) {
    const e = this._getBubbleState(A);
    if (e.drawableId && e.skinId) {
      this.runtime.renderer.destroyDrawable(e.drawableId, B.SPRITE_LAYER);
      this.runtime.renderer.destroySkin(e.skinId);
      e.drawableId = null;
      e.skinId = null;
      this.runtime.requestRedraw();
    }
    A.onTargetVisualChange = null;
  }
  _onResetBubbles() {
    for (let A = 0; A < this.runtime.targets.length; A++) {
      this._getBubbleState(this.runtime.targets[A]).text = "";
      this._onTargetWillExit(this.runtime.targets[A]);
    }
    clearTimeout(this._bubbleTimeout);
  }
  _positionBubble(A) {
    if (!A.visible) {
      return;
    }
    const e = this._getBubbleState(A);
    const t = n(this.runtime.renderer.getCurrentSkinSize(e.drawableId), 2);
    const i = t[0];
    const r = t[1];
    let o;
    try {
      o = A.getBoundsForBubble();
    } catch (e) {
      o = {
        left: A.x,
        right: A.x,
        top: A.y,
        bottom: A.y,
      };
    }
    const s = this.runtime.renderer.getNativeSize();
    const a = {
      left: -s[0] / 2,
      right: s[0] / 2,
      top: s[1] / 2,
      bottom: -s[1] / 2,
    };
    if (e.onSpriteRight && i + o.right > a.right && o.left - i > a.left) {
      e.onSpriteRight = false;
      this._renderBubble(A);
    } else if (
      !e.onSpriteRight &&
      o.left - i < a.left &&
      i + o.right < a.right
    ) {
      e.onSpriteRight = true;
      this._renderBubble(A);
    } else {
      this.runtime.renderer.updateDrawablePosition(e.drawableId, [
        e.onSpriteRight
          ? Math.max(a.left, Math.min(a.right - i, o.right))
          : Math.min(a.right - i, Math.max(a.left, o.left - i)),
        Math.min(a.top, o.bottom + r),
      ]);
      this.runtime.requestRedraw();
    }
  }
  _renderBubble(A) {
    if (!this.runtime.renderer) {
      return;
    }
    const e = this._getBubbleState(A);
    const t = e.type;
    const n = e.text;
    const i = e.onSpriteRight;
    if (A.visible && n !== "") {
      if (e.skinId) {
        this.runtime.renderer.updateTextSkin(e.skinId, t, n, i, e.props);
      } else {
        A.onTargetVisualChange = this._onTargetChanged;
        e.drawableId = this.runtime.renderer.createDrawable(B.SPRITE_LAYER);
        e.skinId = this.runtime.renderer.createTextSkin(
          t,
          n,
          e.onSpriteRight,
          e.props,
        );
        this.runtime.renderer.updateDrawableSkinId(e.drawableId, e.skinId);
      }
      this._positionBubble(A);
    } else {
      this._onTargetWillExit(A);
    }
  }
  _formatBubbleText(A) {
    if (A === "") {
      return A;
    } else {
      if (typeof A == "number" && Math.abs(A) >= 0.01 && A % 1 != 0) {
        A = A.toFixed(2);
      }
      return (A = String(A).slice(0, this.SAY_BUBBLE_LIMIT));
    }
  }
  _updateBubble(A, e, t) {
    const n = this._getBubbleState(A);
    n.type = e;
    n.text = this._formatBubbleText(t);
    n.usageId = a();
    this._renderBubble(A);
  }
  _percentToRatio(A) {
    return A / 100;
  }
  _doesFontSuport(A, e) {
    const t = A + "px " + e;
    return document.fonts.check(t);
  }
  getPrimitives() {
    return {
      looks_say: this.say,
      looks_sayforsecs: this.sayforsecs,
      looks_think: this.think,
      looks_thinkforsecs: this.thinkforsecs,
      looks_setFont: this.setFont,
      looks_setColor: this.setColor,
      looks_setShape: this.setShape,
      looks_show: this.show,
      looks_hide: this.hide,
      looks_getSpriteVisible: this.getSpriteVisible,
      looks_getOtherSpriteVisible: this.getOtherSpriteVisible,
      looks_hideallsprites: () => {},
      looks_switchcostumeto: this.switchCostume,
      looks_switchbackdropto: this.switchBackdrop,
      looks_switchbackdroptoandwait: this.switchBackdropAndWait,
      looks_nextcostume: this.nextCostume,
      looks_nextbackdrop: this.nextBackdrop,
      looks_previouscostume: this.previousCostume,
      looks_previousbackdrop: this.previousBackdrop,
      looks_changeeffectby: this.changeEffect,
      looks_seteffectto: this.setEffect,
      looks_cleargraphiceffects: this.clearEffects,
      looks_getEffectValue: this.getEffectValue,
      looks_changesizeby: this.changeSize,
      looks_setsizeto: this.setSize,
      looks_changestretchby: () => {},
      looks_setstretchto: this.stretchSet,
      looks_gotofrontback: this.goToFrontBack,
      looks_goforwardbackwardlayers: this.goForwardBackwardLayers,
      looks_goTargetLayer: this.goTargetLayer,
      looks_layersSetLayer: this.setSpriteLayer,
      looks_layersGetLayer: this.getSpriteLayer,
      looks_size: this.getSize,
      looks_costumenumbername: this.getCostumeNumberName,
      looks_backdropnumbername: this.getBackdropNumberName,
      looks_setStretch: this.stretchSet,
      looks_changeStretch: this.changeStretch,
      looks_stretchGetX: this.getStretchX,
      looks_stretchGetY: this.getStretchY,
      looks_sayWidth: this.getBubbleWidth,
      looks_sayHeight: this.getBubbleHeight,
      looks_changeVisibilityOfSprite: this.showOrHideSprite,
      looks_changeVisibilityOfSpriteShow: this.showSprite,
      looks_changeVisibilityOfSpriteHide: this.hideSprite,
      looks_stoptalking: this.stopTalking,
      looks_getinputofcostume: this.getCostumeValue,
      looks_tintColor: this.getTintColor,
      looks_setTintColor: this.setTintColor,
    };
  }
  getSpriteLayer(A, e) {
    return e.target.getLayerOrder();
  }
  setSpriteLayer(A, e) {
    const t = e.target;
    const n = r.toNumber(A.NUM);
    const i = t.getLayerOrder();
    t.goForwardLayers(n - i);
  }
  _getBubbleSize(A) {
    const e = this._getBubbleState(A);
    return this.runtime.renderer.getSkinSize(e.skinId);
  }
  getBubbleWidth(A, e) {
    const t = e.target;
    let n = 0;
    try {
      n = this._getBubbleSize(t)[0];
    } catch (A) {
      n = 0;
    }
    return n;
  }
  getBubbleHeight(A, e) {
    const t = e.target;
    let n = 0;
    try {
      n = this._getBubbleSize(t)[1];
    } catch (A) {
      n = 0;
    }
    return n;
  }
  getStretchY(A, e) {
    return e.target._getRenderedDirectionAndScale().stretch[1];
  }
  getStretchX(A, e) {
    return e.target._getRenderedDirectionAndScale().stretch[0];
  }
  stretchSet(A, e) {
    e.target.setStretch(r.toNumber(A.X), r.toNumber(A.Y));
  }
  changeStretch(A, e) {
    let t = n(e.target._getRenderedDirectionAndScale().stretch, 2);
    let i = t[0];
    let o = t[1];
    let s = i + r.toNumber(A.X);
    let a = o + r.toNumber(A.Y);
    e.target.setStretch(s, a);
  }
  setFont(A, e) {
    this._setBubbleProperty(e.target, ["FONT", "FONT_SIZE"], [A.font, A.size]);
  }
  setColor(A, e) {
    const t = Number(A.color);
    if (!isNaN(t)) {
      A.color = o.decimalToHex(t);
    }
    this._setBubbleProperty(e.target, ["COLORS." + A.prop], [A.color]);
  }
  setShape(A, e) {
    if (A.prop !== "texlim") {
      this._setBubbleProperty(e.target, [A.prop], [A.color]);
    } else {
      this.SAY_BUBBLE_LIMIT = Math.max(A.color, 1);
    }
  }
  getMonitored() {
    return {
      looks_size: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_size`,
      },
      looks_stretchGetX: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_stretchGetX`,
      },
      looks_stretchGetY: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_stretchGetY`,
      },
      looks_sayWidth: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_sayWidth`,
      },
      looks_sayHeight: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_sayHeight`,
      },
      looks_getEffectValue: {
        isSpriteSpecific: true,
        getId: (A, e) => c(`${A}_getEffectValue`, e),
      },
      looks_tintColor: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_tintColor`,
      },
      looks_getSpriteVisible: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_getSpriteVisible`,
      },
      looks_layersGetLayer: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_layersGetLayer`,
      },
      looks_costumenumbername: {
        isSpriteSpecific: true,
        getId: (A, e) => c(`${A}_costumenumbername`, e),
      },
      looks_backdropnumbername: {
        getId: (A, e) => c("backdropnumbername", e),
      },
    };
  }
  say(A, e) {
    const t = A.MESSAGE;
    this._say(t, e.target);
  }
  _say(A, e) {
    this.runtime.emit(E.SAY_OR_THINK, e, "say", A);
  }
  stopTalking(A, e) {
    this.say(
      {
        MESSAGE: "",
      },
      e,
    );
  }
  sayforsecs(A, e) {
    this.say(A, e);
    const t = e.target;
    const n = this._getBubbleState(t).usageId;
    return new Promise((e) => {
      this._bubbleTimeout = setTimeout(() => {
        this._bubbleTimeout = null;
        if (this._getBubbleState(t).usageId === n) {
          this._updateBubble(t, "say", "");
        }
        e();
      }, A.SECS * 1000);
    });
  }
  think(A, e) {
    this.runtime.emit(E.SAY_OR_THINK, e.target, "think", A.MESSAGE);
  }
  thinkforsecs(A, e) {
    this.think(A, e);
    const t = e.target;
    const n = this._getBubbleState(t).usageId;
    return new Promise((e) => {
      this._bubbleTimeout = setTimeout(() => {
        this._bubbleTimeout = null;
        if (this._getBubbleState(t).usageId === n) {
          this._updateBubble(t, "think", "");
        }
        e();
      }, A.SECS * 1000);
    });
  }
  show(A, e) {
    e.target.setVisible(true);
    this._renderBubble(e.target);
  }
  hide(A, e) {
    e.target.setVisible(false);
    this._renderBubble(e.target);
  }
  showOrHideSprite(A, e) {
    const t = A.VISIBLE_OPTION;
    const n = r.toString(A.VISIBLE_TYPE).toLowerCase();
    let i;
    i =
      t === "_myself_"
        ? e.target
        : t === "_stage_"
          ? this.runtime.getTargetForStage()
          : this.runtime.getSpriteTargetByName(t);
    if (i) {
      i.setVisible(n === "show");
      this._renderBubble(i);
    }
  }
  showSprite(A, e) {
    this.showOrHideSprite(
      {
        VISIBLE_OPTION: A.VISIBLE_OPTION,
        VISIBLE_TYPE: "show",
      },
      e,
    );
  }
  hideSprite(A, e) {
    this.showOrHideSprite(
      {
        VISIBLE_OPTION: A.VISIBLE_OPTION,
        VISIBLE_TYPE: "hide",
      },
      e,
    );
  }
  getSpriteVisible(A, e) {
    return e.target.visible;
  }
  getOtherSpriteVisible(A, e) {
    const t = A.VISIBLE_OPTION;
    let n;
    n =
      t === "_myself_"
        ? e.target
        : t === "_stage_"
          ? this.runtime.getTargetForStage()
          : this.runtime.getSpriteTargetByName(t);
    if (n) {
      return n.visible;
    }
  }
  getEffectValue(A, e) {
    const t = r.toString(A.EFFECT).toLowerCase();
    const n = e.target.effects;
    if (!n.hasOwnProperty(t)) {
      return 0;
    }
    return r.toNumber(n[t]);
  }
  getTintColor(A, e) {
    const t = e.target.effects;
    if (typeof t.tintColor != "number") {
      return "#ffffff";
    } else {
      return o.decimalToHex(t.tintColor - 1);
    }
  }
  setTintColor(A, e) {
    const t = r.toRgbColorObject(A.color);
    const n = o.rgbToDecimal(t);
    e.target.setEffect("tintColor", n + 1);
  }
  _setCostume(A, e, t) {
    if (typeof e == "number") {
      A.setCostume(t ? e : e - 1);
    } else {
      const n = A.getCostumeIndexByName(e.toString());
      if (n !== -1) {
        A.setCostume(n);
      } else if (e === "next costume") {
        A.setCostume(A.currentCostume + 1);
      } else if (e === "previous costume") {
        A.setCostume(A.currentCostume - 1);
      } else if (e === "random costume") {
        let e = g.inclusiveRandIntWithout(
          0,
          A.sprite.costumes_.length - 1,
          A.currentCostume,
        );
        if (e >= A.sprite.costumes_.length) {
          e = 0;
        }
        A.setCostume(e);
      } else if (!isNaN(e) && !r.isWhiteSpace(e)) {
        A.setCostume(t ? Number(e) : Number(e) - 1);
      }
    }
    return [];
  }
  costumeValueToDefaultNone(A) {
    switch (A) {
      case "width":
      case "height":
      case "rotation center x":
      case "rotation center y":
        return 0;
      default:
        return "";
    }
  }
  getCostumeValue(A, e) {
    let t = 0;
    const n = e.target;
    const i = A.COSTUME;
    const o = r.toString(A.INPUT);
    if (typeof i == "number") {
      t = i === 0 ? 0 : i - 1;
    } else {
      let A = n.isStage ? "backdrop" : "costume";
      switch (r.toString(i)) {
        case "next " + A:
          t = n.currentCostume + 1;
          if (t >= n.sprite.costumes_.length) {
            t = 0;
          }
          break;
        case "previous " + A:
          t = n.currentCostume - 1;
          if (t < 0) {
            t = n.sprite.costumes_.length - 1;
          }
          break;
        case "random " + A:
          t = g.inclusiveRandIntWithout(
            0,
            n.sprite.costumes_.length - 1,
            n.currentCostume,
          );
          if (t >= n.sprite.costumes_.length) {
            t = 0;
          }
          break;
        default:
          t = n.getCostumeIndexByName(r.toString(i));
      }
    }
    if (t < 0) {
      return this.costumeValueToDefaultNone(o);
    }
    if (!n.sprite) {
      return this.costumeValueToDefaultNone(o);
    }
    if (!n.sprite.costumes_) {
      return this.costumeValueToDefaultNone(o);
    }
    const s = n.sprite.costumes_[t];
    if (!s) {
      return this.costumeValueToDefaultNone(o);
    }
    switch (o) {
      case "width":
        return s.size[0];
      case "height":
        return s.size[1];
      case "rotation center x":
        return s.rotationCenterX;
      case "rotation center y":
        return s.rotationCenterY;
      case "drawing mode":
        if (s.dataFormat === "svg") {
          return "Vector";
        } else {
          return "Bitmap";
        }
      default:
        return "";
    }
  }
  _setBackdrop(A, e, t) {
    if (typeof e == "number") {
      A.setCostume(t ? e : e - 1);
    } else {
      const n = A.getCostumeIndexByName(e.toString());
      if (n !== -1) {
        A.setCostume(n);
      } else if (e === "next backdrop") {
        A.setCostume(A.currentCostume + 1);
      } else if (e === "previous backdrop") {
        A.setCostume(A.currentCostume - 1);
      } else if (e === "random backdrop") {
        const e = A.getCostumes().length;
        if (e > 1) {
          const t = 0;
          const n = e - 1;
          const i = A.currentCostume;
          const r = g.inclusiveRandIntWithout(t, n, i);
          A.setCostume(r);
        }
      } else if (!isNaN(e) && !r.isWhiteSpace(e)) {
        A.setCostume(t ? Number(e) : Number(e) - 1);
      }
    }
    const n = A.getCostumes()[A.currentCostume].name;
    return this.runtime.startHats("event_whenbackdropswitchesto", {
      BACKDROP: n,
    });
  }
  switchCostume(A, e) {
    this._setCostume(e.target, A.COSTUME);
  }
  nextCostume(A, e) {
    this._setCostume(e.target, e.target.currentCostume + 1, true);
  }
  previousCostume(A, e) {
    this._setCostume(e.target, e.target.currentCostume - 1, true);
  }
  switchBackdrop(A) {
    this._setBackdrop(this.runtime.getTargetForStage(), A.BACKDROP);
  }
  switchBackdropAndWait(A, e) {
    if (
      !e.stackFrame.startedThreads &&
      ((e.stackFrame.startedThreads = this._setBackdrop(
        this.runtime.getTargetForStage(),
        A.BACKDROP,
      )),
      e.stackFrame.startedThreads.length === 0)
    ) {
      return;
    }
    const t = this;
    if (
      e.stackFrame.startedThreads.some(
        (A) => t.runtime.threads.indexOf(A) !== -1,
      )
    ) {
      if (
        e.stackFrame.startedThreads.every((A) => t.runtime.isWaitingThread(A))
      ) {
        e.yieldTick();
      } else {
        e.yield();
      }
    }
  }
  nextBackdrop() {
    const A = this.runtime.getTargetForStage();
    this._setBackdrop(A, A.currentCostume + 1, true);
  }
  previousBackdrop() {
    const A = this.runtime.getTargetForStage();
    this._setBackdrop(A, A.currentCostume - 1, true);
  }
  clampEffect(A, e) {
    let t = e;
    switch (A) {
      case "ghost":
        t = g.clamp(e, E.EFFECT_GHOST_LIMIT.min, E.EFFECT_GHOST_LIMIT.max);
        break;
      case "brightness":
        t = g.clamp(
          e,
          E.EFFECT_BRIGHTNESS_LIMIT.min,
          E.EFFECT_BRIGHTNESS_LIMIT.max,
        );
    }
    return t;
  }
  changeEffect(A, e) {
    const t = r.toString(A.EFFECT).toLowerCase();
    const n = r.toNumber(A.CHANGE);
    if (!e.target.effects.hasOwnProperty(t)) {
      return;
    }
    let i = n + e.target.effects[t];
    i = this.clampEffect(t, i);
    e.target.setEffect(t, i);
  }
  setEffect(A, e) {
    const t = r.toString(A.EFFECT).toLowerCase();
    let n = r.toNumber(A.VALUE);
    n = this.clampEffect(t, n);
    e.target.setEffect(t, n);
  }
  clearEffects(A, e) {
    e.target.clearEffects();
    this._resetBubbles(e.target);
  }
  changeSize(A, e) {
    const t = r.toNumber(A.CHANGE);
    e.target.setSize(e.target.size + t);
  }
  setSize(A, e) {
    const t = r.toNumber(A.SIZE);
    e.target.setSize(t);
  }
  goToFrontBack(A, e) {
    if (!e.target.isStage) {
      if (A.FRONT_BACK === "front") {
        e.target.goToFront();
      } else {
        e.target.goToBack();
      }
    }
  }
  goForwardBackwardLayers(A, e) {
    if (!e.target.isStage) {
      if (A.FORWARD_BACKWARD === "forward") {
        e.target.goForwardLayers(r.toNumber(A.NUM));
      } else {
        e.target.goBackwardLayers(r.toNumber(A.NUM));
      }
    }
  }
  goTargetLayer(A, e) {
    let t;
    const n = A.VISIBLE_OPTION;
    t =
      n === "_stage_"
        ? this.runtime.getTargetForStage()
        : this.runtime.getSpriteTargetByName(n);
    if (!e.target.isStage && t) {
      if (A.FORWARD_BACKWARD === "infront") {
        e.target.goBehindOther(t);
        e.target.goForwardLayers(1);
      } else {
        e.target.goBehindOther(t);
      }
    }
  }
  getSize(A, e) {
    return Math.round(e.target.size);
  }
  getBackdropNumberName(A) {
    const e = this.runtime.getTargetForStage();
    if (A.NUMBER_NAME === "number") {
      return e.currentCostume + 1;
    } else {
      return e.getCostumes()[e.currentCostume].name;
    }
  }
  getCostumeNumberName(A, e) {
    if (A.NUMBER_NAME === "number") {
      return e.target.currentCostume + 1;
    } else {
      return e.target.getCostumes()[e.target.currentCostume].name;
    }
  }
}
module.exports = E;
