const n = new (require("./54.js"))(true);
const i = (A) => {
  if (A === "any") {
    return navigator.getGamepads().filter((A) => A);
  }
  const e = navigator.getGamepads()[A - 1];
  if (e) {
    return [e];
  } else {
    return [];
  }
};
const r = (A, e) => {
  if (e === "any") {
    return A.buttons.some((A) => A.pressed);
  }
  const t = A.buttons[e - 1];
  return !!t && t.pressed;
};
const o = (A, e) => {
  const t = A.buttons[e - 1];
  if (!t) {
    return 0;
  }
  const n = t.value;
  if (n < 0.05) {
    return 0;
  } else {
    return n;
  }
};
const s = (A, e) => {
  const t = A.axes[e - 1];
  if (typeof t != "number" || Math.abs(t) < 0.1) {
    return 0;
  } else {
    return t;
  }
};
module.exports = class {
  getInfo() {
    return {
      id: "Gamepad",
      name: "Gamepad",
      blocks: [
        {
          opcode: "gamepadConnected",
          blockType: n.BlockType.BOOLEAN,
          text: "is gamepad [pad] connected?",
          arguments: {
            pad: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "padMenu",
            },
          },
        },
        {
          opcode: "buttonDown",
          blockType: n.BlockType.BOOLEAN,
          text: "button [b] on pad [i] pressed?",
          arguments: {
            b: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "buttonMenu",
            },
            i: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "padMenu",
            },
          },
        },
        {
          opcode: "buttonValue",
          blockType: n.BlockType.REPORTER,
          text: "value of button [b] on pad [i]",
          arguments: {
            b: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "buttonMenu",
            },
            i: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "padMenu",
            },
          },
        },
        {
          opcode: "axisValue",
          blockType: n.BlockType.REPORTER,
          text: "value of axis [b] on pad [i]",
          arguments: {
            b: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "axisMenu",
            },
            i: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "padMenu",
            },
          },
        },
        "---",
        {
          opcode: "axisDirection",
          blockType: n.BlockType.REPORTER,
          text: "direction of axes [axis] on pad [pad]",
          arguments: {
            axis: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "axesGroupMenu",
            },
            pad: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "padMenu",
            },
          },
        },
        {
          opcode: "axisMagnitude",
          blockType: n.BlockType.REPORTER,
          text: "magnitude of axes [axis] on pad [pad]",
          arguments: {
            axis: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "axesGroupMenu",
            },
            pad: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "padMenu",
            },
          },
        },
        "---",
        {
          opcode: "rumble",
          blockType: n.BlockType.COMMAND,
          text: "rumble strong [s] and weak [w] for [t] sec. on pad [i]",
          arguments: {
            s: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "0.25",
            },
            w: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "0.5",
            },
            t: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "0.25",
            },
            i: {
              type: n.ArgumentType.NUMBER,
              defaultValue: "1",
              menu: "padMenu",
            },
          },
        },
      ],
      menus: {
        padMenu: {
          acceptReporters: true,
          items: [
            {
              text: "any",
              value: "any",
            },
            {
              text: "1",
              value: "1",
            },
            {
              text: "2",
              value: "2",
            },
            {
              text: "3",
              value: "3",
            },
            {
              text: "4",
              value: "4",
            },
          ],
        },
        buttonMenu: {
          acceptReporters: true,
          items: [
            {
              text: "any",
              value: "any",
            },
            {
              text: "A (1)",
              value: "1",
            },
            {
              text: "B (2)",
              value: "2",
            },
            {
              text: "X (3)",
              value: "3",
            },
            {
              text: "Y (4)",
              value: "4",
            },
            {
              text: "Left bumper (5)",
              value: "5",
            },
            {
              text: "Right bumper (6)",
              value: "6",
            },
            {
              text: "Left trigger (7)",
              value: "7",
            },
            {
              text: "Right trigger (8)",
              value: "8",
            },
            {
              text: "Select/View (9)",
              value: "9",
            },
            {
              text: "Start/Menu (10)",
              value: "10",
            },
            {
              text: "Left stick (11)",
              value: "11",
            },
            {
              text: "Right stick (12)",
              value: "12",
            },
            {
              text: "D-pad up (13)",
              value: "13",
            },
            {
              text: "D-pad down (14)",
              value: "14",
            },
            {
              text: "D-pad left (15)",
              value: "15",
            },
            {
              text: "D-pad right (16)",
              value: "16",
            },
          ],
        },
        axisMenu: {
          acceptReporters: true,
          items: [
            {
              text: "Left stick horizontal (1)",
              value: "1",
            },
            {
              text: "Left stick vertical (2)",
              value: "2",
            },
            {
              text: "Right stick horizontal (3)",
              value: "3",
            },
            {
              text: "Right stick vertical (4)",
              value: "4",
            },
          ],
        },
        axesGroupMenu: {
          acceptReporters: true,
          items: [
            {
              text: "Left stick (1 & 2)",
              value: "1",
            },
            {
              text: "Right stick (3 & 4)",
              value: "3",
            },
          ],
        },
      },
    };
  }
  gamepadConnected(A) {
    let e = A.pad;
    return i(e).length > 0;
  }
  buttonDown(A) {
    let e = A.b;
    let t = A.i;
    for (const A of i(t)) {
      if (r(A, e)) {
        return true;
      }
    }
    return false;
  }
  buttonValue(A) {
    let e = A.b;
    let t = A.i;
    let n = 0;
    for (const A of i(t)) {
      const t = o(A, e);
      if (t > n) {
        n = t;
      }
    }
    return n;
  }
  axisValue(A) {
    let e = A.b;
    let t = A.i;
    let n = 0;
    for (const A of i(t)) {
      const t = s(A, e);
      if (Math.abs(t) > Math.abs(n)) {
        n = t;
      }
    }
    return n;
  }
  axisDirection(A) {
    let e = A.axis;
    let t = A.pad;
    let n = 0;
    let r = 90;
    for (const A of i(t)) {
      const t = s(A, e);
      const i = s(A, +e + 1);
      const o = Math.sqrt(t ** 2 + i ** 2);
      if (o > n) {
        n = o;
        r = (Math.atan2(i, t) * 180) / Math.PI + 90;
        if (r < 0) {
          r += 360;
        }
      }
    }
    return r;
  }
  axisMagnitude(A) {
    let e = A.axis;
    let t = A.pad;
    let n = 0;
    for (const A of i(t)) {
      const t = s(A, e);
      const i = s(A, +e + 1);
      const r = Math.sqrt(t ** 2 + i ** 2);
      if (r > n) {
        n = r;
      }
    }
    return n;
  }
  rumble(A) {
    let e = A.s;
    let t = A.w;
    let n = A.t;
    let r = A.i;
    const o = i(r);
    for (const A of o) {
      if (A.vibrationActuator) {
        A.vibrationActuator.playEffect("dual-rumble", {
          startDelay: 0,
          duration: n * 1000,
          weakMagnitude: t,
          strongMagnitude: e,
        });
      }
    }
  }
};
