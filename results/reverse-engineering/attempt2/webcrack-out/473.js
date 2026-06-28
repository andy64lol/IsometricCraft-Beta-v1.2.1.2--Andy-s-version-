module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.extensions = {};
    this.loaded = [];
  }
  basicPatch(A, e, t) {
    t.extensionURLs.set(A, e);
  }
  runExtensionPatch(A, e, t) {
    const n = this.extensions[A];
    if (typeof n == "object") {
      if (!this.loaded.includes(A)) {
        this.runtime.extensionManager.loadExtensionURL(n.url);
        this.loaded.push(A);
      }
      this.basicPatch(n.id, n.url, e);
      return;
    }
    n(e, t, this.runtime);
  }
  registerExtensions(A) {
    this.extensions = Object.assign(this.extensions, A);
  }
  patchExists(A) {
    return !!this.extensions[A];
  }
};
