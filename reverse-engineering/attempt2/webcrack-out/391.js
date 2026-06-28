function n(A) {
  if (A == null) {
    throw new TypeError("Cannot destructure " + A);
  }
}
function i(A, e) {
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
function r(A) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] ?? {};
    if (e % 2) {
      i(Object(t), true).forEach(function (e) {
        o(A, e, t[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(t));
    } else {
      i(Object(t)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(t, e));
      });
    }
  }
  return A;
}
function o(A, e, t) {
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
const s = require("./1.js");
const a = require("./10.js");
const B = require("./3.js");
const c = require("./15.js");
const g = require("./2.js");
function E(A) {
  if (A >= 1000000) {
    return A.toExponential(4);
  } else {
    return (A = Math.floor(A * 1000) / 1000).toFixed(
      Math.min(3, (String(A).split(".")[1] || "").length),
    );
  }
}
function Q(A) {
  let e = document.createElement("span");
  e.innerHTML = A;
  e.style.display = "hidden";
  e.style.whiteSpace = "nowrap";
  e.style.width = "100%";
  e.style.textAlign = "center";
  return e;
}
class u {
  constructor(A = 0, e = 0) {
    o(this, "customId", "jwVector");
    o(this, "toMonitorContent", () => Q(this.toString()));
    this.x = isNaN(A) ? 0 : A;
    this.y = isNaN(e) ? 0 : e;
  }
  static toVector(A) {
    if (A instanceof u) {
      return A;
    } else if (A instanceof Array && A.length == 2) {
      return new u(A[0], A[1]);
    } else if (String(A).split(",")) {
      return new u(
        g.toNumber(String(A).split(",")[0]),
        g.toNumber(String(A).split(",")[1]),
      );
    } else {
      return new u(0, 0);
    }
  }
  jwArrayHandler() {
    return "Vector";
  }
  toString() {
    return `${this.x},${this.y}`;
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
    e.appendChild(Q(`<b>X:</b> ${E(this.x)}`));
    e.appendChild(Q(`<b>Y:</b> ${E(this.y)}`));
    A.appendChild(e);
    let t = document.createElement("div");
    t.style.width = "100px";
    let n = document.createElement("div");
    n.style.width = "84px";
    n.style.height = "84px";
    n.style.margin = "8px";
    n.style.border = "4px solid black";
    n.style.borderRadius = "100%";
    n.style.boxSizing = "border-box";
    n.style.transform = `rotate(${this.angle}deg)`;
    let i = document.createElement("div");
    i.style.width = "8px";
    i.style.height = "50%";
    i.style.background = "black";
    i.style.position = "absolute";
    i.style.left = "calc(50% - 4px)";
    n.appendChild(i);
    t.appendChild(n);
    A.appendChild(t);
    return A;
  }
  get magnitude() {
    return Math.hypot(this.x, this.y);
  }
  get angle() {
    return Math.atan2(this.x, this.y) * (180 / Math.PI);
  }
  toJSON() {
    return {
      x: this.x,
      y: this.y,
    };
  }
}
const l = {
  Type: u,
  Block: {
    blockType: s.REPORTER,
    blockShape: a.LEAF,
    forceOutputType: "Vector",
    disableMonitor: true,
  },
  Argument: {
    shape: a.LEAF,
    check: ["Vector"],
  },
};
module.exports = class {
  constructor() {
    vm.jwVector = l;
    vm.runtime.registerSerializer(
      "jwVector",
      (A) => [A.x, A.y],
      (A) => new l.Type(A[0], A[1]),
    );
  }
  getInfo() {
    return {
      id: "jwVector",
      name: "Vector",
      color1: "#6babff",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM6Yng9Imh0dHBzOi8vYm94eS1zdmcuY29tIj4KICA8ZWxsaXBzZSBzdHlsZT0ic3Ryb2tlLXdpZHRoOiAycHg7IHBhaW50LW9yZGVyOiBzdHJva2U7IGZpbGw6IHJnYigxMDcsIDE3MSwgMjU1KTsgc3Ryb2tlOiByZ2IoNjksIDEyNiwgMjA0KTsiIGN4PSIxMCIgY3k9IjEwIiByeD0iOSIgcnk9IjkiPjwvZWxsaXBzZT4KICA8cGF0aCBkPSJNIDQuMzUyIDEzLjc2NiBDIDQuMzUyIDE0LjgwNSA1LjE5NCAxNS42NDggNi4yMzUgMTUuNjQ4IEwgMTAgMTUuNjQ4IEMgMTEuMDM5IDE1LjY0OCAxMS44ODIgMTQuODA1IDExLjg4MiAxMy43NjYgTCAxMS44ODIgMTAgQyAxMS44ODIgOC45NTkgMTEuMDM5IDguMTE4IDEwIDguMTE4IEwgNi4yMzUgOC4xMTggQyA1LjE5NCA4LjExOCA0LjM1MiA4Ljk1OSA0LjM1MiAxMCBMIDQuMzUyIDEzLjc2NiBNIDguMTE3IDEzLjc2NiBDIDYuNjY4IDEzLjc2NiA1Ljc2MiAxMi4xOTUgNi40ODcgMTAuOTQyIEMgNi44MjIgMTAuMzU4IDcuNDQzIDEwIDguMTE3IDEwIEMgOS41NjcgMTAgMTAuNDcyIDExLjU2OSA5Ljc0NyAxMi44MjQgQyA5LjQxMSAxMy40MDYgOC43ODkgMTMuNzY2IDguMTE3IDEzLjc2NiBNIDcuMTc2IDkuMDU5IEwgOS4wNTggOS4wNTkgTCA5LjA1OCA1LjI5NCBDIDkuMDU4IDQuNTY5IDguMjczIDQuMTE2IDcuNjQ3IDQuNDc5IEMgNy4zNTUgNC42NDYgNy4xNzYgNC45NTcgNy4xNzYgNS4yOTQgTCA3LjE3NiA5LjA1OSBaIE0gMTAuOTQxIDEwLjk0MiBMIDEwLjk0MSAxMi44MjQgTCAxNC43MDYgMTIuODI0IEMgMTUuNDMxIDEyLjgyNCAxNS44ODMgMTIuMDM5IDE1LjUyMSAxMS40MTIgQyAxNS4zNTIgMTEuMTIxIDE1LjA0MSAxMC45NDIgMTQuNzA2IDEwLjk0MiBMIDEwLjk0MSAxMC45NDIgWiIgc3R5bGU9ImZpbGw6IHJnYigyNTUsIDI1NSwgMjU1KTsiPjwvcGF0aD4KPC9zdmc+",
      blocks: [
        r(
          {
            opcode: "newVector",
            text: "new vector x: [X] y: [Y]",
            arguments: {
              X: {
                type: B.NUMBER,
                defaultValue: 0,
              },
              Y: {
                type: B.NUMBER,
                defaultValue: 0,
              },
            },
          },
          l.Block,
        ),
        r(
          {
            opcode: "newVectorFromMagnitude",
            text: "new vector magnitude: [X] angle: [Y]",
            arguments: {
              X: {
                type: B.NUMBER,
                defaultValue: 1,
              },
              Y: {
                type: B.ANGLE,
                defaultValue: 0,
              },
            },
          },
          l.Block,
        ),
        "---",
        {
          opcode: "vectorX",
          text: "[VECTOR] x",
          blockType: s.REPORTER,
          arguments: {
            VECTOR: l.Argument,
          },
        },
        {
          opcode: "vectorY",
          text: "[VECTOR] y",
          blockType: s.REPORTER,
          arguments: {
            VECTOR: l.Argument,
          },
        },
        "---",
        r(
          {
            opcode: "add",
            text: "[X] + [Y]",
            arguments: {
              X: l.Argument,
              Y: l.Argument,
            },
          },
          l.Block,
        ),
        r(
          {
            opcode: "subtract",
            text: "[X] - [Y]",
            arguments: {
              X: l.Argument,
              Y: l.Argument,
            },
          },
          l.Block,
        ),
        r(
          {
            opcode: "multiplyA",
            text: "[X] * [Y]",
            arguments: {
              X: l.Argument,
              Y: {
                type: B.NUMBER,
                defaultValue: 1,
              },
            },
          },
          l.Block,
        ),
        r(
          {
            opcode: "multiplyB",
            text: "[X] * [Y]",
            arguments: {
              X: l.Argument,
              Y: l.Argument,
            },
          },
          l.Block,
        ),
        r(
          {
            opcode: "divideA",
            text: "[X] / [Y]",
            arguments: {
              X: l.Argument,
              Y: {
                type: B.NUMBER,
                defaultValue: 1,
              },
            },
          },
          l.Block,
        ),
        r(
          {
            opcode: "divideB",
            text: "[X] / [Y]",
            arguments: {
              X: l.Argument,
              Y: l.Argument,
            },
          },
          l.Block,
        ),
        "---",
        {
          opcode: "magnitude",
          text: "magnitude of [VECTOR]",
          blockType: s.REPORTER,
          arguments: {
            VECTOR: l.Argument,
          },
        },
        {
          opcode: "angle",
          text: "angle of [VECTOR]",
          blockType: s.REPORTER,
          arguments: {
            VECTOR: l.Argument,
          },
        },
        r(
          {
            opcode: "normalize",
            text: "normalize [VECTOR]",
            arguments: {
              VECTOR: l.Argument,
            },
          },
          l.Block,
        ),
        r(
          {
            opcode: "absolute",
            text: "absolute [VECTOR]",
            arguments: {
              VECTOR: l.Argument,
            },
          },
          l.Block,
        ),
        r(
          {
            opcode: "rotate",
            text: "rotate [VECTOR] by [ANGLE]",
            arguments: {
              VECTOR: l.Argument,
              ANGLE: {
                type: B.ANGLE,
                defaultValue: 90,
              },
            },
          },
          l.Block,
        ),
        r(
          {
            opcode: "round",
            text: "[ROUNDING] of [VECTOR]",
            arguments: {
              ROUNDING: {
                menu: "roundingFunctions",
              },
              VECTOR: l.Argument,
            },
          },
          l.Block,
        ),
        "---",
        r(
          {
            opcode: "getPos",
            text: "position",
            extensions: ["colours_motion"],
            filter: [c.SPRITE],
          },
          l.Block,
        ),
        {
          opcode: "setPos",
          text: "set position to [VECTOR]",
          arguments: {
            VECTOR: l.Argument,
          },
          extensions: ["colours_motion"],
          filter: [c.SPRITE],
        },
        "---",
        r(
          {
            opcode: "getStretch",
            text: "stretch",
            extensions: ["colours_looks"],
            filter: [c.SPRITE],
          },
          l.Block,
        ),
        {
          opcode: "setStretch",
          text: "set stretch to [VECTOR]",
          arguments: {
            VECTOR: l.Argument,
          },
          extensions: ["colours_looks"],
          filter: [c.SPRITE],
        },
        "---",
        r(
          {
            opcode: "getMouse",
            text: "mouse position",
            extensions: ["colours_sensing"],
          },
          l.Block,
        ),
      ],
      menus: {
        roundingFunctions: {
          acceptReporters: false,
          items: [
            {
              text: "round",
              value: "round",
            },
            {
              text: "ceil",
              value: "ceil",
            },
            {
              text: "floor",
              value: "floor",
            },
          ],
        },
      },
    };
  }
  newVector(A) {
    const e = g.toNumber(A.X);
    const t = g.toNumber(A.Y);
    return new u(e, t);
  }
  newVectorFromMagnitude(A) {
    return this.rotate({
      VECTOR: new u(0, g.toNumber(A.X)),
      ANGLE: A.Y,
    });
  }
  vectorX(A) {
    return u.toVector(A.VECTOR).x;
  }
  vectorY(A) {
    return u.toVector(A.VECTOR).y;
  }
  add(A) {
    const e = u.toVector(A.X);
    const t = u.toVector(A.Y);
    return new u(e.x + t.x, e.y + t.y);
  }
  subtract(A) {
    const e = u.toVector(A.X);
    const t = u.toVector(A.Y);
    return new u(e.x - t.x, e.y - t.y);
  }
  multiplyA(A) {
    const e = u.toVector(A.X);
    const t = g.toNumber(A.Y);
    return new u(e.x * t, e.y * t);
  }
  multiplyB(A) {
    const e = u.toVector(A.X);
    const t = u.toVector(A.Y);
    return new u(e.x * t.x, e.y * t.y);
  }
  divideA(A) {
    const e = u.toVector(A.X);
    const t = g.toNumber(A.Y);
    return new u(e.x / t, e.y / t);
  }
  divideB(A) {
    const e = u.toVector(A.X);
    const t = u.toVector(A.Y);
    return new u(e.x / t.x, e.y / t.y);
  }
  magnitude(A) {
    return u.toVector(A.VECTOR).magnitude;
  }
  angle(A) {
    return u.toVector(A.VECTOR).angle;
  }
  normalize(A) {
    const e = u.toVector(A.VECTOR);
    return new u(e.x / e.magnitude, e.y / e.magnitude);
  }
  absolute(A) {
    const e = u.toVector(A.VECTOR);
    return new u(Math.abs(e.x), Math.abs(e.y));
  }
  rotate(A) {
    const e = u.toVector(A.VECTOR);
    const t = (g.toNumber(A.ANGLE) / 180) * -Math.PI;
    const n = Math.cos(t);
    const i = Math.sin(t);
    return new u(e.x * n - e.y * i, e.x * i + e.y * n);
  }
  round(A) {
    const e = u.toVector(A.VECTOR);
    switch (g.toString(A.ROUNDING)) {
      case "floor":
        return new u(Math.floor(e.x), Math.floor(e.y));
      case "ceil":
        return new u(Math.ceil(e.x), Math.ceil(e.y));
    }
    return new u(Math.round(e.x), Math.round(e.y));
  }
  getPos(A, e) {
    n(A);
    return new l.Type(e.target.x, e.target.y);
  }
  setPos(A, e) {
    let t = A.VECTOR;
    t = l.Type.toVector(t);
    e.target.setXY(t.x, t.y);
  }
  getStretch(A, e) {
    n(A);
    return new l.Type(...e.target.stretch);
  }
  setStretch(A, e) {
    let t = A.VECTOR;
    t = l.Type.toVector(t);
    e.target.setStretch(t.x, t.y);
  }
  getMouse(A, e) {
    n(A);
    return new l.Type(
      vm.runtime.ioDevices.mouse.getScratchX(),
      vm.runtime.ioDevices.mouse.getScratchY(),
    );
  }
};
