module.exports = class {
  constructor(A, e, t) {
    this.audioEngine = A;
    this.audioPlayer = e;
    this.lastEffect = t;
    this.value = this.DEFAULT_VALUE;
    this.initialized = false;
    this.inputNode = null;
    this.outputNode = null;
    this.target = null;
  }
  get name() {
    throw new Error(`${this.constructor.name}.name is not implemented`);
  }
  get DEFAULT_VALUE() {
    return 0;
  }
  get _isPatch() {
    return (
      this.initialized &&
      (this.value !== this.DEFAULT_VALUE || this.audioPlayer === null)
    );
  }
  getInputNode() {
    if (this._isPatch) {
      return this.inputNode;
    } else {
      return this.target.getInputNode();
    }
  }
  initialize() {
    throw new Error(`${this.constructor.name}.initialize is not implemented.`);
  }
  _set() {
    throw new Error(`${this.constructor.name}._set is not implemented.`);
  }
  set(A) {
    if (!this.initialized) {
      this.initialize();
    }
    const e = this._isPatch;
    if (e) {
      this._lastPatch = this.audioEngine.currentTime;
    }
    if (A !== this.value) {
      for (
        var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1;
        i < t;
        i++
      ) {
        n[i - 1] = arguments[i];
      }
      this._set(A, ...n);
    }
    if (this._isPatch !== e && this.target !== null) {
      this.connect(this.target);
    }
  }
  update() {}
  clear() {
    this.set(this.DEFAULT_VALUE);
  }
  connect(A) {
    if (A === null) {
      throw new Error("target may not be null");
    }
    const e = (A) => {
      if (A) {
        return A === this || e(A.target);
      }
    };
    if (e(A)) {
      throw new Error("Effect cannot connect to itself");
    }
    this.target = A;
    if (this.outputNode !== null) {
      this.outputNode.disconnect();
    }
    if (
      this._isPatch ||
      this._lastPatch + this.audioEngine.DECAY_DURATION <
        this.audioEngine.currentTime
    ) {
      this.outputNode.connect(A.getInputNode());
    }
    if (this.lastEffect === null) {
      if (this.audioPlayer !== null) {
        this.audioPlayer.connect(this);
      }
    } else {
      this.lastEffect.connect(this);
    }
  }
  dispose() {
    this.inputNode = null;
    this.outputNode = null;
    this.target = null;
    this.initialized = false;
  }
};
