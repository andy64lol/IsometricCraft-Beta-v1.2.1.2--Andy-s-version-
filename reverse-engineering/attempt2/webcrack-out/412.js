const n = require("./3.js");
const i = require("./1.js");
const r = require("./2.js");
let o;
let s = 0;
let a = 0;
const B = () => {
  o.style.transform = `translate(${s}px, ${-a}px)`;
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    o = document.createElement("input");
    o.type = "color";
    o.value = "#9966ff";
    o.style.pointerEvents = "none";
    o.style.width = "1px";
    o.style.height = "1px";
    o.style.visibility = "hidden";
    this.runtime.renderer.addOverlay(o, "scale-centered");
    o.addEventListener("input", () => {
      this.runtime.startHats("shovelColorPicker_whenChanged");
    });
    B();
  }
  getInfo() {
    return {
      id: "shovelColorPicker",
      name: "ColorPicker",
      color1: "#ff7db5",
      color2: "#e0649a",
      color3: "#c14d7f",
      blocks: [
        {
          opcode: "showPicker",
          blockType: i.COMMAND,
          text: "show color picker",
        },
        {
          opcode: "setPos",
          blockType: i.COMMAND,
          text: "set picker position to x: [X] y: [Y]",
          arguments: {
            X: {
              type: n.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: n.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "setColor",
          blockType: i.COMMAND,
          text: "set picker color to [COLOR]",
          arguments: {
            COLOR: {
              type: n.COLOR,
              defaultValue: "#855CD6",
            },
          },
        },
        {
          opcode: "getColor",
          blockType: i.REPORTER,
          text: "color [TYPE] value",
          arguments: {
            TYPE: {
              type: n.STRING,
              menu: "RGBMenu",
            },
          },
        },
        {
          opcode: "getPos",
          blockType: i.REPORTER,
          text: "picker [COORD] position",
          arguments: {
            COORD: {
              type: n.STRING,
              menu: "POSMenu",
            },
          },
        },
        {
          opcode: "whenChanged",
          blockType: i.EVENT,
          isEdgeActivated: false,
          text: "when color changed",
        },
      ],
      menus: {
        RGBMenu: {
          acceptReporters: true,
          items: ["hex", "red", "green", "blue"],
        },
        POSMenu: {
          acceptReporters: true,
          items: ["X", "Y"],
        },
      },
    };
  }
  setColor(A) {
    o.value = A.COLOR;
  }
  getColorHEX() {
    return o.value;
  }
  showPicker() {
    o.click();
  }
  getColor(A) {
    if (A.TYPE === "hex") {
      return o.value;
    } else if (A.TYPE == "red") {
      return r.toRgbColorObject(o.value).r;
    } else if (A.TYPE == "green") {
      return r.toRgbColorObject(o.value).g;
    } else if (A.TYPE == "blue") {
      return r.toRgbColorObject(o.value).b;
    } else {
      return "";
    }
  }
  setPos(A) {
    s = r.toNumber(A.X);
    a = r.toNumber(A.Y);
    B();
  }
  getPos(A) {
    if (A.COORD == "X") {
      return s;
    } else if (A.COORD == "Y") {
      return a;
    } else {
      return "";
    }
  }
};
