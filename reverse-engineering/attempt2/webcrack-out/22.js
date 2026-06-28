const n = require("./9.js");
const i = require("./27.js");
class r {
  constructor(A, e, t, i) {
    this.id = A || n();
    this.name = e;
    this.type = t;
    this.isCloud = i;
    switch (this.type) {
      case r.SCALAR_TYPE:
        this.value = 0;
        break;
      case r.LIST_TYPE:
        this.value = [];
        break;
      case r.BROADCAST_MESSAGE_TYPE:
        this.value = this.name;
        break;
      default:
        console.warn(`Invalid variable type: ${this.type}`);
    }
  }
  toXML(A) {
    A = A === true;
    return `<variable type="${this.type}" id="${this.id}" islocal="${A}" iscloud="${this.isCloud}">${i(this.name)}</variable>`;
  }
  static get SCALAR_TYPE() {
    return "";
  }
  static get LIST_TYPE() {
    return "list";
  }
  static get BROADCAST_MESSAGE_TYPE() {
    return "broadcast_msg";
  }
}
module.exports = r;
