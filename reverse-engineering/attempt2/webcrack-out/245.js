let t = 0;
const n = {};
const i = typeof window == "object" && window.performance;
class r {
  constructor(A) {
    this.id = -1;
    this.totalTime = 0;
    this.selfTime = 0;
    this.arg = null;
    this.depth = A;
    this.count = 0;
  }
}
class o {
  constructor(A = function () {}) {
    this.records = [];
    this.increments = [];
    this.counters = [];
    this.nullFrame = new r(-1);
    this._stack = [new r(0)];
    this.onFrame = A;
    this.START = 0;
    this.STOP = 1;
  }
  start(A, e) {
    this.records.push(0, A, e, i.now());
  }
  stop() {
    this.records.push(1, i.now());
  }
  increment(A) {
    if (!this.increments[A]) {
      this.increments[A] = new r(-1);
      this.increments[A].id = A;
    }
    this.increments[A].count += 1;
  }
  frame(A, e) {
    for (let t = 0; t < this.counters.length; t++) {
      if (this.counters[t].id === A && this.counters[t].arg === e) {
        return this.counters[t];
      }
    }
    const t = new r(-1);
    t.id = A;
    t.arg = e;
    this.counters.push(t);
    return t;
  }
  reportFrames() {
    const A = this._stack;
    let e = 1;
    for (let t = 0; t < this.records.length;) {
      if (this.records[t] === 0) {
        if (e >= A.length) {
          A.push(new r(e));
        }
        const n = A[e++];
        n.id = this.records[t + 1];
        n.arg = this.records[t + 2];
        n.totalTime = this.records[t + 3];
        n.selfTime = 0;
        t += 4;
      } else {
        if (this.records[t] !== 1) {
          this.records.length = 0;
          throw new Error("Unable to decode Profiler records.");
        }
        {
          const n = this.records[t + 1];
          const i = A[--e];
          i.totalTime = n - i.totalTime;
          i.selfTime += i.totalTime;
          A[e - 1].selfTime -= i.totalTime;
          i.count = 1;
          this.onFrame(i);
          t += 2;
        }
      }
    }
    for (let A = 0; A < this.increments.length; A++) {
      if (this.increments[A] && this.increments[A].count > 0) {
        this.onFrame(this.increments[A]);
        this.increments[A].count = 0;
      }
    }
    for (let A = 0; A < this.counters.length; A++) {
      if (this.counters[A].count > 0) {
        this.onFrame(this.counters[A]);
        this.counters[A].count = 0;
      }
    }
    this.records.length = 0;
  }
  idByName(A) {
    return o.idByName(A);
  }
  nameById(A) {
    return o.nameById(A);
  }
  static idByName(A) {
    if (typeof n[A] != "number") {
      n[A] = t++;
    }
    return n[A];
  }
  static nameById(A) {
    for (const e in n) {
      if (n[e] === A) {
        return e;
      }
    }
    return null;
  }
  static available() {
    return typeof window == "object" && window.performance !== undefined;
  }
}
o.START = 0;
o.STOP = 1;
module.exports = o;
