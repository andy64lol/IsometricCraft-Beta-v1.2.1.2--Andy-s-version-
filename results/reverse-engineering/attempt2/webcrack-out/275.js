const t =
  typeof requestAnimationFrame == "function"
    ? requestAnimationFrame
    : (A) => setTimeout(A, 1000 / 60);
const n =
  typeof requestAnimationFrame == "function"
    ? cancelAnimationFrame
    : clearTimeout;
const i = (A) => {
  let e;
  const i = () => {
    e = t(i);
    A();
  };
  e = t(i);
  return {
    cancel: () => n(e),
  };
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.running = false;
    this.setFramerate(30);
    this.setInterpolation(false);
    this.stepCallback = this.stepCallback.bind(this);
    this.interpolationCallback = this.interpolationCallback.bind(this);
    this._stepInterval = null;
    this._interpolationAnimation = null;
    this._stepAnimation = null;
    this._stepCounter = 0;
  }
  setFramerate(A) {
    this.framerate = A;
    this._restart();
  }
  setInterpolation(A) {
    this.interpolation = A;
    this._restart();
  }
  stepCallback() {
    this.runtime._step();
  }
  interpolationCallback() {
    this.runtime._renderInterpolatedPositions();
  }
  _restart() {
    if (this.running) {
      this.stop();
      this.start();
    }
  }
  start() {
    this.running = true;
    if (this.framerate === 0) {
      this._stepAnimation = i(this.stepCallback);
      this.runtime.currentStepTime = 1000 / 60;
    } else {
      if (this.interpolation) {
        this._interpolationAnimation = i(this.interpolationCallback);
      }
      this._stepInterval = setInterval(
        this.stepCallback,
        1000 / this.framerate,
      );
      this.runtime.currentStepTime = 1000 / this.framerate;
    }
  }
  stop() {
    this.running = false;
    clearInterval(this._stepInterval);
    if (this._interpolationAnimation) {
      this._interpolationAnimation.cancel();
    }
    if (this._stepAnimation) {
      this._stepAnimation.cancel();
    }
    this._interpolationAnimation = null;
    this._stepAnimation = null;
  }
};
