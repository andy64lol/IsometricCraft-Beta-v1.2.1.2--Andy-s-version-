class t {
  constructor(A, e) {
    this.audioEngine = A;
    this.inputNode = this.audioEngine.audioContext.createGain();
    this.effects = e;
    let t = null;
    this._effects = e
      .reverse()
      .map((e) => {
        const n = new e(A, this, t);
        this[n.name] = n;
        t = n;
        return n;
      })
      .reverse();
    this.firstEffect = this._effects[0];
    this.lastEffect = this._effects[this._effects.length - 1];
    this._soundPlayers = new Set();
  }
  clone() {
    const A = new t(this.audioEngine, this.effects);
    if (this.target) {
      A.connect(this.target);
    }
    return A;
  }
  addSoundPlayer(A) {
    if (!this._soundPlayers.has(A)) {
      this._soundPlayers.add(A);
      this.update();
    }
  }
  removeSoundPlayer(A) {
    this._soundPlayers.remove(A);
  }
  getInputNode() {
    return this.inputNode;
  }
  connect(A) {
    const e = this.firstEffect;
    const t = this.lastEffect;
    if (A === t) {
      this.inputNode.disconnect();
      this.inputNode.connect(t.getInputNode());
      return;
    }
    if (A !== e) {
      this.target = A;
      e.connect(A);
    }
  }
  getSoundPlayers() {
    return [...this._soundPlayers];
  }
  setEffectsFromTarget(A) {
    this._effects.forEach((e) => {
      if ("soundEffects" in A && e.name in A.soundEffects) {
        e.set(A.soundEffects[e.name]);
      } else if (e.name in A) {
        e.set(A[e.name]);
      }
    });
  }
  set(A, e) {
    if (A in this) {
      this[A].set(e);
    }
  }
  update() {
    this._effects.forEach((A) => A.update());
  }
  clear() {
    this._effects.forEach((A) => A.clear());
  }
  dispose() {
    this._soundPlayers = null;
    this._effects.forEach((A) => A.dispose());
    this._effects = null;
  }
}
module.exports = t;
