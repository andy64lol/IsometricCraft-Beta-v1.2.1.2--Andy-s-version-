const n = require("./18.js");
const i = require("./43.js");
const r = require("./69.js");
const o = require("./51.js");
let s = -1;
let a = -1;
let B = -1;
class c {
  constructor(A) {
    this.timer = new n();
    this.runtime = A;
    this.activeThreadIndex = null;
    this.activeThread = null;
  }
  static get WARP_TIME() {
    return 500;
  }
  stepThreads() {
    const A = this.runtime.currentStepTime * 0.75;
    this.runtime.updateCurrentMSecs();
    this.timer.start();
    let e = Infinity;
    let t = false;
    const n = [];
    while (
      this.runtime.threads.length > 0 &&
      e > 0 &&
      this.timer.timeElapsed() < A &&
      (this.runtime.turboMode || !this.runtime.redrawRequested)
    ) {
      if (this.runtime.profiler !== null) {
        if (a === -1) {
          a = this.runtime.profiler.idByName("Sequencer.stepThreads#inner");
        }
        this.runtime.profiler.start(a);
      }
      e = 0;
      let A = false;
      const r = this.runtime.threads;
      this.runtime.emit("BEFORE_TICK", r);
      this.activeThreadIndex = 0;
      for (
        ;
        this.activeThreadIndex < r.length;
        this.activeThreadIndex++,
          this.runtime.emit("AFTER_THREAD_CONSIDERED", this.activeThread)
      ) {
        const n = this.activeThreadIndex;
        const o = (this.activeThread = r[n]);
        this.runtime.emit("BEFORE_THREAD_CONSIDERED", o);
        if (o.stack.length !== 0 && o.status !== i.STATUS_DONE) {
          if (o.status !== i.STATUS_PAUSED) {
            if (o.status === i.STATUS_YIELD_TICK && !t) {
              o.status = i.STATUS_RUNNING;
            }
            if (o.status === i.STATUS_RUNNING || o.status === i.STATUS_YIELD) {
              if (this.runtime.profiler !== null) {
                if (s === -1) {
                  s = this.runtime.profiler.idByName("Sequencer.stepThread");
                }
                this.runtime.profiler.increment(s);
              }
              this.stepThread(o);
              o.warpTimer = null;
            }
            if (o.status === i.STATUS_RUNNING) {
              e++;
            }
            if (o.stack.length === 0 || o.status === i.STATUS_DONE) {
              A = true;
            }
          } else if (o.timer && !o.timer._pausedTime) {
            o.timer.pause();
          }
        } else {
          A = true;
        }
      }
      this.runtime.emit("AFTER_TICK", r);
      t = true;
      if (this.runtime.profiler !== null) {
        this.runtime.profiler.stop();
      }
      if (A) {
        let A = 0;
        for (let e = 0; e < this.runtime.threads.length; e++) {
          const t = this.runtime.threads[e];
          if (t.stack.length !== 0 && t.status !== i.STATUS_DONE) {
            this.runtime.threads[A] = t;
            A++;
          } else {
            this.runtime.threadMap.delete(t.getId());
            n.push(t);
          }
        }
        this.runtime.threads.length = A;
      }
    }
    this.activeThread = null;
    this.activeThreadIndex = null;
    return n;
  }
  stepThread(A) {
    this.runtime.emit("BEFORE_THREAD_STEP", A);
    if (A.isCompiled) {
      o(A);
      this.runtime.emit("AFTER_THREAD_STEP", A);
      return;
    }
    let e = A.peekStack();
    if (!e && (A.popStack(), A.stack.length === 0)) {
      A.status = i.STATUS_DONE;
      this.runtime.emit("THREAD_FINISHED", A);
      this.runtime.emit("AFTER_THREAD_STEP", A);
      return;
    }
    while ((e = A.peekStack())) {
      let t = A.peekStackFrame().warpMode;
      if (t && !A.warpTimer) {
        A.warpTimer = new n();
        A.warpTimer.start();
      }
      if (this.runtime.profiler !== null) {
        if (B === -1) {
          B = this.runtime.profiler.idByName("execute");
        }
        this.runtime.profiler.increment(B);
      }
      if (A.target === null) {
        this.retireThread(A);
      } else {
        r(this, A);
      }
      A.blockGlowInFrame = e;
      if (A.status === i.STATUS_YIELD) {
        A.status = i.STATUS_RUNNING;
        if (t && A.warpTimer.timeElapsed() <= c.WARP_TIME) {
          continue;
        }
        return;
      }
      if (A.status === i.STATUS_PROMISE_WAIT) {
        this.runtime.emit("AFTER_THREAD_STEP", A);
        return;
      }
      if (A.status === i.STATUS_YIELD_TICK) {
        this.runtime.emit("AFTER_THREAD_STEP", A);
        return;
      }
      if (A.status === i.STATUS_DONE) {
        this.runtime.emit("AFTER_THREAD_STEP", A);
        return;
      }
      for (A.peekStack() === e && A.goToNextBlock(); !A.peekStack();) {
        A.popStack();
        if (A.stack.length === 0) {
          A.status = i.STATUS_DONE;
          this.runtime.emit("THREAD_FINISHED", A);
          this.runtime.emit("AFTER_THREAD_STEP", A);
          return;
        }
        const e = A.peekStackFrame();
        t = e.warpMode;
        if (e.isLoop) {
          if (!t || A.warpTimer.timeElapsed() > c.WARP_TIME) {
            this.runtime.emit("AFTER_THREAD_STEP", A);
            return;
          }
          this.runtime.emit("AFTER_THREAD_STEP", A);
        } else {
          if (e.waitingReporter) {
            this.runtime.emit("AFTER_THREAD_STEP", A);
            return;
          }
          A.goToNextBlock();
        }
      }
    }
    this.runtime.emit("AFTER_THREAD_STEP", A);
  }
  stepToBranch(A, e, t) {
    e ||= 1;
    const n = A.peekStack();
    const i = A.target.blocks.getBranch(n, e);
    A.peekStackFrame().isLoop = t;
    if (i) {
      A.pushStack(i);
    } else {
      A.pushStack(null);
    }
  }
  stepToProcedure(A, e) {
    const t = A.target.blocks.getProcedureDefinition(e);
    if (!t) {
      return;
    }
    const n = A.isRecursiveCall(e);
    A.pushStack(t);
    if (
      A.peekStackFrame().warpMode &&
      A.warpTimer.timeElapsed() > c.WARP_TIME
    ) {
      A.status = i.STATUS_YIELD;
    } else {
      const e = A.target.blocks.getBlock(t);
      const r = A.target.blocks.getBlock(e.inputs.custom_block.block);
      let o = false;
      if (r && r.mutation) {
        const A = r.mutation.warp;
        if (typeof A == "boolean") {
          o = A;
        } else if (typeof A == "string") {
          o = JSON.parse(A);
        }
      }
      if (o) {
        A.peekStackFrame().warpMode = true;
      } else if (n) {
        A.status = i.STATUS_YIELD;
      }
    }
  }
  retireThread(A) {
    A.stack = [];
    A.stackFrame = [];
    A.requestScriptGlowInFrame = false;
    A.status = i.STATUS_DONE;
    this.runtime.emit("THREAD_FINISHED", A);
    if (A.isCompiled) {
      A.procedures = null;
      A.generator = null;
    }
  }
}
module.exports = c;
