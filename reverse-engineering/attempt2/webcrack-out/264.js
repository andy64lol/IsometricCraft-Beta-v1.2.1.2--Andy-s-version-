const n = require("./2.js");
const i = require("./34.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this._counter = 0;
    this._error = "";
    this.runtime.on("RUNTIME_DISPOSED", this.clearCounter.bind(this));
  }
  getPrimitives() {
    return {
      control_repeat: this.repeat,
      control_repeat_until: this.repeatUntil,
      control_while: this.repeatWhile,
      control_for_each: this.forEach,
      control_forever: this.forever,
      control_wait: this.wait,
      control_repeatForSeconds: this.repeatForSeconds,
      control_waittick: this.waitTick,
      control_waitsecondsoruntil: this.waitOrUntil,
      control_wait_until: this.waitUntil,
      control_if: this.if,
      control_if_else: this.ifElse,
      control_stop: this.stop,
      control_stop_sprite: this.stopSprite,
      control_create_clone_of: this.createClone,
      control_delete_this_clone: this.deleteClone,
      control_delete_clones_of: this.deleteClonesOf,
      control_get_counter: this.getCounter,
      control_incr_counter: this.incrCounter,
      control_decr_counter: this.decrCounter,
      control_set_counter: this.setCounter,
      control_clear_counter: this.clearCounter,
      control_all_at_once: this.allAtOnce,
      control_backToGreenFlag: this.backToGreenFlag,
      control_exitLoop: this.exitLoop,
      control_continueLoop: this.continueLoop,
      control_if_return_else_return: this.if_return_else_return,
      control_javascript_command: this.runJavascript,
    };
  }
  getMonitored() {
    return {
      control_get_counter: {
        getId: () => "get_counter",
      },
    };
  }
  backToGreenFlag(A, e) {
    const t = e.thread.topBlock;
    this.runtime.emit("PROJECT_START_BEFORE_RESET");
    this.runtime.threads
      .filter((A) => A.topBlock !== t)
      .forEach((A) => A.stopThisScript());
    this.runtime.emit("PROJECT_START");
    this.runtime.updateCurrentMSecs();
    this.runtime.ioDevices.clock.resetProjectTimer();
    this.runtime.targets.forEach((A) => A.clearEdgeActivatedValues());
    for (let A = this.runtime.targets.length - 1; A >= 0; A--) {
      const e = this.runtime.targets[A];
      e.onGreenFlag();
      if (!e.isOriginal) {
        this.runtime.disposeTarget(e);
        this.runtime.stopForTarget(e);
      }
    }
    this.runtime.startHats("event_whenflagclicked");
  }
  if_return_else_return(A) {
    if (n.toBoolean(A.boolean)) {
      return A.TEXT1;
    } else {
      return A.TEXT2;
    }
  }
  getHats() {
    return {
      control_start_as_clone: {
        restartExistingThreads: false,
      },
    };
  }
  runJavascript(A) {
    return new Promise((e) => {
      const t = n.toString(A.JS);
      i.execute(t).then((A) => {
        e(A.value);
      });
    });
  }
  repeat(A, e) {
    const t = Math.round(n.toNumber(A.TIMES));
    if (e.stackFrame.loopCounter === undefined) {
      e.stackFrame.loopCounter = t;
    }
    e.stackFrame.loopCounter--;
    if (e.stackFrame.loopCounter >= 0) {
      e.startBranch(1, true);
    }
  }
  repeatUntil(A, e) {
    if (!n.toBoolean(A.CONDITION)) {
      e.startBranch(1, true);
    }
  }
  repeatWhile(A, e) {
    if (n.toBoolean(A.CONDITION)) {
      e.startBranch(1, true);
    }
  }
  forEach(A, e) {
    const t = e.target.lookupOrCreateVariable(A.VARIABLE.id, A.VARIABLE.name);
    if (e.stackFrame.index === undefined) {
      e.stackFrame.index = 0;
    }
    if (e.stackFrame.index < Number(A.VALUE)) {
      e.stackFrame.index++;
      t.value = e.stackFrame.index;
      e.startBranch(1, true);
    }
  }
  waitUntil(A, e) {
    if (!n.toBoolean(A.CONDITION)) {
      e.yield();
    }
  }
  forever(A, e) {
    e.startBranch(1, true);
  }
  wait(A, e) {
    if (e.stackTimerNeedsInit()) {
      const t = Math.max(0, n.toNumber(A.DURATION) * 1000);
      e.startStackTimer(t);
      this.runtime.requestRedraw();
      e.yield();
    } else if (!e.stackTimerFinished()) {
      e.yield();
    }
  }
  repeatForSeconds(A, e) {
    if (e.stackTimerNeedsInit()) {
      const t = Math.max(0, n.toNumber(A.TIMES) * 1000);
      e.startStackTimer(t);
      this.runtime.requestRedraw();
      e.startBranch(1, true);
      e.yield();
    } else if (!e.stackTimerFinished()) {
      e.startBranch(1, true);
      e.yield();
    }
  }
  waitTick(A, e) {
    e.yieldTick();
  }
  waitOrUntil(A, e) {
    if (!n.toBoolean(A.CONDITION)) {
      if (e.stackTimerNeedsInit()) {
        const t = Math.max(0, n.toNumber(A.DURATION) * 1000);
        e.startStackTimer(t);
        this.runtime.requestRedraw();
        e.yield();
        return;
      }
      if (!e.stackTimerFinished()) {
        e.yield();
      }
    }
  }
  if(A, e) {
    if (n.toBoolean(A.CONDITION)) {
      e.startBranch(1, false);
    }
  }
  ifElse(A, e) {
    if (n.toBoolean(A.CONDITION)) {
      e.startBranch(1, false);
    } else {
      e.startBranch(2, false);
    }
  }
  stop(A, e) {
    const t = A.STOP_OPTION;
    if (t === "all") {
      e.stopAll();
    } else if (
      t === "other scripts in sprite" ||
      t === "other scripts in stage"
    ) {
      e.stopOtherTargetThreads();
    } else if (t === "this script") {
      e.stopThisScript();
    }
  }
  stopSprite(A, e) {
    const t = A.STOP_OPTION;
    let n;
    n =
      t === "_myself_"
        ? e.target
        : t === "_stage_"
          ? this.runtime.getTargetForStage()
          : this.runtime.getSpriteTargetByName(t);
    if (n) {
      this.runtime.stopForTarget(n);
    }
  }
  createClone(A, e) {
    this._createClone(n.toString(A.CLONE_OPTION), e.target);
  }
  _createClone(A, e) {
    let t;
    t = A === "_myself_" ? e : this.runtime.getSpriteTargetByName(A);
    if (!t) {
      return;
    }
    const n = t.makeClone();
    if (n) {
      this.runtime.addTarget(n);
      n.goBehindOther(t);
    }
  }
  deleteClone(A, e) {
    if (!e.target.isOriginal) {
      this.runtime.disposeTarget(e.target);
      this.runtime.stopForTarget(e.target);
    }
  }
  deleteClonesOf(A, e) {
    const t = n.toString(A.CLONE_OPTION);
    let i;
    i = t === "_myself_" ? e.target : this.runtime.getSpriteTargetByName(t);
    if (!i) {
      return;
    }
    const r = i.sprite;
    if (!r) {
      return;
    }
    if (!r.clones) {
      return;
    }
    [].concat(r.clones).forEach((A) => {
      if (!A.isOriginal && !A.isStage) {
        this.runtime.disposeTarget(A);
        this.runtime.stopForTarget(A);
      }
    });
  }
  getCounter() {
    return this._counter;
  }
  setCounter(A) {
    const e = n.toNumber(A.VALUE);
    this._counter = e;
  }
  clearCounter() {
    this._counter = 0;
  }
  incrCounter() {
    this._counter++;
  }
  decrCounter() {
    this._counter--;
  }
  allAtOnce(A) {
    A.thread.peekStackFrame().warpMode = false;
    A.startBranch(1, false);
    A.thread.peekStackFrame().warpMode = true;
  }
  exitLoop(A, e) {
    this._editOuterLoop("escape", e, A);
  }
  continueLoop(A, e) {
    this._editOuterLoop("continue", e, A);
  }
  _getLoopBlock(A) {
    const e = A.stackFrames;
    let t = null;
    for (let A = e.length - 1; A >= 0 && !(A < 0); A--) {
      if (e[A].isLoop) {
        t = e[A].op.id;
        break;
      }
    }
    return t;
  }
  _editOuterLoop(A, e, t) {
    const r = e.thread;
    const o = r.isCompiled;
    r.isCompiled = false;
    const s = t.loopBlock?.id ?? this._getLoopBlock(r);
    if (!s) {
      throw `All "${A} loop" blocks must be inside of a looping block.`;
    }
    const a = r.blockContainer.getBlock(s).next;
    if (A === "escape") {
      while (r.stack.at(-1) !== s) {
        r.popStack();
      }
      r.popStack();
      if (a) {
        r.pushStack(a);
      }
    } else {
      while (r.stack[0] && r.stack.at(-1) !== s) {
        r.popStack();
      }
      r.status = r.constructor.STATUS_YIELD;
    }
    r.isCompiled = o;
  }
};
