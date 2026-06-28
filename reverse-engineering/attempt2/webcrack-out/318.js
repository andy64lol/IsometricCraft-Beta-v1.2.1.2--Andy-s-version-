const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.trackers = Object.create(null);
    this.maxSaving = Object.create(null);
    this.positions = Object.create(null);
    const e = (A, e) => {
      const t = A[0];
      return typeof t != "object" || t.x !== e.x || t.y !== e.y;
    };
    this.runtime.on("RUNTIME_STEP_START", () => {
      for (const A in this.trackers) {
        const t = this.trackers[A];
        if (t.isDisposed) {
          this.stopTrackingSprite({
            NAME: A,
          });
          continue;
        }
        const n = this.positions[A];
        const i = this.maxSaving[A];
        if (!(i <= 0)) {
          if (e(n, t)) {
            n.unshift({
              x: t.x,
              y: t.y,
            });
          }
          this.positions[A] = n.slice(0, i);
        }
      }
    });
  }
  getInfo() {
    return {
      id: "jgTailgating",
      name: "Tailgating",
      blocks: [
        {
          opcode: "startTrackingSprite",
          blockType: n.COMMAND,
          text: "start tracking [SPRITE] as [NAME]",
          arguments: {
            SPRITE: {
              type: i.STRING,
              menu: "spriteMenu",
            },
            NAME: {
              type: i.STRING,
              defaultValue: "leader",
            },
          },
        },
        {
          opcode: "stopTrackingSprite",
          blockType: n.COMMAND,
          text: "stop tracking [NAME]",
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "leader",
            },
          },
        },
        "---",
        {
          opcode: "followSprite",
          blockType: n.COMMAND,
          text: "follow [INDEX] positions behind [NAME]",
          arguments: {
            INDEX: {
              type: i.NUMBER,
              defaultValue: 20,
            },
            NAME: {
              type: i.STRING,
              defaultValue: "leader",
            },
          },
        },
        {
          opcode: "savePositionsBehindSprite",
          blockType: n.COMMAND,
          text: "set max saved positions behind [NAME] to [MAX]",
          arguments: {
            MAX: {
              type: i.NUMBER,
              defaultValue: 20,
            },
            NAME: {
              type: i.STRING,
              defaultValue: "leader",
            },
          },
        },
        {
          opcode: "getSpriteFollowPos",
          blockType: n.REPORTER,
          disableMonitor: true,
          text: "get position [INDEX] behind [NAME]",
          arguments: {
            INDEX: {
              type: i.NUMBER,
              defaultValue: 20,
            },
            NAME: {
              type: i.STRING,
              defaultValue: "leader",
            },
          },
        },
      ],
      menus: {
        spriteMenu: "_getSpriteMenu",
      },
    };
  }
  _getSpriteMenu() {
    const A = [];
    if (
      this.runtime.vm.editingTarget &&
      !this.runtime.vm.editingTarget.isStage
    ) {
      A.push({
        text: "this sprite",
        value: "_myself_",
      });
    }
    for (const e of this.runtime.targets) {
      if (!e.isOriginal) {
        continue;
      }
      if (e.isStage) {
        continue;
      }
      if (
        this.runtime.vm.editingTarget &&
        this.runtime.vm.editingTarget.id === e.id
      ) {
        continue;
      }
      const t = e.getName();
      A.push({
        text: t,
        value: t,
      });
    }
    if (A.length > 0) {
      return A;
    } else {
      return [
        {
          text: "",
          value: "",
        },
      ];
    }
  }
  startTrackingSprite(A, e) {
    const t = r.toString(A.SPRITE);
    const n = r.toString(A.NAME);
    const i =
      t === "_myself_" ? e.target : this.runtime.getSpriteTargetByName(t);
    if (i) {
      this.trackers[n] = i;
      this.positions[n] = [];
      if (!(n in this.maxSaving)) {
        this.maxSaving[n] = 20;
      }
    }
  }
  stopTrackingSprite(A) {
    const e = r.toString(A.NAME);
    delete this.trackers[e];
    this.positions[e] = [];
  }
  followSprite(A, e) {
    const t = r.toString(A.NAME);
    const n = r.toNumber(A.INDEX);
    const i = this.positions[t];
    if (!i) {
      return;
    }
    let o = i[n];
    if (typeof o != "object") {
      if (i.length <= 0) {
        return;
      }
      o = i[i.length - 1];
    }
    e.target.setXY(o.x, o.y);
  }
  getSpriteFollowPos(A) {
    const e = r.toString(A.NAME);
    const t = r.toNumber(A.INDEX);
    const n = this.positions[e];
    if (!n) {
      return "{}";
    }
    let i = n[t];
    if (typeof i != "object") {
      if (n.length <= 0) {
        return "{}";
      }
      i = n[n.length - 1];
    }
    return JSON.stringify({
      x: i.x,
      y: i.y,
    });
  }
  savePositionsBehindSprite(A, e) {
    const t = r.toString(A.NAME);
    const n = r.toNumber(A.MAX);
    let i = Math.round(n);
    if (i <= 0) {
      i = 0;
    }
    if (i > 0) {
      i++;
    }
    this.maxSaving[t] = i;
  }
};
