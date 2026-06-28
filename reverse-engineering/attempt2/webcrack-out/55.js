const n = require("./9.js");
const i = require("./27.js");
class r {
  constructor(A, e, t, i, o, s, a) {
    this.id = A || n();
    this.text = e;
    this.x = t;
    this.y = i;
    this.width = Math.max(Number(o), r.MIN_WIDTH);
    this.height = Math.max(Number(s), r.MIN_HEIGHT);
    this.minimized = a || false;
    this.blockId = null;
  }
  toXML() {
    return `<comment id="${this.id}" x="${this.x}" y="${this.y}" w="${this.width}" h="${this.height}" pinned="${this.blockId !== null}" minimized="${this.minimized}">${i(this.text)}</comment>`;
  }
  static get MIN_WIDTH() {
    return 20;
  }
  static get MIN_HEIGHT() {
    return 20;
  }
  static get DEFAULT_WIDTH() {
    return 100;
  }
  static get DEFAULT_HEIGHT() {
    return 100;
  }
}
module.exports = r;
