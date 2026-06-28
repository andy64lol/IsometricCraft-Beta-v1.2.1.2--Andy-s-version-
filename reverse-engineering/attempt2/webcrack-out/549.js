class t {
  constructor(A, e = 0, t = A.byteLength) {
    let n = (
      arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {}
    )._uint8View;
    let i = n === undefined ? new Uint8Array(A) : n;
    this.arrayBuffer = A;
    this.start = e;
    this.end = t;
    this._uint8View = i;
    this._position = e;
  }
  extract(A) {
    return new t(this.arrayBuffer, this._position, this._position + A, this);
  }
  getLength() {
    return this.end - this.start;
  }
  getBytesAvailable() {
    return this.end - this._position;
  }
  get position() {
    return this._position - this.start;
  }
  set position(A) {
    this._position = A + this.start;
    return A;
  }
  readUint8() {
    const A = this._uint8View[this._position];
    this._position += 1;
    return A;
  }
  readUint8String(A) {
    const e = this._uint8View;
    let t = "";
    const n = this._position + A;
    for (let A = this._position; A < n; A++) {
      t += String.fromCharCode(e[A]);
    }
    this._position += A;
    return t;
  }
  readInt16() {
    const A = new Int16Array(this.arrayBuffer, this._position, 1)[0];
    this._position += 2;
    return A;
  }
  readUint16() {
    const A = new Uint16Array(this.arrayBuffer, this._position, 1)[0];
    this._position += 2;
    return A;
  }
  readInt32() {
    let A;
    A =
      this._position % 4 == 0
        ? new Int32Array(this.arrayBuffer, this._position, 1)[0]
        : new Int32Array(
            this.arrayBuffer.slice(this._position, this._position + 4),
          )[0];
    this._position += 4;
    return A;
  }
  readUint32() {
    const A = new Uint32Array(this.arrayBuffer, this._position, 1)[0];
    this._position += 4;
    return A;
  }
}
module.exports = t;
