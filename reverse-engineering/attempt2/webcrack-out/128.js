class t {
  constructor() {
    this.left = -Infinity;
    this.right = Infinity;
    this.bottom = -Infinity;
    this.top = Infinity;
  }
  initFromBounds(A, e, t, n) {
    this.left = A;
    this.right = e;
    this.bottom = t;
    this.top = n;
  }
  initFromPointsAABB(A) {
    this.left = Infinity;
    this.right = -Infinity;
    this.top = -Infinity;
    this.bottom = Infinity;
    for (let e = 0; e < A.length; e++) {
      const t = A[e][0];
      const n = A[e][1];
      if (t < this.left) {
        this.left = t;
      }
      if (t > this.right) {
        this.right = t;
      }
      if (n > this.top) {
        this.top = n;
      }
      if (n < this.bottom) {
        this.bottom = n;
      }
    }
  }
  initFromModelMatrix(A) {
    const e = A[12];
    const t = A[13];
    const n = Math.abs(A[0] * 0.5) + Math.abs(A[4] * 0.5);
    const i = Math.abs(A[1] * 0.5) + Math.abs(A[5] * 0.5);
    this.left = -n + e;
    this.right = n + e;
    this.top = i + t;
    this.bottom = -i + t;
  }
  intersects(A) {
    return (
      this.left <= A.right &&
      A.left <= this.right &&
      this.top >= A.bottom &&
      A.top >= this.bottom
    );
  }
  contains(A) {
    return (
      A.left > this.left &&
      A.right < this.right &&
      A.top < this.top &&
      A.bottom > this.bottom
    );
  }
  clamp(A, e, t, n) {
    this.left = Math.max(this.left, A);
    this.right = Math.min(this.right, e);
    this.bottom = Math.max(this.bottom, t);
    this.top = Math.min(this.top, n);
    this.left = Math.min(this.left, e);
    this.right = Math.max(this.right, A);
    this.bottom = Math.min(this.bottom, n);
    this.top = Math.max(this.top, t);
  }
  snapToInt() {
    this.left = Math.floor(this.left);
    this.right = Math.ceil(this.right);
    this.bottom = Math.floor(this.bottom);
    this.top = Math.ceil(this.top);
  }
  static intersect(A, e, n = new t()) {
    n.left = Math.max(A.left, e.left);
    n.right = Math.min(A.right, e.right);
    n.top = Math.min(A.top, e.top);
    n.bottom = Math.max(A.bottom, e.bottom);
    return n;
  }
  static union(A, e, n = new t()) {
    n.left = Math.min(A.left, e.left);
    n.right = Math.max(A.right, e.right);
    n.top = Math.max(A.top, e.top);
    n.bottom = Math.min(A.bottom, e.bottom);
    return n;
  }
  get width() {
    return Math.abs(this.left - this.right);
  }
  get height() {
    return Math.abs(this.top - this.bottom);
  }
}
module.exports = t;
