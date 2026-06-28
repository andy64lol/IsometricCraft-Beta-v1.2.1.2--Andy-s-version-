/**
 * @file three-mikktspace.js
 * @tier rendering
 * @origin webpack module 60.js (webcrack-extracted)
 *
 * Three.js MikkTSpace tangent helper. Used by three-geometry-utils for PBR-correct normal-map tangent generation.
 */

import * as n from "./0.js";
export function computeMikkTSpaceTangents(A, e) {
  let t = !(arguments.length > 2) || arguments[2] === undefined || arguments[2];
  if (!e || !e.isReady) {
    throw new Error(
      "BufferGeometryUtils: Initialized MikkTSpace library required.",
    );
  }
  if (
    !A.hasAttribute("position") ||
    !A.hasAttribute("normal") ||
    !A.hasAttribute("uv")
  ) {
    throw new Error(
      'BufferGeometryUtils: Tangents require "position", "normal", and "uv" attributes.',
    );
  }
  function i(A) {
    if (A.normalized || A.isInterleavedBufferAttribute) {
      const e = new Float32Array(A.count * A.itemSize);
      for (let t = 0, n = 0; t < A.count; t++) {
        e[n++] = A.getX(t);
        e[n++] = A.getY(t);
        if (A.itemSize > 2) {
          e[n++] = A.getZ(t);
        }
      }
      return e;
    }
    if (A.array instanceof Float32Array) {
      return A.array;
    } else {
      return new Float32Array(A.array);
    }
  }
  const r = A.index ? A.toNonIndexed() : A;
  const o = e.generateTangents(
    i(r.attributes.position),
    i(r.attributes.normal),
    i(r.attributes.uv),
  );
  if (t) {
    for (let A = 3; A < o.length; A += 4) {
      o[A] *= -1;
    }
  }
  r.setAttribute("tangent", new n.BufferAttribute(o, 4));
  if (A !== r) {
    A.copy(r);
  }
  return A;
}
export function mergeGeometries(A, e = false) {
  const t = A[0].index !== null;
  const i = new Set(Object.keys(A[0].attributes));
  const r = new Set(Object.keys(A[0].morphAttributes));
  const s = {};
  const a = {};
  const B = A[0].morphTargetsRelative;
  const c = new n.BufferGeometry();
  let g = 0;
  for (let n = 0; n < A.length; ++n) {
    const o = A[n];
    let E = 0;
    if (t !== (o.index !== null)) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
          n +
          ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
      );
      return null;
    }
    for (const A in o.attributes) {
      if (!i.has(A)) {
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            n +
            '. All geometries must have compatible attributes; make sure "' +
            A +
            '" attribute exists among all geometries, or in none of them.',
        );
        return null;
      }
      if (s[A] === undefined) {
        s[A] = [];
      }
      s[A].push(o.attributes[A]);
      E++;
    }
    if (E !== i.size) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
          n +
          ". Make sure all geometries have the same number of attributes.",
      );
      return null;
    }
    if (B !== o.morphTargetsRelative) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
          n +
          ". .morphTargetsRelative must be consistent throughout all geometries.",
      );
      return null;
    }
    for (const A in o.morphAttributes) {
      if (!r.has(A)) {
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            n +
            ".  .morphAttributes must be consistent throughout all geometries.",
        );
        return null;
      }
      if (a[A] === undefined) {
        a[A] = [];
      }
      a[A].push(o.morphAttributes[A]);
    }
    if (e) {
      let A;
      if (t) {
        A = o.index.count;
      } else {
        if (o.attributes.position === undefined) {
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              n +
              ". The geometry must have either an index or a position attribute",
          );
          return null;
        }
        A = o.attributes.position.count;
      }
      c.addGroup(g, A, n);
      g += A;
    }
  }
  if (t) {
    let e = 0;
    const t = [];
    for (let n = 0; n < A.length; ++n) {
      const i = A[n].index;
      for (let A = 0; A < i.count; ++A) {
        t.push(i.getX(A) + e);
      }
      e += A[n].attributes.position.count;
    }
    c.setIndex(t);
  }
  for (const A in s) {
    const e = mergeAttributes(s[A]);
    if (!e) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
          A +
          " attribute.",
      );
      return null;
    }
    c.setAttribute(A, e);
  }
  for (const A in a) {
    const e = a[A][0].length;
    if (e === 0) {
      break;
    }
    c.morphAttributes = c.morphAttributes || {};
    c.morphAttributes[A] = [];
    for (let t = 0; t < e; ++t) {
      const e = [];
      for (let n = 0; n < a[A].length; ++n) {
        e.push(a[A][n][t]);
      }
      const n = mergeAttributes(e);
      if (!n) {
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
            A +
            " morphAttribute.",
        );
        return null;
      }
      c.morphAttributes[A].push(n);
    }
  }
  return c;
}
export function mergeAttributes(A) {
  let e;
  let t;
  let i;
  let r = -1;
  let o = 0;
  for (let n = 0; n < A.length; ++n) {
    const s = A[n];
    if (s.isInterleavedBufferAttribute) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported.",
      );
      return null;
    }
    if (e === undefined) {
      e = s.array.constructor;
    }
    if (e !== s.array.constructor) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
      );
      return null;
    }
    if (t === undefined) {
      t = s.itemSize;
    }
    if (t !== s.itemSize) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
      );
      return null;
    }
    if (i === undefined) {
      i = s.normalized;
    }
    if (i !== s.normalized) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
      );
      return null;
    }
    if (r === -1) {
      r = s.gpuType;
    }
    if (r !== s.gpuType) {
      console.error(
        "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
      );
      return null;
    }
    o += s.array.length;
  }
  const s = new e(o);
  let a = 0;
  for (let e = 0; e < A.length; ++e) {
    s.set(A[e].array, a);
    a += A[e].array.length;
  }
  const B = new n.BufferAttribute(s, t, i);
  if (r !== undefined) {
    B.gpuType = r;
  }
  return B;
}
export function deepCloneAttribute(A) {
  if (
    A.isInstancedInterleavedBufferAttribute ||
    A.isInterleavedBufferAttribute
  ) {
    return deinterleaveAttribute(A);
  } else if (A.isInstancedBufferAttribute) {
    return new n.InstancedBufferAttribute().copy(A);
  } else {
    return new n.BufferAttribute().copy(A);
  }
}
export function interleaveAttributes(A) {
  let e;
  let t = 0;
  let i = 0;
  for (let n = 0, r = A.length; n < r; ++n) {
    const r = A[n];
    if (e === undefined) {
      e = r.array.constructor;
    }
    if (e !== r.array.constructor) {
      console.error(
        "AttributeBuffers of different types cannot be interleaved",
      );
      return null;
    }
    t += r.array.length;
    i += r.itemSize;
  }
  const r = new n.InterleavedBuffer(new e(t), i);
  let o = 0;
  const s = [];
  const a = ["getX", "getY", "getZ", "getW"];
  const B = ["setX", "setY", "setZ", "setW"];
  for (let e = 0, t = A.length; e < t; e++) {
    const t = A[e];
    const i = t.itemSize;
    const c = t.count;
    const g = new n.InterleavedBufferAttribute(r, i, o, t.normalized);
    s.push(g);
    o += i;
    for (let A = 0; A < c; A++) {
      for (let e = 0; e < i; e++) {
        g[B[e]](A, t[a[e]](A));
      }
    }
  }
  return s;
}
export function deinterleaveAttribute(A) {
  const e = A.data.array.constructor;
  const t = A.count;
  const i = A.itemSize;
  const r = A.normalized;
  const o = new e(t * i);
  let s;
  s = A.isInstancedInterleavedBufferAttribute
    ? new n.InstancedBufferAttribute(o, i, r, A.meshPerAttribute)
    : new n.BufferAttribute(o, i, r);
  for (let e = 0; e < t; e++) {
    s.setX(e, A.getX(e));
    if (i >= 2) {
      s.setY(e, A.getY(e));
    }
    if (i >= 3) {
      s.setZ(e, A.getZ(e));
    }
    if (i >= 4) {
      s.setW(e, A.getW(e));
    }
  }
  return s;
}
export function deinterleaveGeometry(A) {
  const e = A.attributes;
  const t = A.morphTargets;
  const n = new Map();
  for (const A in e) {
    const t = e[A];
    if (t.isInterleavedBufferAttribute) {
      if (!n.has(t)) {
        n.set(t, deinterleaveAttribute(t));
      }
      e[A] = n.get(t);
    }
  }
  for (const A in t) {
    const e = t[A];
    if (e.isInterleavedBufferAttribute) {
      if (!n.has(e)) {
        n.set(e, deinterleaveAttribute(e));
      }
      t[A] = n.get(e);
    }
  }
}
export function estimateBytesUsed(A) {
  let e = 0;
  for (const t in A.attributes) {
    const n = A.getAttribute(t);
    e += n.count * n.itemSize * n.array.BYTES_PER_ELEMENT;
  }
  const t = A.getIndex();
  e += t ? t.count * t.itemSize * t.array.BYTES_PER_ELEMENT : 0;
  return e;
}
export function mergeVertices(A, e = 0.0001) {
  e = Math.max(e, Number.EPSILON);
  const t = {};
  const i = A.getIndex();
  const r = A.getAttribute("position");
  const o = i ? i.count : r.count;
  let s = 0;
  const a = Object.keys(A.attributes);
  const B = {};
  const c = {};
  const g = [];
  const E = ["getX", "getY", "getZ", "getW"];
  const Q = ["setX", "setY", "setZ", "setW"];
  for (let e = 0, t = a.length; e < t; e++) {
    const t = a[e];
    const i = A.attributes[t];
    B[t] = new n.BufferAttribute(
      new i.array.constructor(i.count * i.itemSize),
      i.itemSize,
      i.normalized,
    );
    const r = A.morphAttributes[t];
    if (r) {
      c[t] = new n.BufferAttribute(
        new r.array.constructor(r.count * r.itemSize),
        r.itemSize,
        r.normalized,
      );
    }
  }
  const u = Math.log10(1 / e);
  const l = Math.pow(10, u);
  for (let e = 0; e < o; e++) {
    const n = i ? i.getX(e) : e;
    let r = "";
    for (let e = 0, t = a.length; e < t; e++) {
      const t = a[e];
      const i = A.getAttribute(t);
      const o = i.itemSize;
      for (let A = 0; A < o; A++) {
        r += `${~~(i[E[A]](n) * l)},`;
      }
    }
    if (r in t) {
      g.push(t[r]);
    } else {
      for (let e = 0, t = a.length; e < t; e++) {
        const t = a[e];
        const i = A.getAttribute(t);
        const r = A.morphAttributes[t];
        const o = i.itemSize;
        const g = B[t];
        const u = c[t];
        for (let A = 0; A < o; A++) {
          const e = E[A];
          const t = Q[A];
          g[t](s, i[e](n));
          if (r) {
            for (let A = 0, i = r.length; A < i; A++) {
              u[A][t](s, r[A][e](n));
            }
          }
        }
      }
      t[r] = s;
      g.push(s);
      s++;
    }
  }
  const h = A.clone();
  for (const e in A.attributes) {
    const A = B[e];
    h.setAttribute(
      e,
      new n.BufferAttribute(
        A.array.slice(0, s * A.itemSize),
        A.itemSize,
        A.normalized,
      ),
    );
    if (e in c) {
      for (let A = 0; A < c[e].length; A++) {
        const t = c[e][A];
        h.morphAttributes[e][A] = new n.BufferAttribute(
          t.array.slice(0, s * t.itemSize),
          t.itemSize,
          t.normalized,
        );
      }
    }
  }
  h.setIndex(g);
  return h;
}
export function toTrianglesDrawMode(A, e) {
  if (e === n.TrianglesDrawMode) {
    console.warn(
      "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.",
    );
    return A;
  }
  if (e === n.TriangleFanDrawMode || e === n.TriangleStripDrawMode) {
    let t = A.getIndex();
    if (t === null) {
      const e = [];
      const n = A.getAttribute("position");
      if (n === undefined) {
        console.error(
          "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.",
        );
        return A;
      }
      for (let A = 0; A < n.count; A++) {
        e.push(A);
      }
      A.setIndex(e);
      t = A.getIndex();
    }
    const i = t.count - 2;
    const r = [];
    if (e === n.TriangleFanDrawMode) {
      for (let A = 1; A <= i; A++) {
        r.push(t.getX(0));
        r.push(t.getX(A));
        r.push(t.getX(A + 1));
      }
    } else {
      for (let A = 0; A < i; A++) {
        if (A % 2 == 0) {
          r.push(t.getX(A));
          r.push(t.getX(A + 1));
          r.push(t.getX(A + 2));
        } else {
          r.push(t.getX(A + 2));
          r.push(t.getX(A + 1));
          r.push(t.getX(A));
        }
      }
    }
    if (r.length / 3 !== i) {
      console.error(
        "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.",
      );
    }
    const o = A.clone();
    o.setIndex(r);
    o.clearGroups();
    return o;
  }
  console.error(
    "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",
    e,
  );
  return A;
}
export function computeMorphedAttributes(A) {
  const e = new n.Vector3();
  const t = new n.Vector3();
  const i = new n.Vector3();
  const r = new n.Vector3();
  const o = new n.Vector3();
  const s = new n.Vector3();
  const a = new n.Vector3();
  const B = new n.Vector3();
  const c = new n.Vector3();
  function g(A, n, g, E, Q, u, l, h) {
    e.fromBufferAttribute(n, Q);
    t.fromBufferAttribute(n, u);
    i.fromBufferAttribute(n, l);
    const w = A.morphTargetInfluences;
    if (g && w) {
      a.set(0, 0, 0);
      B.set(0, 0, 0);
      c.set(0, 0, 0);
      for (let A = 0, n = g.length; A < n; A++) {
        const n = w[A];
        const h = g[A];
        if (n !== 0) {
          r.fromBufferAttribute(h, Q);
          o.fromBufferAttribute(h, u);
          s.fromBufferAttribute(h, l);
          if (E) {
            a.addScaledVector(r, n);
            B.addScaledVector(o, n);
            c.addScaledVector(s, n);
          } else {
            a.addScaledVector(r.sub(e), n);
            B.addScaledVector(o.sub(t), n);
            c.addScaledVector(s.sub(i), n);
          }
        }
      }
      e.add(a);
      t.add(B);
      i.add(c);
    }
    if (A.isSkinnedMesh) {
      A.applyBoneTransform(Q, e);
      A.applyBoneTransform(u, t);
      A.applyBoneTransform(l, i);
    }
    h[Q * 3 + 0] = e.x;
    h[Q * 3 + 1] = e.y;
    h[Q * 3 + 2] = e.z;
    h[u * 3 + 0] = t.x;
    h[u * 3 + 1] = t.y;
    h[u * 3 + 2] = t.z;
    h[l * 3 + 0] = i.x;
    h[l * 3 + 1] = i.y;
    h[l * 3 + 2] = i.z;
  }
  const E = A.geometry;
  const Q = A.material;
  let u;
  let l;
  let h;
  const w = E.index;
  const C = E.attributes.position;
  const I = E.morphAttributes.position;
  const M = E.morphTargetsRelative;
  const d = E.attributes.normal;
  const p = E.morphAttributes.position;
  const m = E.groups;
  const f = E.drawRange;
  let F;
  let D;
  let Y;
  let N;
  let y;
  let U;
  let T;
  const x = new Float32Array(C.count * C.itemSize);
  const R = new Float32Array(d.count * d.itemSize);
  if (w !== null) {
    if (Array.isArray(Q)) {
      F = 0;
      Y = m.length;
      for (; F < Y; F++) {
        y = m[F];
        U = Math.max(y.start, f.start);
        T = Math.min(y.start + y.count, f.start + f.count);
        D = U;
        N = T;
        for (; D < N; D += 3) {
          u = w.getX(D);
          l = w.getX(D + 1);
          h = w.getX(D + 2);
          g(A, C, I, M, u, l, h, x);
          g(A, d, p, M, u, l, h, R);
        }
      }
    } else {
      U = Math.max(0, f.start);
      T = Math.min(w.count, f.start + f.count);
      F = U;
      Y = T;
      for (; F < Y; F += 3) {
        u = w.getX(F);
        l = w.getX(F + 1);
        h = w.getX(F + 2);
        g(A, C, I, M, u, l, h, x);
        g(A, d, p, M, u, l, h, R);
      }
    }
  } else if (Array.isArray(Q)) {
    F = 0;
    Y = m.length;
    for (; F < Y; F++) {
      y = m[F];
      U = Math.max(y.start, f.start);
      T = Math.min(y.start + y.count, f.start + f.count);
      D = U;
      N = T;
      for (; D < N; D += 3) {
        u = D;
        l = D + 1;
        h = D + 2;
        g(A, C, I, M, u, l, h, x);
        g(A, d, p, M, u, l, h, R);
      }
    }
  } else {
    U = Math.max(0, f.start);
    T = Math.min(C.count, f.start + f.count);
    F = U;
    Y = T;
    for (; F < Y; F += 3) {
      u = F;
      l = F + 1;
      h = F + 2;
      g(A, C, I, M, u, l, h, x);
      g(A, d, p, M, u, l, h, R);
    }
  }
  return {
    positionAttribute: C,
    normalAttribute: d,
    morphedPositionAttribute: new n.Float32BufferAttribute(x, 3),
    morphedNormalAttribute: new n.Float32BufferAttribute(R, 3),
  };
}
export function mergeGroups(A) {
  if (A.groups.length === 0) {
    console.warn(
      "THREE.BufferGeometryUtils.mergeGroups(): No groups are defined. Nothing to merge.",
    );
    return A;
  }
  let e = A.groups;
  e = e.sort((A, e) =>
    A.materialIndex !== e.materialIndex
      ? A.materialIndex - e.materialIndex
      : A.start - e.start,
  );
  if (A.getIndex() === null) {
    const e = A.getAttribute("position");
    const t = [];
    for (let A = 0; A < e.count; A += 3) {
      t.push(A, A + 1, A + 2);
    }
    A.setIndex(t);
  }
  const t = A.getIndex();
  const n = [];
  for (let A = 0; A < e.length; A++) {
    const i = e[A];
    const r = i.start;
    const o = r + i.count;
    for (let A = r; A < o; A++) {
      n.push(t.getX(A));
    }
  }
  A.dispose();
  A.setIndex(n);
  let i = 0;
  for (let A = 0; A < e.length; A++) {
    const t = e[A];
    t.start = i;
    i += t.count;
  }
  let r = e[0];
  A.groups = [r];
  for (let t = 1; t < e.length; t++) {
    const n = e[t];
    if (r.materialIndex === n.materialIndex) {
      r.count += n.count;
    } else {
      r = n;
      A.groups.push(r);
    }
  }
  return A;
}
export function toCreasedNormals(A, e = Math.PI / 3) {
  const t = Math.cos(e);
  const i = 100.00000001000001;
  const r = [new n.Vector3(), new n.Vector3(), new n.Vector3()];
  const o = new n.Vector3();
  const s = new n.Vector3();
  const a = new n.Vector3();
  const B = new n.Vector3();
  function c(A) {
    const e = ~~(A.x * i);
    const t = ~~(A.y * i);
    const n = ~~(A.z * i);
    return `${e},${t},${n}`;
  }
  const g = A.toNonIndexed();
  const E = g.attributes.position;
  const Q = {};
  for (let A = 0, e = E.count / 3; A < e; A++) {
    const e = A * 3;
    const t = r[0].fromBufferAttribute(E, e + 0);
    const i = r[1].fromBufferAttribute(E, e + 1);
    const a = r[2].fromBufferAttribute(E, e + 2);
    o.subVectors(a, i);
    s.subVectors(t, i);
    const B = new n.Vector3().crossVectors(o, s).normalize();
    for (let A = 0; A < 3; A++) {
      const e = c(r[A]);
      if (!(e in Q)) {
        Q[e] = [];
      }
      Q[e].push(B);
    }
  }
  const u = new Float32Array(E.count * 3);
  const l = new n.BufferAttribute(u, 3, false);
  for (let A = 0, e = E.count / 3; A < e; A++) {
    const e = A * 3;
    const n = r[0].fromBufferAttribute(E, e + 0);
    const i = r[1].fromBufferAttribute(E, e + 1);
    const g = r[2].fromBufferAttribute(E, e + 2);
    o.subVectors(g, i);
    s.subVectors(n, i);
    a.crossVectors(o, s).normalize();
    for (let A = 0; A < 3; A++) {
      const n = Q[c(r[A])];
      B.set(0, 0, 0);
      for (let A = 0, e = n.length; A < e; A++) {
        const e = n[A];
        if (a.dot(e) > t) {
          B.add(e);
        }
      }
      B.normalize();
      l.setXYZ(e + A, B.x, B.y, B.z);
    }
  }
  g.setAttribute("normal", l);
  return g;
}
export function mergeBufferGeometries(A, e = false) {
  console.warn(
    "THREE.BufferGeometryUtils: mergeBufferGeometries() has been renamed to mergeGeometries().",
  );
  return mergeGeometries(A, e);
}
export function mergeBufferAttributes(A) {
  console.warn(
    "THREE.BufferGeometryUtils: mergeBufferAttributes() has been renamed to mergeAttributes().",
  );
  return mergeAttributes(A);
}
