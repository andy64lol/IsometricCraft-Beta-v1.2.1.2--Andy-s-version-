const n = require("./2.js");
const i = require("./34.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.runtime.on("KEY_PRESSED", (A) => {
      this.runtime.startHats("event_whenkeypressed", {
        KEY_OPTION: A,
      });
      this.runtime.startHats("event_whenkeypressed", {
        KEY_OPTION: "any",
      });
    });
    this.runtime.on("KEY_HIT", (A) => {
      this.runtime.startHats("event_whenkeyhit", {
        KEY_OPTION: A,
      });
      this.runtime.startHats("event_whenkeyhit", {
        KEY_OPTION: "any",
      });
    });
    this.isStarting = false;
    this.stopEventNeedsInit = true;
    this.runtime.on("PROJECT_START_BEFORE_RESET", () => {
      this.isStarting = true;
      this.stopEventNeedsInit &&= false;
    });
    this.runtime.on("PROJECT_STOP_ALL", () => {
      if (this.isStarting) {
        this.isStarting = false;
      } else if (!this.stopEventNeedsInit) {
        this.runtime.once("RUNTIME_STEP_START", () => {
          this.runtime.startHats("event_whenstopclicked");
        });
        this.isStarting = false;
      }
    });
    this.runtime.on("RUNTIME_STEP_START", () => {
      this.runtime.startHats("event_always");
    });
    this.runtime.on("AFTER_EXECUTE", () => {
      setTimeout(() => {
        const A = this.runtime.getTargetForStage();
        if (!A) {
          return;
        }
        const e = A.variables;
        for (const A in e) {
          if (e[A].isSent !== undefined) {
            e[A].isSent = false;
          }
        }
      }, 10);
    });
  }
  getPrimitives() {
    return {
      event_whenanything: this.whenanything,
      event_whenjavascript: this.whenjavascript,
      event_whentouchingobject: this.touchingObject,
      event_broadcast: this.broadcast,
      event_broadcastandwait: this.broadcastAndWait,
      event_whengreaterthan: this.hatGreaterThanPredicate,
    };
  }
  whenanything(A) {
    return n.toBoolean(A.ANYTHING);
  }
  whenjavascript(A) {
    return new Promise((e) => {
      const t = n.toString(A.JS);
      i.execute(t).then((A) => {
        e(A.value === true);
      });
    });
  }
  getHats() {
    return {
      event_whenflagclicked: {
        restartExistingThreads: true,
      },
      event_whenstopclicked: {
        restartExistingThreads: true,
      },
      event_always: {
        restartExistingThreads: false,
      },
      event_whenkeypressed: {
        restartExistingThreads: false,
      },
      event_whenkeyhit: {
        restartExistingThreads: false,
      },
      event_whenmousescrolled: {
        restartExistingThreads: false,
      },
      event_whenanything: {
        restartExistingThreads: false,
        edgeActivated: true,
      },
      event_whenjavascript: {
        restartExistingThreads: false,
        edgeActivated: true,
      },
      event_whenthisspriteclicked: {
        restartExistingThreads: true,
      },
      event_whentouchingobject: {
        restartExistingThreads: false,
        edgeActivated: true,
      },
      event_whenstageclicked: {
        restartExistingThreads: true,
      },
      event_whenbackdropswitchesto: {
        restartExistingThreads: true,
      },
      event_whengreaterthan: {
        restartExistingThreads: false,
        edgeActivated: true,
      },
      event_whenbroadcastreceived: {
        restartExistingThreads: true,
      },
    };
  }
  touchingObject(A, e) {
    return e.target.isTouchingObject(A.TOUCHINGOBJECTMENU);
  }
  hatGreaterThanPredicate(A, e) {
    const t = n.toString(A.WHENGREATERTHANMENU).toLowerCase();
    const i = n.toNumber(A.VALUE);
    switch (t) {
      case "timer":
        return e.ioQuery("clock", "projectTimer") > i;
      case "loudness":
        return (
          this.runtime.audioEngine && this.runtime.audioEngine.getLoudness() > i
        );
    }
    return false;
  }
  broadcast(A, e) {
    const t = e.runtime
      .getTargetForStage()
      .lookupBroadcastMsg(A.BROADCAST_OPTION.id, A.BROADCAST_OPTION.name);
    if (t) {
      const A = t.name;
      t.isSent = true;
      e.startHats("event_whenbroadcastreceived", {
        BROADCAST_OPTION: A,
      });
    }
  }
  broadcastAndWait(A, e) {
    e.stackFrame.broadcastVar ||= e.runtime
      .getTargetForStage()
      .lookupBroadcastMsg(A.BROADCAST_OPTION.id, A.BROADCAST_OPTION.name);
    if (e.stackFrame.broadcastVar) {
      const A = e.stackFrame.broadcastVar.name;
      if (
        !e.stackFrame.startedThreads &&
        ((broadcastVar.isSent = true),
        (e.stackFrame.startedThreads = e.startHats(
          "event_whenbroadcastreceived",
          {
            BROADCAST_OPTION: A,
          },
        )),
        e.stackFrame.startedThreads.length === 0)
      ) {
        return;
      }
      const t = this;
      if (
        e.stackFrame.startedThreads.some(
          (A) => t.runtime.threads.indexOf(A) !== -1,
        )
      ) {
        if (
          e.stackFrame.startedThreads.every((A) => t.runtime.isWaitingThread(A))
        ) {
          e.yieldTick();
        } else {
          e.yield();
        }
      }
    }
  }
};
