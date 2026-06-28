const t =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#%()*+,-./:;=?@[]^_`{|}~";
const n = (A) => {
  let e = "";
  while (A >= 0) {
    e = t[A % t.length] + e;
    A = Math.floor(A / t.length) - 1;
  }
  return e;
};
class i {
  constructor() {
    this.generatedIds = new Map();
    this.references = new Map();
    this.skippedIds = new Set();
    this.skippedIds.add("of");
  }
  skip(A) {
    this.skippedIds.add(A);
  }
  addReference(A) {
    const e = this.references.get(A) || 0;
    this.references.set(A, e + 1);
  }
  generateNewIds() {
    const A = Array.from(this.references.entries());
    A.sort((A, e) => e[1] - A[1]);
    let e = 0;
    for (const t of A) {
      const A = t[0];
      let i = n(e);
      while (this.skippedIds.has(i)) {
        e++;
        i = n(e);
      }
      this.generatedIds.set(A, i);
      e++;
    }
  }
  getNewId(A) {
    if (this.generatedIds.has(A)) {
      return this.generatedIds.get(A);
    } else {
      return A;
    }
  }
}
module.exports = (A) => {
  const e = new i();
  for (const t of A.targets) {
    for (const A of Object.keys(t.variables)) {
      e.skip(A);
    }
    for (const A of Object.keys(t.lists)) {
      e.skip(A);
    }
    for (const A of Object.keys(t.broadcasts)) {
      e.skip(A);
    }
    for (const A of Object.keys(t.blocks)) {
      const n = t.blocks[A];
      e.addReference(A);
      if (!Array.isArray(n)) {
        if (n.parent) {
          e.addReference(n.parent);
        }
        if (n.next) {
          e.addReference(n.next);
        }
        if (n.comment) {
          e.addReference(n.comment);
        }
        for (const A of Object.values(n.inputs)) {
          for (let t = 1; t < A.length; t++) {
            const n = A[t];
            if (typeof n == "string") {
              e.addReference(n);
            }
          }
        }
      }
    }
    for (const A of Object.keys(t.comments)) {
      const n = t.comments[A];
      e.addReference(A);
      if (n.blockId) {
        e.addReference(n.blockId);
      }
    }
  }
  e.generateNewIds();
  for (const t of A.targets) {
    const A = {};
    const n = {};
    for (const n of Object.keys(t.blocks)) {
      const i = t.blocks[n];
      A[e.getNewId(n)] = i;
      if (!Array.isArray(i)) {
        i.parent &&= e.getNewId(i.parent);
        i.next &&= e.getNewId(i.next);
        i.comment &&= e.getNewId(i.comment);
        for (const A of Object.values(i.inputs)) {
          for (let t = 1; t < A.length; t++) {
            const n = A[t];
            if (typeof n == "string") {
              A[t] = e.getNewId(n);
            }
          }
        }
      }
    }
    for (const A of Object.keys(t.comments)) {
      const i = t.comments[A];
      n[e.getNewId(A)] = i;
      i.blockId &&= e.getNewId(i.blockId);
    }
    t.blocks = A;
    t.comments = n;
  }
};
