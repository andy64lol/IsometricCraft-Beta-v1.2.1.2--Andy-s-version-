const n = require("./4.js");
const i = require("./3.js");
const r = require("./1.js");
const o = require("./2.js");
require("./8.js");
const s = require("./7.js");
const a = require("./18.js");
const B =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBkPSJNMjcuODM0IDlhMyAzIDAgMDEyLjU0NiAxLjQxMmwuMDk3LjE2Ny4wNTQuMTEuMDUyLjExMi4wNDguMTEyIDYuMjIyIDE2YTMuMDAxIDMuMDAxIDAgMDEtMi4yNyA0LjA0MWwtLjE4LjAyNS0uMTE1LjAxMS0uMTE2LjAwNy0uMTE1LjAwM2gtMS44NTVhMyAzIDAgMDEtMi41NDUtMS40MTJsLS4wOTYtLjE2Ny0uMTA3LS4yMjItLjA0OC0uMTExTDI4Ljk4MyAyOGgtNC45M2wtLjQyMiAxLjA4N2EzLjAwMyAzLjAwMyAwIDAxLTIuNDEgMS44ODlsLS4xOTMuMDE4LS4xOTQuMDA2LTEuOTQtLjAwMi0uMDk2LjAwMkg3YTMgMyAwIDAxLTIuODctMy44NzJsLjA3Mi0uMjA5IDYuMTgzLTE2YTMuMDAxIDMuMDAxIDAgMDEyLjYwNC0xLjkxM0wxMy4xODQgOWwzLjkuMDAxLjA5OS0uMDAxIDMuOTI0LjAwMi4wOTUtLjAwMiAzLjkwNS4wMDIuMDk1LS4wMDJoMi42MzJ6IiBmaWxsLW9wYWNpdHk9Ii4xNSIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0yNS42NjMgMjFsLjgxNi0yLjA5OS44MTYgMi4wOTloLTEuNjMyem0xMC4yNTggNi4yNzVsLTYuMjIzLTE2LS4wNzUtLjE2OC0uMDg1LS4xNDVjLS4zODctLjYxMS0xLjAxOS0uOTYyLTEuNzAzLS45NjJoLTIuNjMzbC0uMDk2LjAwMi0uMDYyLS4wMDFMMjEuMjAyIDEwbC0uMDk2LjAwMi0uMDYyLS4wMDFMMTcuMTgzIDEwbC0uMDg2LjAwMkwxMy4xODQgMTBsLS4xNjUuMDA3YTIuMDAzIDIuMDAzIDAgMDAtMS43MDIgMS4yNzJsLTYuMTgyIDE2LS4wNTkuMTc1QTIgMiAwIDAwNyAzMGgxMS43OThsLjA4OC0uMDAyIDEuOTQ5LjAwMi4xNjMtLjAwNy4xNjEtLjAxOWEyIDIgMCAwMDEuNTM5LTEuMjQ5bC42Ny0xLjcyNWg2LjI5OWwuNjcyIDEuNzI2LjA3NC4xNjcuMDg2LjE0NWMuMzg3LjYxMSAxLjAxOC45NjIgMS43MDMuOTYyaDEuODU1bC4xNzQtLjAwOS4xNjQtLjAyNGMuOTc2LS4xODcgMS42NjItMS4wMDMgMS42NjItMS45NjcgMC0uMjQ4LS4wNDYtLjQ5NC0uMTM2LS43MjV6IiBmaWxsLW9wYWNpdHk9Ii4yNSIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xMy4xODMgMTFoMy44MThhMSAxIDAgMDEuOTQxIDEuMzM4bC01Ljc0MiAxNmExIDEgMCAwMS0uOTQuNjYySDdhMSAxIDAgMDEtLjkzMy0xLjM2bDYuMTgzLTE2YTEgMSAwIDAxLjkzMy0uNjR6IiBmaWxsPSIjNEM5N0ZGIi8+PHBhdGggZD0iTTE3LjE4MyAxMUgyMWExIDEgMCAwMS45NDIgMS4zMzhsLTUuNzQyIDE2YTEgMSAwIDAxLS45NDEuNjYyaC00LjI2YTEgMSAwIDAxLS45MzItMS4zNmw2LjE4My0xNmExIDEgMCAwMS45MzMtLjY0eiIgZmlsbD0iI0NGNjNDRiIvPjxwYXRoIGQ9Ik0yMS4yMDIgMTFIMjVhMSAxIDAgMDEuOTMzIDEuMzYxbC02LjIwMyAxNmExIDEgMCAwMS0uOTMyLjYzOUgxNWExIDEgMCAwMS0uOTMzLTEuMzYxbDYuMjAzLTE2YTEgMSAwIDAxLjkzMi0uNjM5eiIgZmlsbD0iI0ZGQkYwMCIvPjxwYXRoIGQ9Ik0yNy44MzQgMTFhMSAxIDAgMDEuOTMyLjYzOGw2LjIyMiAxNkExIDEgMCAwMTM0LjA1NiAyOWgtMS44NTRhMSAxIDAgMDEtLjkzMi0uNjM4TDMwLjM1MSAyNmgtNy42NjZsLS45MTkgMi4zNjJhMSAxIDAgMDEtLjkzMi42MzhIMTguOThhMSAxIDAgMDEtLjkzMi0xLjM2Mmw2LjIyMi0xNmExIDEgMCAwMS45MzItLjYzOHptLTEuMzE2IDUuMTQzTDI0LjI0IDIyaDQuNTU2bC0yLjI3OC01Ljg1N3oiIGZpbGw9IiNGRkYiLz48L2c+PC9zdmc+";
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this._onTargetWillExit = this._onTargetWillExit.bind(this);
    this.runtime.on("targetWasRemoved", this._onTargetWillExit);
    this._onTargetCreated = this._onTargetCreated.bind(this);
    this.runtime.on("targetWasCreated", this._onTargetCreated);
    this.runtime.on("PROJECT_STOP_ALL", this.stopAll.bind(this));
  }
  get FONT_IDS() {
    return [
      "Sans Serif",
      "Serif",
      "Handwriting",
      "Marker",
      "Curly",
      "Pixel",
      "Playful",
      "Bubbly",
      "Arcade",
      "Bits and Bytes",
      "Technological",
      "Scratch",
      "Archivo",
      "Archivo Black",
    ];
  }
  get DEFAULT_TEXT_STATE() {
    return {
      skinId: null,
      text: "Welcome to my project!",
      font: "Handwriting",
      color: "hsla(225, 15%, 40%, 1)",
      size: 24,
      maxWidth: 480,
      align: "center",
      strokeWidth: 0,
      strokeColor: "black",
      rainbow: false,
      visible: false,
      targetSize: null,
      fullText: null,
    };
  }
  get STATE_KEY() {
    return "Scratch.text";
  }
  _getFonts() {
    return [
      {
        text: "Sans Serif",
        value: "Sans Serif",
      },
      {
        text: "Serif",
        value: "Serif",
      },
      {
        text: "Handwriting",
        value: "Handwriting",
      },
      {
        text: "Marker",
        value: "Marker",
      },
      {
        text: "Curly",
        value: "Curly",
      },
      {
        text: "Pixel",
        value: "Pixel",
      },
      {
        text: "Playful",
        value: "Playful",
      },
      {
        text: "Bubbly",
        value: "Bubbly",
      },
      {
        text: "Arcade",
        value: "Arcade",
      },
      {
        text: "Bits and Bytes",
        value: "Bits and Bytes",
      },
      {
        text: "Technological",
        value: "Technological",
      },
      {
        text: "Scratch",
        value: "Scratch",
      },
      {
        text: "Archivo",
        value: "Archivo",
      },
      {
        text: "Archivo Black",
        value: "Archivo Black",
      },
      ...this.runtime.fontManager.getFonts().map((A) => ({
        text: A.name,
        value: A.family,
      })),
      {
        text: "random font",
        value: "Random",
      },
    ];
  }
  getInfo() {
    return {
      id: "text",
      name: "Animated Text",
      blockIconURI: B,
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBkPSJNMjcuODM0IDlhMyAzIDAgMDEyLjU0NiAxLjQxMmwuMDk3LjE2Ny4wNTQuMTEuMDUyLjExMi4wNDguMTEyIDYuMjIyIDE2YTMuMDAxIDMuMDAxIDAgMDEtMi4yNyA0LjA0MWwtLjE4LjAyNS0uMTE1LjAxMS0uMTE2LjAwNy0uMTE1LjAwM2gtMS44NTVhMyAzIDAgMDEtMi41NDUtMS40MTJsLS4wOTYtLjE2Ny0uMTA3LS4yMjItLjA0OC0uMTExTDI4Ljk4MyAyOGgtNC45M2wtLjQyMiAxLjA4N2EzLjAwMyAzLjAwMyAwIDAxLTIuNDEgMS44ODlsLS4xOTMuMDE4LS4xOTQuMDA2LTEuOTQtLjAwMi0uMDk2LjAwMkg3YTMgMyAwIDAxLTIuODctMy44NzJsLjA3Mi0uMjA5IDYuMTgzLTE2YTMuMDAxIDMuMDAxIDAgMDEyLjYwNC0xLjkxM0wxMy4xODQgOWwzLjkuMDAxLjA5OS0uMDAxIDMuOTI0LjAwMi4wOTUtLjAwMiAzLjkwNS4wMDIuMDk1LS4wMDJoMi42MzJ6IiBmaWxsLW9wYWNpdHk9Ii4xNSIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0yNS42NjMgMjFsLjgxNi0yLjA5OS44MTYgMi4wOTloLTEuNjMyem0xMC4yNTggNi4yNzVsLTYuMjIzLTE2LS4wNzUtLjE2OC0uMDg1LS4xNDVjLS4zODctLjYxMS0xLjAxOS0uOTYyLTEuNzAzLS45NjJoLTIuNjMzbC0uMDk2LjAwMi0uMDYyLS4wMDFMMjEuMjAyIDEwbC0uMDk2LjAwMi0uMDYyLS4wMDFMMTcuMTgzIDEwbC0uMDg2LjAwMkwxMy4xODQgMTBsLS4xNjUuMDA3YTIuMDAzIDIuMDAzIDAgMDAtMS43MDIgMS4yNzJsLTYuMTgyIDE2LS4wNTkuMTc1QTIgMiAwIDAwNyAzMGgxMS43OThsLjA4OC0uMDAyIDEuOTQ5LjAwMi4xNjMtLjAwNy4xNjEtLjAxOWEyIDIgMCAwMDEuNTM5LTEuMjQ5bC42Ny0xLjcyNWg2LjI5OWwuNjcyIDEuNzI2LjA3NC4xNjcuMDg2LjE0NWMuMzg3LjYxMSAxLjAxOC45NjIgMS43MDMuOTYyaDEuODU1bC4xNzQtLjAwOS4xNjQtLjAyNGMuOTc2LS4xODcgMS42NjItMS4wMDMgMS42NjItMS45NjcgMC0uMjQ4LS4wNDYtLjQ5NC0uMTM2LS43MjV6IiBmaWxsLW9wYWNpdHk9Ii4yNSIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xMy4xODMgMTFoMy44MThhMSAxIDAgMDEuOTQxIDEuMzM4bC01Ljc0MiAxNmExIDEgMCAwMS0uOTQuNjYySDdhMSAxIDAgMDEtLjkzMy0xLjM2bDYuMTgzLTE2YTEgMSAwIDAxLjkzMy0uNjR6IiBmaWxsPSIjNEM5N0ZGIi8+PHBhdGggZD0iTTE3LjE4MyAxMUgyMWExIDEgMCAwMS45NDIgMS4zMzhsLTUuNzQyIDE2YTEgMSAwIDAxLS45NDEuNjYyaC00LjI2YTEgMSAwIDAxLS45MzItMS4zNmw2LjE4My0xNmExIDEgMCAwMS45MzMtLjY0eiIgZmlsbD0iI0NGNjNDRiIvPjxwYXRoIGQ9Ik0yMS4yMDIgMTFIMjVhMSAxIDAgMDEuOTMzIDEuMzYxbC02LjIwMyAxNmExIDEgMCAwMS0uOTMyLjYzOUgxNWExIDEgMCAwMS0uOTMzLTEuMzYxbDYuMjAzLTE2YTEgMSAwIDAxLjkzMi0uNjM5eiIgZmlsbD0iI0ZGQkYwMCIvPjxwYXRoIGQ9Ik0yNy44MzQgMTFhMSAxIDAgMDEuOTMyLjYzOGw2LjIyMiAxNkExIDEgMCAwMTM0LjA1NiAyOWgtMS44NTRhMSAxIDAgMDEtLjkzMi0uNjM4TDMwLjM1MSAyNmgtNy42NjZsLS45MTkgMi4zNjJhMSAxIDAgMDEtLjkzMi42MzhIMTguOThhMSAxIDAgMDEtLjkzMi0xLjM2Mmw2LjIyMi0xNmExIDEgMCAwMS45MzItLjYzOHptLTEuMzE2IDUuMTQzTDI0LjI0IDIyaDQuNTU2bC0yLjI3OC01Ljg1N3oiIGZpbGw9IiNGRkYiLz48L2c+PC9zdmc+",
      color1: "#9966ff",
      color2: "#8a5ce6",
      color3: "#7a52cc",
      blocks: [
        {
          opcode: "setText",
          text: n({
            id: "text.setText",
            default: "show text [TEXT]",
            description: "",
          }),
          blockType: r.COMMAND,
          arguments: {
            TEXT: {
              type: i.STRING,
              defaultValue: "Welcome to my project!",
            },
          },
        },
        {
          opcode: "animateText",
          text: n({
            id: "text.animateText",
            default: "[ANIMATE] text [TEXT]",
            description: "",
          }),
          blockType: r.COMMAND,
          arguments: {
            ANIMATE: {
              type: i.STRING,
              menu: "ANIMATE",
              defaultValue: "rainbow",
            },
            TEXT: {
              type: i.STRING,
              defaultValue: "Here we go!",
            },
          },
        },
        {
          opcode: "clearText",
          text: n({
            id: "text.clearText",
            default: "show sprite",
            description: "",
          }),
          blockType: r.COMMAND,
          arguments: {},
        },
        "---",
        {
          opcode: "setFont",
          text: n({
            id: "text.setFont",
            default: "set font to [FONT]",
            description: "",
          }),
          blockType: r.COMMAND,
          arguments: {
            FONT: {
              type: i.STRING,
              menu: "FONT",
              defaultValue: "Pixel",
            },
          },
        },
        {
          opcode: "setColor",
          text: n({
            id: "text.setColor",
            default: "set text color to [COLOR]",
            description: "",
          }),
          blockType: r.COMMAND,
          arguments: {
            COLOR: {
              type: i.COLOR,
            },
          },
        },
        {
          opcode: "setWidth",
          text: n({
            id: "text.setWidth",
            default: "set width to [WIDTH] aligned [ALIGN]",
            description: "",
          }),
          blockType: r.COMMAND,
          arguments: {
            WIDTH: {
              type: i.NUMBER,
              defaultValue: 200,
            },
            ALIGN: {
              type: i.STRING,
              defaultValue: "left",
              menu: "ALIGN",
            },
          },
        },
        {
          opcode: "rainbow",
          text: n({
            id: "text.rainbow",
            default: "rainbow for [SECS] seconds",
            description: "",
          }),
          blockType: r.COMMAND,
          arguments: {
            SECS: {
              type: i.NUMBER,
              defaultValue: 1,
            },
          },
        },
        "---",
        {
          opcode: "addLine",
          text: n({
            id: "text.addLine",
            default: "add line [TEXT]",
            description: "",
          }),
          blockType: r.COMMAND,
          arguments: {
            TEXT: {
              type: i.STRING,
              defaultValue: "more lines!",
            },
          },
        },
        "---",
        {
          opcode: "setOutlineWidth",
          text: n({
            id: "text.setOutlineWidth",
            default: "set outline width to [WIDTH]",
            description: "",
          }),
          blockType: r.COMMAND,
          arguments: {
            WIDTH: {
              type: i.NUMBER,
              defaultValue: 1,
            },
          },
        },
        {
          opcode: "setOutlineColor",
          text: n({
            id: "text.setOutlineColor",
            default: "set outline color to [COLOR]",
            description: "",
          }),
          blockType: r.COMMAND,
          arguments: {
            COLOR: {
              type: i.COLOR,
            },
          },
        },
        "---",
        {
          opcode: "getVisible",
          text: "is text visible?",
          blockType: r.BOOLEAN,
        },
        {
          opcode: "getWidth",
          text: "get width of the text",
          blockType: r.REPORTER,
        },
        {
          opcode: "getHeight",
          text: "get height of the text",
          blockType: r.REPORTER,
        },
        {
          opcode: "getDisplayedText",
          blockType: r.REPORTER,
          text: "displayed text",
        },
        {
          opcode: "getRender",
          blockType: r.REPORTER,
          text: "get data uri of last rendered text",
        },
        {
          opcode: "setAlignment",
          blockType: r.COMMAND,
          text: "(NOT USABLE YET) align text to [ALIGN]",
          hideFromPalette: true,
          arguments: {
            ALIGN: {
              type: i.STRING,
              menu: "twAlign",
            },
          },
        },
        {
          opcode: "setWidthValue",
          blockType: r.COMMAND,
          text: "(NOT USABLE YET) set width to [WIDTH]",
          hideFromPalette: true,
          arguments: {
            WIDTH: {
              type: i.NUMBER,
              defaultValue: 200,
            },
          },
        },
        {
          opcode: "resetWidth",
          blockType: r.COMMAND,
          text: "(NOT USABLE YET) reset text width",
          hideFromPalette: true,
        },
        "---",
        {
          opcode: "getLines",
          blockType: r.REPORTER,
          text: "(NOT USABLE YET) # of lines",
          hideFromPalette: true,
          disableMonitor: true,
        },
        "---",
        {
          opcode: "startAnimate",
          blockType: r.COMMAND,
          text: "(NOT USABLE YET) start [ANIMATE] animation",
          hideFromPalette: true,
          arguments: {
            ANIMATE: {
              type: i.STRING,
              menu: "twAnimate",
              defaultValue: "rainbow",
            },
          },
        },
        {
          opcode: "animateUntilDone",
          blockType: r.COMMAND,
          text: "(NOT USABLE YET) animate [ANIMATE] until done",
          hideFromPalette: true,
          arguments: {
            ANIMATE: {
              type: i.STRING,
              menu: "twAnimate",
              defaultValue: "rainbow",
            },
          },
        },
        {
          opcode: "isAnimating",
          blockType: r.BOOLEAN,
          text: "(NOT USABLE YET) is animating?",
          hideFromPalette: true,
          disableMonitor: true,
        },
        "---",
        {
          opcode: "setAnimateDuration",
          blockType: r.COMMAND,
          text: "(NOT USABLE YET) set [ANIMATE] duration to [NUM] seconds",
          hideFromPalette: true,
          arguments: {
            ANIMATE: {
              type: i.STRING,
              menu: "twAnimateDuration",
              defaultValue: "rainbow",
            },
            NUM: {
              type: i.NUMBER,
              defaultValue: 3,
            },
          },
        },
        {
          opcode: "resetAnimateDuration",
          blockType: r.COMMAND,
          text: "(NOT USABLE YET) reset [ANIMATE] duration",
          hideFromPalette: true,
          arguments: {
            ANIMATE: {
              type: i.STRING,
              menu: "twAnimateDuration",
              defaultValue: "rainbow",
            },
          },
        },
        {
          opcode: "getAnimateDuration",
          blockType: r.REPORTER,
          text: "(NOT USABLE YET) [ANIMATE] duration",
          hideFromPalette: true,
          arguments: {
            ANIMATE: {
              type: i.STRING,
              menu: "twAnimateDuration",
              defaultValue: "rainbow",
            },
          },
        },
        "---",
        {
          opcode: "setTypeDelay",
          blockType: r.COMMAND,
          text: "(NOT USABLE YET) set typing delay to [NUM] seconds",
          hideFromPalette: true,
          arguments: {
            NUM: {
              type: i.NUMBER,
              defaultValue: 0.1,
            },
          },
        },
        {
          opcode: "resetTypeDelay",
          blockType: r.COMMAND,
          text: "(NOT USABLE YET) reset typing delay",
          hideFromPalette: true,
        },
        {
          opcode: "getTypeDelay",
          blockType: r.REPORTER,
          text: "(NOT USABLE YET) typing delay",
          hideFromPalette: true,
          disableMonitor: true,
        },
        "---",
        {
          opcode: "textActive",
          blockType: r.BOOLEAN,
          text: "(TURBOWARP BLOCK) is showing text?",
          hideFromPalette: true,
          disableMonitor: true,
        },
        {
          opcode: "getTextAttribute",
          blockType: r.REPORTER,
          text: "(NOT USABLE YET) text [ATTRIBUTE]",
          arguments: {
            ATTRIBUTE: {
              type: i.STRING,
              menu: "twAnimate",
            },
          },
          disableMonitor: true,
          hideFromPalette: true,
        },
      ],
      menus: {
        FONT: {
          items: "_getFonts",
          isTypeable: true,
        },
        ALIGN: {
          items: [
            {
              text: "left",
              value: "left",
            },
            {
              text: "center",
              value: "center",
            },
            {
              text: "right",
              value: "right",
            },
          ],
        },
        ANIMATE: {
          items: [
            {
              text: "type",
              value: "type",
            },
            {
              text: "rainbow",
              value: "rainbow",
            },
            {
              text: "zoom",
              value: "zoom",
            },
          ],
        },
        twAnimate: {
          acceptReporters: true,
          items: [
            {
              text: "type",
              value: "type",
            },
            {
              text: "rainbow",
              value: "rainbow",
            },
            {
              text: "zoom",
              value: "zoom",
            },
          ],
        },
        twAnimateDuration: {
          acceptReporters: true,
          items: [
            {
              text: "rainbow",
              value: "rainbow",
            },
            {
              text: "zoom",
              value: "zoom",
            },
          ],
        },
        twAlign: {
          acceptReporters: true,
          items: [
            {
              text: "left",
              value: "left",
            },
            {
              text: "center",
              value: "center",
            },
            {
              text: "right",
              value: "right",
            },
          ],
        },
      },
    };
  }
  setText(A, e) {
    const t = this._getTextState(e.target);
    t.text = this._formatText(A.TEXT);
    t.visible = true;
    t.animating = false;
    this._renderText(e.target);
  }
  clearText(A, e) {
    const t = e.target;
    const n = this._getTextState(t);
    n.visible = false;
    n.animating = false;
    const i = t.getCostumes()[t.currentCostume];
    if (i) {
      this.runtime.renderer.updateDrawableSkinId(t.drawableID, i.skinId);
    }
  }
  stopAll() {
    this.runtime.targets.forEach((A) => {
      this.clearText(
        {},
        {
          target: A,
        },
      );
    });
  }
  addLine(A, e) {
    const t = this._getTextState(e.target);
    t.text += `
${this._formatText(A.TEXT)}`;
    t.visible = true;
    t.animating = false;
    this._renderText(e.target);
  }
  setFont(A, e) {
    const t = this._getTextState(e.target);
    if (A.FONT === "Random") {
      t.font = this._randomFontOtherThan(t.font);
    } else {
      t.font = A.FONT;
    }
    this._renderText(e.target);
  }
  _randomFontOtherThan(A) {
    const e = this.FONT_IDS.filter((e) => e !== A);
    return e[Math.floor(Math.random() * e.length)];
  }
  setColor(A, e) {
    this._getTextState(e.target).color = o.toString(A.COLOR);
    this._renderText(e.target);
  }
  setWidth(A, e) {
    const t = this._getTextState(e.target);
    t.maxWidth = o.toNumber(A.WIDTH);
    t.align = A.ALIGN;
    this._renderText(e.target);
  }
  setSize(A, e) {
    this._getTextState(e.target).size = o.toNumber(A.SIZE);
    this._renderText(e.target);
  }
  setAlign(A, e) {
    const t = this._getTextState(e.target);
    t.maxWidth = o.toNumber(A.WIDTH);
    t.align = A.ALIGN;
    this._renderText(e.target);
  }
  setOutlineWidth(A, e) {
    this._getTextState(e.target).strokeWidth = o.toNumber(A.WIDTH);
    this._renderText(e.target);
  }
  setOutlineColor(A, e) {
    const t = this._getTextState(e.target);
    t.strokeColor = o.toString(A.COLOR);
    t.visible = true;
    this._renderText(e.target);
  }
  textActive(A, e) {
    return this.getVisible(A, e);
  }
  getVisible(A, e) {
    return this._getTextState(e.target).visible;
  }
  getDisplayedText(A, e) {
    return this._getTextState(e.target).text;
  }
  getRender(A, e) {
    const t = this._getTextSkin(e.target);
    if (t) {
      return t._canvas.toDataURL();
    }
  }
  getWidth(A, e) {
    const t = this._getTextSkin(e.target);
    if (t) {
      return t.width;
    } else {
      return 0;
    }
  }
  getHeight(A, e) {
    const t = this._getTextSkin(e.target);
    if (t) {
      return t.height;
    } else {
      return 0;
    }
  }
  _getTextSkin(A) {
    const e = this._getTextState(A);
    if (!e) {
      return;
    }
    if (!e.skinId) {
      return;
    }
    return this.runtime.renderer._allSkins[e.skinId];
  }
  _animateText(A, e) {
    const n = e.target;
    const i = this._getTextState(n);
    if (i.fullText === null) {
      i.fullText = this._formatText(A.TEXT);
      i.text = i.fullText[0] ?? "";
      i.visible = true;
      i.animating = true;
      this._renderText(n);
      this.runtime.requestRedraw();
      return new Promise((A) => {
        const e = setInterval(() => {
          if (i.animating && i.visible && i.text !== i.fullText) {
            i.text = i.fullText.substring(0, i.text.length + 1);
          } else {
            i.fullText = null;
            clearInterval(e);
            A();
          }
          this._renderText(n);
          this.runtime.requestRedraw();
        }, 60);
      });
    }
  }
  _zoomText(A, e) {
    const t = e.target;
    const n = this._getTextState(t);
    if (n.targetSize !== null) {
      return;
    }
    const i = new a();
    const r = o.toNumber(A.SECS || 0.5) * 1000;
    n.text = this._formatText(A.TEXT);
    n.visible = true;
    n.animating = true;
    n.targetSize = t.size;
    t.setSize(0);
    this._renderText(t);
    this.runtime.requestRedraw();
    i.start();
    return new Promise((A) => {
      const e = setInterval(() => {
        const o = i.timeElapsed();
        if (n.animating && n.visible && o < r) {
          t.setSize((n.targetSize * o) / r);
        } else {
          t.setSize(n.targetSize);
          n.targetSize = null;
          clearInterval(e);
          A();
        }
        this._renderText(t);
        this.runtime.requestRedraw();
      }, this.runtime.currentStepTime);
    });
  }
  animateText(A, e) {
    switch (A.ANIMATE) {
      case "rainbow":
        return this.rainbow(A, e);
      case "type":
        return this._animateText(A, e);
      case "zoom":
        return this._zoomText(A, e);
    }
  }
  rainbow(A, e) {
    const t = e.target;
    const n = this._getTextState(t);
    if (n.rainbow) {
      return;
    }
    const i = new a();
    const r = o.toNumber(A.SECS || 2) * 1000;
    if (A.TEXT || ((A.TEXT = n.text), n.visible)) {
      n.text = this._formatText(A.TEXT);
      n.visible = true;
      n.animating = true;
      n.rainbow = true;
      this._renderText(t);
      i.start();
      return new Promise((A) => {
        const e = setInterval(() => {
          const o = i.timeElapsed();
          if (n.animating && n.visible && o < r) {
            n.rainbow = true;
            t.setEffect("color", o / -5);
          } else {
            n.rainbow = false;
            t.setEffect("color", 0);
            clearInterval(e);
            A();
          }
          this._renderText(t);
        }, this.runtime.currentStepTime);
      });
    } else {
      return undefined;
    }
  }
  _getTextState(A) {
    let e = A.getCustomState(this.STATE_KEY);
    if (!e) {
      e = s.simple(this.DEFAULT_TEXT_STATE);
      A.setCustomState(this.STATE_KEY, e);
    }
    return e;
  }
  _formatText(A) {
    if (A === "") {
      return A;
    } else {
      if (typeof A == "number" && Math.abs(A) >= 0.01 && A % 1 != 0) {
        A = A.toFixed(2);
      }
      return (A = o.toString(A));
    }
  }
  _renderText(A) {
    if (!this.runtime.renderer) {
      return;
    }
    const e = this._getTextState(A);
    if (!e.visible) {
      return;
    }
    const t = e.skinId === null;
    e.skinId = this.runtime.renderer.updateTextCostumeSkin(e);
    this.runtime.renderer.updateDrawableSkinId(A.drawableID, e.skinId);
    if (t) {
      queueMicrotask(() => {
        var A;
        if (
          (A = this.runtime.renderer._allSkins[e.skinId]) !== null &&
          A !== undefined
        ) {
          A.setTextAndStyle(e);
        }
      });
    }
  }
  _onTargetCreated(A, e) {
    if (e) {
      const t = e.getCustomState(this.STATE_KEY);
      if (t) {
        A.setCustomState(this.STATE_KEY, s.simple(t));
        const e = A.getCustomState(this.STATE_KEY);
        e.skinId = null;
        e.rainbow = false;
        e.targetSize = null;
        e.fullText = null;
        e.animating = false;
        const n = () => {
          this._renderText(A);
          A.off("EVENT_TARGET_VISUAL_CHANGE", n);
        };
        A.on("EVENT_TARGET_VISUAL_CHANGE", n);
      }
    }
  }
  _onTargetWillExit(A) {
    const e = this._getTextState(A);
    if (e.skinId) {
      this.runtime.renderer.destroySkin(e.skinId);
      e.skinId = null;
    }
  }
  setAlignment(A) {}
  setWidthValue(A) {}
  resetWidth(A) {}
  getLines(A) {}
  startAnimate(A) {}
  animateUntilDone(A) {}
  isAnimating(A) {}
  setAnimateDuration(A) {}
  resetAnimateDuration(A) {}
  getAnimateDuration(A) {}
  setTypeDelay(A) {}
  resetTypeDelay(A) {}
  getTypeDelay(A) {}
  textActive(A) {}
  getTextAttribute(A) {}
};
