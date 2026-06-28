const t = ["left-right", "don't rotate", "all around"];
module.exports = class {
  constructor(A, e, t) {
    this.getThisFuncs(e, t).mySelf = new Function(A);
  }
  getThisFuncs(A, e) {
    return {
      goto: A.setXY,
      set xPosition(e) {
        A.setXY(e, A.y);
      },
      set yPosition(e) {
        A.setXY(A.x, e);
      },
      get xPosition() {
        return A.x;
      },
      get yPosition() {
        return A.y;
      },
      set direction(e) {
        A.setDirection(e);
      },
      get direction() {
        return A.direction;
      },
      set rotationStyle(e) {
        if (!t.includes(e)) {
          throw new Error(`invalid style: ${e}`);
        }
        A.setRotationStyle(e);
      },
    };
  }
};
