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
        s(A, e, t[e]);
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
function r(A, e) {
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
          return o(A, e);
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
          return o(A, e);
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
function o(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
function s(A, e, t) {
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
const a = require("./1.js");
require("./10.js");
const B = require("./3.js");
const c = require("./2.js");
function g(A) {
  if (A >= 1000000) {
    return A.toExponential(4);
  } else {
    return (A = Math.floor(A * 1000) / 1000).toFixed(
      Math.min(1, (String(A).split(".")[1] || "").length),
    );
  }
}
function E(A) {
  let e = document.createElement("span");
  e.innerHTML = A;
  e.style.display = "hidden";
  e.style.whiteSpace = "nowrap";
  e.style.width = "100%";
  e.style.textAlign = "center";
  return e;
}
class Q {
  setHue(A) {
    this.h = A % 360;
    if (this.h < 0) {
      this.h = 360 + this.h;
    }
  }
  setSaturation(A) {
    this.s = Math.max(0, Math.min(A, 1));
  }
  setValue(A) {
    this.v = Math.max(0, Math.min(A, 1));
  }
  constructor(A = 0, e = 0, t = 0) {
    s(this, "customId", "jwColor");
    s(this, "h", 0);
    s(this, "s", 0);
    s(this, "v", 0);
    s(this, "toMonitorContent", () => E(this.toString()));
    this.setHue(A);
    this.setSaturation(e);
    this.setValue(t);
  }
  static toColor(A) {
    if (A instanceof Q) {
      return A;
    } else if (Number(A) == A) {
      return Q.fromDecimal(A);
    } else if (typeof A == "string") {
      return Q.fromHex(A);
    } else {
      return new Q();
    }
  }
  static fromHex(A) {
    if (A.startsWith("#")) {
      A = A.substring(1);
    }
    try {
      if (A.length === 6 || A.length === 8) {
        return Q.fromDecimal(Number(`0x${A.slice(0, 6)}`));
      }
      if (A.length === 3 || A.length === 4) {
        return Q.fromDecimal(
          Number(
            `0x${A.slice(0, 3)
              .split("")
              .map((A) => A + A)
              .join("")}`,
          ),
        );
      }
    } catch (A) {}
    return new Q();
  }
  static fromRGB(A, e, t) {
    A = Math.max(0, Math.min(A / 255, 1));
    e = Math.max(0, Math.min(e / 255, 1));
    t = Math.max(0, Math.min(t / 255, 1));
    let n = Math.max(A, e, t);
    let i = n - Math.min(A, e, t);
    let r =
      i && (n == A ? (e - t) / i : n == e ? 2 + (t - A) / i : 4 + (A - e) / i);
    return new Q((r < 0 ? r + 6 : r) * 60, n && i / n, n);
  }
  static fromDecimal(A) {
    const e = (A >> 16) & 255;
    const t = (A >> 8) & 255;
    const n = A & 255;
    return this.fromRGB(e, t, n);
  }
  jwArrayHandler() {
    let A = document.createElement("div");
    A.style.width = "16px";
    A.style.height = "16px";
    A.style.border = "1px solid black";
    A.style.borderRadius = "4px";
    A.style.boxSizing = "border-box";
    A.style.backgroundColor = `#${this.toHex()}`;
    A.style.display = "inline-block";
    A.style.verticalAlign = "text-bottom";
    return A.outerHTML;
  }
  toString() {
    return `#${this.toHex()}`;
  }
  toReporterContent() {
    let A = document.createElement("div");
    A.style.display = "flex";
    A.style.width = "200px";
    A.style.overflow = "hidden";
    let e = document.createElement("div");
    e.style.display = "flex";
    e.style.flexDirection = "column";
    e.style.justifyContent = "center";
    e.style.width = "100px";
    e.appendChild(E(`<b>H:</b> ${g(Math.round(this.h))}`));
    e.appendChild(E(`<b>S:</b> ${g(this.s * 100)}%`));
    e.appendChild(E(`<b>V:</b> ${g(this.v * 100)}%`));
    A.appendChild(e);
    let t = document.createElement("div");
    t.style.width = "84px";
    t.style.height = "84px";
    t.style.margin = "8px";
    t.style.border = "2px solid black";
    t.style.borderRadius = "8px";
    t.style.boxSizing = "border-box";
    t.style.backgroundColor = `#${this.toHex()}`;
    A.appendChild(t);
    return A;
  }
  toRGB() {
    var A = this;
    let e = function (e, t = (e + A.h / 60) % 6) {
      return A.v - A.v * A.s * Math.max(Math.min(t, 4 - t, 1), 0);
    };
    return [
      Math.round(e(5) * 255),
      Math.round(e(3) * 255),
      Math.round(e(1) * 255),
    ];
  }
  toDecimal() {
    let A = r(this.toRGB(), 3);
    return A[0] * 65536 + A[1] * 256 + A[2] * 1;
  }
  toHex() {
    return this.toDecimal().toString(16).padStart(6, "0");
  }
  toJSON() {
    return {
      hue: this.h,
      saturation: this.s,
      value: this.v,
    };
  }
}
const u = {
  Type: Q,
  Block: {
    blockType: a.REPORTER,
    forceOutputType: "Color",
    disableMonitor: true,
  },
  Argument: {
    type: B.COLOR,
    defaultValue: "#ff7aab",
  },
};
module.exports = class {
  constructor() {
    vm.jwColor = u;
    vm.runtime.registerSerializer(
      "jwColor",
      (A) => [A.h, A.s, A.v],
      (A) => new u.Type(...A),
    );
  }
  getInfo() {
    return {
      id: "jwColor",
      name: "Color",
      color1: "#f04a87",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGVsbGlwc2Ugc3R5bGU9ImZpbGw6IHJnYigyNDAsIDc0LCAxMzUpOyBzdHJva2U6IHJnYigyMTYsIDY2LCAxMjIpOyBzdHJva2Utd2lkdGg6IDJweDsgcGFpbnQtb3JkZXI6IHN0cm9rZTsiIGN4PSIxMCIgY3k9IjEwIiByeD0iOSIgcnk9IjkiPjwvZWxsaXBzZT4KICA8cGF0aCB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGQ9Ik0gMTIuMTYyIDExLjAxNSBDIDExLjM1OCAxMS44MTkgMTAuNzY1IDEyLjIzMyAxMC4yOTkgMTIuMzkxIEMgMTAuMTYyIDExLjk2OCA5LjkyOSAxMS41NzYgOS42MDEgMTEuMjQ4IEMgOS4yNjIgMTAuOTIgOC44NzEgMTAuNjg3IDguNDQ3IDEwLjUzOCBDIDguNjE3IDEwLjA3MyA5LjAzIDkuNDggOS44MjMgOC42ODcgQyAxMS43MjggNi43NzEgMTUuMTE1IDQuNDMyIDE1Ljc2MSA1LjA3OCBDIDE2LjQwNyA1LjcyMyAxNC4wNjggOS4xMSAxMi4xNjIgMTEuMDE1IFogTSA4LjY1IDE0LjUzOSBDIDguMzM1IDE0Ljg0NCA3LjkyOSAxNSA3LjUyMiAxNS4wMiBMIDcuNTIyIDE1LjAzIEwgNy40MjEgMTUuMDMgQyA0LjY5OCAxNS4xMjggMy41MDkgMTIuMDQ2IDQuNDQ0IDEyLjM2OSBDIDUuNjczIDEyLjc5MiA2LjE3MiAxMi4xODMgNi4xOTEgMTIuMTYzIEMgNi44NzIgMTEuNTE2IDcuOTY5IDExLjUxNiA4LjY1IDEyLjE2MyBDIDkuMzMxIDEyLjgyMSA5LjMzMSAxMy44OTIgOC42NSAxNC41MzkgWiIgaWQ9ImJ1cnNoLWljb24iIHN0eWxlPSJmaWxsOiByZ2IoMjU1LCAyNTUsIDI1NSk7Ij48L3BhdGg+Cjwvc3ZnPg==",
      blocks: [
        i(
          {
            opcode: "newColor",
            text: "new color [COLOR]",
            arguments: {
              COLOR: u.Argument,
            },
          },
          u.Block,
        ),
        i(
          {
            opcode: "fromRGB",
            text: "from RGB [R] [G] [B]",
            arguments: {
              R: {
                type: B.NUMBER,
                defaultValue: 255,
              },
              G: {
                type: B.NUMBER,
                defaultValue: 122,
              },
              B: {
                type: B.NUMBER,
                defaultValue: 171,
              },
            },
          },
          u.Block,
        ),
        i(
          {
            opcode: "fromHSV",
            text: "from HSV [H] [S] [V]",
            arguments: {
              H: {
                type: B.NUMBER,
                defaultValue: 338,
              },
              S: {
                type: B.NUMBER,
                defaultValue: 0.52,
              },
              V: {
                type: B.NUMBER,
                defaultValue: 1,
              },
            },
          },
          u.Block,
        ),
        i(
          {
            opcode: "fromHex",
            text: "from hex [HEX]",
            arguments: {
              HEX: {
                type: B.STRING,
                defaultValue: "ff7aab",
              },
            },
          },
          u.Block,
        ),
        "---",
        i(
          {
            opcode: "add",
            text: "[A] + [B]",
            arguments: {
              A: u.Argument,
              B: u.Argument,
            },
          },
          u.Block,
        ),
        i(
          {
            opcode: "sub",
            text: "[A] - [B]",
            arguments: {
              A: u.Argument,
              B: u.Argument,
            },
          },
          u.Block,
        ),
        i(
          {
            opcode: "mul",
            text: "[A] * [B]",
            arguments: {
              A: u.Argument,
              B: u.Argument,
            },
          },
          u.Block,
        ),
        i(
          {
            opcode: "interpolate",
            text: "interpolate [A] to [B] by [I] using [OPTION]",
            arguments: {
              A: u.Argument,
              B: u.Argument,
              I: {
                type: B.NUMBER,
                defaultValue: 0.5,
              },
              OPTION: {
                menu: "interpolateOption",
              },
            },
          },
          u.Block,
        ),
        "---",
        {
          opcode: "get",
          text: "get [OPTION] [COLOR]",
          blockType: a.REPORTER,
          arguments: {
            COLOR: u.Argument,
            OPTION: {
              menu: "propOption",
            },
          },
        },
        i(
          {
            opcode: "set",
            text: "set [OPTION] [COLOR] to [VALUE]",
            arguments: {
              COLOR: u.Argument,
              VALUE: {
                type: B.NUMBER,
                defaultValue: 0,
              },
              OPTION: {
                menu: "propOption",
              },
            },
          },
          u.Block,
        ),
        "---",
        {
          opcode: "toDecimal",
          text: "[COLOR] to decimal",
          blockType: a.REPORTER,
          arguments: {
            COLOR: u.Argument,
          },
        },
        {
          opcode: "toHex",
          text: "[COLOR] to hexadecimal [OPTION]",
          blockType: a.REPORTER,
          arguments: {
            COLOR: u.Argument,
            OPTION: {
              menu: "toHexOption",
            },
          },
        },
      ],
      menus: {
        interpolateOption: {
          acceptReporters: true,
          items: ["RGB", "HSV"],
        },
        propOption: {
          acceptReporters: true,
          items: ["red", "green", "blue", "hue", "saturation", "value"],
        },
        toHexOption: {
          acceptReporters: false,
          items: ["RRGGBB", "#RRGGBB", "0xRRGGBB"],
        },
      },
    };
  }
  newColor(A) {
    let e = A.COLOR;
    return u.Type.toColor(e);
  }
  fromRGB(A) {
    let e = A.R;
    let t = A.G;
    let n = A.B;
    e = c.toNumber(e);
    t = c.toNumber(t);
    n = c.toNumber(n);
    return u.Type.fromRGB(e, t, n);
  }
  fromHSV(A) {
    let e = A.H;
    let t = A.S;
    let n = A.V;
    e = c.toNumber(e);
    t = c.toNumber(t);
    n = c.toNumber(n);
    return new u.Type(e, t, n);
  }
  fromHex(A) {
    let e = A.HEX;
    e = c.toString(e);
    return u.Type.fromHex(e);
  }
  add(A) {
    let e = A.A;
    let t = A.B;
    e = u.Type.toColor(e).toRGB();
    t = u.Type.toColor(t).toRGB();
    return u.Type.fromRGB(
      Math.min(255, e[0] + t[0]),
      Math.min(255, e[1] + t[1]),
      Math.min(255, e[2] + t[2]),
    );
  }
  sub(A) {
    let e = A.A;
    let t = A.B;
    e = u.Type.toColor(e).toRGB();
    t = u.Type.toColor(t).toRGB();
    return u.Type.fromRGB(e[0] - t[0], e[1] - t[1], e[2] - t[2]);
  }
  mul(A) {
    let e = A.A;
    let t = A.B;
    e = u.Type.toColor(e).toRGB();
    t = u.Type.toColor(t).toRGB();
    return u.Type.fromRGB(
      (e[0] * t[0]) / 255,
      (e[1] * t[1]) / 255,
      (e[2] * t[2]) / 255,
    );
  }
  interpolate(A) {
    let e = A.A;
    let t = A.B;
    let n = A.I;
    let i = A.OPTION;
    e = u.Type.toColor(e);
    t = u.Type.toColor(t);
    n = Math.max(0, Math.min(c.toNumber(n), 1));
    switch (i) {
      case "RGB":
        e = e.toRGB();
        t = t.toRGB();
        return u.Type.fromRGB(
          e[0] * (1 - n) + t[0] * n,
          e[1] * (1 - n) + t[1] * n,
          e[2] * (1 - n) + t[2] * n,
        );
      case "HSV":
        if (Math.abs(e.h - t.h) > 180) {
          return new u.Type(
            e.h * (1 - n) - (360 - t.h) * n,
            e.s * (1 - n) + t.s * n,
            e.v * (1 - n) + t.v * n,
          );
        } else {
          return new u.Type(
            e.h * (1 - n) + t.h * n,
            e.s * (1 - n) + t.s * n,
            e.v * (1 - n) + t.v * n,
          );
        }
      default:
        return new u.Type();
    }
  }
  get(A) {
    let e = A.COLOR;
    let t = A.OPTION;
    e = u.Type.toColor(e);
    switch (t) {
      case "red":
        return e.toRGB()[0];
      case "green":
        return e.toRGB()[1];
      case "blue":
        return e.toRGB()[2];
      case "hue":
        return e.h;
      case "saturation":
        return e.s;
      case "value":
        return e.v;
      default:
        return 0;
    }
  }
  set(A) {
    let e = A.COLOR;
    let t = A.VALUE;
    let n = A.OPTION;
    e = u.Type.toColor(e);
    t = c.toNumber(t);
    switch (n) {
      case "red":
        return u.Type.fromRGB(t, e.toRGB()[1], e.toRGB()[2]);
      case "green":
        return u.Type.fromRGB(e.toRGB()[0], t, e.toRGB()[2]);
      case "blue":
        return u.Type.fromRGB(e.toRGB()[0], e.toRGB()[1], t);
      case "hue":
        return new u.Type(t, e.s, e.v);
      case "saturation":
        return new u.Type(e.h, t, e.v);
      case "value":
        return new u.Type(e.h, e.s, t);
    }
  }
  toDecimal(A) {
    let e = A.COLOR;
    e = u.Type.toColor(e);
    return e.toDecimal();
  }
  toHex(A) {
    let e = A.COLOR;
    let t = A.OPTION;
    e = u.Type.toColor(e);
    let n = e.toHex();
    switch (t) {
      case "#RRGGBB":
        return `#${n}`;
      case "0xRRGGBB":
        return `0x${n}`;
      default:
        return n;
    }
  }
};
