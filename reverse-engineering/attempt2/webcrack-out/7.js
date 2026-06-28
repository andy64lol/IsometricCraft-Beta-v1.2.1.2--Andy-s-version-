module.exports = class {
  static simple(A) {
    return JSON.parse(JSON.stringify(A));
  }
};
