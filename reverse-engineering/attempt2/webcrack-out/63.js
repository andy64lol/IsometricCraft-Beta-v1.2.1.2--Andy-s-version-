const n = require("./18.js");
module.exports = class {
  constructor(A) {
    this._maxTokens = A;
    this._refillInterval = 1000 / A;
    this._count = this._maxTokens;
    this._timer = new n();
    this._timer.start();
    this._lastUpdateTime = this._timer.timeElapsed();
  }
  okayToSend() {
    const A = this._timer.timeElapsed();
    const e = A - this._lastUpdateTime;
    const t = Math.floor(e / this._refillInterval);
    if (t > 0) {
      this._lastUpdateTime = A;
    }
    this._count = Math.min(this._maxTokens, this._count + t);
    return this._count > 0 && (this._count--, true);
  }
};
