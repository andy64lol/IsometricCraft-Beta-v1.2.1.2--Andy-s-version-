const n = require("./18.js");
module.exports = class {
  constructor(A) {
    this._projectTimer = new n({
      now: () => A.currentMSecs,
    });
    this._projectTimer.start();
    this._paused = false;
    this.runtime = A;
  }
  projectTimer() {
    return this._projectTimer.timeElapsed() / 1000;
  }
  pause() {
    this._paused = true;
    this._projectTimer.pause();
  }
  resume() {
    this._paused = false;
    this._projectTimer.play();
  }
  resetProjectTimer() {
    this._projectTimer.start();
  }
};
