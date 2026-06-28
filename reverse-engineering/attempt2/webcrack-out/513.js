const n = require("./514.js");
const i = require("./516.js");
class r {
  constructor() {
    this.tools = [new n(), new i()];
  }
  get isGetSupported() {
    return this.tools.some((A) => A.isGetSupported);
  }
  get(A) {
    let e = 0;
    const t = (n) => {
      const i = this.tools[e++];
      if (!i) {
        throw n;
      }
      if (i.isGetSupported) {
        return i.get(A).catch(t);
      } else {
        return t(n);
      }
    };
    return t();
  }
  get isSendSupported() {
    return this.tools.some((A) => A.isSendSupported);
  }
  send(A) {
    let e = 0;
    const t = (n) => {
      const i = this.tools[e++];
      if (!i) {
        throw n;
      }
      if (i.isSendSupported) {
        return i.send(A).catch(t);
      } else {
        return t(n);
      }
    };
    return t();
  }
}
r.TOOL_FILTER = {
  ALL: "all",
  READY: "ready",
};
module.exports = r;
