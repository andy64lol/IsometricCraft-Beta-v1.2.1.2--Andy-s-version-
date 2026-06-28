class t {
  constructor(A, e, t, n, i) {
    this.runtime = A;
    this.extensionId_ = e;
    this.tabId_ = t;
    this.element_ = null;
    this.name = n;
    this.icon = i;
  }
  setName(A) {
    this.name = A;
    this.update();
  }
  setIcon(A) {
    this.icon = A;
    this.update();
  }
  setDOM(A) {
    this.element_ = A;
    this.update();
  }
  update() {
    this.runtime.emit("EDITOR_TABS_UPDATE");
  }
}
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.tabs_ = {};
  }
  register(A, e, n, i) {
    const r = `${A}_${e}`;
    if (r in this.tabs_) {
      console.warn("Tab", e, "for", A, "already exists.");
      return this.tabs_[r];
    }
    const o = new t(this.runtime, A, e, n, i);
    this.tabs_[r] = o;
    this.runtime.emit("EDITOR_TABS_NEW", o);
    return o;
  }
};
