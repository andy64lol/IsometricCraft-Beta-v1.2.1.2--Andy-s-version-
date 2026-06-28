import * as n from "./0.js";
const i = new n.Vector3();
const r = new n.Line3();
const o = new n.Plane();
const s = new n.Vector3();
const a = new n.Triangle();
class B {
  constructor() {
    this.tolerance = -1;
    this.faces = [];
    this.newFaces = [];
    this.assigned = new Q();
    this.unassigned = new Q();
    this.vertices = [];
  }
  setFromPoints(A) {
    if (A.length >= 4) {
      this.makeEmpty();
      for (let e = 0, t = A.length; e < t; e++) {
        this.vertices.push(new E(A[e]));
      }
      this.compute();
    }
    return this;
  }
  setFromObject(A) {
    const e = [];
    A.updateMatrixWorld(true);
    A.traverse(function (A) {
      const t = A.geometry;
      if (t !== undefined) {
        const i = t.attributes.position;
        if (i !== undefined) {
          for (let t = 0, r = i.count; t < r; t++) {
            const r = new n.Vector3();
            r.fromBufferAttribute(i, t).applyMatrix4(A.matrixWorld);
            e.push(r);
          }
        }
      }
    });
    return this.setFromPoints(e);
  }
  containsPoint(A) {
    const e = this.faces;
    for (let t = 0, n = e.length; t < n; t++) {
      if (e[t].distanceToPoint(A) > this.tolerance) {
        return false;
      }
    }
    return true;
  }
  intersectRay(A, e) {
    const t = this.faces;
    let n = -Infinity;
    let i = Infinity;
    for (let e = 0, r = t.length; e < r; e++) {
      const r = t[e];
      const o = r.distanceToPoint(A.origin);
      const s = r.normal.dot(A.direction);
      if (o > 0 && s >= 0) {
        return null;
      }
      const a = s !== 0 ? -o / s : 0;
      if (
        !(a <= 0) &&
        (s > 0 ? (i = Math.min(a, i)) : (n = Math.max(a, n)), n > i)
      ) {
        return null;
      }
    }
    if (n !== -Infinity) {
      A.at(n, e);
    } else {
      A.at(i, e);
    }
    return e;
  }
  intersectsRay(A) {
    return this.intersectRay(A, i) !== null;
  }
  makeEmpty() {
    this.faces = [];
    this.vertices = [];
    return this;
  }
  addVertexToFace(A, e) {
    A.face = e;
    if (e.outside === null) {
      this.assigned.append(A);
    } else {
      this.assigned.insertBefore(e.outside, A);
    }
    e.outside = A;
    return this;
  }
  removeVertexFromFace(A, e) {
    if (A === e.outside) {
      if (A.next !== null && A.next.face === e) {
        e.outside = A.next;
      } else {
        e.outside = null;
      }
    }
    this.assigned.remove(A);
    return this;
  }
  removeAllVerticesFromFace(A) {
    if (A.outside !== null) {
      const e = A.outside;
      let t = A.outside;
      while (t.next !== null && t.next.face === A) {
        t = t.next;
      }
      this.assigned.removeSubList(e, t);
      e.prev = t.next = null;
      A.outside = null;
      return e;
    }
  }
  deleteFaceVertices(A, e) {
    const t = this.removeAllVerticesFromFace(A);
    if (t !== undefined) {
      if (e === undefined) {
        this.unassigned.appendChain(t);
      } else {
        let A = t;
        do {
          const t = A.next;
          if (e.distanceToPoint(A.point) > this.tolerance) {
            this.addVertexToFace(A, e);
          } else {
            this.unassigned.append(A);
          }
          A = t;
        } while (A !== null);
      }
    }
    return this;
  }
  resolveUnassignedPoints(A) {
    if (this.unassigned.isEmpty() === false) {
      let e = this.unassigned.first();
      do {
        const t = e.next;
        let n = this.tolerance;
        let i = null;
        for (let t = 0; t < A.length; t++) {
          const r = A[t];
          if (r.mark === 0) {
            const A = r.distanceToPoint(e.point);
            if (A > n) {
              n = A;
              i = r;
            }
            if (n > this.tolerance * 1000) {
              break;
            }
          }
        }
        if (i !== null) {
          this.addVertexToFace(e, i);
        }
        e = t;
      } while (e !== null);
    }
    return this;
  }
  computeExtremes() {
    const A = new n.Vector3();
    const e = new n.Vector3();
    const t = [];
    const i = [];
    for (let A = 0; A < 3; A++) {
      t[A] = i[A] = this.vertices[0];
    }
    A.copy(this.vertices[0].point);
    e.copy(this.vertices[0].point);
    for (let n = 0, r = this.vertices.length; n < r; n++) {
      const r = this.vertices[n];
      const o = r.point;
      for (let e = 0; e < 3; e++) {
        if (o.getComponent(e) < A.getComponent(e)) {
          A.setComponent(e, o.getComponent(e));
          t[e] = r;
        }
      }
      for (let A = 0; A < 3; A++) {
        if (o.getComponent(A) > e.getComponent(A)) {
          e.setComponent(A, o.getComponent(A));
          i[A] = r;
        }
      }
    }
    this.tolerance =
      Number.EPSILON *
      3 *
      (Math.max(Math.abs(A.x), Math.abs(e.x)) +
        Math.max(Math.abs(A.y), Math.abs(e.y)) +
        Math.max(Math.abs(A.z), Math.abs(e.z)));
    return {
      min: t,
      max: i,
    };
  }
  computeInitialHull() {
    const A = this.vertices;
    const e = this.computeExtremes();
    const t = e.min;
    const n = e.max;
    let i = 0;
    let a = 0;
    for (let A = 0; A < 3; A++) {
      const e = n[A].point.getComponent(A) - t[A].point.getComponent(A);
      if (e > i) {
        i = e;
        a = A;
      }
    }
    const B = t[a];
    const g = n[a];
    let E;
    let Q;
    i = 0;
    r.set(B.point, g.point);
    for (let e = 0, t = this.vertices.length; e < t; e++) {
      const t = A[e];
      if (t !== B && t !== g) {
        r.closestPointToPoint(t.point, true, s);
        const A = s.distanceToSquared(t.point);
        if (A > i) {
          i = A;
          E = t;
        }
      }
    }
    i = -1;
    o.setFromCoplanarPoints(B.point, g.point, E.point);
    for (let e = 0, t = this.vertices.length; e < t; e++) {
      const t = A[e];
      if (t !== B && t !== g && t !== E) {
        const A = Math.abs(o.distanceToPoint(t.point));
        if (A > i) {
          i = A;
          Q = t;
        }
      }
    }
    const u = [];
    if (o.distanceToPoint(Q.point) < 0) {
      u.push(
        c.create(B, g, E),
        c.create(Q, g, B),
        c.create(Q, E, g),
        c.create(Q, B, E),
      );
      for (let A = 0; A < 3; A++) {
        const e = (A + 1) % 3;
        u[A + 1].getEdge(2).setTwin(u[0].getEdge(e));
        u[A + 1].getEdge(1).setTwin(u[e + 1].getEdge(0));
      }
    } else {
      u.push(
        c.create(B, E, g),
        c.create(Q, B, g),
        c.create(Q, g, E),
        c.create(Q, E, B),
      );
      for (let A = 0; A < 3; A++) {
        const e = (A + 1) % 3;
        u[A + 1].getEdge(2).setTwin(u[0].getEdge((3 - A) % 3));
        u[A + 1].getEdge(0).setTwin(u[e + 1].getEdge(1));
      }
    }
    for (let A = 0; A < 4; A++) {
      this.faces.push(u[A]);
    }
    for (let e = 0, t = A.length; e < t; e++) {
      const t = A[e];
      if (t !== B && t !== g && t !== E && t !== Q) {
        i = this.tolerance;
        let A = null;
        for (let e = 0; e < 4; e++) {
          const n = this.faces[e].distanceToPoint(t.point);
          if (n > i) {
            i = n;
            A = this.faces[e];
          }
        }
        if (A !== null) {
          this.addVertexToFace(t, A);
        }
      }
    }
    return this;
  }
  reindexFaces() {
    const A = [];
    for (let e = 0; e < this.faces.length; e++) {
      const t = this.faces[e];
      if (t.mark === 0) {
        A.push(t);
      }
    }
    this.faces = A;
    return this;
  }
  nextVertexToAdd() {
    if (this.assigned.isEmpty() === false) {
      let A;
      let e = 0;
      const t = this.assigned.first().face;
      let n = t.outside;
      do {
        const i = t.distanceToPoint(n.point);
        if (i > e) {
          e = i;
          A = n;
        }
        n = n.next;
      } while (n !== null && n.face === t);
      return A;
    }
  }
  computeHorizon(A, e, t, n) {
    let i;
    this.deleteFaceVertices(t);
    t.mark = 1;
    i = e === null ? (e = t.getEdge(0)) : e.next;
    do {
      const e = i.twin;
      const t = e.face;
      if (t.mark === 0) {
        if (t.distanceToPoint(A) > this.tolerance) {
          this.computeHorizon(A, e, t, n);
        } else {
          n.push(i);
        }
      }
      i = i.next;
    } while (i !== e);
    return this;
  }
  addAdjoiningFace(A, e) {
    const t = c.create(A, e.tail(), e.head());
    this.faces.push(t);
    t.getEdge(-1).setTwin(e.twin);
    return t.getEdge(0);
  }
  addNewFaces(A, e) {
    this.newFaces = [];
    let t = null;
    let n = null;
    for (let i = 0; i < e.length; i++) {
      const r = e[i];
      const o = this.addAdjoiningFace(A, r);
      if (t === null) {
        t = o;
      } else {
        o.next.setTwin(n);
      }
      this.newFaces.push(o.face);
      n = o;
    }
    t.next.setTwin(n);
    return this;
  }
  addVertexToHull(A) {
    const e = [];
    this.unassigned.clear();
    this.removeVertexFromFace(A, A.face);
    this.computeHorizon(A.point, null, A.face, e);
    this.addNewFaces(A, e);
    this.resolveUnassignedPoints(this.newFaces);
    return this;
  }
  cleanup() {
    this.assigned.clear();
    this.unassigned.clear();
    this.newFaces = [];
    return this;
  }
  compute() {
    let A;
    for (
      this.computeInitialHull();
      (A = this.nextVertexToAdd()) !== undefined;
    ) {
      this.addVertexToHull(A);
    }
    this.reindexFaces();
    this.cleanup();
    return this;
  }
}
class c {
  constructor() {
    this.normal = new n.Vector3();
    this.midpoint = new n.Vector3();
    this.area = 0;
    this.constant = 0;
    this.outside = null;
    this.mark = 0;
    this.edge = null;
  }
  static create(A, e, t) {
    const n = new c();
    const i = new g(A, n);
    const r = new g(e, n);
    const o = new g(t, n);
    i.next = o.prev = r;
    r.next = i.prev = o;
    o.next = r.prev = i;
    n.edge = i;
    return n.compute();
  }
  getEdge(A) {
    let e = this.edge;
    while (A > 0) {
      e = e.next;
      A--;
    }
    while (A < 0) {
      e = e.prev;
      A++;
    }
    return e;
  }
  compute() {
    const A = this.edge.tail();
    const e = this.edge.head();
    const t = this.edge.next.head();
    a.set(A.point, e.point, t.point);
    a.getNormal(this.normal);
    a.getMidpoint(this.midpoint);
    this.area = a.getArea();
    this.constant = this.normal.dot(this.midpoint);
    return this;
  }
  distanceToPoint(A) {
    return this.normal.dot(A) - this.constant;
  }
}
class g {
  constructor(A, e) {
    this.vertex = A;
    this.prev = null;
    this.next = null;
    this.twin = null;
    this.face = e;
  }
  head() {
    return this.vertex;
  }
  tail() {
    if (this.prev) {
      return this.prev.vertex;
    } else {
      return null;
    }
  }
  length() {
    const A = this.head();
    const e = this.tail();
    if (e !== null) {
      return e.point.distanceTo(A.point);
    } else {
      return -1;
    }
  }
  lengthSquared() {
    const A = this.head();
    const e = this.tail();
    if (e !== null) {
      return e.point.distanceToSquared(A.point);
    } else {
      return -1;
    }
  }
  setTwin(A) {
    this.twin = A;
    A.twin = this;
    return this;
  }
}
class E {
  constructor(A) {
    this.point = A;
    this.prev = null;
    this.next = null;
    this.face = null;
  }
}
class Q {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  first() {
    return this.head;
  }
  last() {
    return this.tail;
  }
  clear() {
    this.head = this.tail = null;
    return this;
  }
  insertBefore(A, e) {
    e.prev = A.prev;
    e.next = A;
    if (e.prev === null) {
      this.head = e;
    } else {
      e.prev.next = e;
    }
    A.prev = e;
    return this;
  }
  insertAfter(A, e) {
    e.prev = A;
    e.next = A.next;
    if (e.next === null) {
      this.tail = e;
    } else {
      e.next.prev = e;
    }
    A.next = e;
    return this;
  }
  append(A) {
    if (this.head === null) {
      this.head = A;
    } else {
      this.tail.next = A;
    }
    A.prev = this.tail;
    A.next = null;
    this.tail = A;
    return this;
  }
  appendChain(A) {
    if (this.head === null) {
      this.head = A;
    } else {
      this.tail.next = A;
    }
    A.prev = this.tail;
    while (A.next !== null) {
      A = A.next;
    }
    this.tail = A;
    return this;
  }
  remove(A) {
    if (A.prev === null) {
      this.head = A.next;
    } else {
      A.prev.next = A.next;
    }
    if (A.next === null) {
      this.tail = A.prev;
    } else {
      A.next.prev = A.prev;
    }
    return this;
  }
  removeSubList(A, e) {
    if (A.prev === null) {
      this.head = e.next;
    } else {
      A.prev.next = e.next;
    }
    if (e.next === null) {
      this.tail = A.prev;
    } else {
      e.next.prev = A.prev;
    }
    return this;
  }
  isEmpty() {
    return this.head === null;
  }
}
export class ConvexGeometry extends n.BufferGeometry {
  constructor(A = []) {
    super();
    const e = [];
    const t = [];
    const i = new B().setFromPoints(A).faces;
    for (let A = 0; A < i.length; A++) {
      const n = i[A];
      let r = n.edge;
      do {
        const A = r.head().point;
        e.push(A.x, A.y, A.z);
        t.push(n.normal.x, n.normal.y, n.normal.z);
        r = r.next;
      } while (r !== n.edge);
    }
    this.setAttribute("position", new n.Float32BufferAttribute(e, 3));
    this.setAttribute("normal", new n.Float32BufferAttribute(t, 3));
  }
}
