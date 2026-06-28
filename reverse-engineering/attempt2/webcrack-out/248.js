module.exports = class {
  constructor(A) {
    if (A.trim().length === 0) {
      throw new Error("prefix cannot be empty");
    }
    this.prefix = A;
    this.count = 0;
  }
  next() {
    return `${this.prefix}${this.count++}`;
  }
};
