const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
const o = require("./317.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "jgPackagerApplications",
      name: "Packager Applications",
      color1: "#66b8ff",
      color2: "#5092cc",
      blockIconURI: o,
      blocks: [
        {
          opcode: "isPackaged",
          blockType: n.BOOLEAN,
          text: "is packaged?",
        },
        {
          opcode: "moveWindow",
          blockType: n.COMMAND,
          text: "move window to x: [X] y: [Y]",
          arguments: {
            X: {
              type: i.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: i.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "setX",
          blockType: n.COMMAND,
          text: "set window x to [X]",
          arguments: {
            X: {
              type: i.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "changeX",
          blockType: n.COMMAND,
          text: "change window x by [X]",
          arguments: {
            X: {
              type: i.NUMBER,
              defaultValue: 10,
            },
          },
        },
        {
          opcode: "setY",
          blockType: n.COMMAND,
          text: "set window y to [Y]",
          arguments: {
            Y: {
              type: i.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "changeY",
          blockType: n.COMMAND,
          text: "change window y by [Y]",
          arguments: {
            Y: {
              type: i.NUMBER,
              defaultValue: 10,
            },
          },
        },
        {
          opcode: "windowX",
          blockType: n.REPORTER,
          text: "window x",
        },
        {
          opcode: "windowY",
          blockType: n.REPORTER,
          text: "window y",
        },
        "---",
        {
          opcode: "resizeWindow",
          blockType: n.COMMAND,
          text: "set window size to width: [WIDTH] height: [HEIGHT]",
          arguments: {
            WIDTH: {
              type: i.NUMBER,
              defaultValue: 640,
            },
            HEIGHT: {
              type: i.NUMBER,
              defaultValue: 360,
            },
          },
        },
        {
          opcode: "windowWidth",
          blockType: n.REPORTER,
          text: "window width",
        },
        {
          opcode: "windowHeight",
          blockType: n.REPORTER,
          text: "window height",
        },
        "---",
        {
          opcode: "enableFullscreen",
          blockType: n.COMMAND,
          text: "enable fullscreen",
        },
        {
          opcode: "exitFullscreen",
          blockType: n.COMMAND,
          text: "exit fullscreen",
        },
        {
          opcode: "isFullscreen",
          blockType: n.BOOLEAN,
          text: "in fullscreen?",
        },
        {
          opcode: "screenWidth",
          blockType: n.REPORTER,
          text: "screen width",
        },
        {
          opcode: "screenHeight",
          blockType: n.REPORTER,
          text: "screen height",
        },
        "---",
        {
          opcode: "setWindowName",
          blockType: n.COMMAND,
          text: "set window name to [NAME]",
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "My Cool Game",
            },
          },
        },
        {
          opcode: "getWindowName",
          blockType: n.REPORTER,
          text: "window name",
        },
        {
          opcode: "isFocused",
          blockType: n.BOOLEAN,
          text: "is user using this window?",
        },
        {
          opcode: "closeWindow",
          blockType: n.COMMAND,
          isTerminal: true,
          text: "close window",
        },
      ],
    };
  }
  isPackaged() {
    return this.runtime.isPackaged;
  }
  moveWindow(A) {
    const e = r.toNumber(A.X);
    const t = r.toNumber(A.Y);
    window.moveTo(e, t);
  }
  setX(A) {
    const e = r.toNumber(A.X);
    const t = window.screenY;
    window.moveTo(e, t);
  }
  changeX(A) {
    const e = r.toNumber(A.X);
    window.moveBy(e, 0);
  }
  setY(A) {
    const e = window.screenX;
    const t = r.toNumber(A.Y);
    window.moveTo(e, t);
  }
  changeY(A) {
    const e = r.toNumber(A.Y);
    window.moveBy(0, e);
  }
  windowX() {
    return window.screenLeft;
  }
  windowY() {
    return window.screenTop;
  }
  resizeWindow(A) {
    const e = r.toNumber(A.WIDTH);
    const t = r.toNumber(A.HEIGHT);
    window.resizeTo(e, t);
  }
  windowWidth() {
    return window.outerWidth;
  }
  windowHeight() {
    return window.outerHeight;
  }
  screenWidth() {
    return screen.width;
  }
  screenHeight() {
    return screen.height;
  }
  enableFullscreen() {
    document.documentElement.requestFullscreen();
  }
  exitFullscreen() {
    document.exitFullscreen();
  }
  isFullscreen() {
    return !!document.fullscreenElement;
  }
  setWindowName(A) {
    const e = r.toString(A.NAME);
    document.title = e;
  }
  getWindowName() {
    return document.title;
  }
  isFocused() {
    return document.hasFocus();
  }
  closeWindow() {
    window.close();
  }
};
