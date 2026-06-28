const n = require("./2.js");
const i = require("./6.js");
const r = require("./18.js");
const o = "top-left";
const s = "top-right";
const a = "bottom-left";
const B = "bottom-right";
const c = "top";
const g = "left";
const E = "right";
const Q = "middle";
const u = "bottom";
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getPrimitives() {
    return {
      motion_movesteps: this.moveSteps,
      motion_movebacksteps: this.moveStepsBack,
      motion_moveupdownsteps: this.moveStepsUpDown,
      motion_gotoxy: this.goToXY,
      motion_goto: this.goTo,
      motion_turnright: this.turnRight,
      motion_turnleft: this.turnLeft,
      motion_turnrightaroundxy: this.turnRightAround,
      motion_turnleftaroundxy: this.turnLeftAround,
      motion_turnaround: this.turnAround,
      motion_pointinrandomdirection: this.pointInDirectionRandom,
      motion_pointtowardsxy: this.pointTowardsXY,
      motion_pointindirection: this.pointInDirection,
      motion_pointtowards: this.pointTowards,
      motion_glidesecstoxy: this.glide,
      motion_glideto: this.glideTo,
      motion_ifonedgebounce: this.ifOnEdgeBounce,
      motion_ifonxybounce: this.ifOnXYBounce,
      motion_ifonspritebounce: this.ifOnSpriteBounce,
      motion_setrotationstyle: this.setRotationStyle,
      motion_changexby: this.changeX,
      motion_setx: this.setX,
      motion_changeyby: this.changeY,
      motion_sety: this.setY,
      motion_changebyxy: this.changeXY,
      motion_xposition: this.getX,
      motion_yposition: this.getY,
      motion_direction: this.getDirection,
      motion_move_sprite_to_scene_side: this.moveToStageSide,
      motion_scroll_right: () => {},
      motion_scroll_up: () => {},
      motion_align_scene: () => {},
      motion_xscroll: () => {},
      motion_yscroll: () => {},
    };
  }
  moveToStageSide(A, e) {
    if (!this.runtime.renderer) {
      return;
    }
    const t = n.toString(A.ALIGNMENT);
    const i = this.runtime.stageWidth / 2;
    const r = this.runtime.stageHeight / 2;
    const l = [];
    switch (t) {
      case c:
        e.target.setXY(0, r);
        l.push("top");
        break;
      case g:
        e.target.setXY(0 - i, 0);
        l.push("left");
        break;
      case Q:
        e.target.setXY(0, 0);
        break;
      case E:
        e.target.setXY(i, 0);
        l.push("right");
        break;
      case u:
        e.target.setXY(0, 0 - r);
        l.push("bottom");
        break;
      case o:
        e.target.setXY(0 - i, r);
        l.push("top");
        l.push("left");
        break;
      case s:
        e.target.setXY(i, r);
        l.push("top");
        l.push("right");
        break;
      case a:
        e.target.setXY(0 - i, 0 - r);
        l.push("bottom");
        l.push("left");
        break;
      case B:
        e.target.setXY(i, 0 - r);
        l.push("bottom");
        l.push("right");
    }
    const h = e.target.drawableID;
    const w = this.runtime.renderer._allDrawables[h];
    const C = w._skin.getFenceBounds(w);
    l.forEach((A) => {
      switch (A) {
        case "top":
          e.target.setXY(e.target.x, C.bottom);
          break;
        case "bottom":
          e.target.setXY(e.target.x, C.top);
          break;
        case "left":
          e.target.setXY(C.right, e.target.y);
          break;
        case "right":
          e.target.setXY(C.left, e.target.y);
      }
    });
  }
  getMonitored() {
    return {
      motion_xposition: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_xposition`,
      },
      motion_yposition: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_yposition`,
      },
      motion_direction: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_direction`,
      },
    };
  }
  moveSteps(A, e) {
    const t = n.toNumber(A.STEPS);
    this._moveSteps(t, e.target);
  }
  moveStepsBack(A, e) {
    const t = n.toNumber(A.STEPS);
    this._moveSteps(0 - t, e.target);
  }
  moveStepsUpDown(A, e) {
    const t = n.toString(A.DIRECTION);
    const i = n.toNumber(A.STEPS);
    this.turnLeft(
      {
        DEGREES: 90,
      },
      e,
    );
    if (t === "up") {
      this._moveSteps(i, e.target);
    } else if (t === "down") {
      this._moveSteps(0 - i, e.target);
    }
    this.turnRight(
      {
        DEGREES: 90,
      },
      e,
    );
  }
  _moveSteps(A, e) {
    const t = i.degToRad(90 - e.direction);
    const n = A * Math.cos(t);
    const r = A * Math.sin(t);
    e.setXY(e.x + n, e.y + r);
  }
  goToXY(A, e) {
    const t = n.toNumber(A.X);
    const i = n.toNumber(A.Y);
    e.target.setXY(t, i);
  }
  getTargetXY(A, e) {
    let t = 0;
    let i = 0;
    if (A === "_mouse_") {
      t = e.ioQuery("mouse", "getScratchX");
      i = e.ioQuery("mouse", "getScratchY");
    } else if (A === "_random_") {
      const A = this.runtime.stageWidth;
      const e = this.runtime.stageHeight;
      t = Math.round(A * (Math.random() - 0.5));
      i = Math.round(e * (Math.random() - 0.5));
    } else {
      A = n.toString(A);
      const e = this.runtime.getSpriteTargetByName(A);
      if (!e) {
        return;
      }
      t = e.x;
      i = e.y;
    }
    return [t, i];
  }
  goTo(A, e) {
    const t = this.getTargetXY(A.TO, e);
    if (t) {
      e.target.setXY(t[0], t[1]);
    }
  }
  turnRight(A, e) {
    const t = n.toNumber(A.DEGREES);
    e.target.setDirection(e.target.direction + t);
  }
  turnLeft(A, e) {
    const t = n.toNumber(A.DEGREES);
    e.target.setDirection(e.target.direction - t);
  }
  turnRightAround(A, e) {
    this.turnLeftAround(
      {
        DEGREES: -n.toNumber(A.DEGREES),
        X: n.toNumber(A.X),
        Y: n.toNumber(A.Y),
      },
      e,
    );
  }
  turnLeftAround(A, e) {
    const t = n.toNumber(A.DEGREES);
    const i = n.toNumber(A.X);
    const r = n.toNumber(A.Y);
    const o = (Math.PI * t) / 180;
    const s = Math.cos(o);
    const a = Math.sin(o);
    const B = e.target.x - i;
    const c = e.target.y - r;
    const g = {
      x: s * B - a * c + i,
      y: s * c + a * B + r,
    };
    e.target.setXY(g.x, g.y);
  }
  pointInDirection(A, e) {
    const t = n.toNumber(A.DIRECTION);
    e.target.setDirection(t);
  }
  turnAround(A, e) {
    this.turnRight(
      {
        DEGREES: 180,
      },
      e,
    );
  }
  pointInDirectionRandom(A, e) {
    this.pointTowards(
      {
        TOWARDS: "_random_",
      },
      e,
    );
  }
  pointTowardsXY(A, e) {
    const t = n.toNumber(A.X);
    const r = n.toNumber(A.Y);
    const o = t - e.target.x;
    const s = r - e.target.y;
    const a = 90 - i.radToDeg(Math.atan2(s, o));
    e.target.setDirection(a);
  }
  pointTowards(A, e) {
    let t = 0;
    let r = 0;
    if (A.TOWARDS === "_mouse_") {
      t = e.ioQuery("mouse", "getScratchX");
      r = e.ioQuery("mouse", "getScratchY");
    } else {
      if (A.TOWARDS === "_random_") {
        e.target.setDirection(Math.round(Math.random() * 360) - 180);
        return;
      }
      {
        A.TOWARDS = n.toString(A.TOWARDS);
        const e = this.runtime.getSpriteTargetByName(A.TOWARDS);
        if (!e) {
          return;
        }
        t = e.x;
        r = e.y;
      }
    }
    const o = t - e.target.x;
    const s = r - e.target.y;
    const a = 90 - i.radToDeg(Math.atan2(s, o));
    e.target.setDirection(a);
  }
  glide(A, e) {
    if (e.stackFrame.timer) {
      const A = e.stackFrame.timer.timeElapsed();
      if (A < e.stackFrame.duration * 1000) {
        const t = A / (e.stackFrame.duration * 1000);
        const n = t * (e.stackFrame.endX - e.stackFrame.startX);
        const i = t * (e.stackFrame.endY - e.stackFrame.startY);
        e.target.setXY(e.stackFrame.startX + n, e.stackFrame.startY + i);
        e.yield();
      } else {
        e.target.setXY(e.stackFrame.endX, e.stackFrame.endY);
      }
    } else {
      e.stackFrame.timer = new r();
      e.stackFrame.timer.start();
      e.stackFrame.duration = n.toNumber(A.SECS);
      e.stackFrame.startX = e.target.x;
      e.stackFrame.startY = e.target.y;
      e.stackFrame.endX = n.toNumber(A.X);
      e.stackFrame.endY = n.toNumber(A.Y);
      if (e.stackFrame.duration <= 0) {
        e.target.setXY(e.stackFrame.endX, e.stackFrame.endY);
        return;
      }
      e.yield();
    }
  }
  glideTo(A, e) {
    const t = this.getTargetXY(A.TO, e);
    if (t) {
      this.glide(
        {
          SECS: A.SECS,
          X: t[0],
          Y: t[1],
        },
        e,
      );
    }
  }
  ifOnEdgeBounce(A, e) {
    this._ifOnEdgeBounce(e.target);
  }
  _ifOnEdgeBounce(A) {
    const e = A.getBounds();
    if (!e) {
      return;
    }
    const t = this.runtime.stageWidth;
    const n = this.runtime.stageHeight;
    const r = Math.max(0, t / 2 + e.left);
    const o = Math.max(0, n / 2 - e.top);
    const s = Math.max(0, t / 2 - e.right);
    const a = Math.max(0, n / 2 + e.bottom);
    let B = "";
    let c = Infinity;
    if (r < c) {
      c = r;
      B = "left";
    }
    if (o < c) {
      c = o;
      B = "top";
    }
    if (s < c) {
      c = s;
      B = "right";
    }
    if (a < c) {
      c = a;
      B = "bottom";
    }
    if (c > 0) {
      return;
    }
    const g = i.degToRad(90 - A.direction);
    let E = Math.cos(g);
    let Q = -Math.sin(g);
    if (B === "left") {
      E = Math.max(0.2, Math.abs(E));
    } else if (B === "top") {
      Q = Math.max(0.2, Math.abs(Q));
    } else if (B === "right") {
      E = 0 - Math.max(0.2, Math.abs(E));
    } else if (B === "bottom") {
      Q = 0 - Math.max(0.2, Math.abs(Q));
    }
    const u = i.radToDeg(Math.atan2(Q, E)) + 90;
    A.setDirection(u);
    const l = A.keepInFence(A.x, A.y);
    A.setXY(l[0], l[1]);
  }
  ifOnXYBounce(A, e, t, r, o, s) {
    const a = n.toNumber(A.X);
    const B = n.toNumber(A.Y);
    const c = e.target;
    const g = c.getBounds();
    if (!g) {
      return;
    }
    const E = a >= g.left && a <= g.right;
    const Q = B >= g.bottom && B <= g.top;
    if (s !== true && (!E || !Q)) {
      return;
    }
    let u = "";
    let l = Infinity;
    for (let A = 0; A < 4; A++) {
      const e = ["left", "top", "right", "bottom"];
      let t;
      let n;
      switch (e[A]) {
        case "left":
        case "right":
          t = a - g[e[A]];
          n = B - c.y;
          break;
        case "top":
        case "bottom":
          t = a - c.x;
          n = B - g[e[A]];
      }
      const i = Math.sqrt(t * t + n * n);
      if (i < l) {
        l = i;
        u = e[A];
      }
    }
    const h = i.degToRad(90 - c.direction);
    let w = Math.cos(h);
    let C = -Math.sin(h);
    if (u === "left") {
      w = Math.max(0.2, Math.abs(w));
    } else if (u === "top") {
      C = Math.max(0.2, Math.abs(C));
    } else if (u === "right") {
      w = 0 - Math.max(0.2, Math.abs(w));
    } else if (u === "bottom") {
      C = 0 - Math.max(0.2, Math.abs(C));
    }
    const I = i.radToDeg(Math.atan2(C, w)) + 90;
    c.setDirection(I);
    const M = c.keepInFence(c.x, c.y);
    c.setXY(M[0], M[1]);
  }
  ifOnSpriteBounce(A, e) {
    if (A.SPRITE === "_mouse_") {
      const A = e.ioQuery("mouse", "getScratchX");
      const t = e.ioQuery("mouse", "getScratchY");
      return this.ifOnXYBounce(
        {
          X: A,
          Y: t,
        },
        e,
      );
    }
    if (A.SPRITE === "_random_") {
      const A = this.runtime.stageWidth;
      const t = this.runtime.stageHeight;
      const n = Math.round(A * (Math.random() - 0.5));
      const i = Math.round(t * (Math.random() - 0.5));
      return this.ifOnXYBounce(
        {
          X: n,
          Y: i,
        },
        e,
      );
    }
    const t = n.toString(A.SPRITE);
    if (!this.runtime.getSpriteTargetByName(t)) {
      return;
    }
    const i = e.target.spriteTouchingPoint(t);
    if (i) {
      return this.ifOnXYBounce(
        {
          X: i[0],
          Y: i[1],
        },
        e,
      );
    } else {
      return undefined;
    }
  }
  setRotationStyle(A, e) {
    e.target.setRotationStyle(A.STYLE);
  }
  changeX(A, e) {
    const t = n.toNumber(A.DX);
    e.target.setXY(e.target.x + t, e.target.y);
  }
  setX(A, e) {
    const t = n.toNumber(A.X);
    e.target.setXY(t, e.target.y);
  }
  changeY(A, e) {
    const t = n.toNumber(A.DY);
    e.target.setXY(e.target.x, e.target.y + t);
  }
  setY(A, e) {
    const t = n.toNumber(A.Y);
    e.target.setXY(e.target.x, t);
  }
  changeXY(A, e) {
    const t = n.toNumber(A.DX);
    const i = n.toNumber(A.DY);
    e.target.setXY(e.target.x + t, e.target.y + i);
  }
  getX(A, e) {
    return this.limitPrecision(e.target.x);
  }
  getY(A, e) {
    return this.limitPrecision(e.target.y);
  }
  getDirection(A, e) {
    return e.target.direction;
  }
  limitPrecision(A) {
    const e = Math.round(A);
    const t = A - e;
    if (Math.abs(t) < 1e-9) {
      return e;
    } else {
      return A;
    }
  }
};
