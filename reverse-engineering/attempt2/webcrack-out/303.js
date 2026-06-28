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
const o = require("./4.js");
const s = require("./1.js");
const a = require("./3.js");
const B = require("./8.js");
const c = require("./2.js");
const g = {
  acceptReporters: true,
  items: [
    {
      text: "color",
      value: "color",
    },
    {
      text: "grayscale",
      value: "grayscale",
    },
    {
      text: "brightness",
      value: "brightness",
    },
    {
      text: "contrast",
      value: "contrast",
    },
    {
      text: "ghost",
      value: "ghost",
    },
    {
      text: "blur",
      value: "blur",
    },
    {
      text: "invert",
      value: "invert",
    },
    {
      text: "saturate",
      value: "saturate",
    },
    {
      text: "sepia",
      value: "sepia",
    },
  ],
};
const E = (A, e) => {
  const t = {};
  A.forEach((A) => {
    t[String(A)] = e;
  });
  return t;
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.createdIframe = null;
    this.iframeSettings = {
      x: 0,
      y: 0,
      rotation: 90,
      width: 480,
      height: 360,
      color: "#ffffff",
      opacity: 0,
      clickable: true,
    };
    this.iframeFilters = E(
      g.items.map((A) => A.value),
      0,
    );
    this.iframeLoadedValue = false;
    this.displayWebsiteUrl = "";
    this.runtime.on("PROJECT_STOP_ALL", () => {
      this.RemoveIFrame();
    });
  }
  getInfo() {
    return {
      id: "jgIframe",
      name: "IFrame",
      color1: "#F36518",
      color2: "#E64D18",
      blocks: [
        {
          opcode: "createIframeElement",
          text: o({
            id: "jgIframe.blocks.createIframeElement",
            default: "set new iframe",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.COMMAND,
        },
        {
          opcode: "deleteIframeElement",
          text: o({
            id: "jgIframe.blocks.deleteIframeElement",
            default: "delete iframe",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.COMMAND,
        },
        {
          opcode: "iframeElementExists",
          text: o({
            id: "jgIframe.blocks.iframeElementExists",
            default: "iframe exists?",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.BOOLEAN,
          disableMonitor: true,
        },
        "---",
        "---",
        {
          opcode: "whenIframeIsLoaded",
          text: o({
            id: "jgIframe.blocks.whenIframeIsLoaded",
            default: "when iframe loads site",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.HAT,
        },
        {
          opcode: "setIframeUrl",
          text: o({
            id: "jgIframe.blocks.setIframeUrl",
            default: "set iframe url to [URL]",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.COMMAND,
          arguments: {
            URL: {
              type: a.STRING,
              defaultValue: "https://www.example.com",
            },
          },
        },
        {
          opcode: "setIframePosLeft",
          text: o({
            id: "jgIframe.blocks.setIframePosLeft",
            default: "set iframe x to [X]",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.COMMAND,
          arguments: {
            X: {
              type: a.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "setIframePosTop",
          text: o({
            id: "jgIframe.blocks.setIframePosTop",
            default: "set iframe y to [Y]",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.COMMAND,
          arguments: {
            Y: {
              type: a.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "setIframeSizeWidth",
          text: o({
            id: "jgIframe.blocks.setIframeSizeWidth",
            default: "set iframe width to [WIDTH]",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.COMMAND,
          arguments: {
            WIDTH: {
              type: a.NUMBER,
              defaultValue: 480,
            },
          },
        },
        {
          opcode: "setIframeSizeHeight",
          text: o({
            id: "jgIframe.blocks.setIframeSizeHeight",
            default: "set iframe height to [HEIGHT]",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.COMMAND,
          arguments: {
            HEIGHT: {
              type: a.NUMBER,
              defaultValue: 360,
            },
          },
        },
        {
          opcode: "setIframeRotation",
          text: o({
            id: "jgIframe.blocks.setIframeRotation",
            default: "point iframe in direction [ROTATE]",
            description: "",
          }),
          blockType: s.COMMAND,
          arguments: {
            ROTATE: {
              type: a.ANGLE,
              defaultValue: 90,
            },
          },
        },
        {
          opcode: "setIframeBackgroundColor",
          text: o({
            id: "jgIframe.blocks.setIframeBackgroundColor",
            default: "set iframe background color to [COLOR]",
            description: "",
          }),
          blockType: s.COMMAND,
          arguments: {
            COLOR: {
              type: a.COLOR,
            },
          },
        },
        {
          opcode: "setIframeBackgroundOpacity",
          text: o({
            id: "jgIframe.blocks.setIframeBackgroundOpacity",
            default: "set iframe background transparency to [GHOST]%",
            description: "",
          }),
          blockType: s.COMMAND,
          arguments: {
            GHOST: {
              type: a.NUMBER,
              defaultValue: 100,
            },
          },
        },
        {
          opcode: "setIframeClickable",
          text: o({
            id: "jgIframe.blocks.setIframeClickable",
            default: "toggle iframe to be [USABLE]",
            description: "",
          }),
          blockType: s.COMMAND,
          arguments: {
            USABLE: {
              type: a.STRING,
              menu: "iframeClickable",
            },
          },
        },
        {
          opcode: "showIframeElement",
          text: o({
            id: "jgIframe.blocks.showIframeElement",
            default: "show iframe",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.COMMAND,
        },
        {
          opcode: "hideIframeElement",
          text: o({
            id: "jgIframe.blocks.hideIframeElement",
            default: "hide iframe",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.COMMAND,
        },
        {
          opcode: "getIframeLeft",
          text: o({
            id: "jgIframe.blocks.getIframeLeft",
            default: "iframe x",
            description: "",
          }),
          blockType: s.REPORTER,
        },
        {
          opcode: "getIframeTop",
          text: o({
            id: "jgIframe.blocks.getIframeTop",
            default: "iframe y",
            description: "",
          }),
          blockType: s.REPORTER,
        },
        {
          opcode: "getIframeWidth",
          text: o({
            id: "jgIframe.blocks.getIframeWidth",
            default: "iframe width",
            description: "",
          }),
          blockType: s.REPORTER,
        },
        {
          opcode: "getIframeHeight",
          text: o({
            id: "jgIframe.blocks.getIframeHeight",
            default: "iframe height",
            description: "",
          }),
          blockType: s.REPORTER,
        },
        {
          opcode: "getIframeRotation",
          text: o({
            id: "jgIframe.blocks.getIframeRotation",
            default: "iframe rotation",
            description: "",
          }),
          blockType: s.REPORTER,
        },
        {
          opcode: "getIframeBackgroundColor",
          text: o({
            id: "jgIframe.blocks.getIframeBackgroundColor",
            default: "iframe background color",
            description: "",
          }),
          blockType: s.REPORTER,
        },
        {
          opcode: "getIframeBackgroundOpacity",
          text: o({
            id: "jgIframe.blocks.getIframeBackgroundOpacity",
            default: "iframe background transparency",
            description: "",
          }),
          blockType: s.REPORTER,
        },
        {
          opcode: "getIframeTargetUrl",
          text: o({
            id: "jgIframe.blocks.getIframeTargetUrl",
            default: "iframe target url",
            description: "",
          }),
          blockType: s.REPORTER,
        },
        {
          opcode: "iframeElementIsHidden",
          text: o({
            id: "jgIframe.blocks.iframeElementIsHidden",
            default: "iframe is hidden?",
            description: "im too lazy to write these anymore tbh",
          }),
          blockType: s.BOOLEAN,
          disableMonitor: true,
        },
        {
          opcode: "getIframeClickable",
          text: o({
            id: "jgIframe.blocks.getIframeClickable",
            default: "iframe is interactable?",
            description: "",
          }),
          blockType: s.BOOLEAN,
          disableMonitor: true,
        },
        "---",
        "---",
        {
          opcode: "iframeElementSetEffect",
          text: o({
            id: "jgIframe.blocks.iframeElementSetEffect",
            default: "set [EFFECT] effect on iframe to [AMOUNT]",
            description:
              "YAYYAYAWOOHOOO YEEAAAAAAAAAYAYYAYAWOOHOOO YEEAAAAAAAAA",
          }),
          blockType: s.COMMAND,
          arguments: {
            EFFECT: {
              type: a.STRING,
              menu: "effects",
              defaultValue: "color",
            },
            AMOUNT: {
              type: a.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "iframeElementChangeEffect",
          text: o({
            id: "jgIframe.blocks.iframeElementChangeEffect",
            default: "change [EFFECT] effect on iframe by [AMOUNT]",
            description:
              "YAYYAYAWOOHOOO YEEAAAAAAAAAYAYYAYAWOOHOOO YEEAAAAAAAAA",
          }),
          blockType: s.COMMAND,
          arguments: {
            EFFECT: {
              type: a.STRING,
              menu: "effects",
              defaultValue: "color",
            },
            AMOUNT: {
              type: a.NUMBER,
              defaultValue: 25,
            },
          },
        },
        {
          opcode: "iframeElementClearEffects",
          text: o({
            id: "jgIframe.blocks.iframeElementClearEffects",
            default: "clear iframe effects",
            description:
              "YAYYAYAWOOHOOO YEEAAAAAAAAAYAYYAYAWOOHOOO YEEAAAAAAAAA",
          }),
          blockType: s.COMMAND,
        },
        {
          opcode: "getIframeEffectAmount",
          text: o({
            id: "jgIframe.blocks.getIframeEffectAmount",
            default: "iframe [EFFECT]",
            description:
              "YAYYAYAWOOHOOO YEEAAAAAAAAAYAYYAYAWOOHOOO YEEAAAAAAAAA",
          }),
          blockType: s.REPORTER,
          arguments: {
            EFFECT: {
              type: a.STRING,
              menu: "effects",
              defaultValue: "color",
            },
          },
        },
        "---",
      ],
      menus: {
        effects: g,
        iframeClickable: {
          acceptReporters: true,
          items: ["interactable", "non-interactable"],
        },
      },
    };
  }
  async IsWebsiteAllowed(A) {
    return await this.runtime.vm.securityManager.canEmbed(A);
  }
  GetCurrentCanvas() {
    return this.runtime.renderer.canvas;
  }
  SetNewIFrame() {
    const A = document.createElement("iframe");
    A.onload = () => {
      this.iframeLoadedValue = true;
    };
    this.createdIframe = A;
    return A;
  }
  RemoveIFrame() {
    if (this.createdIframe) {
      this.createdIframe.remove();
      this.createdIframe = null;
    }
  }
  GetIFrameState() {
    return !!this.createdIframe;
  }
  SetIFramePosition(A, e, t, n, r, o) {
    const s = A;
    const a = this.runtime.stageWidth;
    const B = this.runtime.stageHeight;
    s.style.position = "absolute";
    s.style.width = `${(n / a) * 100}%`;
    s.style.height = `${(r / B) * 100}%`;
    s.style.transformOrigin = "center center";
    let c = ((a / 2 - n / 2 + e) / a) * 100;
    let g = ((B / 2 - r / 2 - t) / B) * 100;
    s.style.left = `${c}%`;
    s.style.top = `${g}%`;
    s.style.transform = `rotate(${o - 90}deg)`;
    this.iframeSettings = i(
      i({}, this.iframeSettings),
      {},
      {
        x: e,
        y: t,
        rotation: o,
        width: n,
        height: r,
      },
    );
    if (A.parentElement !== this.GetCurrentCanvas().parentElement) {
      this.GetCurrentCanvas().parentElement.prepend(A);
    }
  }
  SetIFrameColors(A, e, t) {
    const n = A;
    const r = c.toRgbColorObject(e);
    const o = B.rgbToHex(r);
    n.style.backgroundColor = `rgba(${r.r}, ${r.g}, ${r.b}, ${t * 100}%)`;
    this.iframeSettings = i(
      i({}, this.iframeSettings),
      {},
      {
        color: o,
        opacity: c.toNumber(t),
      },
    );
    if (A.parentElement !== this.GetCurrentCanvas().parentElement) {
      this.GetCurrentCanvas().parentElement.prepend(A);
    }
  }
  SetIFrameClickable(A, e) {
    A.style.pointerEvents = c.toBoolean(e) ? "" : "none";
    this.iframeSettings = i(
      i({}, this.iframeSettings),
      {},
      {
        clickable: c.toBoolean(e),
      },
    );
    if (A.parentElement !== this.GetCurrentCanvas().parentElement) {
      this.GetCurrentCanvas().parentElement.prepend(A);
    }
  }
  GenerateCssFilter(A, e, t, n, i, r, o, s, a) {
    return `hue-rotate(${(A / 200) * 360}deg) grayscale(${e}%) brightness(${t + 100}%) contrast(${n + 100}%) opacity(${100 - i}%) blur(${r}px) invert(${o}%) saturate(${s + 100}%) sepia(${a}%)`;
  }
  ApplyFilterOptions(A) {
    A.style.filter = this.GenerateCssFilter(
      this.iframeFilters.color,
      this.iframeFilters.grayscale,
      this.iframeFilters.brightness,
      this.iframeFilters.contrast,
      this.iframeFilters.ghost,
      this.iframeFilters.blur,
      this.iframeFilters.invert,
      this.iframeFilters.saturate,
      this.iframeFilters.sepia,
    );
  }
  createIframeElement() {
    this.RemoveIFrame();
    const A = this.SetNewIFrame();
    A.style.zIndex = 500;
    A.style.borderWidth = "0px";
    A.src =
      "data:text/html;base64,PERPQ1RZUEUgaHRtbD4KPGh0bWwgbGFuZz0iZW4tVVMiPgo8aGVhZD48L2hlYWQ+Cjxib2R5PjxoMT5IZWxsbyE8L2gxPjxwPllvdSd2ZSBqdXN0IGNyZWF0ZWQgYW4gaWZyYW1lIGVsZW1lbnQuPGJyPlVzZSB0aGlzIHRvIGVtYmVkIHdlYnNpdGVzIHdpdGggdGhlaXIgVVJMcy4gTm90ZSB0aGF0IHNvbWUgd2Vic2l0ZXMgbWlnaHQgbm90IGFsbG93IGlmcmFtZXMgdG8gd29yayBmb3IgdGhlaXIgd2Vic2l0ZS48L3A+PC9ib2R5Pgo8L2h0bWw+";
    this.displayWebsiteUrl = A.src;
    this.SetIFramePosition(
      A,
      0,
      0,
      this.runtime.stageWidth,
      this.runtime.stageHeight,
      90,
    );
    this.SetIFrameColors(A, "#ffffff", 0);
    this.SetIFrameClickable(A, true);
    this.iframeFilters = E(
      g.items.map((A) => A.value),
      0,
    );
    this.GetCurrentCanvas().parentElement.prepend(A);
    return A;
  }
  deleteIframeElement() {
    this.RemoveIFrame();
  }
  iframeElementExists() {
    return this.GetIFrameState();
  }
  setIframeUrl(A) {
    if (!this.GetIFrameState()) {
      return;
    }
    let e = A.URL;
    if (c.toString(A.URL) === "about:blank") {
      this.createdIframe.src = "about:blank";
      this.displayWebsiteUrl = "about:blank";
      return;
    }
    this.IsWebsiteAllowed(e).then(() => {
      this.createdIframe.src = A.URL;
      this.displayWebsiteUrl = this.createdIframe.src;
    });
  }
  setIframePosLeft(A) {
    if (!this.GetIFrameState()) {
      return;
    }
    const e = this.createdIframe;
    this.SetIFramePosition(
      e,
      c.toNumber(A.X),
      this.iframeSettings.y,
      this.iframeSettings.width,
      this.iframeSettings.height,
      this.iframeSettings.rotation,
    );
  }
  setIframePosTop(A) {
    if (!this.GetIFrameState()) {
      return;
    }
    const e = this.createdIframe;
    this.SetIFramePosition(
      e,
      this.iframeSettings.x,
      c.toNumber(A.Y),
      this.iframeSettings.width,
      this.iframeSettings.height,
      this.iframeSettings.rotation,
    );
  }
  setIframeSizeWidth(A) {
    if (!this.GetIFrameState()) {
      return;
    }
    const e = this.createdIframe;
    this.SetIFramePosition(
      e,
      this.iframeSettings.x,
      this.iframeSettings.y,
      c.toNumber(A.WIDTH),
      this.iframeSettings.height,
      this.iframeSettings.rotation,
    );
  }
  setIframeSizeHeight(A) {
    if (!this.GetIFrameState()) {
      return;
    }
    const e = this.createdIframe;
    this.SetIFramePosition(
      e,
      this.iframeSettings.x,
      this.iframeSettings.y,
      this.iframeSettings.width,
      c.toNumber(A.HEIGHT),
      this.iframeSettings.rotation,
    );
  }
  setIframeRotation(A) {
    if (!this.GetIFrameState()) {
      return;
    }
    const e = this.createdIframe;
    this.SetIFramePosition(
      e,
      this.iframeSettings.x,
      this.iframeSettings.y,
      this.iframeSettings.width,
      this.iframeSettings.height,
      c.toNumber(A.ROTATE),
    );
  }
  setIframeBackgroundColor(A) {
    if (!this.GetIFrameState()) {
      return;
    }
    const e = this.createdIframe;
    this.SetIFrameColors(e, A.COLOR, this.iframeSettings.opacity);
  }
  setIframeBackgroundOpacity(A) {
    if (!this.GetIFrameState()) {
      return;
    }
    const e = this.createdIframe;
    let t = c.toNumber(A.GHOST);
    if (t > 100) {
      t = 100;
    }
    if (t < 0) {
      t = 0;
    }
    t /= 100;
    t = 1 - t;
    this.SetIFrameColors(e, this.iframeSettings.color, t);
  }
  setIframeClickable(A) {
    if (!this.GetIFrameState()) {
      return;
    }
    const e = this.createdIframe;
    let t = false;
    if (c.toString(A.USABLE).toLowerCase() === "interactable") {
      t = true;
    }
    if (c.toString(A.USABLE).toLowerCase() === "on") {
      t = true;
    }
    if (c.toString(A.USABLE).toLowerCase() === "enabled") {
      t = true;
    }
    if (c.toString(A.USABLE).toLowerCase() === "true") {
      t = true;
    }
    this.SetIFrameClickable(e, t);
  }
  showIframeElement() {
    if (!this.GetIFrameState()) {
      return;
    }
    this.createdIframe.style.display = "";
  }
  hideIframeElement() {
    if (!this.GetIFrameState()) {
      return;
    }
    this.createdIframe.style.display = "none";
  }
  getIframeLeft() {
    if (this.GetIFrameState()) {
      return this.iframeSettings.x;
    } else {
      return 0;
    }
  }
  getIframeTop() {
    if (this.GetIFrameState()) {
      return this.iframeSettings.y;
    } else {
      return 0;
    }
  }
  getIframeWidth() {
    if (this.GetIFrameState()) {
      return this.iframeSettings.width;
    } else {
      return 480;
    }
  }
  getIframeHeight() {
    if (this.GetIFrameState()) {
      return this.iframeSettings.height;
    } else {
      return 360;
    }
  }
  getIframeRotation() {
    if (this.GetIFrameState()) {
      return this.iframeSettings.rotation;
    } else {
      return 90;
    }
  }
  getIframeTargetUrl() {
    if (this.GetIFrameState()) {
      return this.displayWebsiteUrl;
    } else {
      return "";
    }
  }
  getIframeBackgroundColor() {
    if (!this.GetIFrameState()) {
      return "#ffffff";
    }
    const A = this.iframeSettings.color;
    const e = c.toRgbColorObject(A);
    return B.rgbToHex(e);
  }
  getIframeBackgroundOpacity() {
    if (!this.GetIFrameState()) {
      return 100;
    }
    return (1 - this.iframeSettings.opacity) * 100;
  }
  getIframeClickable() {
    return !this.GetIFrameState() || this.iframeSettings.clickable;
  }
  iframeElementIsHidden() {
    return (
      !!this.GetIFrameState() && this.createdIframe.style.display === "none"
    );
  }
  whenIframeIsLoaded() {
    const A = this.iframeLoadedValue;
    this.iframeLoadedValue = false;
    return A;
  }
  iframeElementSetEffect(A) {
    if (this.GetIFrameState()) {
      this.iframeFilters[A.EFFECT] = c.toNumber(A.AMOUNT);
      this.ApplyFilterOptions(this.createdIframe);
    }
  }
  iframeElementChangeEffect(A) {
    if (this.GetIFrameState()) {
      this.iframeFilters[A.EFFECT] += c.toNumber(A.AMOUNT);
      this.ApplyFilterOptions(this.createdIframe);
    }
  }
  iframeElementClearEffects() {
    if (this.GetIFrameState()) {
      this.iframeFilters = E(
        g.items.map((A) => A.value),
        0,
      );
      this.ApplyFilterOptions(this.createdIframe);
    }
  }
  getIframeEffectAmount(A) {
    if (this.GetIFrameState()) {
      return this.iframeFilters[A.EFFECT];
    } else {
      return 0;
    }
  }
};
