module.exports = class {
  constructor(A) {
    this._ctx = A;
    this._cache = {};
  }
  beginMeasurementSession() {}
  endMeasurementSession() {}
  setFontAndSize(A, e) {
    this._ctx.font = `${e}px ${A}, sans-serif`;
    this._cache = {};
  }
  measureText(A) {
    const e = this._ctx.font + A;
    this._cache[e] ||= this._ctx.measureText(A).actualBoundingBoxRight;
    return this._cache[e];
  }
};
