module.exports = class {
  constructor(A) {
    this.parent = A;
  }
  load(A, e, t) {
    return Promise.reject(
      new Error(`No asset of type ${A} for ID ${e} with format ${t}`),
    );
  }
};
