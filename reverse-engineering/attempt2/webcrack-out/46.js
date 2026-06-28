const n = require("./19.js");
const i = (A, e, t) => Math.max(Math.min(A, t), e);
class r {
  constructor(A) {
    this._gl = A;
    this._shaderCache = {};
    for (const A in r.DRAW_MODE) {
      if (Object.prototype.hasOwnProperty.call(r.DRAW_MODE, A)) {
        this._shaderCache[A] = [];
      }
    }
  }
  getShader(A, e) {
    const t = this._shaderCache[A];
    if (A === r.DRAW_MODE.silhouette) {
      e &= ~(r.EFFECT_INFO.color.mask | r.EFFECT_INFO.brightness.mask);
    }
    let n = t[e];
    n ||= t[e] = this._buildShader(A, e);
    return n;
  }
  _buildShader(A, e) {
    const i = r.EFFECTS.length;
    const o = [`#define DRAW_MODE_${A}`];
    for (let A = 0; A < i; ++A) {
      if ((e & (1 << A)) != 0) {
        o.push(`#define ENABLE_${r.EFFECTS[A]}`);
      }
    }
    const s = `${o.join("\n")}
`;
    const a = s + require("./491.js");
    const B = s + require("./492.js");
    return n.createProgramInfo(this._gl, [a, B]);
  }
}
r.EFFECT_INFO = {
  color: {
    uniformName: "u_color",
    mask: 1,
    converter: (A) => (A / 200) % 1,
    shapeChanges: false,
  },
  fisheye: {
    uniformName: "u_fisheye",
    mask: 2,
    converter: (A) => Math.max(0, (A + 100) / 100),
    shapeChanges: true,
  },
  whirl: {
    uniformName: "u_whirl",
    mask: 4,
    converter: (A) => (-A * Math.PI) / 180,
    shapeChanges: true,
  },
  pixelate: {
    uniformName: "u_pixelate",
    mask: 8,
    converter: (A) => Math.abs(A) / 10,
    shapeChanges: true,
  },
  mosaic: {
    uniformName: "u_mosaic",
    mask: 16,
    converter: (A) => {
      A = Math.round((Math.abs(A) + 10) / 10);
      return Math.max(1, Math.min(A, 512));
    },
    shapeChanges: true,
  },
  brightness: {
    uniformName: "u_brightness",
    mask: 32,
    converter: (A) => Math.max(-100, Math.min(A, 100)) / 100,
    shapeChanges: false,
  },
  ghost: {
    uniformName: "u_ghost",
    mask: 64,
    converter: (A) => 1 - Math.max(0, Math.min(A, 100)) / 100,
    shapeChanges: false,
  },
  red: {
    uniformName: "u_red",
    mask: 128,
    converter: (A) => (i(A, -100, 100) / 100) * 4 + 1,
    shapeChanges: false,
  },
  green: {
    uniformName: "u_green",
    mask: 256,
    converter: (A) => (i(A, -100, 100) / 100) * 4 + 1,
    shapeChanges: false,
  },
  blue: {
    uniformName: "u_blue",
    mask: 512,
    converter: (A) => (i(A, -100, 100) / 100) * 4 + 1,
    shapeChanges: false,
  },
  opaque: {
    uniformName: "u_opaque",
    mask: 1024,
    converter: (A) => i(Math.ceil(A), 1, 100),
    shapeChanges: false,
  },
  saturation: {
    uniformName: "u_saturation",
    mask: 2048,
    converter: (A) => A / 100 + 1,
    shapeChanges: false,
  },
  tintColor: {
    uniformName: "u_tintColor",
    mask: 4096,
    converter: (A) => A - 1,
    shapeChanges: false,
  },
  horizontal_shear: {
    uniformName: "u_horizontalShear",
    mask: 8192,
    converter: (A) => A / 10,
    shapeChanges: true,
  },
  vertical_shear: {
    uniformName: "u_verticalShear",
    mask: 16384,
    converter: (A) => A / 10,
    shapeChanges: true,
  },
  repeat_x: {
    uniformName: "u_repeatX",
    mask: 32768,
    converter: (A) => A,
    shapeChanges: true,
  },
  repeat_y: {
    uniformName: "u_repeatY",
    mask: 65536,
    converter: (A) => A,
    shapeChanges: true,
  },
};
r.EFFECTS = Object.keys(r.EFFECT_INFO);
r.DRAW_MODE = {
  default: "default",
  straightAlpha: "straightAlpha",
  silhouette: "silhouette",
  colorMask: "colorMask",
  line: "line",
  background: "background",
};
module.exports = r;
