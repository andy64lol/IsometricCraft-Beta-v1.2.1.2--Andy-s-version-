function n(A, e, t) {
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
const i = require("./1.js");
const r = require("./3.js");
const o = require("./8.js");
const s = require("./16.js").validateJSON;
const a = require("./2.js");
module.exports = class {
  constructor(A) {
    n(this, "deafultHsv", '{"h": 360, "s": 1, "v": 1}');
    n(this, "deafultRgb", '{"r": 255, "g": 0, "b": 0}');
    n(this, "deafultHex", "#ff0000");
    n(this, "deafultDecimal", "16711680");
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "colors",
      name: "Colors",
      color1: "#ff4c4c",
      color2: "#e64444",
      blocks: [
        {
          opcode: "colorPicker",
          text: "[OUTPUT] of [COLOR]",
          disableMonitor: true,
          arguments: {
            OUTPUT: {
              type: r.STRING,
              menu: "outputColorType",
            },
            COLOR: {
              type: r.COLOR,
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "defaultBlack",
          text: "black",
          disableMonitor: true,
          blockType: i.REPORTER,
        },
        {
          opcode: "defaultWhite",
          text: "white",
          disableMonitor: true,
          blockType: i.REPORTER,
        },
        {
          blockType: i.LABEL,
          text: "RGB",
        },
        {
          opcode: "rgbToDecimal",
          text: "rgb [color] to decimal",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultRgb,
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "rgbToHex",
          text: "rgb [color] to hex",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultRgb,
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "rgbToHsv",
          text: "rgb [color] to hsv",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultRgb,
            },
          },
          blockType: i.REPORTER,
        },
        {
          blockType: i.LABEL,
          text: "Hex",
        },
        {
          opcode: "hexToDecimal",
          text: "hex [color] to decimal",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultHex,
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "hexToRgb",
          text: "hex [color] to rgb",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultHex,
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "hexToHsv",
          text: "hex [color] to hsv",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultHex,
            },
          },
          blockType: i.REPORTER,
        },
        {
          blockType: i.LABEL,
          text: "Decimal",
        },
        {
          opcode: "decimalToHex",
          text: "decimal [color] to hex",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultDecimal,
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "decimalToRgb",
          text: "decimal [color] to rgb",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultDecimal,
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "decimalToHsv",
          text: "decimal [color] to hsv",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultDecimal,
            },
          },
          blockType: i.REPORTER,
        },
        {
          blockType: i.LABEL,
          text: "HSV",
        },
        {
          opcode: "hsvToHex",
          text: "hsv [color] to hex",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultHsv,
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "hsvToRgb",
          text: "hsv [color] to rgb",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultHsv,
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "hsvToDecimal",
          text: "hsv [color] to decimal",
          arguments: {
            color: {
              type: r.STRING,
              defaultValue: this.deafultHsv,
            },
          },
          blockType: i.REPORTER,
        },
        "---",
        {
          blockType: i.LABEL,
          text: "Other",
        },
        {
          opcode: "csbMaker",
          text: "color: [h] saturation: [s] brightness: [v] transparency: [a]",
          arguments: {
            h: {
              type: r.NUMBER,
              defaultValue: "50",
            },
            s: {
              type: r.NUMBER,
              defaultValue: "50",
            },
            v: {
              type: r.NUMBER,
              defaultValue: "50",
            },
            a: {
              type: r.NUMBER,
              defaultValue: "50",
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "hsvMaker",
          text: "h: [h] s: [s] v: [v] a: [a]",
          arguments: {
            h: {
              type: r.NUMBER,
              defaultValue: "50",
            },
            s: {
              type: r.NUMBER,
              defaultValue: "50",
            },
            v: {
              type: r.NUMBER,
              defaultValue: "50",
            },
            a: {
              type: r.NUMBER,
              defaultValue: "50",
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "rgbMaker",
          text: "r: [r] g: [g] b: [b] a: [a]",
          arguments: {
            r: {
              type: r.NUMBER,
              defaultValue: "50",
            },
            g: {
              type: r.NUMBER,
              defaultValue: "50",
            },
            b: {
              type: r.NUMBER,
              defaultValue: "50",
            },
            a: {
              type: r.NUMBER,
              defaultValue: "50",
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "mixColors",
          text: "mix [color1] [color2] by [percent]",
          arguments: {
            color1: {
              type: r.STRING,
              defaultValue: this.deafultRgb,
            },
            color2: {
              type: r.STRING,
              defaultValue: this.deafultRgb,
            },
            percent: {
              type: r.NUMBER,
              defaultValue: "0.5",
            },
          },
          blockType: i.REPORTER,
        },
      ],
      menus: {
        outputColorType: {
          items: [
            {
              text: "decimal",
              value: "decimal",
            },
            {
              text: "rgb",
              value: "rgb",
            },
            {
              text: "hsv",
              value: "hsv",
            },
            {
              text: "hex",
              value: "hex",
            },
          ],
          acceptReporters: true,
        },
      },
    };
  }
  defaultBlack() {
    return JSON.stringify(o.RGB_BLACK);
  }
  defaultWhite() {
    return JSON.stringify(o.RGB_WHITE);
  }
  colorPicker(A) {
    const e = o.hexToDecimal(A.COLOR);
    const t = {
      color: e,
    };
    switch (a.toString(A.OUTPUT).toLowerCase()) {
      case "rgb":
        return this.decimalToRgb(t);
      case "hsv":
        return this.decimalToHsv(t);
      case "hex":
        return this.decimalToHex(t);
      default:
        return e;
    }
  }
  csbMaker(A) {
    const e = {
      h: (A.h * 360) / 100,
      s: A.s / 100,
      v: A.v / 100,
    };
    if (!isNaN(A.a)) {
      e.a = A.a / 100;
    }
    return JSON.stringify(e);
  }
  hsvMaker(A) {
    const e = {
      h: A.h,
      s: A.s,
      v: A.v,
    };
    if (!isNaN(A.a)) {
      e.a = A.a;
    }
    return JSON.stringify(e);
  }
  rgbMaker(A) {
    const e = {
      r: A.r,
      g: A.g,
      b: A.b,
    };
    if (!isNaN(A.a)) {
      e.a = A.a;
    }
    return JSON.stringify(e);
  }
  mixColors(A) {
    const e = s(A.color1).object;
    const t = s(A.color2).object;
    return JSON.stringify(o.mixRgb(e, t, A.percent));
  }
  rgbToDecimal(A) {
    const e = s(A.color).object;
    return o.rgbToDecimal(e);
  }
  rgbToHex(A) {
    const e = s(A.color).object;
    return o.rgbToHex(e);
  }
  rgbToHsv(A) {
    const e = s(A.color).object;
    return JSON.stringify(o.rgbToHsv(e));
  }
  hexToDecimal(A) {
    const e = A.color;
    return o.hexToDecimal(e);
  }
  hexToRgb(A) {
    const e = o.hexToRgb(A.color);
    return JSON.stringify(e);
  }
  hexToHsv(A) {
    const e = o.hexToRgb(A.color);
    return JSON.stringify(o.rgbToHsv(e));
  }
  decimalToHex(A) {
    const e = Number(A.color);
    return o.decimalToHex(e);
  }
  decimalToRgb(A) {
    const e = o.decimalToRgb(Number(A.color));
    return JSON.stringify(e);
  }
  decimalToHsv(A) {
    const e = o.decimalToRgb(Number(A.color));
    return JSON.stringify(o.rgbToHsv(e));
  }
  hsvToHex(A) {
    const e = o.hsvToRgb(s(A.color).object);
    return o.rgbToHex(e);
  }
  hsvToRgb(A) {
    const e = o.hsvToRgb(s(A.color).object);
    return JSON.stringify(e);
  }
  hsvToDecimal(A) {
    const e = o.hsvToRgb(s(A.color).object);
    return o.rgbToDecimal(e);
  }
};
