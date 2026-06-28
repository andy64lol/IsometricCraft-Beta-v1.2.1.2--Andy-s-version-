import * as n from "./0.js";
const i = /^[og]\s*(.+)?/;
const r = /^mtllib /;
const o = /^usemtl /;
const s = /^usemap /;
const a = /\s+/;
const B = new n.Vector3();
const c = new n.Vector3();
const g = new n.Vector3();
const E = new n.Vector3();
const Q = new n.Vector3();
const u = new n.Color();
function l() {
  const A = {
    objects: [],
    object: {},
    vertices: [],
    normals: [],
    colors: [],
    uvs: [],
    materials: {},
    materialLibraries: [],
    startObject: function (A, e) {
      if (this.object && this.object.fromDeclaration === false) {
        this.object.name = A;
        this.object.fromDeclaration = e !== false;
        return;
      }
      const t =
        this.object && typeof this.object.currentMaterial == "function"
          ? this.object.currentMaterial()
          : undefined;
      if (this.object && typeof this.object._finalize == "function") {
        this.object._finalize(true);
      }
      this.object = {
        name: A || "",
        fromDeclaration: e !== false,
        geometry: {
          vertices: [],
          normals: [],
          colors: [],
          uvs: [],
          hasUVIndices: false,
        },
        materials: [],
        smooth: true,
        startMaterial: function (A, e) {
          const t = this._finalize(false);
          if (t && (t.inherited || t.groupCount <= 0)) {
            this.materials.splice(t.index, 1);
          }
          const n = {
            index: this.materials.length,
            name: A || "",
            mtllib: Array.isArray(e) && e.length > 0 ? e[e.length - 1] : "",
            smooth: t !== undefined ? t.smooth : this.smooth,
            groupStart: t !== undefined ? t.groupEnd : 0,
            groupEnd: -1,
            groupCount: -1,
            inherited: false,
            clone: function (A) {
              const e = {
                index: typeof A == "number" ? A : this.index,
                name: this.name,
                mtllib: this.mtllib,
                smooth: this.smooth,
                groupStart: 0,
                groupEnd: -1,
                groupCount: -1,
                inherited: false,
              };
              e.clone = this.clone.bind(e);
              return e;
            },
          };
          this.materials.push(n);
          return n;
        },
        currentMaterial: function () {
          if (this.materials.length > 0) {
            return this.materials[this.materials.length - 1];
          }
        },
        _finalize: function (A) {
          const e = this.currentMaterial();
          if (e && e.groupEnd === -1) {
            e.groupEnd = this.geometry.vertices.length / 3;
            e.groupCount = e.groupEnd - e.groupStart;
            e.inherited = false;
          }
          if (A && this.materials.length > 1) {
            for (let A = this.materials.length - 1; A >= 0; A--) {
              if (this.materials[A].groupCount <= 0) {
                this.materials.splice(A, 1);
              }
            }
          }
          if (A && this.materials.length === 0) {
            this.materials.push({
              name: "",
              smooth: this.smooth,
            });
          }
          return e;
        },
      };
      if (t && t.name && typeof t.clone == "function") {
        const A = t.clone(0);
        A.inherited = true;
        this.object.materials.push(A);
      }
      this.objects.push(this.object);
    },
    finalize: function () {
      if (this.object && typeof this.object._finalize == "function") {
        this.object._finalize(true);
      }
    },
    parseVertexIndex: function (A, e) {
      const t = parseInt(A, 10);
      return (t >= 0 ? t - 1 : t + e / 3) * 3;
    },
    parseNormalIndex: function (A, e) {
      const t = parseInt(A, 10);
      return (t >= 0 ? t - 1 : t + e / 3) * 3;
    },
    parseUVIndex: function (A, e) {
      const t = parseInt(A, 10);
      return (t >= 0 ? t - 1 : t + e / 2) * 2;
    },
    addVertex: function (A, e, t) {
      const n = this.vertices;
      const i = this.object.geometry.vertices;
      i.push(n[A + 0], n[A + 1], n[A + 2]);
      i.push(n[e + 0], n[e + 1], n[e + 2]);
      i.push(n[t + 0], n[t + 1], n[t + 2]);
    },
    addVertexPoint: function (A) {
      const e = this.vertices;
      this.object.geometry.vertices.push(e[A + 0], e[A + 1], e[A + 2]);
    },
    addVertexLine: function (A) {
      const e = this.vertices;
      this.object.geometry.vertices.push(e[A + 0], e[A + 1], e[A + 2]);
    },
    addNormal: function (A, e, t) {
      const n = this.normals;
      const i = this.object.geometry.normals;
      i.push(n[A + 0], n[A + 1], n[A + 2]);
      i.push(n[e + 0], n[e + 1], n[e + 2]);
      i.push(n[t + 0], n[t + 1], n[t + 2]);
    },
    addFaceNormal: function (A, e, t) {
      const n = this.vertices;
      const i = this.object.geometry.normals;
      B.fromArray(n, A);
      c.fromArray(n, e);
      g.fromArray(n, t);
      Q.subVectors(g, c);
      E.subVectors(B, c);
      Q.cross(E);
      Q.normalize();
      i.push(Q.x, Q.y, Q.z);
      i.push(Q.x, Q.y, Q.z);
      i.push(Q.x, Q.y, Q.z);
    },
    addColor: function (A, e, t) {
      const n = this.colors;
      const i = this.object.geometry.colors;
      if (n[A] !== undefined) {
        i.push(n[A + 0], n[A + 1], n[A + 2]);
      }
      if (n[e] !== undefined) {
        i.push(n[e + 0], n[e + 1], n[e + 2]);
      }
      if (n[t] !== undefined) {
        i.push(n[t + 0], n[t + 1], n[t + 2]);
      }
    },
    addUV: function (A, e, t) {
      const n = this.uvs;
      const i = this.object.geometry.uvs;
      i.push(n[A + 0], n[A + 1]);
      i.push(n[e + 0], n[e + 1]);
      i.push(n[t + 0], n[t + 1]);
    },
    addDefaultUV: function () {
      const A = this.object.geometry.uvs;
      A.push(0, 0);
      A.push(0, 0);
      A.push(0, 0);
    },
    addUVLine: function (A) {
      const e = this.uvs;
      this.object.geometry.uvs.push(e[A + 0], e[A + 1]);
    },
    addFace: function (A, e, t, n, i, r, o, s, a) {
      const B = this.vertices.length;
      let c = this.parseVertexIndex(A, B);
      let g = this.parseVertexIndex(e, B);
      let E = this.parseVertexIndex(t, B);
      this.addVertex(c, g, E);
      this.addColor(c, g, E);
      if (o !== undefined && o !== "") {
        const A = this.normals.length;
        c = this.parseNormalIndex(o, A);
        g = this.parseNormalIndex(s, A);
        E = this.parseNormalIndex(a, A);
        this.addNormal(c, g, E);
      } else {
        this.addFaceNormal(c, g, E);
      }
      if (n !== undefined && n !== "") {
        const A = this.uvs.length;
        c = this.parseUVIndex(n, A);
        g = this.parseUVIndex(i, A);
        E = this.parseUVIndex(r, A);
        this.addUV(c, g, E);
        this.object.geometry.hasUVIndices = true;
      } else {
        this.addDefaultUV();
      }
    },
    addPointGeometry: function (A) {
      this.object.geometry.type = "Points";
      const e = this.vertices.length;
      for (let t = 0, n = A.length; t < n; t++) {
        const n = this.parseVertexIndex(A[t], e);
        this.addVertexPoint(n);
        this.addColor(n);
      }
    },
    addLineGeometry: function (A, e) {
      this.object.geometry.type = "Line";
      const t = this.vertices.length;
      const n = this.uvs.length;
      for (let e = 0, n = A.length; e < n; e++) {
        this.addVertexLine(this.parseVertexIndex(A[e], t));
      }
      for (let A = 0, t = e.length; A < t; A++) {
        this.addUVLine(this.parseUVIndex(e[A], n));
      }
    },
  };
  A.startObject("", false);
  return A;
}
export class OBJLoader extends n.Loader {
  constructor(A) {
    super(A);
    this.materials = null;
  }
  load(A, e, t, i) {
    const r = this;
    const o = new n.FileLoader(this.manager);
    o.setPath(this.path);
    o.setRequestHeader(this.requestHeader);
    o.setWithCredentials(this.withCredentials);
    o.load(
      A,
      function (t) {
        try {
          e(r.parse(t));
        } catch (e) {
          if (i) {
            i(e);
          } else {
            console.error(e);
          }
          r.manager.itemError(A);
        }
      },
      t,
      i,
    );
  }
  setMaterials(A) {
    this.materials = A;
    return this;
  }
  parse(A) {
    const e = new l();
    if (A.indexOf("\r\n") !== -1) {
      A = A.replace(/\r\n/g, "\n");
    }
    if (A.indexOf("\\\n") !== -1) {
      A = A.replace(/\\\n/g, "");
    }
    const t = A.split("\n");
    let B = [];
    for (let A = 0, n = t.length; A < n; A++) {
      const n = t[A].trimStart();
      if (n.length === 0) {
        continue;
      }
      const c = n.charAt(0);
      if (c !== "#") {
        if (c === "v") {
          const A = n.split(a);
          switch (A[0]) {
            case "v":
              e.vertices.push(
                parseFloat(A[1]),
                parseFloat(A[2]),
                parseFloat(A[3]),
              );
              if (A.length >= 7) {
                u.setRGB(
                  parseFloat(A[4]),
                  parseFloat(A[5]),
                  parseFloat(A[6]),
                ).convertSRGBToLinear();
                e.colors.push(u.r, u.g, u.b);
              } else {
                e.colors.push(undefined, undefined, undefined);
              }
              break;
            case "vn":
              e.normals.push(
                parseFloat(A[1]),
                parseFloat(A[2]),
                parseFloat(A[3]),
              );
              break;
            case "vt":
              e.uvs.push(parseFloat(A[1]), parseFloat(A[2]));
          }
        } else if (c === "f") {
          const A = n.slice(1).trim().split(a);
          const t = [];
          for (let e = 0, n = A.length; e < n; e++) {
            const n = A[e];
            if (n.length > 0) {
              const A = n.split("/");
              t.push(A);
            }
          }
          const i = t[0];
          for (let A = 1, n = t.length - 1; A < n; A++) {
            const n = t[A];
            const r = t[A + 1];
            e.addFace(i[0], n[0], r[0], i[1], n[1], r[1], i[2], n[2], r[2]);
          }
        } else if (c === "l") {
          const A = n.substring(1).trim().split(" ");
          let t = [];
          const i = [];
          if (n.indexOf("/") === -1) {
            t = A;
          } else {
            for (let e = 0, n = A.length; e < n; e++) {
              const n = A[e].split("/");
              if (n[0] !== "") {
                t.push(n[0]);
              }
              if (n[1] !== "") {
                i.push(n[1]);
              }
            }
          }
          e.addLineGeometry(t, i);
        } else if (c === "p") {
          const A = n.slice(1).trim().split(" ");
          e.addPointGeometry(A);
        } else if ((B = i.exec(n)) !== null) {
          const A = (" " + B[0].slice(1).trim()).slice(1);
          e.startObject(A);
        } else if (o.test(n)) {
          e.object.startMaterial(n.substring(7).trim(), e.materialLibraries);
        } else if (r.test(n)) {
          e.materialLibraries.push(n.substring(7).trim());
        } else if (s.test(n)) {
          console.warn(
            'THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.',
          );
        } else if (c === "s") {
          B = n.split(" ");
          if (B.length > 1) {
            const A = B[1].trim().toLowerCase();
            e.object.smooth = A !== "0" && A !== "off";
          } else {
            e.object.smooth = true;
          }
          const A = e.object.currentMaterial();
          if (A) {
            A.smooth = e.object.smooth;
          }
        } else {
          if (n === "\0") {
            continue;
          }
          console.warn('THREE.OBJLoader: Unexpected line: "' + n + '"');
        }
      }
    }
    e.finalize();
    const c = new n.Group();
    c.materialLibraries = [].concat(e.materialLibraries);
    if (
      (e.objects.length !== 1 ||
        e.objects[0].geometry.vertices.length !== 0) === true
    ) {
      for (let A = 0, t = e.objects.length; A < t; A++) {
        const t = e.objects[A];
        const i = t.geometry;
        const r = t.materials;
        const o = i.type === "Line";
        const s = i.type === "Points";
        let a = false;
        if (i.vertices.length === 0) {
          continue;
        }
        const B = new n.BufferGeometry();
        B.setAttribute("position", new n.Float32BufferAttribute(i.vertices, 3));
        if (i.normals.length > 0) {
          B.setAttribute("normal", new n.Float32BufferAttribute(i.normals, 3));
        }
        if (i.colors.length > 0) {
          a = true;
          B.setAttribute("color", new n.Float32BufferAttribute(i.colors, 3));
        }
        if (i.hasUVIndices === true) {
          B.setAttribute("uv", new n.Float32BufferAttribute(i.uvs, 2));
        }
        const g = [];
        for (let A = 0, t = r.length; A < t; A++) {
          const t = r[A];
          const i = t.name + "_" + t.smooth + "_" + a;
          let B = e.materials[i];
          if (this.materials !== null) {
            B = this.materials.create(t.name);
            if (!o || !B || B instanceof n.LineBasicMaterial) {
              if (s && B && !(B instanceof n.PointsMaterial)) {
                const A = new n.PointsMaterial({
                  size: 10,
                  sizeAttenuation: false,
                });
                n.Material.prototype.copy.call(A, B);
                A.color.copy(B.color);
                A.map = B.map;
                B = A;
              }
            } else {
              const A = new n.LineBasicMaterial();
              n.Material.prototype.copy.call(A, B);
              A.color.copy(B.color);
              B = A;
            }
          }
          if (B === undefined) {
            B = o
              ? new n.LineBasicMaterial()
              : s
                ? new n.PointsMaterial({
                    size: 1,
                    sizeAttenuation: false,
                  })
                : new n.MeshPhongMaterial();
            B.name = t.name;
            B.flatShading = !t.smooth;
            B.vertexColors = a;
            e.materials[i] = B;
          }
          g.push(B);
        }
        let E;
        if (g.length > 1) {
          for (let A = 0, e = r.length; A < e; A++) {
            const e = r[A];
            B.addGroup(e.groupStart, e.groupCount, A);
          }
          E = o
            ? new n.LineSegments(B, g)
            : s
              ? new n.Points(B, g)
              : new n.Mesh(B, g);
        } else {
          E = o
            ? new n.LineSegments(B, g[0])
            : s
              ? new n.Points(B, g[0])
              : new n.Mesh(B, g[0]);
        }
        E.name = t.name;
        c.add(E);
      }
    } else if (e.vertices.length > 0) {
      const A = new n.PointsMaterial({
        size: 1,
        sizeAttenuation: false,
      });
      const t = new n.BufferGeometry();
      t.setAttribute("position", new n.Float32BufferAttribute(e.vertices, 3));
      if (e.colors.length > 0 && e.colors[0] !== undefined) {
        t.setAttribute("color", new n.Float32BufferAttribute(e.colors, 3));
        A.vertexColors = true;
      }
      const i = new n.Points(t, A);
      c.add(i);
    }
    return c;
  }
}
