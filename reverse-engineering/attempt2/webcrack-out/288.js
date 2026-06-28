const n = require("./1.js");
const i = require("./3.js");
const r = require("./7.js");
const o = require("./2.js");
const s = `
%block6>
%block7>
%block2>
%block3>
<sep gap="36"/>
<block type="motion_turnrightaroundxy">
    <value name="DEGREES">
        <shadow type="math_number">
            <field name="NUM">15</field>
        </shadow>
    </value>
    <value name="X">
        <shadow type="math_number">
            <field name="NUM">0</field>
        </shadow>
    </value>
    <value name="Y">
        <shadow type="math_number">
            <field name="NUM">0</field>
        </shadow>
    </value>
</block>
<block type="motion_turnleftaroundxy">
    <value name="DEGREES">
        <shadow type="math_number">
            <field name="NUM">15</field>
        </shadow>
    </value>
    <value name="X">
        <shadow type="math_number">
            <field name="NUM">0</field>
        </shadow>
    </value>
    <value name="Y">
        <shadow type="math_number">
            <field name="NUM">0</field>
        </shadow>
    </value>
</block>
<block type="motion_ifonxybounce">
    <value name="X">
        <shadow type="math_number">
            <field name="NUM">10</field>
        </shadow>
    </value>
    <value name="Y">
        <shadow type="math_number">
            <field name="NUM">10</field>
        </shadow>
    </value>
</block>
%block1>
<sep gap="36"/>
%block0>
%block4>
%block5>
`;
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.spriteHomes = {};
    this.cloneHomes = {};
  }
  deserialize(A) {
    this.spriteHomes = A;
  }
  serialize() {
    return this.filterHomes("sprite", this.spriteHomes);
  }
  filterHomes(A, e) {
    const t = {};
    for (const n in e) {
      let i = true;
      if (A === "clone") {
        if (!this.runtime.getTargetById(n)) {
          i = false;
        }
      } else if (!this.runtime.getSpriteTargetByName(n)) {
        i = false;
      }
      if (i) {
        t[n] = e[n];
      }
    }
    return t;
  }
  orderCategoryBlocks(A) {
    if (typeof vm != "undefined" && vm.editingTarget) {
      if (vm.editingTarget.isStage) {
        return ['<label text="Stage selected: no motion blocks"></label>'];
      }
    }
    let e = s;
    let t = 0;
    for (const n of A) {
      e = e.replace("%block" + t + ">", n);
      t++;
    }
    return [e];
  }
  getInfo() {
    return {
      id: "pmMotionExpansion",
      name: "Motion Expansion",
      color1: "#4C97FF",
      color2: "#4280D7",
      color3: "#3373CC",
      isDynamic: true,
      orderBlocks: this.orderCategoryBlocks,
      blocks: [
        {
          opcode: "rotationStyle",
          blockType: n.REPORTER,
          text: "rotation style",
          disableMonitor: true,
        },
        {
          opcode: "fence",
          blockType: n.COMMAND,
          text: "manually fence",
        },
        {
          opcode: "steptowards",
          blockType: n.COMMAND,
          text: "move [STEPS] steps towards x: [X] y: [Y]",
          arguments: {
            STEPS: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            X: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            Y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "tweentowards",
          ],
          switchText: "move steps towards xy",
        },
        {
          opcode: "tweentowards",
          blockType: n.COMMAND,
          text: "move [PERCENT]% of the way to x: [X] y: [Y]",
          arguments: {
            PERCENT: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            X: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            Y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
          },
          switches: [
            "steptowards",
            {
              isNoop: true,
            },
          ],
          switchText: "move _% of the way to xy",
        },
        {
          opcode: "touchingxy",
          blockType: n.BOOLEAN,
          text: "touching x: [X] y: [Y]?",
          arguments: {
            X: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            Y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "touchingrect",
          ],
          switchText: "touching xy",
        },
        {
          opcode: "touchingrect",
          blockType: n.BOOLEAN,
          text: "touching rectangle x1: [X1] y1: [Y1] x2: [X2] y2: [Y2]?",
          arguments: {
            X1: {
              type: i.NUMBER,
              defaultValue: "-100",
            },
            Y1: {
              type: i.NUMBER,
              defaultValue: "-100",
            },
            X2: {
              type: i.NUMBER,
              defaultValue: "100",
            },
            Y2: {
              type: i.NUMBER,
              defaultValue: "100",
            },
          },
          switches: [
            "touchingxy",
            {
              isNoop: true,
            },
          ],
          switchText: "touching rectangle",
        },
        {
          opcode: "setHome",
          blockType: n.COMMAND,
          text: "set my home",
          switches: [
            {
              isNoop: true,
            },
            "gotoHome",
          ],
        },
        {
          opcode: "gotoHome",
          blockType: n.COMMAND,
          text: "go to home",
          switches: [
            "setHome",
            {
              isNoop: true,
            },
          ],
        },
      ],
    };
  }
  rotationStyle(A, e) {
    return e.target.rotationStyle;
  }
  fence(A, e) {
    const t = this.runtime.renderer.getFencedPositionOfDrawable(
      e.target.drawableID,
      [e.target.x, e.target.y],
    );
    e.target.setXY(t[0], t[1]);
  }
  steptowards(A, e) {
    const t = o.toNumber(A.X);
    const n = o.toNumber(A.Y);
    const i =
      o.toNumber(A.STEPS) /
      Math.sqrt((t - e.target.x) ** 2 + (n - e.target.y) ** 2);
    if (i >= 1) {
      e.target.setXY(t, n);
    } else {
      e.target.setXY(
        (t - e.target.x) * i + e.target.x,
        (n - e.target.y) * i + e.target.y,
      );
    }
  }
  tweentowards(A, e) {
    const t = o.toNumber(A.X);
    const n = o.toNumber(A.Y);
    const i = o.toNumber(A.PERCENT);
    e.target.setXY(
      (t - e.target.x) * (i / 100) + e.target.x,
      (n - e.target.y) * (i / 100) + e.target.y,
    );
  }
  touchingrect(A, e) {
    let t = o.toNumber(A.X1);
    let n = o.toNumber(A.X2);
    let i = o.toNumber(A.Y1);
    let r = o.toNumber(A.Y2);
    if (t > n) {
      let A = t;
      t = n;
      n = A;
    }
    if (i > r) {
      let A = i;
      i = r;
      i = A;
    }
    const s = this.runtime.renderer._allDrawables[e.target.drawableID];
    if (!s) {
      return false;
    }
    const a = s.getFastBounds();
    a.snapToInt();
    const B = this.runtime.renderer.exports.Rectangle;
    const c = new B();
    c.initFromBounds(t, n, i, r);
    c.snapToInt();
    if (!c.intersects(a)) {
      return false;
    }
    s.updateCPURenderAttributes();
    const g = B.intersect(a, c);
    for (let A = g.left; A < g.right; A++) {
      for (let e = g.bottom; e < g.top; e++) {
        if (s.isTouching([A, e])) {
          return true;
        }
      }
    }
    return false;
  }
  touchingxy(A, e) {
    const t = o.toNumber(A.X);
    const n = o.toNumber(A.Y);
    const i = this.runtime.renderer._allDrawables[e.target.drawableID];
    return !!i && (i.updateCPURenderAttributes(), i.isTouching([t, n]));
  }
  setHome(A, e) {
    const t = e.target;
    if (t.isStage) {
      return;
    }
    const n = {
      x: t.x,
      y: t.y,
      size: t.size,
      stretch: r.simple(t.stretch),
      transform: r.simple(t.transform),
      direction: t.direction,
      rotationStyle: t.rotationStyle,
      visible: t.visible,
      effects: r.simple(t.effects),
      draggable: t.draggable,
      currentCostume: t.currentCostume,
      tintColor: t.tintColor,
      volume: t.volume,
    };
    if (t.isOriginal) {
      const A = t.getName();
      this.spriteHomes[A] = n;
      this.spriteHomes = this.filterHomes("sprite", this.spriteHomes);
      return;
    }
    this.cloneHomes[t.id] = n;
    this.cloneHomes = this.filterHomes("clone", this.cloneHomes);
  }
  gotoHome(A, e) {
    const t = e.target;
    if (t.isStage) {
      return;
    }
    const n = t.isOriginal ? t.getName() : t.id;
    const i = t.isOriginal ? this.spriteHomes : this.cloneHomes;
    if (!(n in i)) {
      return;
    }
    const r = i[n];
    if (r) {
      t.setXY(r.x, r.y);
      t.setSize(r.size);
      t.setStretch(...r.stretch);
      t.transform[0] = r.transform[0];
      t.transform[1] = r.transform[1];
      t.setDirection(r.direction);
      t.setRotationStyle(r.rotationStyle);
      t.setVisible(r.visible);
      if (r.effects) {
        for (const A in r.effects) {
          const e = r.effects[A];
          t.setEffect(A, e);
        }
      }
      t.setDraggable(r.draggable);
      t.setCostume(r.currentCostume);
      t.tintColor = r.tintColor;
      t.volume = r.volume;
      this.runtime.requestRedraw();
    }
  }
};
