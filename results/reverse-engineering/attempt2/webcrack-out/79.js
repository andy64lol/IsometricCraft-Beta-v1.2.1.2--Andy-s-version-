const n = require("./76.js");
const i = require("./25.js");
const r = require("./56.js").loadSoundFromAsset;
const o = require("./57.js").loadCostumeFromAsset;
const s = require("./125.js");
const a = require("./12.js");
const B = require("./17.js");
class c {
  constructor(A, e) {
    this.runtime = e;
    A ||= new i(e);
    this.blocks = A;
    this.name = "";
    this.costumes_ = [];
    this.sounds = [];
    this.clones = [];
    this.soundBank = null;
    if (this.runtime && this.runtime.audioEngine) {
      this.soundBank = this.runtime.audioEngine.createBank();
    }
  }
  set costumes(A) {
    this.costumes_ = [];
    for (const e of A) {
      this.addCostumeAt(e, this.costumes_.length);
    }
  }
  get costumes() {
    return this.costumes_;
  }
  addCostumeAt(A, e) {
    A.name ||= "";
    const t = this.costumes_.map((A) => A.name);
    A.name = a.unusedName(A.name, t);
    this.costumes_.splice(e, 0, A);
  }
  deleteCostumeAt(A) {
    return this.costumes.splice(A, 1)[0];
  }
  createClone(A) {
    const e = new n(this, this.runtime);
    e.isOriginal = this.clones.length === 0;
    this.clones.push(e);
    e.initAudio();
    if (e.isOriginal) {
      const t = typeof A == "string" ? A : B.SPRITE_LAYER;
      e.initDrawable(t);
      this.runtime.fireTargetWasCreated(e);
    } else {
      this.runtime.fireTargetWasCreated(e, this.clones[0]);
    }
    return e;
  }
  removeClone(A) {
    this.runtime.fireTargetWasRemoved(A);
    const e = this.clones.indexOf(A);
    if (e >= 0) {
      this.clones.splice(e, 1);
    }
  }
  duplicate() {
    const A = new c(null, this.runtime);
    const e = this.blocks._blocks;
    const t = Object.keys(e).map((A) => e[A]);
    const n = JSON.parse(JSON.stringify(t));
    s(n);
    n.forEach((e) => {
      A.blocks.createBlock(e);
    });
    const i = this.runtime.targets.map((A) => A.sprite.name);
    A.name = a.unusedName(this.name, i);
    const B = [];
    A.costumes = this.costumes_.map((A) => {
      const e = Object.assign({}, A);
      B.push(o(e, this.runtime));
      return e;
    });
    A.sounds = this.sounds.map((e) => {
      const t = Object.assign({}, e);
      const n = e.asset;
      B.push(r(t, n, this.runtime, A.soundBank));
      return t;
    });
    return Promise.all(B).then(() => A);
  }
  dispose() {
    if (this.soundBank) {
      this.soundBank.dispose();
    }
  }
}
module.exports = c;
