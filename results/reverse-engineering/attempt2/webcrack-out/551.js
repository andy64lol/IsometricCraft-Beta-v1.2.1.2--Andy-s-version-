const n = require("./32.js").EventEmitter;
const i = require("./145.js");
class r extends n {
  constructor(A, e) {
    let t = e.id;
    let n = e.buffer;
    super();
    this.id = t;
    this.audioEngine = A;
    this.buffer = n;
    this.outputNode = null;
    this.volumeEffect = null;
    this.target = null;
    this.initialized = false;
    this.isPlaying = false;
    this.startingUntil = 0;
    this.playbackRate = 1;
    this.stopFadeDecay = 0;
    this.handleEvent = this.handleEvent.bind(this);
  }
  get isStarting() {
    return this.isPlaying && this.startingUntil > this.audioEngine.currentTime;
  }
  handleEvent(A) {
    if (A.type === "ended") {
      this.onEnded();
    }
  }
  onEnded() {
    this.emit("stop");
    this.isPlaying = false;
  }
  _createSource() {
    if (this.outputNode !== null) {
      this.outputNode.removeEventListener("ended", this.handleEvent);
      this.outputNode.disconnect();
    }
    this.outputNode = this.audioEngine.audioContext.createBufferSource();
    this.outputNode.playbackRate.value = this.playbackRate;
    this.outputNode.buffer = this.buffer;
    this.outputNode.addEventListener("ended", this.handleEvent);
    if (this.target !== null) {
      this.connect(this.target);
    }
  }
  initialize() {
    this.initialized = true;
    this._createSource();
  }
  connect(A) {
    if (A === this.volumeEffect) {
      this.outputNode.disconnect();
      this.outputNode.connect(this.volumeEffect.getInputNode());
      return;
    } else {
      this.target = A;
      if (this.initialized) {
        if (this.volumeEffect === null) {
          this.outputNode.disconnect();
          this.outputNode.connect(A.getInputNode());
        } else {
          this.volumeEffect.connect(A);
        }
        return this;
      } else {
        return undefined;
      }
    }
  }
  dispose() {
    if (this.initialized) {
      this.stopImmediately();
      if (this.volumeEffect !== null) {
        this.volumeEffect.dispose();
        this.volumeEffect = null;
      }
      this.outputNode.disconnect();
      this.outputNode = null;
      this.target = null;
      this.initialized = false;
    }
  }
  take() {
    if (this.outputNode) {
      this.outputNode.removeEventListener("ended", this.handleEvent);
    }
    const A = new r(this.audioEngine, this);
    A.playbackRate = this.playbackRate;
    if (this.isPlaying) {
      A.startingUntil = this.startingUntil;
      A.isPlaying = this.isPlaying;
      A.initialized = this.initialized;
      A.outputNode = this.outputNode;
      A.outputNode.addEventListener("ended", A.handleEvent);
      A.volumeEffect = this.volumeEffect;
      if (A.volumeEffect) {
        A.volumeEffect.audioPlayer = A;
      }
      if (this.target !== null) {
        A.connect(this.target);
      }
      this.emit("stop");
      A.emit("play");
    }
    this.outputNode = null;
    this.volumeEffect = null;
    this.initialized = false;
    this.startingUntil = 0;
    this.isPlaying = false;
    return A;
  }
  play(A) {
    if (this.isStarting) {
      this.emit("stop");
      this.emit("play");
      return;
    }
    if (this.isPlaying) {
      this.stop();
    }
    if (this.initialized) {
      this._createSource();
    } else {
      this.initialize();
    }
    if (typeof A == "number") {
      this.outputNode.start(0, A);
    } else {
      this.outputNode.start();
    }
    this.isPlaying = true;
    const e = this.audioEngine;
    const t = e.currentTime;
    const n = e.DECAY_DURATION;
    this.startingUntil = t + (n + this.stopFadeDecay);
    this.emit("play");
  }
  stop() {
    if (!this.isPlaying) {
      return;
    }
    const A = this.take();
    A.volumeEffect = new i(A.audioEngine, A, null);
    A.volumeEffect.connect(A.target);
    A.finished().then(() => A.dispose());
    A.volumeEffect.set(0, this.stopFadeDecay);
    const e = this.audioEngine;
    const t = e.currentTime;
    const n = e.DECAY_DURATION;
    A.outputNode.stop(t + (n + this.stopFadeDecay));
  }
  stopImmediately() {
    if (this.isPlaying) {
      this.outputNode.stop();
      this.isPlaying = false;
      this.startingUntil = 0;
      this.emit("stop");
    }
  }
  finished() {
    return new Promise((A) => {
      this.once("stop", A);
    });
  }
  setPlaybackRate(A) {
    this.playbackRate = A;
    if (this.initialized) {
      this.outputNode.playbackRate.value = A;
    }
  }
}
module.exports = r;
