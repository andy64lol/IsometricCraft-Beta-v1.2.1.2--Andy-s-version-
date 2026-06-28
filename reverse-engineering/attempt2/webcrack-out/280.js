const n = require("./4.js");
const i = require("./3.js");
const r = require("./1.js");
const o = require("./2.js");
const s = {
  SPACE: "space",
  LEFT: "left arrow",
  UP: "up arrow",
  RIGHT: "right arrow",
  DOWN: "down arrow",
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.frameToggle = false;
    setInterval(() => {
      this.frameToggle = !this.frameToggle;
    }, this.runtime.currentStepTime);
    this.keyPressed = this.keyPressed.bind(this);
    this.runtime.on("KEY_PRESSED", this.keyPressed);
    this._clearkeyPressBuffer = this._clearkeyPressBuffer.bind(this);
    this.runtime.on("PROJECT_STOP_ALL", this._clearkeyPressBuffer);
    this.sequences = {};
    this.keyPressBuffer = [];
  }
  get KEY_TEXT_SHORT() {
    return {
      SPACE: n({
        id: "makeymakey.spaceKey",
        default: "space",
        description: "The space key on a computer keyboard.",
      }),
      LEFT: n({
        id: "makeymakey.leftArrowShort",
        default: "left",
        description:
          "Short name for the left arrow key on a computer keyboard.",
      }),
      UP: n({
        id: "makeymakey.upArrowShort",
        default: "up",
        description: "Short name for the up arrow key on a computer keyboard.",
      }),
      RIGHT: n({
        id: "makeymakey.rightArrowShort",
        default: "right",
        description:
          "Short name for the right arrow key on a computer keyboard.",
      }),
      DOWN: n({
        id: "makeymakey.downArrowShort",
        default: "down",
        description:
          "Short name for the down arrow key on a computer keyboard.",
      }),
    };
  }
  get DEFAULT_SEQUENCES() {
    return [
      `LEFT UP RIGHT`,
      `RIGHT UP LEFT`,
      `LEFT RIGHT`,
      `RIGHT LEFT`,
      `UP DOWN`,
      `DOWN UP`,
      `UP RIGHT DOWN LEFT`,
      `UP LEFT DOWN RIGHT`,
      `UP UP DOWN DOWN LEFT RIGHT LEFT RIGHT`,
    ];
  }
  getInfo() {
    return {
      id: "makeymakey",
      name: "Makey Makey",
      blockIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MCA0MCI+PHN0eWxlPi5zdDJ7ZmlsbDpyZWR9LnN0M3tmaWxsOiNlMGUwZTB9LnN0NHtmaWxsOm5vbmU7c3Ryb2tlOiM2NjY7c3Ryb2tlLXdpZHRoOi41O3N0cm9rZS1taXRlcmxpbWl0OjEwfTwvc3R5bGU+PHBhdGggZD0iTTM1IDI4SDVhMSAxIDAgMCAxLTEtMVYxMmMwLS42LjQtMSAxLTFoMzBjLjUgMCAxIC40IDEgMXYxNWMwIC41LS41IDEtMSAxeiIgZmlsbD0iI2ZmZiIgaWQ9IkxheWVyXzYiLz48ZyBpZD0iTGF5ZXJfNCI+PHBhdGggY2xhc3M9InN0MiIgZD0iTTQgMjVoMzJ2Mi43SDR6TTEzIDI0aC0yLjJhMSAxIDAgMCAxLTEtMXYtOS43YzAtLjYuNC0xIDEtMUgxM2MuNiAwIDEgLjQgMSAxVjIzYzAgLjYtLjUgMS0xIDF6Ii8+PHBhdGggY2xhc3M9InN0MiIgZD0iTTYuMSAxOS4zdi0yLjJjMC0uNS40LTEgMS0xaDkuN2MuNSAwIDEgLjUgMSAxdjIuMmMwIC41LS41IDEtMSAxSDcuMWExIDEgMCAwIDEtMS0xeiIvPjxjaXJjbGUgY2xhc3M9InN0MiIgY3g9IjIyLjgiIGN5PSIxOC4yIiByPSIzLjQiLz48Y2lyY2xlIGNsYXNzPSJzdDIiIGN4PSIzMC42IiBjeT0iMTguMiIgcj0iMy40Ii8+PHBhdGggY2xhc3M9InN0MiIgZD0iTTQuMiAyN2gzMS45di43SDQuMnoiLz48L2c+PGcgaWQ9IkxheWVyXzUiPjxjaXJjbGUgY2xhc3M9InN0MyIgY3g9IjIyLjgiIGN5PSIxOC4yIiByPSIyLjMiLz48Y2lyY2xlIGNsYXNzPSJzdDMiIGN4PSIzMC42IiBjeT0iMTguMiIgcj0iMi4zIi8+PHBhdGggY2xhc3M9InN0MyIgZD0iTTEyLjUgMjIuOWgtMS4yYy0uMyAwLS41LS4yLS41LS41VjE0YzAtLjMuMi0uNS41LS41aDEuMmMuMyAwIC41LjIuNS41djguNGMwIC4zLS4yLjUtLjUuNXoiLz48cGF0aCBjbGFzcz0ic3QzIiBkPSJNNy4yIDE4Ljd2LTEuMmMwLS4zLjItLjUuNS0uNWg4LjRjLjMgMCAuNS4yLjUuNXYxLjJjMCAuMy0uMi41LS41LjVINy43Yy0uMyAwLS41LS4yLS41LS41ek00IDI2aDMydjJINHoiLz48L2c+PGcgaWQ9IkxheWVyXzMiPjxwYXRoIGNsYXNzPSJzdDQiIGQ9Ik0zNS4yIDI3LjlINC44YTEgMSAwIDAgMS0xLTFWMTIuMWMwLS42LjUtMSAxLTFoMzAuNWMuNSAwIDEgLjQgMSAxVjI3YTEgMSAwIDAgMS0xLjEuOXoiLz48cGF0aCBjbGFzcz0ic3Q0IiBkPSJNMzUuMiAyNy45SDQuOGExIDEgMCAwIDEtMS0xVjEyLjFjMC0uNi41LTEgMS0xaDMwLjVjLjUgMCAxIC40IDEgMVYyN2ExIDEgMCAwIDEtMS4xLjl6Ii8+PC9nPjwvc3ZnPg==",
      blocks: [
        {
          opcode: "whenMakeyKeyPressed",
          text: n({
            id: "makeymakey.whenKeyPressed",
            default: "when [KEY] key pressed",
            description: "when a keyboard key is pressed",
          }),
          blockType: r.HAT,
          arguments: {
            KEY: {
              type: i.STRING,
              menu: "KEY",
              defaultValue: "SPACE",
            },
          },
        },
        {
          opcode: "whenCodePressed",
          text: n({
            id: "makeymakey.whenKeysPressedInOrder",
            default: "when [SEQUENCE] pressed in order",
            description:
              "when a sequence of keyboard keys is pressed in a specific order",
          }),
          blockType: r.HAT,
          arguments: {
            SEQUENCE: {
              type: i.STRING,
              menu: "SEQUENCE",
              defaultValue: this.DEFAULT_SEQUENCES[0],
            },
          },
        },
        "---",
        {
          opcode: "isMakeyKeyPressed",
          text: n({
            id: "makeymakey.isKeyPressed",
            default: "is [KEY] key pressed",
            description: "is a keyboard key is pressed",
          }),
          blockType: r.BOOLEAN,
          arguments: {
            KEY: {
              type: i.STRING,
              menu: "KEY",
              defaultValue: "SPACE",
            },
          },
        },
      ],
      menus: {
        KEY: {
          acceptReporters: true,
          items: [
            {
              text: n({
                id: "makeymakey.spaceKey",
                default: "space",
                description: "The space key on a computer keyboard.",
              }),
              value: "SPACE",
            },
            {
              text: n({
                id: "makeymakey.upArrow",
                default: "up arrow",
                description: "The up arrow key on a computer keyboard.",
              }),
              value: "UP",
            },
            {
              text: n({
                id: "makeymakey.downArrow",
                default: "down arrow",
                description: "The down arrow key on a computer keyboard.",
              }),
              value: "DOWN",
            },
            {
              text: n({
                id: "makeymakey.rightArrow",
                default: "right arrow",
                description: "The right arrow key on a computer keyboard.",
              }),
              value: "RIGHT",
            },
            {
              text: n({
                id: "makeymakey.leftArrow",
                default: "left arrow",
                description: "The left arrow key on a computer keyboard.",
              }),
              value: "LEFT",
            },
            {
              text: "w",
              value: "w",
            },
            {
              text: "a",
              value: "a",
            },
            {
              text: "s",
              value: "s",
            },
            {
              text: "d",
              value: "d",
            },
            {
              text: "f",
              value: "f",
            },
            {
              text: "g",
              value: "g",
            },
          ],
        },
        SEQUENCE: {
          acceptReporters: true,
          items: this.buildSequenceMenu(this.DEFAULT_SEQUENCES),
        },
      },
    };
  }
  buildSequenceMenu(A) {
    return A.map((A) => this.getMenuItemForSequenceString(A));
  }
  getMenuItemForSequenceString(A) {
    let e = A.split(" ");
    e = e.map((A) => this.KEY_TEXT_SHORT[A]);
    return {
      text: e.join(" "),
      value: A,
    };
  }
  whenMakeyKeyPressed(A, e) {
    let t = A.KEY;
    if (s[A.KEY]) {
      t = s[A.KEY];
    }
    return e.ioQuery("keyboard", "getKeyIsDown", [t]) && this.frameToggle;
  }
  isMakeyKeyPressed(A, e) {
    let t = A.KEY;
    if (s[A.KEY]) {
      t = s[A.KEY];
    }
    return e.ioQuery("keyboard", "getKeyIsDown", [t]);
  }
  keyPressed(A) {
    A = (A = A.split(" ")[0]).toUpperCase();
    this.keyPressBuffer.push(A);
    if (this.keyPressBuffer.length > 100) {
      this.keyPressBuffer.shift();
    }
    for (const A in this.sequences) {
      const e = this.sequences[A].array;
      if (this.keyPressBuffer.length < e.length) {
        continue;
      }
      let t = false;
      const n = this.keyPressBuffer.slice(e.length * -1);
      for (let A = 0; A < e.length; A++) {
        if (e[A] !== n[A]) {
          t = true;
        }
      }
      if (!t) {
        this.sequences[A].completed = true;
        setTimeout(() => {
          this.sequences[A].completed = false;
        }, 100);
      }
    }
  }
  _clearkeyPressBuffer() {
    this.keyPressBuffer = [];
  }
  addSequence(A, e) {
    if (!this.sequences.hasOwnProperty(A)) {
      this.sequences[A] = {
        array: e,
        completed: false,
      };
    }
  }
  whenCodePressed(A) {
    const e = o.toString(A.SEQUENCE).toUpperCase();
    const t = e.split(" ");
    if (!(t.length < 2)) {
      this.addSequence(e, t);
      return this.sequences[e].completed;
    }
  }
};
