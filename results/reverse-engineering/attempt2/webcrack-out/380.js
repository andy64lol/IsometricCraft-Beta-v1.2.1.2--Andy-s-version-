const n = require("./1.js");
require("./3.js");
const i = require("./2.js");
const r = require("./9.js");
const o = {
  Snow: require("./381.js"),
  Light: require("./382.js"),
  Present: require("./383.js"),
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.mainContainer = null;
    this.mainCanvas = null;
    this.ctx = null;
    this.initialize();
    this.snowParticles = {};
    this.lights = {};
    this.runtime.on("RUNTIME_STEP_START", () => {
      const A = this.mainContainer.getBoundingClientRect();
      for (const e in this.snowParticles) {
        const t = this.snowParticles[e];
        const n = t.element;
        n.style.left = `calc(${t.origin}% + ${t.x}px)`;
        t.x -= 3;
        const r = i.toNumber(n.style.top.replace("px", "")) + t.speed;
        n.style.top = `${r}px`;
        if (n.getBoundingClientRect().right < 0 || r > A.height) {
          n.remove();
          delete this.snowParticles[e];
        }
      }
      this.drawLightBackground();
    });
    this.runtime.on("PROJECT_STOP_ALL", () => {
      this.ctx.clearRect(0, 0, this.mainCanvas.width, this.mainCanvas.height);
      this.clearSnow();
      this.removeLights();
    });
  }
  initialize() {
    const A = document.body.appendChild(document.createElement("div"));
    A.style =
      "position: absolute;left: 0; top: 0; width: 100%; height: 100%;pointer-events: none; overflow: hidden;z-index: 1000009;";
    this.mainContainer = A;
    const e = A.appendChild(document.createElement("canvas"));
    e.style =
      "position: absolute;left: 0; top: 0; width: 100%; height: 100%;pointer-events: none; background: none;border: 0; margin: 0; padding: 0;z-index: 999999;";
    this.mainCanvas = e;
    e.width = 1280;
    e.height = 720;
    const t = e.getContext("2d");
    this.ctx = t;
  }
  getInfo() {
    return {
      id: "jgChristmas",
      name: "Christmas",
      color1: "#ff0000",
      color2: "#00ff00",
      blockIconURI: require("./384.js"),
      blocks: [
        {
          opcode: "snow",
          text: "snow",
          blockType: n.COMMAND,
        },
        {
          opcode: "clearSnow",
          text: "clear snow",
          blockType: n.COMMAND,
        },
        {
          opcode: "addLight",
          text: "add light",
          blockType: n.COMMAND,
        },
        {
          opcode: "removeLights",
          text: "remove all lights",
          blockType: n.COMMAND,
        },
      ],
    };
  }
  snow() {
    const A = this.mainContainer.appendChild(document.createElement("img"));
    const e = Math.round(8 + Math.random() * 16);
    const t = 0.5 + Math.random() / 2;
    const n = Math.random() * 150;
    A.style = `position: absolute;left: ${n}%; top: -${e}px; width: ${e}px; height: ${e}px;pointer-events: none; opacity: ${t};z-index: 1000008;`;
    A.src = o.Snow;
    const i = r();
    this.snowParticles[i] = {
      element: A,
      origin: n,
      x: 0,
      size: e,
      speed: 2 + Math.random() * 6,
    };
  }
  removeLights() {
    this.ctx.clearRect(0, 0, this.mainCanvas.width, this.mainCanvas.height);
    for (const A in this.lights) {
      this.lights[A].element.remove();
      delete this.lights[A];
    }
  }
  addLight() {
    const A = this.mainContainer.appendChild(document.createElement("img"));
    const e = this.mainContainer.getBoundingClientRect();
    const t = Math.random() * e.width;
    const n = Math.random() * e.height;
    const i = Math.random() * 360;
    A.style = `position: absolute;left: 0; top: 0; width: 70px; height: 70px;transform: translate(${t}px, ${n}px) rotate(${i}deg);transform-origin: 34px 41px; pointer-events: none;z-index: 1000005;`;
    A.src = o.Light;
    const s = r();
    this.lights[s] = {
      element: A,
      x: t,
      y: n,
    };
    this.drawLightBackground();
    let a = false;
    setInterval(() => {
      A.style.filter = a ? "hue-rotate(90deg) brightness(1.5)" : "";
      a = !a;
    }, 700);
  }
  drawLightBackground() {
    const A = this.mainCanvas;
    const e = A.getBoundingClientRect();
    const t = this.ctx;
    t.clearRect(0, 0, A.width, A.height);
    t.strokeStyle = "#3D5C3A";
    t.lineWidth = 1;
    t.moveTo(0, 70);
    t.beginPath();
    for (const A in this.lights) {
      const n = this.lights[A];
      t.lineTo(((n.x + 34) / e.width) * 1280, ((n.y + 41) / e.height) * 720);
      t.moveTo(((n.x + 34) / e.width) * 1280, ((n.y + 41) / e.height) * 720);
      t.stroke();
    }
  }
  clearSnow() {
    for (const A in this.snowParticles) {
      this.snowParticles[A].element.remove();
      delete this.snowParticles[A];
    }
  }
  addPresent() {}
};
