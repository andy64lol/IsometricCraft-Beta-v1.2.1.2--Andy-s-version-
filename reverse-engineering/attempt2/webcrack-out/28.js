var e = require("./48.js");
module.exports = class {
  bufferToArray(A, e) {
    A = new DataView(A);
    const t = [];
    const n = typeof e == "function" ? e : (A) => A;
    for (let e = 0; e < A.byteLength; e++) {
      const i = A.getUint8(e);
      t.push(n(i));
    }
    return t;
  }
  arrayToBuffer(A, t) {
    t = typeof e == "function" ? t : (A) => A;
    const n = new ArrayBuffer(A.length);
    const i = new DataView(n);
    A.forEach((A, e) => {
      A = t(A);
      i.setUint8(e, A);
    });
    return i.buffer;
  }
  uint8ArrayToBuffer(A) {
    return A.buffer.slice(A.byteOffset, A.byteLength + A.byteOffset);
  }
  bufferToUint8Array(A) {
    return new Uint8Array(A);
  }
  bufferToString(A, e, t) {
    e ||= " ";
    return this.bufferToArray(A)
      .map(typeof t == "function" ? t : (A) => A.toString(16))
      .map((A) => (A.length < 2 ? `0${A}` : A))
      .join(e);
  }
};
