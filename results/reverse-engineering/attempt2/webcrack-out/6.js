module.exports = class {
  static degToRad(A) {
    return (A * Math.PI) / 180;
  }
  static radToDeg(A) {
    return (A * 180) / Math.PI;
  }
  static clamp(A, e, t) {
    return Math.min(Math.max(A, e), t);
  }
  static wrapClamp(A, e, t) {
    const n = t - e + 1;
    return A - Math.floor((A - e) / n) * n;
  }
  static tan(A) {
    switch ((A %= 360)) {
      case -270:
      case 90:
        return Infinity;
      case -90:
      case 270:
        return -Infinity;
      default:
        return (
          Math.round(Math.tan((Math.PI * A) / 180) * 10000000000) / 10000000000
        );
    }
  }
  static reducedSortOrdering(A) {
    const e = A.slice(0).sort((A, e) => A - e);
    return A.map((A) => e.indexOf(A));
  }
  static inclusiveRandIntWithout(A, e, t) {
    const n = e - A;
    const i = A + Math.floor(Math.random() * n);
    if (i >= t) {
      return i + 1;
    } else {
      return i;
    }
  }
  static scale(A, e, t, n, i) {
    return ((A - e) / (t - e)) * (i - n) + n;
  }
};
