const n = require("./43.js");
const i = require("./18.js");
module.exports = class {
  constructor(A = null, e = null) {
    this.sequencer = A;
    this.thread = e;
    this._nowObj = {
      now: () => this.sequencer.runtime.currentMSecs,
    };
  }
  get target() {
    return this.thread.target;
  }
  get runtime() {
    return this.sequencer.runtime;
  }
  get nowObj() {
    if (this.runtime) {
      return this._nowObj;
    } else {
      return null;
    }
  }
  get stackFrame() {
    const A = this.thread.peekStackFrame();
    if (A.executionContext === null) {
      A.executionContext = {};
    }
    return A.executionContext;
  }
  stackTimerFinished() {
    return !(this.stackFrame.timer.timeElapsed() < this.stackFrame.duration);
  }
  stackTimerNeedsInit() {
    return !this.stackFrame.timer;
  }
  startStackTimer(A) {
    if (this.nowObj) {
      this.stackFrame.timer = new i(this.nowObj);
    } else {
      this.stackFrame.timer = new i();
    }
    this.stackFrame.timer.start();
    this.stackFrame.duration = A;
  }
  yield() {
    this.thread.status = n.STATUS_YIELD;
  }
  defaultStatus() {
    this.thread.status = n.STATUS_RUNNING;
  }
  yieldTick() {
    this.thread.status = n.STATUS_YIELD_TICK;
  }
  startBranch(A, e) {
    this.sequencer.stepToBranch(this.thread, A, e);
  }
  getBranchAndTarget(A, e) {
    const t = this.thread.blockContainer.getBranch(A, e);
    if (t) {
      return [t, this.thread.target];
    } else {
      return this.sequencer.runtime.getBranchAndTarget(A, e);
    }
  }
  stopAll() {
    this.sequencer.runtime.stopAll();
  }
  stopOtherTargetThreads() {
    this.sequencer.runtime.stopForTarget(this.thread.target, this.thread);
  }
  stopThisScript() {
    this.thread.stopThisScript();
  }
  startProcedure(A) {
    this.sequencer.stepToProcedure(this.thread, A);
  }
  getProcedureParamNamesAndIds(A) {
    return this.thread.target.blocks.getProcedureParamNamesAndIds(A);
  }
  getProcedureParamNamesIdsAndDefaults(A) {
    return this.thread.target.blocks.getProcedureParamNamesIdsAndDefaults(A);
  }
  initParams() {
    this.thread.initParams();
  }
  pushParam(A, e) {
    this.thread.pushParam(A, e);
  }
  getParam(A) {
    return this.thread.getParam(A);
  }
  startHats(A, e, t) {
    const n = this.thread;
    const i = this.sequencer;
    const r = this.sequencer.runtime.startHats(A, e, t);
    this.thread = n;
    this.sequencer = i;
    return r;
  }
  ioQuery(A, e, t) {
    if (
      this.sequencer.runtime.ioDevices[A] &&
      this.sequencer.runtime.ioDevices[A][e]
    ) {
      const n = this.sequencer.runtime.ioDevices[A];
      return n[e].apply(n, t);
    }
  }
};
