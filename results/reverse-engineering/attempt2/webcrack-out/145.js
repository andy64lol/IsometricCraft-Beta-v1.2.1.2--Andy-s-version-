const n = require("./92.js");
module.exports = class extends n {
  get DEFAULT_VALUE() {
    return 100;
  }
  get name() {
    return "volume";
  }
  initialize() {
    this.inputNode = this.audioEngine.audioContext.createGain();
    this.outputNode = this.inputNode;
    this.initialized = true;
  }
  _set(A, e) {
    this.value = A;
    const t = this.outputNode.gain;
    const n = this.audioEngine;
    const i = n.currentTime;
    const r = n.DECAY_DURATION;
    if (typeof e != "number") {
      t.linearRampToValueAtTime(A / 100, i + r);
    } else {
      t.linearRampToValueAtTime(A / 100, i + (r + e));
    }
  }
  dispose() {
    if (this.initialized) {
      this.outputNode.disconnect();
      this.inputNode = null;
      this.outputNode = null;
      this.target = null;
      this.initialized = false;
    }
  }
};
