const n = require("./3.js");
const i = require("./1.js");
const r = require("./2.js");
let o;
let s = 0;
let a = 0;
let B = 0;
let c = 0;
let g = 0;
let E = 0;
let Q = 100;
let u = 0;
let l = 0;
let h = 0;
let w = 100;
let C = 100;
let I = 0;
let M = 100;
let d = 0;
let p = "default";
let m = ["", 100];
let f = [0, "none", "#ff0000", "transparent"];
const F = () => {
  const A = `rotate(${a}deg) scale(${Q}%) skew(${E}deg, ${g}deg) translate(${c}%, ${0 - B}%)`;
  if (o.style.transform !== A) {
    o.style.transform = A;
  }
  const e = `blur(${h}px) contrast(${w / 100}) saturate(${C}%) hue-rotate(${I}deg) brightness(${M}%) invert(${d}%) sepia(${l}%) opacity(${100 - u}%)`;
  if (o.style.filter !== e) {
    o.style.filter = e;
  }
  const t = s === 0 ? "" : `${s}%`;
  if (o.style.borderRadius !== t) {
    o.style.borderRadius = t;
  }
  const n = p === "pixelated" ? "pixelated" : "";
  if (o.style.imageRendering !== n) {
    o.style.imageRendering = n;
  }
  o.style.border = r.toString(`${f[0]}px ${f[1]} ${f[2]}`);
  o.style.backgroundColor = r.toString(f[3]);
  if (m[0].length > 3) {
    o.style.backgroundImage = m[0];
    o.style.backgroundSize = `${r.toNumber(m[1])}%`;
  }
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.canvas = A.renderer.canvas;
    o = this.canvas;
    new MutationObserver(F).observe(this.canvas, {
      attributeFilter: ["style"],
      attributes: true,
    });
    this.runtime.on("RUNTIME_DISPOSED", this.cleareffects);
  }
  getInfo() {
    return {
      id: "theshovelcanvaseffects",
      name: "Canvas Effects",
      blocks: [
        {
          opcode: "seteffect",
          blockType: i.COMMAND,
          text: "set canvas [EFFECT] to [NUMBER]",
          arguments: {
            EFFECT: {
              type: n.STRING,
              menu: "EFFECTMENU",
            },
            NUMBER: {
              type: n.NUMBER,
            },
          },
        },
        {
          opcode: "changeEffect",
          blockType: i.COMMAND,
          text: "change canvas [EFFECT] by [NUMBER]",
          arguments: {
            EFFECT: {
              type: n.STRING,
              menu: "EFFECTMENU",
            },
            NUMBER: {
              type: n.NUMBER,
              defaultValue: 5,
            },
          },
        },
        {
          opcode: "geteffect",
          blockType: i.REPORTER,
          text: "get canvas [EFFECT]",
          arguments: {
            EFFECT: {
              type: n.STRING,
              menu: "EFFECTGETMENU",
            },
          },
        },
        {
          opcode: "setBorder",
          blockType: i.COMMAND,
          text: "add [BORDER] border to canvas with color [COLOR1] and backup [COLOR2] and thickness [THICK]",
          arguments: {
            BORDER: {
              type: n.STRING,
              menu: "BORDERTYPES",
            },
            THICK: {
              type: n.NUMBER,
              defaultValue: 5,
            },
            COLOR1: {
              type: n.COLOR,
              defaultValue: "#ff0000",
            },
            COLOR2: {
              type: n.COLOR,
              defaultValue: "#0000ff",
            },
          },
        },
        {
          opcode: "setImage",
          blockType: i.COMMAND,
          text: "set canvas image to [IMAGE] scaled [AMT]%",
          hideFromPalette: true,
          arguments: {
            IMAGE: {
              type: n.STRING,
              defaultValue: "https://extensions.turbowarp.org/dango.png",
            },
            AMT: {
              type: n.NUMBER,
              defaultValue: 100,
            },
          },
        },
        {
          opcode: "cleareffects",
          blockType: i.COMMAND,
          text: "clear canvas effects",
        },
        {
          opcode: "renderscale",
          blockType: i.COMMAND,
          text: "set canvas render size to width:[X] height:[Y]",
          arguments: {
            X: {
              type: n.NUMBER,
              defaultValue: 100,
            },
            Y: {
              type: n.NUMBER,
              defaultValue: 100,
            },
          },
        },
        {
          opcode: "setrendermode",
          blockType: i.COMMAND,
          text: "set canvas resize rendering mode [EFFECT]",
          arguments: {
            EFFECT: {
              type: n.STRING,
              menu: "RENDERMODE",
            },
          },
        },
      ],
      menus: {
        EFFECTMENU: {
          acceptReporters: true,
          items: [
            "blur",
            "contrast",
            "saturation",
            "color shift",
            "brightness",
            "invert",
            "sepia",
            "transparency",
            "scale",
            "skew X",
            "skew Y",
            "offset X",
            "offset Y",
            "rotation",
            "border radius",
          ],
        },
        RENDERMODE: {
          acceptReporters: true,
          items: ["pixelated", "default"],
        },
        EFFECTGETMENU: {
          acceptReporters: true,
          items: [
            "blur",
            "contrast",
            "saturation",
            "color shift",
            "brightness",
            "invert",
            "resize rendering mode",
            "sepia",
            "transparency",
            "scale",
            "skew X",
            "skew Y",
            "offset X",
            "offset Y",
            "rotation",
            "border radius",
          ],
        },
        BORDERTYPES: {
          acceptReporters: true,
          items: [
            "dotted",
            "dashed",
            "solid",
            "double",
            "groove",
            "ridge",
            "inset",
            "outset",
            "none",
          ],
        },
      },
    };
  }
  geteffect(A) {
    let e = A.EFFECT;
    if (e === "blur") {
      return h;
    } else if (e === "contrast") {
      return w;
    } else if (e === "saturation") {
      return C;
    } else if (e === "color shift") {
      return I;
    } else if (e === "brightness") {
      return M;
    } else if (e === "invert") {
      return d;
    } else if (e === "resize rendering mode") {
      return p;
    } else if (e === "sepia") {
      return l;
    } else if (e === "transparency") {
      return u;
    } else if (e === "scale") {
      return Q;
    } else if (e === "skew X") {
      return E;
    } else if (e === "skew Y") {
      return g;
    } else if (e === "offset X") {
      return c;
    } else if (e === "offset Y") {
      return B;
    } else if (e === "rotation") {
      return a;
    } else if (e === "border radius") {
      return s;
    } else {
      return "";
    }
  }
  seteffect(A) {
    let e = A.EFFECT;
    let t = A.NUMBER;
    t = r.toNumber(t);
    if (e === "blur") {
      h = t;
    } else if (e === "contrast") {
      w = t;
    } else if (e === "saturation") {
      C = t;
    } else if (e === "color shift") {
      I = t;
    } else if (e === "brightness") {
      M = t;
    } else if (e === "invert") {
      d = t;
    } else if (e === "sepia") {
      l = t;
    } else if (e === "transparency") {
      u = t;
    } else if (e === "scale") {
      Q = t;
    } else if (e === "skew X") {
      E = t;
    } else if (e === "skew Y") {
      g = t;
    } else if (e === "offset X") {
      c = t;
    } else if (e === "offset Y") {
      B = t;
    } else if (e === "rotation") {
      a = t;
    } else if (e === "border radius") {
      s = t;
    }
    F();
  }
  changeEffect(A) {
    const e = A.EFFECT;
    const t = this.geteffect(A);
    const n = r.toNumber(A.NUMBER) + t;
    if (e === "blur") {
      h = n;
    } else if (e === "contrast") {
      w = n;
    } else if (e === "saturation") {
      C = n;
    } else if (e === "color shift") {
      I = n;
    } else if (e === "brightness") {
      M = n;
    } else if (e === "invert") {
      d = n;
    } else if (e === "sepia") {
      l = n;
    } else if (e === "transparency") {
      u = n;
    } else if (e === "scale") {
      Q = n;
    } else if (e === "skew X") {
      E = n;
    } else if (e === "skew Y") {
      g = n;
    } else if (e === "offset X") {
      c = n;
    } else if (e === "offset Y") {
      B = n;
    } else if (e === "rotation") {
      a = n;
    } else if (e === "border radius") {
      s = n;
    }
    F();
  }
  cleareffects() {
    s = 0;
    a = 0;
    B = 0;
    c = 0;
    g = 0;
    E = 0;
    Q = 100;
    u = 0;
    l = 0;
    h = 0;
    w = 100;
    C = 100;
    I = 0;
    M = 100;
    d = 0;
    p = "default";
    m = ["", 100];
    f = [0, "none", "#ff0000", "transparent"];
    F();
  }
  setrendermode(A) {
    let e = A.EFFECT;
    p = e;
    F();
  }
  renderscale(A) {
    let e = A.X;
    let t = A.Y;
    this.runtime.renderer.resize(e, t);
  }
  setImage(A) {
    this.runtime.vm.securityManager.canFetch(encodeURI(A.IMAGE)).then((e) => {
      if (e) {
        m = [`url(${encodeURI(A.IMAGE)})`, A.AMT];
      } else {
        console.log("Cannot fetch content from the URL.");
        m = [];
      }
      F();
    });
  }
  setBorder(A) {
    f = [A.THICK, A.BORDER, A.COLOR1, A.COLOR2];
    if (A.BORDER === "none") {
      f[3] = "transparent";
    }
    F();
  }
};
