const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
const o = require("./373.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.timers = {};
    A.on("RUNTIME_PAUSED", () => {
      this._getTimersArray().forEach((A) => A.instance.pause(true));
    });
    A.on("RUNTIME_UNPAUSED", () => {
      this._getTimersArray().forEach((A) => A.instance.start(true));
    });
  }
  _getTimersArray() {
    return Object.values(this.timers);
  }
  getInfo() {
    return {
      id: "jgTimers",
      name: "Multiple Timers",
      color1: "#0093FE",
      color2: "#1177FC",
      blocks: [
        {
          opcode: "createTimer",
          text: "create timer named [NAME]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "timer",
            },
          },
        },
        {
          opcode: "deleteTimer",
          text: "delete timer named [NAME]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "timer",
            },
          },
        },
        {
          opcode: "deleteAllTimer",
          text: "delete all timers",
          blockType: n.COMMAND,
        },
        {
          text: "Values",
          blockType: n.LABEL,
        },
        {
          opcode: "getTimer",
          text: "get timer named [NAME]",
          blockType: n.REPORTER,
          disableMonitor: false,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "timer",
            },
          },
        },
        {
          opcode: "getTimerData",
          text: "get [DATA] of timer named [NAME]",
          blockType: n.REPORTER,
          disableMonitor: false,
          arguments: {
            DATA: {
              type: i.STRING,
              menu: "timerData",
            },
            NAME: {
              type: i.STRING,
              defaultValue: "timer",
            },
          },
        },
        {
          opcode: "existsTimer",
          text: "timer named [NAME] exists?",
          blockType: n.BOOLEAN,
          disableMonitor: false,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "timer",
            },
          },
        },
        {
          opcode: "getAllTimer",
          text: "get all timers",
          blockType: n.REPORTER,
          disableMonitor: false,
        },
        {
          text: "Operations",
          blockType: n.LABEL,
        },
        {
          opcode: "startTimer",
          text: "start timer [NAME]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "timer",
            },
          },
        },
        {
          opcode: "pauseTimer",
          text: "pause timer [NAME]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "timer",
            },
          },
        },
        {
          opcode: "stopTimer",
          text: "stop timer [NAME]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "timer",
            },
          },
        },
        {
          opcode: "resetTimer",
          text: "reset timer [NAME]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "timer",
            },
          },
        },
        {
          opcode: "addTimer",
          text: "add [SECONDS] seconds to timer [NAME]",
          blockType: n.COMMAND,
          arguments: {
            SECONDS: {
              type: i.NUMBER,
              defaultValue: 5,
            },
            NAME: {
              type: i.STRING,
              defaultValue: "timer",
            },
          },
        },
      ],
      menus: {
        timerData: {
          acceptReporters: true,
          items: [
            "milliseconds",
            "minutes",
            "hours",
            "days",
            "weeks",
            "years",
          ].map((A) => ({
            text: A,
            value: A,
          })),
        },
      },
    };
  }
  createTimer(A) {
    this.timers[A.NAME] ||= {
      name: r.toString(A.NAME),
      instance: new o(),
    };
  }
  deleteTimer(A) {
    if (this.timers[A.NAME]) {
      delete this.timers[A.NAME];
    }
  }
  deleteAllTimer() {
    this.timers = {};
  }
  getTimer(A) {
    const e = this.timers[A.NAME];
    if (!e) {
      return "";
    }
    const t = e.instance.getTime(true);
    return r.toNumber(t);
  }
  getTimerData(A) {
    const e = this.timers[A.NAME];
    if (!e) {
      return "";
    }
    const t = r.toNumber(e.instance.getTime(true));
    switch (A.DATA) {
      case "milliseconds":
        return t * 1000;
      case "minutes":
        return Math.floor(t / 60);
      case "hours":
        return Math.floor(t / 3600);
      case "days":
        return Math.floor(t / 86400);
      case "weeks":
        return Math.floor(t / 604800);
      case "years":
        return Math.floor(t / 31536000);
      default:
        return t;
    }
  }
  existsTimer(A) {
    return !!this.timers[A.NAME];
  }
  getAllTimer() {
    return JSON.stringify(this._getTimersArray().map((A) => A.name));
  }
  startTimer(A) {
    const e = this.timers[A.NAME];
    if (e) {
      e.instance.start();
    }
  }
  pauseTimer(A) {
    const e = this.timers[A.NAME];
    if (e) {
      e.instance.pause();
    }
  }
  stopTimer(A) {
    const e = this.timers[A.NAME];
    if (e) {
      e.instance.stop();
    }
  }
  resetTimer(A) {
    const e = this.timers[A.NAME];
    if (e) {
      e.instance.reset();
    }
  }
  addTimer(A) {
    const e = this.timers[A.NAME];
    if (!e) {
      return;
    }
    const t = r.toNumber(A.SECONDS);
    e.instance.add(t * 1000);
  }
};
