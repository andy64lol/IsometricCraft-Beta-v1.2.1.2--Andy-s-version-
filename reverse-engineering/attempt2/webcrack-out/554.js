const n = require("./92.js");
module.exports = class extends n {
  constructor(A, e, t) {
    super(A, e, t);
    this.ratio = 1;
  }
  get name() {
    return "pitch";
  }
  get _isPatch() {
    return false;
  }
  getInputNode() {
    return this.target.getInputNode();
  }
  initialize() {
    this.initialized = true;
  }
  _set(A) {
    this.value = A;
    this.ratio = this.getRatio(this.value);
    this.updatePlayers(this.audioPlayer.getSoundPlayers());
  }
  update() {
    this.updatePlayers(this.audioPlayer.getSoundPlayers());
  }
  getRatio(A) {
    const e = A / 10;
    return Math.pow(2, e / 12);
  }
  updatePlayer(A) {
    A.setPlaybackRate(this.ratio);
  }
  updatePlayers(A) {
    if (A) {
      for (const e in A) {
        if (Object.prototype.hasOwnProperty.call(A, e)) {
          this.updatePlayer(A[e]);
        }
      }
    }
  }
};
