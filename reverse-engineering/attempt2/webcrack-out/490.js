const n = require("./19.js");
const i = require("./128.js");
const r = require("./58.js");
const o = require("./46.js");
const s = require("./129.js");
const a = require("./130.js");
const B = n.v3.create();
const c = (A, e) => {
  const t = B;
  const n = e[0];
  const i = e[1];
  const r = A._inverseMatrix;
  const o = n * r[3] + i * r[7] + r[15];
  t[0] = 0.5 - (n * r[0] + i * r[4] + r[12]) / o;
  t[1] = (n * r[1] + i * r[5] + r[13]) / o + 0.5;
  if (Math.abs(t[0]) < 0.000001) {
    t[0] = 0;
  }
  if (Math.abs(t[1]) < 0.000001) {
    t[1] = 0;
  }
  if (
    A.enabledEffects !== 0 &&
    t[0] >= 0 &&
    t[0] < 1 &&
    t[1] >= 0 &&
    t[1] < 1
  ) {
    s.transformPoint(A, t, t);
  }
  return t;
};
class g {
  constructor(A, e) {
    this._id = A;
    this._renderer = e;
    this._uniforms = {
      u_modelMatrix: n.m4.identity(),
      u_silhouetteColor: g.color4fFromID(this._id),
    };
    const t = o.EFFECTS.length;
    for (let A = 0; A < t; ++A) {
      const e = o.EFFECTS[A];
      const t = o.EFFECT_INFO[e];
      const n = t.converter;
      this._uniforms[t.uniformName] = n(0);
    }
    this._position = n.v3.create(0, 0);
    this._scale = n.v3.create(100, 100);
    this._transform = [];
    this._direction = 90;
    this._transformDirty = true;
    this._rotationMatrix = n.m4.identity();
    this._rotationTransformDirty = true;
    this._rotationAdjusted = n.v3.create();
    this._rotationCenterDirty = true;
    this._skinScale = n.v3.create(0, 0, 0);
    this._skinScaleDirty = true;
    this._inverseMatrix = n.m4.identity();
    this._inverseTransformDirty = true;
    this._visible = true;
    this.enabledEffects = 0;
    this._convexHullPoints = null;
    this._convexHullDirty = true;
    this._transformedHullPoints = null;
    this._transformedHullDirty = true;
    this._skinWasAltered = this._skinWasAltered.bind(this);
    this.isTouching = this._isTouchingNever;
    this._highQuality = false;
    this.interactive = true;
  }
  setHighQuality(A) {
    this._highQuality = A;
  }
  dispose() {
    this.skin = null;
  }
  setTransformDirty() {
    this._transformDirty = true;
    this._inverseTransformDirty = true;
    this._transformedHullDirty = true;
  }
  get id() {
    return this._id;
  }
  get skin() {
    return this._skin;
  }
  set skin(A) {
    if (this._skin !== A) {
      this._skin = A;
      this._skinWasAltered();
    }
  }
  get scale() {
    return [this._scale[0], this._scale[1]];
  }
  get transform() {
    return this._transform;
  }
  getUniforms() {
    if (this._transformDirty) {
      this._calculateTransform();
    }
    return this._uniforms;
  }
  getVisible() {
    return this._visible;
  }
  updatePosition(A) {
    if (this._position[0] !== A[0] || this._position[1] !== A[1]) {
      if (this._highQuality) {
        this._position[0] = A[0];
        this._position[1] = A[1];
      } else {
        this._position[0] = Math.round(A[0]);
        this._position[1] = Math.round(A[1]);
      }
      this._renderer.dirty = true;
      this.setTransformDirty();
    }
  }
  updateDirection(A) {
    if (this._direction !== A) {
      this._direction = A;
      this._renderer.dirty = true;
      this._rotationTransformDirty = true;
      this.setTransformDirty();
    }
  }
  updateScale(A) {
    if (this._scale[0] !== A[0] || this._scale[1] !== A[1]) {
      this._scale[0] = A[0];
      this._scale[1] = A[1];
      this._renderer.dirty = true;
      this._rotationCenterDirty = true;
      this._skinScaleDirty = true;
      this.setTransformDirty();
    }
  }
  updateTransform(A) {
    this._transform = A;
    this._renderer.dirty = true;
    this._rotationCenterDirty = true;
    this._skinScaleDirty = true;
    this.setTransformDirty();
  }
  updateVisible(A) {
    if (this._visible !== A) {
      this._visible = A;
      this._renderer.dirty = true;
      this.setConvexHullDirty();
    }
  }
  updateEffect(A, e) {
    this._renderer.dirty = true;
    const t = o.EFFECT_INFO[A];
    if (e) {
      this.enabledEffects |= t.mask;
    } else {
      this.enabledEffects &= ~t.mask;
    }
    const n = t.converter;
    this._uniforms[t.uniformName] = n(e);
    if (t.shapeChanges) {
      this.setConvexHullDirty();
    }
  }
  updateProperties(A) {
    if ("position" in A) {
      this.updatePosition(A.position);
    }
    if ("direction" in A) {
      this.updateDirection(A.direction);
    }
    if ("scale" in A) {
      this.updateScale(A.scale);
    }
    if ("visible" in A) {
      this.updateVisible(A.visible);
    }
    const e = o.EFFECTS.length;
    for (let t = 0; t < e; ++t) {
      const e = o.EFFECTS[t];
      if (e in A) {
        this.updateEffect(e, A[e]);
      }
    }
  }
  transformBeforeCheckViewport() {
    return this._rotationCenterDirty || this._skinScaleDirty;
  }
  inViewport(A, e) {
    const t = ~~(this._position[0] + 0.5 - this._rotationAdjusted[0]);
    const n = ~~(this._position[1] + 0.5 - this._rotationAdjusted[1]);
    const i = ~~(this._skinScale[0] / 2 + 0.5);
    const r = ~~(this._skinScale[1] / 2 + 0.5);
    const o = Math.max(i, r);
    return (
      !(t + i + o < -A) &&
      !(n - r - o > e) &&
      !(t - i - o > A) &&
      !(n + r + o < -e)
    );
  }
  _calculateTransform() {
    if (this._rotationTransformDirty) {
      const A = ((270 - this._direction) * Math.PI) / 180;
      const e = Math.cos(A);
      const t = Math.sin(A);
      this._rotationMatrix[0] = e;
      this._rotationMatrix[1] = t;
      this._rotationMatrix[4] = -t;
      this._rotationMatrix[5] = e;
      this._rotationTransformDirty = false;
    }
    if (this._rotationCenterDirty && this.skin !== null) {
      const A = this.skin.rotationCenter;
      const e = this.skin.size;
      const t = A[0];
      const n = A[1];
      const i = e[0];
      const r = e[1];
      const o = this._scale[0];
      const s = this._scale[1];
      const a = this._rotationAdjusted;
      a[0] = ((t - i / 2) * o) / 100;
      a[1] = (((n - r / 2) * s) / 100) * -1;
      this._rotationCenterDirty = false;
    }
    if (this._skinScaleDirty && this.skin !== null) {
      const A = this.skin.size;
      const e = this._skinScale;
      e[0] = (A[0] * this._scale[0]) / 100;
      e[1] = (A[1] * this._scale[1]) / 100;
      this._skinScaleDirty = false;
    }
    const A = this._uniforms.u_modelMatrix;
    const e = this._skinScale[0];
    const t = this._skinScale[1];
    const n = this._rotationMatrix[0];
    const i = this._rotationMatrix[1];
    const r = this._rotationMatrix[4];
    const o = this._rotationMatrix[5];
    const s = this._rotationAdjusted[0];
    const a = this._rotationAdjusted[1];
    const B = this._position[0];
    const c = this._position[1];
    A[0] = e * n;
    A[1] = e * i;
    A[4] = t * r;
    A[5] = t * o;
    A[12] = n * s + r * a + B;
    A[13] = i * s + o * a + c;
    this._transformDirty = false;
  }
  needsConvexHullPoints() {
    return (
      !this._convexHullPoints ||
      this._convexHullDirty ||
      this._convexHullPoints.length === 0
    );
  }
  setConvexHullDirty() {
    this._convexHullDirty = true;
  }
  setConvexHullPoints(A) {
    this._convexHullPoints = A;
    this._convexHullDirty = false;
    this._transformedHullPoints = [];
    for (let e = 0; e < A.length; e++) {
      this._transformedHullPoints.push(n.v3.create());
    }
    this._transformedHullDirty = true;
  }
  _isTouchingNever(A) {
    return false;
  }
  _isTouchingNearest(A) {
    return this.skin.isTouchingNearest(c(this, A));
  }
  _isTouchingLinear(A) {
    return this.skin.isTouchingLinear(c(this, A));
  }
  getBounds(A) {
    if (this.needsConvexHullPoints()) {
      throw new Error(
        "Needs updated convex hull points before bounds calculation.",
      );
    }
    if (this._transformDirty) {
      this._calculateTransform();
    }
    const e = this._getTransformedHullPoints();
    (A = A || new i()).initFromPointsAABB(e);
    return A;
  }
  getBoundsForBubble(A) {
    if (this.needsConvexHullPoints()) {
      throw new Error(
        "Needs updated convex hull points before bubble bounds calculation.",
      );
    }
    if (this._transformDirty) {
      this._calculateTransform();
    }
    const e = this._getTransformedHullPoints();
    const t = Math.max.apply(
      null,
      e.map((A) => A[1]),
    );
    const n = e.filter((A) => A[1] > t - 8);
    (A = A || new i()).initFromPointsAABB(n);
    return A;
  }
  getAABB(A) {
    if (this._transformDirty) {
      this._calculateTransform();
    }
    const e = this._uniforms.u_modelMatrix;
    (A = A || new i()).initFromModelMatrix(e);
    return A;
  }
  getFastBounds(A) {
    if (this.needsConvexHullPoints()) {
      return this.getAABB(A);
    } else {
      return this.getBounds(A);
    }
  }
  _getTransformedHullPoints() {
    if (!this._transformedHullDirty) {
      return this._transformedHullPoints;
    }
    const A = n.m4.ortho(-1, 1, -1, 1, -1, 1);
    const e = this.skin.size;
    const t = 1 / e[0] / 2;
    const i = 1 / e[1] / 2;
    const r = n.m4.multiply(this._uniforms.u_modelMatrix, A);
    for (let A = 0; A < this._convexHullPoints.length; A++) {
      const o = this._convexHullPoints[A];
      const s = this._transformedHullPoints[A];
      s[0] = 0.5 + -o[0] / e[0] - t;
      s[1] = o[1] / e[1] - 0.5 + i;
      n.m4.transformPoint(r, s, s);
    }
    this._transformedHullDirty = false;
    return this._transformedHullPoints;
  }
  updateMatrix() {
    if (this._transformDirty) {
      this._calculateTransform();
    }
    if (this._inverseTransformDirty) {
      const A = this._inverseMatrix;
      n.m4.copy(this._uniforms.u_modelMatrix, A);
      A[10] = 1;
      n.m4.inverse(A, A);
      this._inverseTransformDirty = false;
    }
  }
  updateCPURenderAttributes() {
    this.updateMatrix();
    if (this.skin) {
      this.skin.updateSilhouette(this._scale);
      if (this.skin.useNearest(this._scale, this)) {
        this.isTouching = this._isTouchingNearest;
      } else {
        this.isTouching = this._isTouchingLinear;
      }
    } else {
      a.warn(`Could not find skin for drawable with id: ${this._id}`);
      this.isTouching = this._isTouchingNever;
    }
  }
  _skinWasAltered() {
    this._renderer.dirty = true;
    this._rotationCenterDirty = true;
    this._skinScaleDirty = true;
    this.setConvexHullDirty();
    this.setTransformDirty();
  }
  static color4fFromID(A) {
    return [
      (((A -= r.ID_NONE) >> 0) & 255) / 255,
      ((A >> 8) & 255) / 255,
      ((A >> 16) & 255) / 255,
      1,
    ];
  }
  static color3bToID(A, e, t) {
    let n;
    n = (A & 255) << 0;
    n |= (e & 255) << 8;
    n |= (t & 255) << 16;
    return n + r.ID_NONE;
  }
  static sampleColor4b(A, e, t, n) {
    const i = c(e, A);
    if (i[0] < 0 || i[1] < 0 || i[0] > 1 || i[1] > 1) {
      t[0] = 0;
      t[1] = 0;
      t[2] = 0;
      t[3] = 0;
      return t;
    }
    const r = e.skin._silhouette.colorAtNearest(i, t);
    if (e.enabledEffects === 0) {
      return r;
    } else {
      return s.transformColor(e, r, n);
    }
  }
}
module.exports = g;
