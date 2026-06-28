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
const i = require("./4.js");
const r = require("./1.js");
const o = require("./3.js");
const s = require("./15.js");
module.exports = class {
  constructor(A) {
    n(this, "flexes", {});
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "jwReflex",
      name: "Reflex",
      color1: "#000000",
      color2: "#ffffff",
      blocks: [
        {
          opcode: "createFlex",
          text: i({
            id: "jwReflex.blocks.createFlex",
            default: "create flex",
            description:
              "Creates the flex. If there is already a flex, nothing happens. You can only remove a flex by reloading the project.",
          }),
          disableMonitor: true,
          blockType: r.COMMAND,
          filter: [s.SPRITE],
        },
        {
          opcode: "updateFlex",
          text: i({
            id: "jwReflex.blocks.updateFlex",
            default: "update flex",
            description: "Update position of sprite with flex data.",
          }),
          disableMonitor: true,
          blockType: r.COMMAND,
          filter: [s.SPRITE],
        },
        "---",
        {
          opcode: "setFlexXY",
          text: i({
            id: "jwReflex.blocks.setFlexXY",
            default: "set flex pos [FX] [FY]",
            description: "Sets flex position",
          }),
          disableMonitor: true,
          blockType: r.COMMAND,
          arguments: {
            FX: {
              type: o.NUMBER,
              default: 0,
            },
            FY: {
              type: o.NUMBER,
              default: 0,
            },
          },
          filter: [s.SPRITE],
        },
        {
          opcode: "getFlexX",
          text: i({
            id: "jwReflex.blocks.getFlexX",
            default: "x flex position",
            description: "Gets the flex positon's x value",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          filter: [s.SPRITE],
        },
        {
          opcode: "getFlexY",
          text: i({
            id: "jwReflex.blocks.getFlexY",
            default: "y flex position",
            description: "Gets the flex positon's y value",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          filter: [s.SPRITE],
        },
        "---",
        {
          opcode: "setOffsetXY",
          text: i({
            id: "jwReflex.blocks.setOffsetXY",
            default: "set offset pos [OX] [OY]",
            description: "Sets offset position",
          }),
          disableMonitor: true,
          blockType: r.COMMAND,
          arguments: {
            OX: {
              type: o.NUMBER,
              default: 0,
            },
            OY: {
              type: o.NUMBER,
              default: 0,
            },
          },
          filter: [s.SPRITE],
        },
        {
          opcode: "getOffsetX",
          text: i({
            id: "jwReflex.blocks.getOffsetX",
            default: "x offset position",
            description: "Gets the offset positon's x value",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          filter: [s.SPRITE],
        },
        {
          opcode: "getOffsetY",
          text: i({
            id: "jwReflex.blocks.getOffsetY",
            default: "y offset position",
            description: "Gets the offset positon's y value",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          filter: [s.SPRITE],
        },
      ],
    };
  }
  _updateFlex(A) {
    const e = this.flexes[A.getName()];
    if (e && !e.paused) {
      A.setXY(
        (e.fx / 2) * vm.runtime.stageWidth + e.ox,
        (e.fy / 2) * vm.runtime.stageHeight - e.oy,
      );
    }
  }
  createFlex(A, e) {
    if (
      e.target.isSprite() &&
      !Object.keys(this.flexes).includes(e.target.getName())
    ) {
      this.flexes[e.target.getName()] = {
        fx: 0,
        fy: 0,
        ox: 0,
        oy: 0,
      };
    }
    console.debug(this.flexes);
  }
  updateFlex(A, e) {
    this._updateFlex(e.target);
  }
  setFlexXY(A, e) {
    if (Object.keys(this.flexes).includes(e.target.getName())) {
      this.flexes[e.target.getName()].fx = Number(A.FX);
      this.flexes[e.target.getName()].fy = Number(A.FY);
    }
  }
  getFlexX(A, e) {
    if (Object.keys(this.flexes).includes(e.target.getName())) {
      return this.flexes[e.target.getName()].fx;
    } else {
      return 0;
    }
  }
  getFlexY(A, e) {
    if (Object.keys(this.flexes).includes(e.target.getName())) {
      return this.flexes[e.target.getName()].fy;
    } else {
      return 0;
    }
  }
  setOffsetXY(A, e) {
    if (Object.keys(this.flexes).includes(e.target.getName())) {
      this.flexes[e.target.getName()].ox = Number(A.OX);
      this.flexes[e.target.getName()].oy = Number(A.OY);
    }
  }
  getOffsetX(A, e) {
    if (Object.keys(this.flexes).includes(e.target.getName())) {
      return this.flexes[e.target.getName()].ox;
    } else {
      return 0;
    }
  }
  getOffsetY(A, e) {
    if (Object.keys(this.flexes).includes(e.target.getName())) {
      return this.flexes[e.target.getName()].oy;
    } else {
      return 0;
    }
  }
};
