const n = require("./67.js");
module.exports = new (class extends n {
  constructor() {
    super();
    this._startedBranch = null;
  }
  get stackFrame() {
    return this.thread.compatibilityStackFrame;
  }
  startBranch(A, e, t) {
    if (this._branchInfo && t) {
      this._branchInfo.onEnd.push(t);
    }
    this._startedBranch = [A, e];
  }
  startProcedure(A, e) {
    if (!e) {
      return this.thread.procedures[A]();
    }
    if (typeof e != "object") {
      throw new Error(
        `procedure arguments can only be of type undefined|object. instead got "${typeof e}"`,
      );
    }
    let t = "this.thread.procedures[proccode](";
    const n = [];
    for (const A in e) {
      n.push(String(e[A]));
    }
    t += `${n.join(",")})`;
    return new Function(`Procedure ${A}`, t)();
  }
  init(A, e, t, n) {
    this.thread = A;
    this.sequencer = A.target.runtime.sequencer;
    this._startedBranch = null;
    this._branchInfo = n;
    A.stack[0] = e;
    A.compatibilityStackFrame = t;
  }
})();
