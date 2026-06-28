module.exports = class {
  constructor(A, e) {
    this.startTime = A || Date.now();
    if (e) {
      this.pauseTime = e;
    }
    this.stopped = true;
  }
  start(A = false) {
    const e = this.pauseTime !== null;
    if ((!!this.stopped || !!e) && (!e || !A || !!this.vmPaused)) {
      if (this.stopped) {
        this.startTime = Date.now();
      } else {
        this.startTime += Date.now() - this.pauseTime;
      }
      this.vmPaused = false;
      this.pauseTime = null;
      this.stopped = false;
    }
  }
  pause(A = false) {
    if (this.pauseTime === null) {
      this.vmPaused = A;
      this.pauseTime = Date.now();
    }
  }
  stop() {
    if (!this.stopped) {
      this.stopped = true;
      this.pauseTime = Date.now();
    }
  }
  reset() {
    this.stopped = true;
    this.pauseTime = Date.now();
    this.startTime = Date.now();
  }
  add(A) {
    this.startTime -= A;
  }
  getTime(A) {
    const e = this.pauseTime !== null;
    const t = Number(this.pauseTime) - this.startTime;
    const n = Date.now() - this.startTime;
    return (e ? t : n) / (A ? 1000 : 1);
  }
};
