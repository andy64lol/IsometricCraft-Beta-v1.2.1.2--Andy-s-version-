const n = require("./1.js");
const i = require("./3.js");
require("./8.js");
const r = require("./416.js");
const o = require("./2.js");
const s = new r();
module.exports = class {
  constructor(A) {
    this.runtime = A;
    s.attachRuntime(A);
  }
  static get canvasStorageHeader() {
    return "canvases: ";
  }
  deserialize(A) {
    s.canvases = {};
    for (const e of A) {
      s.newCanvas(e.name, e.width, e.height, e.id);
    }
  }
  serialize() {
    return s.getAllCanvases().map((A) => ({
      name: A.name,
      width: A.width,
      height: A.height,
      id: A.id,
    }));
  }
  readAsImageElement(A) {
    return new Promise((e, t) => {
      const n = new Image();
      n.onload = function () {
        e(n);
        n.onload = null;
        n.onerror = null;
      };
      n.onerror = function () {
        t(new Error("Costume load failed. Asset could not be read."));
        n.onload = null;
        n.onerror = null;
      };
      n.src = A;
    });
  }
  orderCategoryBlocks(A) {
    const e = A[0];
    const t = A[1];
    delete A[0];
    delete A[1];
    const n = s.getAllCanvases().map((A) => t.replace("{canvasId}", A.id));
    if (n.length) {
      n.reverse().push(e);
      return (A = n.reverse().concat(A));
    } else {
      return [e];
    }
  }
  getInfo() {
    return {
      id: "canvas",
      name: "html canvas",
      color1: "#0069c2",
      color2: "#0060B4",
      color3: "#0060B4",
      isDynamic: true,
      orderBlocks: this.orderCategoryBlocks,
      blocks: [
        {
          opcode: "createNewCanvas",
          blockType: n.BUTTON,
          text: "create new canvas",
        },
        {
          opcode: "canvasGetter",
          blockType: n.REPORTER,
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
              defaultValue: "{canvasId}",
            },
          },
          text: "[canvas]",
        },
        {
          blockType: n.LABEL,
          text: "config",
        },
        {
          opcode: "setGlobalCompositeOperation",
          text: "set composite operation of [canvas] to [CompositeOperation]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
              defaultValue: "",
            },
            CompositeOperation: {
              type: i.STRING,
              menu: "CompositeOperation",
              defaultValue: "",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "setSize",
          text: "set width: [width] height: [height] of [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
              defaultValue: "",
            },
            width: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageWidth,
            },
            height: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageHeight,
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "setTransparency",
          text: "set transparency of [canvas] to [transparency]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
              defaultValue: "",
            },
            transparency: {
              type: i.NUMBER,
              defaultValue: "0",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "setFill",
          text: "set fill color of [canvas] to [color]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
              defaultValue: "",
            },
            color: {
              type: i.COLOR,
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "setBorderColor",
          text: "set border color of [canvas] to [color]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
              defaultValue: "",
            },
            color: {
              type: i.COLOR,
            },
          },
          blockType: n.COMMAND,
        },
        {
          blockType: n.LABEL,
          text: "drawing",
        },
        {
          opcode: "clearCanvas",
          text: "clear canvas [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
              defaultValue: "",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "clearAria",
          text: "clear area at x: [x] y: [y] with width: [width] height: [height] on [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
              defaultValue: "",
            },
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            width: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageWidth,
            },
            height: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageHeight,
            },
          },
          blockType: n.COMMAND,
        },
        "---",
        {
          opcode: "drawRect",
          text: "draw rectangle at x: [x] y: [y] with width: [width] height: [height] on [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
              defaultValue: "",
            },
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            width: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageWidth,
            },
            height: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageHeight,
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "drawImage",
          text: "draw image [src] at x: [x] y: [y] on [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
              defaultValue: "",
            },
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            src: {
              type: i.STRING,
              defaultValue: "https://studio.penguinmod.com/favicon.ico",
            },
          },
          blockType: n.COMMAND,
        },
      ],
      menus: {
        canvas: "getCanvasMenuItems",
        CompositeOperation: {
          items: [
            {
              text: "source-over",
              value: "source-over",
            },
            {
              text: "source-in",
              value: "source-in",
            },
            {
              text: "source-out",
              value: "source-out",
            },
            {
              text: "source-atop",
              value: "source-atop",
            },
            {
              text: "destination-over",
              value: "destination-over",
            },
            {
              text: "destination-in",
              value: "destination-in",
            },
            {
              text: "destination-out",
              value: "destination-out",
            },
            {
              text: "destination-atop",
              value: "destination-atop",
            },
            {
              text: "lighter",
              value: "lighter",
            },
            {
              text: "copy",
              value: "copy",
            },
            {
              text: "xor",
              value: "xor",
            },
            {
              text: "multiply",
              value: "multiply",
            },
            {
              text: "screen",
              value: "screen",
            },
            {
              text: "overlay",
              value: "overlay",
            },
            {
              text: "darken",
              value: "darken",
            },
            {
              text: "lighten",
              value: "lighten",
            },
            {
              text: "color-dodge",
              value: "color-dodge",
            },
            {
              text: "color-burn",
              value: "color-burn",
            },
            {
              text: "hard-light",
              value: "hard-light",
            },
            {
              text: "soft-light",
              value: "soft-light",
            },
            {
              text: "difference",
              value: "difference",
            },
            {
              text: "exclusion",
              value: "exclusion",
            },
            {
              text: "hue",
              value: "hue",
            },
            {
              text: "saturation",
              value: "saturation",
            },
            {
              text: "color",
              value: "color",
            },
            {
              text: "luminosity",
              value: "luminosity",
            },
          ],
        },
      },
    };
  }
  createNewCanvas() {
    const A = prompt("canvas name?", "newCanvas");
    if (!A) {
      return alert("Canceled");
    }
    if (!s.getCanvasByName(A)) {
      s.newCanvas(A);
      vm.emitWorkspaceUpdate();
      this.serialize();
    }
  }
  getCanvasMenuItems() {
    const A = s.getAllCanvases();
    if (A.length < 1) {
      return [
        {
          text: "",
          value: "",
        },
      ];
    } else {
      return A.map((A) => ({
        text: A.name,
        value: A.id,
      }));
    }
  }
  canvasGetter(A) {
    return s.getCanvas(A.canvas).element.toDataURL();
  }
  setGlobalCompositeOperation(A) {
    s.getCanvas(A.canvas).context.globalCompositeOperation =
      A.CompositeOperation;
  }
  setBorderColor(A) {
    const e = o.toString(A.color);
    s.getCanvas(A.canvas).context.strokeStyle = e;
  }
  setFill(A) {
    const e = o.toString(A.color);
    s.getCanvas(A.canvas).context.fillStyle = e;
  }
  setSize(A) {
    const e = s.getCanvas(A.canvas);
    e.element.width = A.width;
    e.element.height = A.height;
    e.context = e.element.getContext("2d");
  }
  drawRect(A) {
    s.getCanvas(A.canvas).context.fillRect(A.x, A.y, A.width, A.height);
  }
  drawImage(A) {
    return new Promise((e) => {
      const t = s.getCanvas(A.canvas);
      const n = new Image();
      n.onload = () => {
        t.context.drawImage(n, A.x, A.y);
        e();
      };
      n.src = A.src;
    });
  }
  clearAria(A) {
    s.getCanvas(A.canvas).context.clearRect(A.x, A.y, A.width, A.height);
  }
  clearCanvas(A) {
    const e = s.getCanvas(A.canvas);
    e.context.clearRect(0, 0, e.width, e.height);
  }
  setTransparency(A) {
    s.getCanvas(A.canvas).context.globalAlpha = A.transparency / 100;
  }
};
