module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.scrollDelta = 0;
    this.runtime.on("RUNTIME_STEP_END", () => {
      this.scrollDelta = 0;
    });
  }
  _addToScrollingDistanceBlock(A) {
    if ("ext_pmSensingExpansion" in this.runtime) {
      this.runtime.ext_pmSensingExpansion.scrollDistance += A;
    }
  }
  postData(A) {
    this.scrollDelta = A.deltaY;
    this._addToScrollingDistanceBlock(0 - A.deltaY);
    const e = {};
    const t = {};
    if (A.deltaY < 0) {
      e.KEY_OPTION = "up arrow";
      t.KEY_OPTION = "up";
    } else {
      if (!(A.deltaY > 0)) {
        return;
      }
      e.KEY_OPTION = "down arrow";
      t.KEY_OPTION = "down";
    }
    this.runtime.startHats("event_whenkeypressed", e);
    this.runtime.startHats("event_whenmousescrolled", t);
  }
  getScrollDelta() {
    return this.scrollDelta;
  }
};
