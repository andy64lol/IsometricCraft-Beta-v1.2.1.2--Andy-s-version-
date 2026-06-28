const n = require("./1.js");
require("./3.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.videoElement = null;
    this.runtime.on("PROJECT_STOP_ALL", () => {
      if (this.videoElement) {
        this.videoElement.remove();
        this.videoElement = null;
      }
    });
    this.runtime.on("RUNTIME_PAUSED", () => {
      if (this.videoElement) {
        this.videoElement.pause();
      }
    });
    this.runtime.on("RUNTIME_UNPAUSED", () => {
      if (this.videoElement) {
        this.videoElement.play();
      }
    });
    this.runtime.on("BEFORE_EXECUTE", () => {
      this.setVolumeProperly();
    });
  }
  setVolumeProperly() {
    if (this.videoElement) {
      try {
        this.videoElement.volume =
          this.runtime.audioEngine.inputNode.gain.value * 0.5;
      } catch (A) {}
    }
  }
  getInfo() {
    return {
      id: "jgBestExtension",
      name: "the great",
      color1: "#ff0000",
      color2: "#00ff00",
      color3: "#0000ff",
      blocks: [
        {
          opcode: "ohioBlock",
          text: "absolutely delectable!",
          blockType: n.COMMAND,
          disableMonitor: false,
        },
      ],
    };
  }
  ohioBlock() {
    if (this.videoElement) {
      return;
    }
    const A = this.runtime.renderer.canvas;
    if (!A) {
      return;
    }
    if (!A.parentElement) {
      return;
    }
    const e = document.createElement("video");
    e.style =
      "width: 100%; height: 100%; z-index: 10000; position: absolute; left: 0; top: 0;";
    e.innerHTML =
      '<source src="https://penguinmod.com/bx-tv1.mp4" type="video/mp4"><source src="https://penguinmod.com/vr/themes/selection.mp3" type="audio/mpeg">';
    this.videoElement = e;
    A.parentElement.appendChild(e);
    this.setVolumeProperly();
    e.play();
    e.onended = () => {
      e.remove();
      this.videoElement = null;
    };
  }
};
