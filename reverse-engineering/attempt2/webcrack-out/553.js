const n = require("./92.js");
module.exports = class extends n {
  constructor(A, e, t) {
    super(A, e, t);
    this.leftGain = null;
    this.rightGain = null;
    this.channelMerger = null;
  }
  get name() {
    return "pan";
  }
  initialize() {
    const A = this.audioEngine.audioContext;
    this.inputNode = A.createGain();
    this.leftGain = A.createGain();
    this.rightGain = A.createGain();
    this.channelMerger = A.createChannelMerger(2);
    this.outputNode = this.channelMerger;
    this.inputNode.connect(this.leftGain);
    this.inputNode.connect(this.rightGain);
    this.leftGain.connect(this.channelMerger, 0, 0);
    this.rightGain.connect(this.channelMerger, 0, 1);
    this.initialized = true;
  }
  _set(A) {
    this.value = A;
    const e = (A + 100) / 200;
    const t = Math.cos((e * Math.PI) / 2);
    const n = Math.sin((e * Math.PI) / 2);
    const i = this.audioEngine;
    const r = i.currentTime;
    const o = i.DECAY_WAIT;
    const s = i.DECAY_DURATION;
    this.leftGain.gain.setTargetAtTime(t, r + o, s);
    this.rightGain.gain.setTargetAtTime(n, r + o, s);
  }
  dispose() {
    if (this.initialized) {
      this.inputNode.disconnect();
      this.leftGain.disconnect();
      this.rightGain.disconnect();
      this.channelMerger.disconnect();
      this.inputNode = null;
      this.leftGain = null;
      this.rightGain = null;
      this.channelMerger = null;
      this.outputNode = null;
      this.target = null;
      this.initialized = false;
    }
  }
};
