const t = 180 / Math.PI;
const n = {
  u: 0,
  v: 0,
};
const i = function (A) {
  return ((A + 270) % 360) - 180;
};
module.exports = {
  motionVector: function (A, e, t, i, r, o = n) {
    const s = e * e - A * t;
    if (s) {
      const n = -(r * e - i * t);
      const a = -(e * i - A * r);
      const B = 8 / s;
      o.u = n * B;
      o.v = a * B;
    } else {
      const n = (e + A) * (e + A) + (t + e) * (t + e);
      if (n) {
        const s = -(r + i) * (8 / n);
        o.u = (e + A) * s;
        o.v = (t + e) * s;
      } else {
        o.u = 0;
        o.v = 0;
      }
    }
    return o;
  },
  scratchDegrees: i,
  scratchAtan2: function (A, e) {
    return i(Math.atan2(A, e) * t);
  },
};
