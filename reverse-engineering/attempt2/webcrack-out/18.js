var e = require("./14.js");
class t {
  constructor(A = t.nowObj) {
    this.startTime = 0;
    this.nowObj = A;
    this._pausedTime = null;
  }
  static get USE_PERFORMANCE() {
    return false;
  }
  static get legacyDateCode() {
    return {
      now: function () {
        return new Date().getTime();
      },
    };
  }
  static get nowObj() {
    if (
      t.USE_PERFORMANCE &&
      typeof self != "undefined" &&
      self.performance &&
      "now" in self.performance
    ) {
      return self.performance;
    } else if (Date.now) {
      return Date;
    } else {
      return t.legacyDateCode;
    }
  }
  time() {
    return this.nowObj.now();
  }
  relativeTime() {
    return this.nowObj.now();
  }
  start() {
    this.startTime = this.nowObj.now();
  }
  pause() {
    this._pausedTime ||= this.timeElapsed();
  }
  play() {
    if (this._pausedTime) {
      this.startTime = this.nowObj.now() - this._pausedTime;
      this._pausedTime = null;
    }
  }
  timeElapsed() {
    if (this._pausedTime) {
      return this._pausedTime;
    }
    return this.nowObj.now() - this.startTime;
  }
  setTimeout(A, t) {
    return e.setTimeout(A, t);
  }
  clearTimeout(A) {
    e.clearTimeout(A);
  }
}
module.exports = t;
