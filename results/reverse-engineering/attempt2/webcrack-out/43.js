const n = require("./5.js");
const i = require("./18.js");
const r = [];
class o {
  constructor(A) {
    this.isLoop = false;
    this.warpMode = A;
    this.justReported = null;
    this.reporting = "";
    this.reported = null;
    this.waitingReporter = null;
    this.params = null;
    this.executionContext = null;
    this.op = null;
  }
  reset() {
    this.isLoop = false;
    this.warpMode = false;
    this.justReported = null;
    this.reported = null;
    this.waitingReporter = null;
    this.params = null;
    this.executionContext = null;
    this.op = null;
    return this;
  }
  reuse(A = this.warpMode) {
    this.reset();
    this.warpMode = Boolean(A);
    return this;
  }
  static create(A) {
    const e = r.pop();
    if (e !== undefined) {
      e.warpMode = Boolean(A);
      return e;
    } else {
      return new o(A);
    }
  }
  static release(A) {
    if (A !== undefined) {
      r.push(A.reset());
    }
  }
}
class s {
  constructor(A) {
    this.topBlock = A;
    this.stack = [];
    this.stackFrames = [];
    this.status = 0;
    this.isKilled = false;
    this.target = null;
    this.blockContainer = null;
    this.requestScriptGlowInFrame = false;
    this.blockGlowInFrame = null;
    this.warpTimer = null;
    this.justReported = null;
    this.triedToCompile = false;
    this.isCompiled = false;
    this.timer = null;
    this.generator = null;
    this.procedures = null;
    this.executableHat = false;
    this.compatibilityStackFrame = null;
    this.variables = Object.create(null);
  }
  static get STATUS_RUNNING() {
    return 0;
  }
  static get STATUS_PROMISE_WAIT() {
    return 1;
  }
  static get STATUS_YIELD() {
    return 2;
  }
  static get STATUS_YIELD_TICK() {
    return 3;
  }
  static get STATUS_PAUSED() {
    return 5;
  }
  static get STATUS_DONE() {
    return 4;
  }
  static getIdFromTargetAndBlock(A, e) {
    return `${A.id}&${e}`;
  }
  getId() {
    return s.getIdFromTargetAndBlock(this.target, this.topBlock);
  }
  pushStack(A) {
    this.stack.push(A);
    if (this.stack.length > this.stackFrames.length) {
      const A = this.stackFrames[this.stackFrames.length - 1];
      this.stackFrames.push(o.create(A !== undefined && A.warpMode));
    }
  }
  reuseStackForNextBlock(A) {
    this.stack[this.stack.length - 1] = A;
    this.stackFrames[this.stackFrames.length - 1].reuse();
  }
  popStack() {
    o.release(this.stackFrames.pop());
    return this.stack.pop();
  }
  stopThisScript() {
    let A = this.peekStack();
    while (A !== null) {
      const e = this.target.blocks.getBlock(A);
      if (this.peekStackFrame().waitingReporter) {
        break;
      }
      if (e !== undefined && e.opcode === "procedures_call") {
        this.goToNextBlock();
        break;
      }
      this.popStack();
      A = this.peekStack();
    }
    if (this.stack.length === 0) {
      this.requestScriptGlowInFrame = false;
      this.status = s.STATUS_DONE;
      this.target.runtime.emit("THREAD_FINISHED", this);
    }
  }
  peekStack() {
    if (this.stack.length > 0) {
      return this.stack[this.stack.length - 1];
    } else {
      return null;
    }
  }
  peekStackFrame() {
    if (this.stackFrames.length > 0) {
      return this.stackFrames[this.stackFrames.length - 1];
    } else {
      return null;
    }
  }
  peekParentStackFrame() {
    if (this.stackFrames.length > 1) {
      return this.stackFrames[this.stackFrames.length - 2];
    } else {
      return null;
    }
  }
  pushReportedValue(A) {
    this.justReported = A === undefined ? null : A;
  }
  initParams() {
    const A = this.peekStackFrame();
    if (A.params === null) {
      A.params = {};
    }
  }
  pause() {
    this.pauseTime = i.nowObj.now();
    this.originalStatus = this.status;
    this.status = s.STATUS_PAUSED;
    if (this.timer) {
      this.timer.pause();
    }
  }
  play() {
    const A = i.nowObj.now() - this.pauseTime;
    this.status = this.originalStatus;
    const e = this.peekStackFrame();
    if (e && e.executionContext && e.executionContext.timer) {
      e.executionContext.timer.startTime += A;
    }
    if (this.compatibilityStackFrame && this.compatibilityStackFrame.timer) {
      this.compatibilityStackFrame.timer.startTime += A;
    }
    if (this.timer) {
      this.timer.play();
    }
  }
  pushParam(A, e) {
    this.peekStackFrame().params[A] = e;
  }
  getParam(A) {
    for (let e = this.stackFrames.length - 1; e >= 0; e--) {
      const t = this.stackFrames[e];
      if (t.params !== null) {
        if (Object.prototype.hasOwnProperty.call(t.params, A)) {
          return t.params[A];
        } else {
          return null;
        }
      }
    }
    return null;
  }
  getAllparams() {
    return this.peekStackFrame().params;
  }
  atStackTop() {
    return this.peekStack() === this.topBlock;
  }
  goToNextBlock() {
    const A = this.target.blocks.getNextBlock(this.peekStack());
    this.reuseStackForNextBlock(A);
  }
  isRecursiveCall(A) {
    let e = 5;
    for (let t = this.stackFrames.length - 1 - 1; t >= 0; t--) {
      const n =
        this.target.blocks.getBlock(this.stackFrames[t].op.id) ||
        this.target.runtime.flyoutBlocks.getBlock(this.stackFrames[t].op.id);
      if (n.opcode === "procedures_call" && n.mutation.proccode === A) {
        return true;
      }
      if (--e < 0) {
        return false;
      }
    }
    return false;
  }
  tryCompile() {
    if (!this.blockContainer) {
      return;
    }
    const A = require("./246.js");
    this.triedToCompile = true;
    const e = !this.stackClick;
    const i = this.topBlock;
    const r = this.blockContainer.getBlock(i)
      ? this.blockContainer
      : this.target.runtime.flyoutBlocks;
    const o = e && r.getCachedCompileResult(i);
    if (o && !o.success) {
      return;
    }
    let s;
    if (o) {
      s = o.value;
    } else {
      try {
        s = A(this);
        if (e) {
          r.cacheCompileResult(i, s);
        }
      } catch (A) {
        n.error("cannot compile script", this.target.getName(), A);
        if (e) {
          r.cacheCompileError(i, A);
        }
        this.target.runtime.emitCompileError(this.target, A);
        return;
      }
    }
    this.procedures = {};
    for (const A of Object.keys(s.procedures)) {
      this.procedures[A] = s.procedures[A](this);
    }
    this.generator = s.startingFunction(this)();
    this.executableHat = s.executableHat;
    if (!this.blockContainer.forceNoGlow) {
      this.blockGlowInFrame = this.topBlock;
      this.requestScriptGlowInFrame = true;
    }
    this.isCompiled = true;
  }
}
s._StackFrame = o;
module.exports = s;
