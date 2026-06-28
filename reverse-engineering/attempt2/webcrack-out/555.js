const n = require("./59.js");
module.exports = class {
  constructor(A, e) {
    this.audioEngine = A;
    this.soundPlayers = {};
    this.playerTargets = new Map();
    this.soundEffects = new Map();
    this.effectChainPrime = e;
  }
  addSoundPlayer(A) {
    this.soundPlayers[A.id] = A;
  }
  getSoundPlayer(A) {
    if (!this.soundPlayers[A]) {
      n.error(`SoundBank.getSoundPlayer(${A}): called missing sound in bank`);
    }
    return this.soundPlayers[A];
  }
  getSoundEffects(A) {
    if (!this.soundEffects.has(A)) {
      this.soundEffects.set(A, this.effectChainPrime.clone());
    }
    return this.soundEffects.get(A);
  }
  playSound(A, e, t) {
    const n = this.getSoundEffects(e);
    const i = this.getSoundPlayer(e);
    if (this.playerTargets.get(e) !== A) {
      i.stop();
    }
    this.playerTargets.set(e, A);
    n.addSoundPlayer(i);
    n.setEffectsFromTarget(A);
    i.connect(n);
    i.play(t);
    return i.finished();
  }
  setEffects(A) {
    this.playerTargets.forEach((e, t) => {
      if (e === A) {
        this.getSoundEffects(t).setEffectsFromTarget(A);
      }
    });
  }
  stop(A, e) {
    if (this.playerTargets.get(e) === A) {
      this.soundPlayers[e].stop();
    }
  }
  stopAllSounds(A = "*") {
    this.playerTargets.forEach((e, t) => {
      if (A === "*" || e === A) {
        this.getSoundPlayer(t).stop();
      }
    });
  }
  dispose() {
    this.playerTargets.clear();
    this.soundEffects.forEach((A) => A.dispose());
    this.soundEffects.clear();
    for (const A in this.soundPlayers) {
      if (Object.prototype.hasOwnProperty.call(this.soundPlayers, A)) {
        this.soundPlayers[A].dispose();
      }
    }
    this.soundPlayers = {};
  }
};
