const n = require("./2.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getPrimitives() {
    return {
      looks_setVertTransform: this.setVerticalTransform,
      looks_setHorizTransform: this.setHorizontalTransform,
    };
  }
  setVerticalTransform(A, e) {
    let t = e.target;
    const i = n.toNumber(A.PERCENT);
    t.setTransform([i, t.transform[1]]);
  }
  setHorizontalTransform(A, e) {
    let t = e.target;
    const i = n.toNumber(A.PERCENT);
    t.setTransform([t.transform[0], i]);
  }
};
