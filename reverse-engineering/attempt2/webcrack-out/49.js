module.exports = {
  translateForCamera: (A, e, t, n) => {
    const i = A.getCamera(e);
    const r = i.pos;
    const o = i.scale;
    const s = (i.dir / 180) * Math.PI;
    const a = Math.sin(s);
    const B = Math.cos(s);
    const c = t - r[0];
    const g = n - r[1];
    return [o * (c * B - g * a), o * (c * a + g * B)];
  },
  translateScreenPos: (A, e, t, n) => {
    const i = A.getCamera(e);
    const r = i.pos;
    const o = 1 / i.scale;
    const s = (-i.dir / 180) * Math.PI;
    const a = Math.sin(s);
    const B = Math.cos(s);
    return [r[0] + o * (t * B - n * a), r[1] + o * (t * a + n * B)];
  },
};
