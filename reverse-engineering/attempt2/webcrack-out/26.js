const n = require("./175.js");
const i = require("./176.js");
class r {
  static base64ToUint8Array(A) {
    const e = n(A);
    const t = e.length;
    const i = new Uint8Array(t);
    for (let A = 0; A < t; A++) {
      i[A] = e.charCodeAt(A);
    }
    return i;
  }
  static uint8ArrayToBase64(A) {
    let e = "";
    const t = A.byteLength;
    for (let n = 0; n < t; n++) {
      e += String.fromCharCode(A[n]);
    }
    return i(e);
  }
  static arrayBufferToBase64(A) {
    return r.uint8ArrayToBase64(new Uint8Array(A));
  }
}
module.exports = r;
