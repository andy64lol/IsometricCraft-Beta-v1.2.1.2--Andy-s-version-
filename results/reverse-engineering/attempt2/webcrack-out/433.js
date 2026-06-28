module.exports = (function A(e, t, n) {
  function i(o, s) {
    if (!t[o]) {
      if (!e[o]) {
        if (r) {
          return r(o, true);
        }
        throw new Error("Cannot find module '" + o + "'");
      }
      var a = (t[o] = {
        exports: {},
      });
      e[o][0].call(
        a.exports,
        function (A) {
          var t = e[o][1][A];
          return i(t || A);
        },
        a,
        a.exports,
        A,
        e,
        t,
        n,
      );
    }
    return t[o].exports;
  }
  var r = false;
  for (var o = 0; o < n.length; o++) {
    i(n[o]);
  }
  return i;
})(
  {
    1: [
      function (A, e) {
        e.exports = {
          name: "cannon",
          version: "0.6.2",
          description: "A lightweight 3D physics engine written in JavaScript.",
          homepage: "https://github.com/schteppe/cannon.js",
          author: "Stefan Hedman <schteppe@gmail.com> (http://steffe.se)",
          keywords: ["cannon.js", "cannon", "physics", "engine", "3d"],
          main: "./build/cannon.js",
          engines: {
            node: "*",
          },
          repository: {
            type: "git",
            url: "https://github.com/schteppe/cannon.js.git",
          },
          bugs: {
            url: "https://github.com/schteppe/cannon.js/issues",
          },
          licenses: [
            {
              type: "MIT",
            },
          ],
          devDependencies: {
            jshint: "latest",
            "uglify-js": "latest",
            nodeunit: "^0.9.0",
            grunt: "~0.4.0",
            "grunt-contrib-jshint": "~0.1.1",
            "grunt-contrib-nodeunit": "^0.4.1",
            "grunt-contrib-concat": "~0.1.3",
            "grunt-contrib-uglify": "^0.5.1",
            "grunt-browserify": "^2.1.4",
            "grunt-contrib-yuidoc": "^0.5.2",
            browserify: "*",
          },
          dependencies: {},
        };
      },
      {},
    ],
    2: [
      function (A, e) {
        e.exports = {
          version: A("../package.json").version,
          AABB: A("./collision/AABB"),
          ArrayCollisionMatrix: A("./collision/ArrayCollisionMatrix"),
          Body: A("./objects/Body"),
          Box: A("./shapes/Box"),
          Broadphase: A("./collision/Broadphase"),
          Constraint: A("./constraints/Constraint"),
          ContactEquation: A("./equations/ContactEquation"),
          Narrowphase: A("./world/Narrowphase"),
          ConeTwistConstraint: A("./constraints/ConeTwistConstraint"),
          ContactMaterial: A("./material/ContactMaterial"),
          ConvexPolyhedron: A("./shapes/ConvexPolyhedron"),
          Cylinder: A("./shapes/Cylinder"),
          DistanceConstraint: A("./constraints/DistanceConstraint"),
          Equation: A("./equations/Equation"),
          EventTarget: A("./utils/EventTarget"),
          FrictionEquation: A("./equations/FrictionEquation"),
          GSSolver: A("./solver/GSSolver"),
          GridBroadphase: A("./collision/GridBroadphase"),
          Heightfield: A("./shapes/Heightfield"),
          HingeConstraint: A("./constraints/HingeConstraint"),
          LockConstraint: A("./constraints/LockConstraint"),
          Mat3: A("./math/Mat3"),
          Material: A("./material/Material"),
          NaiveBroadphase: A("./collision/NaiveBroadphase"),
          ObjectCollisionMatrix: A("./collision/ObjectCollisionMatrix"),
          Pool: A("./utils/Pool"),
          Particle: A("./shapes/Particle"),
          Plane: A("./shapes/Plane"),
          PointToPointConstraint: A("./constraints/PointToPointConstraint"),
          Quaternion: A("./math/Quaternion"),
          Ray: A("./collision/Ray"),
          RaycastVehicle: A("./objects/RaycastVehicle"),
          RaycastResult: A("./collision/RaycastResult"),
          RigidVehicle: A("./objects/RigidVehicle"),
          RotationalEquation: A("./equations/RotationalEquation"),
          RotationalMotorEquation: A("./equations/RotationalMotorEquation"),
          SAPBroadphase: A("./collision/SAPBroadphase"),
          SPHSystem: A("./objects/SPHSystem"),
          Shape: A("./shapes/Shape"),
          Solver: A("./solver/Solver"),
          Sphere: A("./shapes/Sphere"),
          SplitSolver: A("./solver/SplitSolver"),
          Spring: A("./objects/Spring"),
          Trimesh: A("./shapes/Trimesh"),
          Vec3: A("./math/Vec3"),
          Vec3Pool: A("./utils/Vec3Pool"),
          World: A("./world/World"),
        };
      },
      {
        "../package.json": 1,
        "./collision/AABB": 3,
        "./collision/ArrayCollisionMatrix": 4,
        "./collision/Broadphase": 5,
        "./collision/GridBroadphase": 6,
        "./collision/NaiveBroadphase": 7,
        "./collision/ObjectCollisionMatrix": 8,
        "./collision/Ray": 9,
        "./collision/RaycastResult": 10,
        "./collision/SAPBroadphase": 11,
        "./constraints/ConeTwistConstraint": 12,
        "./constraints/Constraint": 13,
        "./constraints/DistanceConstraint": 14,
        "./constraints/HingeConstraint": 15,
        "./constraints/LockConstraint": 16,
        "./constraints/PointToPointConstraint": 17,
        "./equations/ContactEquation": 19,
        "./equations/Equation": 20,
        "./equations/FrictionEquation": 21,
        "./equations/RotationalEquation": 22,
        "./equations/RotationalMotorEquation": 23,
        "./material/ContactMaterial": 24,
        "./material/Material": 25,
        "./math/Mat3": 27,
        "./math/Quaternion": 28,
        "./math/Vec3": 30,
        "./objects/Body": 31,
        "./objects/RaycastVehicle": 32,
        "./objects/RigidVehicle": 33,
        "./objects/SPHSystem": 34,
        "./objects/Spring": 35,
        "./shapes/Box": 37,
        "./shapes/ConvexPolyhedron": 38,
        "./shapes/Cylinder": 39,
        "./shapes/Heightfield": 40,
        "./shapes/Particle": 41,
        "./shapes/Plane": 42,
        "./shapes/Shape": 43,
        "./shapes/Sphere": 44,
        "./shapes/Trimesh": 45,
        "./solver/GSSolver": 46,
        "./solver/Solver": 47,
        "./solver/SplitSolver": 48,
        "./utils/EventTarget": 49,
        "./utils/Pool": 51,
        "./utils/Vec3Pool": 54,
        "./world/Narrowphase": 55,
        "./world/World": 56,
      },
    ],
    3: [
      function (A, e) {
        function t(A) {
          A = A || {};
          this.lowerBound = new n();
          if (A.lowerBound) {
            this.lowerBound.copy(A.lowerBound);
          }
          this.upperBound = new n();
          if (A.upperBound) {
            this.upperBound.copy(A.upperBound);
          }
        }
        var n = A("../math/Vec3");
        A("../utils/Utils");
        e.exports = t;
        var i = new n();
        t.prototype.setFromPoints = function (A, e, t, n) {
          var r = this.lowerBound;
          var o = this.upperBound;
          var s = t;
          r.copy(A[0]);
          if (s) {
            s.vmult(r, r);
          }
          o.copy(r);
          for (var a = 1; a < A.length; a++) {
            var B = A[a];
            if (s) {
              s.vmult(B, i);
              B = i;
            }
            if (B.x > o.x) {
              o.x = B.x;
            }
            if (B.x < r.x) {
              r.x = B.x;
            }
            if (B.y > o.y) {
              o.y = B.y;
            }
            if (B.y < r.y) {
              r.y = B.y;
            }
            if (B.z > o.z) {
              o.z = B.z;
            }
            if (B.z < r.z) {
              r.z = B.z;
            }
          }
          if (e) {
            e.vadd(r, r);
            e.vadd(o, o);
          }
          if (n) {
            r.x -= n;
            r.y -= n;
            r.z -= n;
            o.x += n;
            o.y += n;
            o.z += n;
          }
          return this;
        };
        t.prototype.copy = function (A) {
          this.lowerBound.copy(A.lowerBound);
          this.upperBound.copy(A.upperBound);
          return this;
        };
        t.prototype.clone = function () {
          return new t().copy(this);
        };
        t.prototype.extend = function (A) {
          var e = A.lowerBound.x;
          if (this.lowerBound.x > e) {
            this.lowerBound.x = e;
          }
          var t = A.upperBound.x;
          if (this.upperBound.x < t) {
            this.upperBound.x = t;
          }
          e = A.lowerBound.y;
          if (this.lowerBound.y > e) {
            this.lowerBound.y = e;
          }
          t = A.upperBound.y;
          if (this.upperBound.y < t) {
            this.upperBound.y = t;
          }
          e = A.lowerBound.z;
          if (this.lowerBound.z > e) {
            this.lowerBound.z = e;
          }
          t = A.upperBound.z;
          if (this.upperBound.z < t) {
            this.upperBound.z = t;
          }
        };
        t.prototype.overlaps = function (A) {
          var e = this.lowerBound;
          var t = this.upperBound;
          var n = A.lowerBound;
          var i = A.upperBound;
          return (
            ((n.x <= t.x && t.x <= i.x) || (e.x <= i.x && i.x <= t.x)) &&
            ((n.y <= t.y && t.y <= i.y) || (e.y <= i.y && i.y <= t.y)) &&
            ((n.z <= t.z && t.z <= i.z) || (e.z <= i.z && i.z <= t.z))
          );
        };
        t.prototype.contains = function (A) {
          var e = this.lowerBound;
          var t = this.upperBound;
          var n = A.lowerBound;
          var i = A.upperBound;
          return (
            e.x <= n.x &&
            t.x >= i.x &&
            e.y <= n.y &&
            t.y >= i.y &&
            e.z <= n.z &&
            t.z >= i.z
          );
        };
        t.prototype.getCorners = function (A, e, t, n, i, r, o, s) {
          var a = this.lowerBound;
          var B = this.upperBound;
          A.copy(a);
          e.set(B.x, a.y, a.z);
          t.set(B.x, B.y, a.z);
          n.set(a.x, B.y, B.z);
          i.set(B.x, a.y, a.z);
          r.set(a.x, B.y, a.z);
          o.set(a.x, a.y, B.z);
          s.copy(B);
        };
        var r = [
          new n(),
          new n(),
          new n(),
          new n(),
          new n(),
          new n(),
          new n(),
          new n(),
        ];
        t.prototype.toLocalFrame = function (A, e) {
          var t = r;
          var n = t[0];
          var i = t[1];
          var o = t[2];
          var s = t[3];
          var a = t[4];
          var B = t[5];
          var c = t[6];
          var g = t[7];
          this.getCorners(n, i, o, s, a, B, c, g);
          for (var E = 0; E !== 8; E++) {
            var Q = t[E];
            A.pointToLocal(Q, Q);
          }
          return e.setFromPoints(t);
        };
        t.prototype.toWorldFrame = function (A, e) {
          var t = r;
          var n = t[0];
          var i = t[1];
          var o = t[2];
          var s = t[3];
          var a = t[4];
          var B = t[5];
          var c = t[6];
          var g = t[7];
          this.getCorners(n, i, o, s, a, B, c, g);
          for (var E = 0; E !== 8; E++) {
            var Q = t[E];
            A.pointToWorld(Q, Q);
          }
          return e.setFromPoints(t);
        };
      },
      {
        "../math/Vec3": 30,
        "../utils/Utils": 53,
      },
    ],
    4: [
      function (A, e) {
        function t() {
          this.matrix = [];
        }
        e.exports = t;
        t.prototype.get = function (A, e) {
          A = A.index;
          if ((e = e.index) > A) {
            var t = e;
            e = A;
            A = t;
          }
          return this.matrix[((A * (A + 1)) >> 1) + e - 1];
        };
        t.prototype.set = function (A, e, t) {
          A = A.index;
          if ((e = e.index) > A) {
            var n = e;
            e = A;
            A = n;
          }
          this.matrix[((A * (A + 1)) >> 1) + e - 1] = t ? 1 : 0;
        };
        t.prototype.reset = function () {
          for (var A = 0, e = this.matrix.length; A !== e; A++) {
            this.matrix[A] = 0;
          }
        };
        t.prototype.setNumObjects = function (A) {
          this.matrix.length = (A * (A - 1)) >> 1;
        };
      },
      {},
    ],
    5: [
      function (A, e) {
        function t() {
          this.world = null;
          this.useBoundingBoxes = false;
          this.dirty = true;
        }
        var n = A("../objects/Body");
        var i = A("../math/Vec3");
        var r = A("../math/Quaternion");
        A("../shapes/Shape");
        A("../shapes/Plane");
        e.exports = t;
        t.prototype.collisionPairs = function () {
          throw new Error(
            "collisionPairs not implemented for this BroadPhase class!",
          );
        };
        var o = n.STATIC | n.KINEMATIC;
        t.prototype.needBroadphaseCollision = function (A, e) {
          return (
            (A.collisionFilterGroup & e.collisionFilterMask) != 0 &&
            (e.collisionFilterGroup & A.collisionFilterMask) != 0 &&
            (((A.type & o) == 0 && A.sleepState !== n.SLEEPING) ||
              ((e.type & o) == 0 && e.sleepState !== n.SLEEPING))
          );
        };
        t.prototype.intersectionTest = function (A, e, t, n) {
          if (this.useBoundingBoxes) {
            this.doBoundingBoxBroadphase(A, e, t, n);
          } else {
            this.doBoundingSphereBroadphase(A, e, t, n);
          }
        };
        var s = new i();
        new i();
        new r();
        new i();
        t.prototype.doBoundingSphereBroadphase = function (A, e, t, n) {
          var i = s;
          e.position.vsub(A.position, i);
          if (Math.pow(A.boundingRadius + e.boundingRadius, 2) > i.norm2()) {
            t.push(A);
            n.push(e);
          }
        };
        t.prototype.doBoundingBoxBroadphase = function (A, e, t, n) {
          if (A.aabbNeedsUpdate) {
            A.computeAABB();
          }
          if (e.aabbNeedsUpdate) {
            e.computeAABB();
          }
          if (A.aabb.overlaps(e.aabb)) {
            t.push(A);
            n.push(e);
          }
        };
        var a = {
          keys: [],
        };
        var B = [];
        var c = [];
        t.prototype.makePairsUnique = function (A, e) {
          var t = a;
          var n = B;
          var i = c;
          for (var r = A.length, o = 0; o !== r; o++) {
            n[o] = A[o];
            i[o] = e[o];
          }
          A.length = 0;
          e.length = 0;
          o = 0;
          for (; o !== r; o++) {
            var s = n[o].id;
            var g = i[o].id;
            t[(E = g > s ? s + "," + g : g + "," + s)] = o;
            t.keys.push(E);
          }
          for (o = 0; o !== t.keys.length; o++) {
            var E = t.keys.pop();
            var Q = t[E];
            A.push(n[Q]);
            e.push(i[Q]);
            delete t[E];
          }
        };
        t.prototype.setWorld = function () {};
        var g = new i();
        t.boundingSphereCheck = function (A, e) {
          var t = g;
          A.position.vsub(e.position, t);
          return (
            Math.pow(
              A.shape.boundingSphereRadius + e.shape.boundingSphereRadius,
              2,
            ) > t.norm2()
          );
        };
        t.prototype.aabbQuery = function () {
          console.warn(
            ".aabbQuery is not implemented in this Broadphase subclass.",
          );
          return [];
        };
      },
      {
        "../math/Quaternion": 28,
        "../math/Vec3": 30,
        "../objects/Body": 31,
        "../shapes/Plane": 42,
        "../shapes/Shape": 43,
      },
    ],
    6: [
      function (A, e) {
        function t(A, e, t, r, o) {
          n.apply(this);
          this.nx = t || 10;
          this.ny = r || 10;
          this.nz = o || 10;
          this.aabbMin = A || new i(100, 100, 100);
          this.aabbMax = e || new i(-100, -100, -100);
          var s = this.nx * this.ny * this.nz;
          if (s <= 0) {
            throw "GridBroadphase: Each dimension's n must be >0";
          }
          this.bins = [];
          this.binLengths = [];
          this.bins.length = s;
          this.binLengths.length = s;
          for (var a = 0; s > a; a++) {
            this.bins[a] = [];
            this.binLengths[a] = 0;
          }
        }
        e.exports = t;
        var n = A("./Broadphase");
        var i = A("../math/Vec3");
        var r = A("../shapes/Shape");
        t.prototype = new n();
        t.prototype.constructor = t;
        var o = new i();
        new i();
        t.prototype.collisionPairs = function (A, e, t) {
          function n(A, e, t, n, i, r, o) {
            var s = ((A - I) * p) | 0;
            var a = ((e - M) * m) | 0;
            var B = ((t - d) * f) | 0;
            var h = S((n - I) * p);
            var w = S((i - M) * m);
            var C = S((r - d) * f);
            if (s < 0) {
              s = 0;
            } else if (s >= c) {
              s = c - 1;
            }
            if (a < 0) {
              a = 0;
            } else if (a >= g) {
              a = g - 1;
            }
            if (B < 0) {
              B = 0;
            } else if (B >= E) {
              B = E - 1;
            }
            if (h < 0) {
              h = 0;
            } else if (h >= c) {
              h = c - 1;
            }
            if (w < 0) {
              w = 0;
            } else if (w >= g) {
              w = g - 1;
            }
            if (C < 0) {
              C = 0;
            } else if (C >= E) {
              C = E - 1;
            }
            a *= u;
            B *= l;
            h *= Q;
            w *= u;
            C *= l;
            for (var F = (s *= Q); h >= F; F += Q) {
              for (var D = a; w >= D; D += u) {
                for (var Y = B; C >= Y; Y += l) {
                  var N = F + D + Y;
                  x[N][R[N]++] = o;
                }
              }
            }
          }
          var i = A.numObjects();
          var s = A.bodies;
          var a = this.aabbMax;
          var B = this.aabbMin;
          var c = this.nx;
          var g = this.ny;
          var E = this.nz;
          var Q = g * E;
          var u = E;
          var l = 1;
          var h = a.x;
          var w = a.y;
          var C = a.z;
          var I = B.x;
          var M = B.y;
          var d = B.z;
          var p = c / (h - I);
          var m = g / (w - M);
          var f = E / (C - d);
          var F = (h - I) / c;
          var D = (w - M) / g;
          var Y = (C - d) / E;
          var N = Math.sqrt(F * F + D * D + Y * Y) * 0.5;
          var y = r.types;
          var U = y.SPHERE;
          var T = y.PLANE;
          y.BOX;
          y.COMPOUND;
          y.CONVEXPOLYHEDRON;
          var x = this.bins;
          var R = this.binLengths;
          for (var G = this.bins.length, b = 0; b !== G; b++) {
            R[b] = 0;
          }
          var S = Math.ceil;
          B = Math.min;
          a = Math.max;
          b = 0;
          for (; b !== i; b++) {
            var H = (tA = s[b]).shape;
            switch (H.type) {
              case U:
                var v = tA.position.x;
                var k = tA.position.y;
                var j = tA.position.z;
                var J = H.radius;
                n(v - J, k - J, j - J, v + J, k + J, j + J, tA);
                break;
              case T:
                if (H.worldNormalNeedsUpdate) {
                  H.computeWorldNormal(tA.quaternion);
                }
                var z = H.worldNormal;
                var L = I + F * 0.5 - tA.position.x;
                var O = M + D * 0.5 - tA.position.y;
                var P = d + Y * 0.5 - tA.position.z;
                var V = o;
                V.set(L, O, P);
                for (
                  var W = 0, K = 0;
                  W !== c;
                  W++, K += Q, V.y = O, V.x += F
                ) {
                  for (
                    var X = 0, _ = 0;
                    X !== g;
                    X++, _ += u, V.z = P, V.y += D
                  ) {
                    for (var Z = 0, q = 0; Z !== E; Z++, q += l, V.z += Y) {
                      if (V.dot(z) < N) {
                        var $ = K + _ + q;
                        x[$][R[$]++] = tA;
                      }
                    }
                  }
                }
                break;
              default:
                if (tA.aabbNeedsUpdate) {
                  tA.computeAABB();
                }
                n(
                  tA.aabb.lowerBound.x,
                  tA.aabb.lowerBound.y,
                  tA.aabb.lowerBound.z,
                  tA.aabb.upperBound.x,
                  tA.aabb.upperBound.y,
                  tA.aabb.upperBound.z,
                  tA,
                );
            }
          }
          for (b = 0; b !== G; b++) {
            var AA = R[b];
            if (AA > 1) {
              var eA = x[b];
              for (W = 0; W !== AA; W++) {
                var tA = eA[W];
                for (X = 0; X !== W; X++) {
                  var nA = eA[X];
                  if (this.needBroadphaseCollision(tA, nA)) {
                    this.intersectionTest(tA, nA, e, t);
                  }
                }
              }
            }
          }
          this.makePairsUnique(e, t);
        };
      },
      {
        "../math/Vec3": 30,
        "../shapes/Shape": 43,
        "./Broadphase": 5,
      },
    ],
    7: [
      function (A, e) {
        function t() {
          n.apply(this);
        }
        e.exports = t;
        var n = A("./Broadphase");
        var i = A("./AABB");
        t.prototype = new n();
        t.prototype.constructor = t;
        t.prototype.collisionPairs = function (A, e, t) {
          var n;
          var i;
          var r;
          var o;
          var s = A.bodies;
          var a = s.length;
          for (n = 0; n !== a; n++) {
            for (i = 0; i !== n; i++) {
              r = s[n];
              o = s[i];
              if (this.needBroadphaseCollision(r, o)) {
                this.intersectionTest(r, o, e, t);
              }
            }
          }
        };
        new i();
        t.prototype.aabbQuery = function (A, e, t) {
          t = t || [];
          for (var n = 0; n < A.bodies.length; n++) {
            var i = A.bodies[n];
            if (i.aabbNeedsUpdate) {
              i.computeAABB();
            }
            if (i.aabb.overlaps(e)) {
              t.push(i);
            }
          }
          return t;
        };
      },
      {
        "./AABB": 3,
        "./Broadphase": 5,
      },
    ],
    8: [
      function (A, e) {
        function t() {
          this.matrix = {};
        }
        e.exports = t;
        t.prototype.get = function (A, e) {
          A = A.id;
          if ((e = e.id) > A) {
            var t = e;
            e = A;
            A = t;
          }
          return A + "-" + e in this.matrix;
        };
        t.prototype.set = function (A, e, t) {
          A = A.id;
          if ((e = e.id) > A) {
            var n = e;
            e = A;
            A = n;
          }
          if (t) {
            this.matrix[A + "-" + e] = true;
          } else {
            delete this.matrix[A + "-" + e];
          }
        };
        t.prototype.reset = function () {
          this.matrix = {};
        };
        t.prototype.setNumObjects = function () {};
      },
      {},
    ],
    9: [
      function (A, e) {
        function t(A, e) {
          this.from = A ? A.clone() : new i();
          this.to = e ? e.clone() : new i();
          this._direction = new i();
          this.precision = 0.0001;
          this.checkCollisionResponse = true;
          this.skipBackfaces = false;
          this.collisionFilterMask = -1;
          this.collisionFilterGroup = -1;
          this.mode = t.ANY;
          this.result = new s();
          this.hasHit = false;
          this.callback = function () {};
        }
        function n(A, e, t, n) {
          n.vsub(e, R);
          t.vsub(e, E);
          A.vsub(e, Q);
          var i;
          var r;
          var o = R.dot(R);
          var s = R.dot(E);
          var a = R.dot(Q);
          var B = E.dot(E);
          var c = E.dot(Q);
          return (
            (i = B * a - s * c) >= 0 &&
            (r = o * c - s * a) >= 0 &&
            o * B - s * s > i + r
          );
        }
        e.exports = t;
        var i = A("../math/Vec3");
        var r = A("../math/Quaternion");
        var o = A("../math/Transform");
        A("../shapes/ConvexPolyhedron");
        A("../shapes/Box");
        var s = A("../collision/RaycastResult");
        var a = A("../shapes/Shape");
        var B = A("../collision/AABB");
        t.prototype.constructor = t;
        t.CLOSEST = 1;
        t.ANY = 2;
        t.ALL = 4;
        var c = new B();
        var g = [];
        t.prototype.intersectWorld = function (A, e) {
          this.mode = e.mode || t.ANY;
          this.result = e.result || new s();
          this.skipBackfaces = !!e.skipBackfaces;
          this.collisionFilterMask =
            e.collisionFilterMask !== undefined ? e.collisionFilterMask : -1;
          this.collisionFilterGroup =
            e.collisionFilterGroup !== undefined ? e.collisionFilterGroup : -1;
          if (e.from) {
            this.from.copy(e.from);
          }
          if (e.to) {
            this.to.copy(e.to);
          }
          this.callback = e.callback || function () {};
          this.hasHit = false;
          this.result.reset();
          this._updateDirection();
          this.getAABB(c);
          g.length = 0;
          A.broadphase.aabbQuery(A, c, g);
          this.intersectBodies(g);
          return this.hasHit;
        };
        var E = new i();
        var Q = new i();
        t.pointInTriangle = n;
        var u = new i();
        var l = new r();
        t.prototype.intersectBody = function (A, e) {
          if (e) {
            this.result = e;
            this._updateDirection();
          }
          var t = this.checkCollisionResponse;
          if (
            (!t || A.collisionResponse) &&
            (this.collisionFilterGroup & A.collisionFilterMask) != 0 &&
            (A.collisionFilterGroup & this.collisionFilterMask) != 0
          ) {
            var n = u;
            var i = l;
            for (var r = 0, o = A.shapes.length; o > r; r++) {
              var s = A.shapes[r];
              if (
                (!t || s.collisionResponse) &&
                (A.quaternion.mult(A.shapeOrientations[r], i),
                A.quaternion.vmult(A.shapeOffsets[r], n),
                n.vadd(A.position, n),
                this.intersectShape(s, i, n, A),
                this.result._shouldStop)
              ) {
                break;
              }
            }
          }
        };
        t.prototype.intersectBodies = function (A, e) {
          if (e) {
            this.result = e;
            this._updateDirection();
          }
          for (
            var t = 0, n = A.length;
            !this.result._shouldStop && n > t;
            t++
          ) {
            this.intersectBody(A[t]);
          }
        };
        t.prototype._updateDirection = function () {
          this.to.vsub(this.from, this._direction);
          this._direction.normalize();
        };
        t.prototype.intersectShape = function (A, e, t, n) {
          if (
            !(
              (function (A, e, t) {
                t.vsub(A, R);
                var n = R.dot(e);
                e.mult(n, G);
                G.vadd(A, G);
                return t.distanceTo(G);
              })(this.from, this._direction, t) > A.boundingSphereRadius
            )
          ) {
            var i = this[A.type];
            if (i) {
              i.call(this, A, e, t, n);
            }
          }
        };
        new i();
        new i();
        var h = new i();
        var w = new i();
        var C = new i();
        var I = new i();
        new i();
        new s();
        t.prototype.intersectBox = function (A, e, t, n) {
          return this.intersectConvex(
            A.convexPolyhedronRepresentation,
            e,
            t,
            n,
          );
        };
        t.prototype[a.types.BOX] = t.prototype.intersectBox;
        t.prototype.intersectPlane = function (A, e, t, n) {
          var r = this.from;
          var o = this.to;
          var s = this._direction;
          var a = new i(0, 0, 1);
          e.vmult(a, a);
          var B = new i();
          r.vsub(t, B);
          var c = B.dot(a);
          o.vsub(t, B);
          if (!(c * B.dot(a) > 0) && !(r.distanceTo(o) < c)) {
            var g = a.dot(s);
            if (!(Math.abs(g) < this.precision)) {
              var E = new i();
              var Q = new i();
              var u = new i();
              r.vsub(t, E);
              var l = -a.dot(E) / g;
              s.scale(l, Q);
              r.vadd(Q, u);
              this.reportIntersection(a, u, A, n, -1);
            }
          }
        };
        t.prototype[a.types.PLANE] = t.prototype.intersectPlane;
        t.prototype.getAABB = function (A) {
          var e = this.to;
          var t = this.from;
          A.lowerBound.x = Math.min(e.x, t.x);
          A.lowerBound.y = Math.min(e.y, t.y);
          A.lowerBound.z = Math.min(e.z, t.z);
          A.upperBound.x = Math.max(e.x, t.x);
          A.upperBound.y = Math.max(e.y, t.y);
          A.upperBound.z = Math.max(e.z, t.z);
        };
        var M = {
          faceList: [0],
        };
        t.prototype.intersectHeightfield = function (A, e, n, r) {
          A.data;
          A.elementSize;
          var s = new i();
          var a = new t(this.from, this.to);
          o.pointToLocalFrame(n, e, a.from, a.from);
          o.pointToLocalFrame(n, e, a.to, a.to);
          var B = [];
          var c = null;
          var g = null;
          var E = null;
          var Q = null;
          var u = A.getIndexOfPosition(a.from.x, a.from.y, B, false);
          if (u) {
            c = B[0];
            g = B[1];
            E = B[0];
            Q = B[1];
          }
          if ((u = A.getIndexOfPosition(a.to.x, a.to.y, B, false))) {
            if (c === null || B[0] < c) {
              c = B[0];
            }
            if (E === null || B[0] > E) {
              E = B[0];
            }
            if (g === null || B[1] < g) {
              g = B[1];
            }
            if (Q === null || B[1] > Q) {
              Q = B[1];
            }
          }
          if (c !== null) {
            var l = [];
            A.getRectMinMax(c, g, E, Q, l);
            for (var h = c; E >= h; h++) {
              for (var w = g; Q >= w; w++) {
                if (this.result._shouldStop) {
                  return;
                }
                A.getConvexTrianglePillar(h, w, false);
                o.pointToWorldFrame(n, e, A.pillarOffset, s);
                this.intersectConvex(A.pillarConvex, e, s, r, M);
                if (this.result._shouldStop) {
                  return;
                }
                A.getConvexTrianglePillar(h, w, true);
                o.pointToWorldFrame(n, e, A.pillarOffset, s);
                this.intersectConvex(A.pillarConvex, e, s, r, M);
              }
            }
          }
        };
        t.prototype[a.types.HEIGHTFIELD] = t.prototype.intersectHeightfield;
        var d = new i();
        var p = new i();
        t.prototype.intersectSphere = function (A, e, t, n) {
          var i = this.from;
          var r = this.to;
          var o = A.radius;
          var s =
            Math.pow(r.x - i.x, 2) +
            Math.pow(r.y - i.y, 2) +
            Math.pow(r.z - i.z, 2);
          var a =
            ((r.x - i.x) * (i.x - t.x) +
              (r.y - i.y) * (i.y - t.y) +
              (r.z - i.z) * (i.z - t.z)) *
            2;
          var B =
            Math.pow(i.x - t.x, 2) +
            Math.pow(i.y - t.y, 2) +
            Math.pow(i.z - t.z, 2) -
            Math.pow(o, 2);
          var c = Math.pow(a, 2) - s * 4 * B;
          var g = d;
          var E = p;
          if (!(c < 0)) {
            if (c === 0) {
              i.lerp(r, c, g);
              g.vsub(t, E);
              E.normalize();
              this.reportIntersection(E, g, A, n, -1);
            } else {
              var Q = (-a - Math.sqrt(c)) / (s * 2);
              var u = (-a + Math.sqrt(c)) / (s * 2);
              if (Q >= 0 && Q <= 1) {
                i.lerp(r, Q, g);
                g.vsub(t, E);
                E.normalize();
                this.reportIntersection(E, g, A, n, -1);
              }
              if (this.result._shouldStop) {
                return;
              }
              if (u >= 0 && u <= 1) {
                i.lerp(r, u, g);
                g.vsub(t, E);
                E.normalize();
                this.reportIntersection(E, g, A, n, -1);
              }
            }
          }
        };
        t.prototype[a.types.SPHERE] = t.prototype.intersectSphere;
        var m = new i();
        new i();
        new i();
        var f = new i();
        t.prototype.intersectConvex = function (A, e, t, i, r) {
          var o = m;
          var s = f;
          var a = (r && r.faceList) || null;
          var B = A.faces;
          var c = A.vertices;
          var g = A.faceNormals;
          var E = this._direction;
          var Q = this.from;
          var u = this.to;
          var l = Q.distanceTo(u);
          for (
            var M = a ? a.length : B.length, d = this.result, p = 0;
            !d._shouldStop && M > p;
            p++
          ) {
            var F = a ? a[p] : p;
            var D = B[F];
            var Y = g[F];
            var N = e;
            var y = t;
            s.copy(c[D[0]]);
            N.vmult(s, s);
            s.vadd(y, s);
            s.vsub(Q, s);
            N.vmult(Y, o);
            var U = E.dot(o);
            if (!(Math.abs(U) < this.precision)) {
              var T = o.dot(s) / U;
              if (!(T < 0)) {
                E.mult(T, h);
                h.vadd(Q, h);
                w.copy(c[D[0]]);
                N.vmult(w, w);
                y.vadd(w, w);
                for (var x = 1; !d._shouldStop && x < D.length - 1; x++) {
                  C.copy(c[D[x]]);
                  I.copy(c[D[x + 1]]);
                  N.vmult(C, C);
                  N.vmult(I, I);
                  y.vadd(C, C);
                  y.vadd(I, I);
                  var R = h.distanceTo(Q);
                  if ((!!n(h, w, C, I) || !!n(h, C, w, I)) && !(R > l)) {
                    this.reportIntersection(o, h, A, i, F);
                  }
                }
              }
            }
          }
        };
        t.prototype[a.types.CONVEXPOLYHEDRON] = t.prototype.intersectConvex;
        var F = new i();
        var D = new i();
        var Y = new i();
        var N = new i();
        var y = new i();
        var U = new i();
        new B();
        var T = [];
        var x = new o();
        t.prototype.intersectTrimesh = function (A, e, t, i, r) {
          var s = F;
          var a = T;
          var B = x;
          var c = f;
          var g = D;
          var E = Y;
          var Q = N;
          var u = U;
          var l = y;
          if (r) {
            r.faceList;
          }
          var M = A.indices;
          A.vertices;
          A.faceNormals;
          var d = this.from;
          var p = this.to;
          var m = this._direction;
          B.position.copy(t);
          B.quaternion.copy(e);
          o.vectorToLocalFrame(t, e, m, g);
          o.pointToLocalFrame(t, e, d, E);
          o.pointToLocalFrame(t, e, p, Q);
          var R = E.distanceSquared(Q);
          A.tree.rayQuery(this, B, a);
          for (
            var G = 0, b = a.length;
            !this.result._shouldStop && G !== b;
            G++
          ) {
            var S = a[G];
            A.getNormal(S, s);
            A.getVertex(M[S * 3], w);
            w.vsub(E, c);
            var H = g.dot(s);
            var v = s.dot(c) / H;
            if (!(v < 0)) {
              g.scale(v, h);
              h.vadd(E, h);
              A.getVertex(M[S * 3 + 1], C);
              A.getVertex(M[S * 3 + 2], I);
              var k = h.distanceSquared(E);
              if ((!!n(h, C, w, I) || !!n(h, w, C, I)) && !(k > R)) {
                o.vectorToWorldFrame(e, s, l);
                o.pointToWorldFrame(t, e, h, u);
                this.reportIntersection(l, u, A, i, S);
              }
            }
          }
          a.length = 0;
        };
        t.prototype[a.types.TRIMESH] = t.prototype.intersectTrimesh;
        t.prototype.reportIntersection = function (A, e, n, i, r) {
          var o = this.from;
          var s = this.to;
          var a = o.distanceTo(e);
          var B = this.result;
          if (!this.skipBackfaces || !(A.dot(this._direction) > 0)) {
            B.hitFaceIndex = r !== undefined ? r : -1;
            switch (this.mode) {
              case t.ALL:
                this.hasHit = true;
                B.set(o, s, A, e, n, i, a);
                B.hasHit = true;
                this.callback(B);
                break;
              case t.CLOSEST:
                if (a < B.distance || !B.hasHit) {
                  this.hasHit = true;
                  B.hasHit = true;
                  B.set(o, s, A, e, n, i, a);
                }
                break;
              case t.ANY:
                this.hasHit = true;
                B.hasHit = true;
                B.set(o, s, A, e, n, i, a);
                B._shouldStop = true;
            }
          }
        };
        var R = new i();
        var G = new i();
      },
      {
        "../collision/AABB": 3,
        "../collision/RaycastResult": 10,
        "../math/Quaternion": 28,
        "../math/Transform": 29,
        "../math/Vec3": 30,
        "../shapes/Box": 37,
        "../shapes/ConvexPolyhedron": 38,
        "../shapes/Shape": 43,
      },
    ],
    10: [
      function (A, e) {
        function t() {
          this.rayFromWorld = new n();
          this.rayToWorld = new n();
          this.hitNormalWorld = new n();
          this.hitPointWorld = new n();
          this.hasHit = false;
          this.shape = null;
          this.body = null;
          this.hitFaceIndex = -1;
          this.distance = -1;
          this._shouldStop = false;
        }
        var n = A("../math/Vec3");
        e.exports = t;
        t.prototype.reset = function () {
          this.rayFromWorld.setZero();
          this.rayToWorld.setZero();
          this.hitNormalWorld.setZero();
          this.hitPointWorld.setZero();
          this.hasHit = false;
          this.shape = null;
          this.body = null;
          this.hitFaceIndex = -1;
          this.distance = -1;
          this._shouldStop = false;
        };
        t.prototype.abort = function () {
          this._shouldStop = true;
        };
        t.prototype.set = function (A, e, t, n, i, r, o) {
          this.rayFromWorld.copy(A);
          this.rayToWorld.copy(e);
          this.hitNormalWorld.copy(t);
          this.hitPointWorld.copy(n);
          this.shape = i;
          this.body = r;
          this.distance = o;
        };
      },
      {
        "../math/Vec3": 30,
      },
    ],
    11: [
      function (A, e) {
        function t(A) {
          n.apply(this);
          this.axisList = [];
          this.world = null;
          this.axisIndex = 0;
          var e = this.axisList;
          this._addBodyHandler = function (A) {
            e.push(A.body);
          };
          this._removeBodyHandler = function (A) {
            var t = e.indexOf(A.body);
            if (t !== -1) {
              e.splice(t, 1);
            }
          };
          if (A) {
            this.setWorld(A);
          }
        }
        A("../shapes/Shape");
        var n = A("../collision/Broadphase");
        e.exports = t;
        t.prototype = new n();
        t.prototype.setWorld = function (A) {
          this.axisList.length = 0;
          for (var e = 0; e < A.bodies.length; e++) {
            this.axisList.push(A.bodies[e]);
          }
          A.removeEventListener("addBody", this._addBodyHandler);
          A.removeEventListener("removeBody", this._removeBodyHandler);
          A.addEventListener("addBody", this._addBodyHandler);
          A.addEventListener("removeBody", this._removeBodyHandler);
          this.world = A;
          this.dirty = true;
        };
        t.insertionSortX = function (A) {
          for (var e = 1, t = A.length; t > e; e++) {
            for (
              var n = A[e], i = e - 1;
              i >= 0 && !(A[i].aabb.lowerBound.x <= n.aabb.lowerBound.x);
              i--
            ) {
              A[i + 1] = A[i];
            }
            A[i + 1] = n;
          }
          return A;
        };
        t.insertionSortY = function (A) {
          for (var e = 1, t = A.length; t > e; e++) {
            for (
              var n = A[e], i = e - 1;
              i >= 0 && !(A[i].aabb.lowerBound.y <= n.aabb.lowerBound.y);
              i--
            ) {
              A[i + 1] = A[i];
            }
            A[i + 1] = n;
          }
          return A;
        };
        t.insertionSortZ = function (A) {
          for (var e = 1, t = A.length; t > e; e++) {
            for (
              var n = A[e], i = e - 1;
              i >= 0 && !(A[i].aabb.lowerBound.z <= n.aabb.lowerBound.z);
              i--
            ) {
              A[i + 1] = A[i];
            }
            A[i + 1] = n;
          }
          return A;
        };
        t.prototype.collisionPairs = function (A, e, n) {
          var i;
          var r;
          var o = this.axisList;
          var s = o.length;
          var a = this.axisIndex;
          if (this.dirty) {
            this.sortList();
            this.dirty = false;
          }
          i = 0;
          for (; i !== s; i++) {
            var B = o[i];
            for (r = i + 1; s > r; r++) {
              var c = o[r];
              if (this.needBroadphaseCollision(B, c)) {
                if (!t.checkBounds(B, c, a)) {
                  break;
                }
                this.intersectionTest(B, c, e, n);
              }
            }
          }
        };
        t.prototype.sortList = function () {
          var A = this.axisList;
          var e = this.axisIndex;
          for (var n = A.length, i = 0; i !== n; i++) {
            var r = A[i];
            if (r.aabbNeedsUpdate) {
              r.computeAABB();
            }
          }
          if (e === 0) {
            t.insertionSortX(A);
          } else if (e === 1) {
            t.insertionSortY(A);
          } else if (e === 2) {
            t.insertionSortZ(A);
          }
        };
        t.checkBounds = function (A, e, t) {
          var n;
          var i;
          if (t === 0) {
            n = A.position.x;
            i = e.position.x;
          } else if (t === 1) {
            n = A.position.y;
            i = e.position.y;
          } else if (t === 2) {
            n = A.position.z;
            i = e.position.z;
          }
          return n + A.boundingRadius > i - e.boundingRadius;
        };
        t.prototype.autoDetectAxis = function () {
          var A = 0;
          var e = 0;
          var t = 0;
          var n = 0;
          var i = 0;
          var r = 0;
          var o = this.axisList;
          for (var s = o.length, a = 1 / s, B = 0; B !== s; B++) {
            var c = o[B];
            var g = c.position.x;
            A += g;
            e += g * g;
            var E = c.position.y;
            t += E;
            n += E * E;
            var Q = c.position.z;
            i += Q;
            r += Q * Q;
          }
          var u = e - A * A * a;
          var l = n - t * t * a;
          var h = r - i * i * a;
          this.axisIndex = u > l ? (u > h ? 0 : 2) : l > h ? 1 : 2;
        };
        t.prototype.aabbQuery = function (A, e, t) {
          t = t || [];
          if (this.dirty) {
            this.sortList();
            this.dirty = false;
          }
          var n = this.axisIndex;
          var i = "x";
          if (n === 1) {
            i = "y";
          }
          if (n === 2) {
            i = "z";
          }
          for (
            var r = this.axisList, o = (e.lowerBound[i], e.upperBound[i], 0);
            o < r.length;
            o++
          ) {
            var s = r[o];
            if (s.aabbNeedsUpdate) {
              s.computeAABB();
            }
            if (s.aabb.overlaps(e)) {
              t.push(s);
            }
          }
          return t;
        };
      },
      {
        "../collision/Broadphase": 5,
        "../shapes/Shape": 43,
      },
    ],
    12: [
      function (A, e) {
        function t(A, e, t) {
          var s = (t = t || {}).maxForce !== undefined ? t.maxForce : 1000000;
          var a = t.pivotA ? t.pivotA.clone() : new o();
          var B = t.pivotB ? t.pivotB.clone() : new o();
          this.axisA = t.axisA ? t.axisA.clone() : new o();
          this.axisB = t.axisB ? t.axisB.clone() : new o();
          n.call(this, A, a, e, B, s);
          this.collideConnected = !!t.collideConnected;
          this.angle = t.angle !== undefined ? t.angle : 0;
          var c = (this.coneEquation = new i(A, e, t));
          var g = (this.twistEquation = new r(A, e, t));
          this.twistAngle = t.twistAngle !== undefined ? t.twistAngle : 0;
          c.maxForce = 0;
          c.minForce = -s;
          g.maxForce = 0;
          g.minForce = -s;
          this.equations.push(c, g);
        }
        e.exports = t;
        A("./Constraint");
        var n = A("./PointToPointConstraint");
        var i = A("../equations/ConeEquation");
        var r = A("../equations/RotationalEquation");
        A("../equations/ContactEquation");
        var o = A("../math/Vec3");
        t.prototype = new n();
        t.constructor = t;
        new o();
        new o();
        t.prototype.update = function () {
          var A = this.bodyA;
          var e = this.bodyB;
          var t = this.coneEquation;
          var i = this.twistEquation;
          n.prototype.update.call(this);
          A.vectorToWorldFrame(this.axisA, t.axisA);
          e.vectorToWorldFrame(this.axisB, t.axisB);
          this.axisA.tangents(i.axisA, i.axisA);
          A.vectorToWorldFrame(i.axisA, i.axisA);
          this.axisB.tangents(i.axisB, i.axisB);
          e.vectorToWorldFrame(i.axisB, i.axisB);
          t.angle = this.angle;
          i.maxAngle = this.twistAngle;
        };
      },
      {
        "../equations/ConeEquation": 18,
        "../equations/ContactEquation": 19,
        "../equations/RotationalEquation": 22,
        "../math/Vec3": 30,
        "./Constraint": 13,
        "./PointToPointConstraint": 17,
      },
    ],
    13: [
      function (A, e) {
        function t(A, e, i) {
          i = n.defaults(i, {
            collideConnected: true,
            wakeUpBodies: true,
          });
          this.equations = [];
          this.bodyA = A;
          this.bodyB = e;
          this.id = t.idCounter++;
          this.collideConnected = i.collideConnected;
          if (i.wakeUpBodies) {
            if (A) {
              A.wakeUp();
            }
            if (e) {
              e.wakeUp();
            }
          }
        }
        e.exports = t;
        var n = A("../utils/Utils");
        t.prototype.update = function () {
          throw new Error(
            "method update() not implmemented in this Constraint subclass!",
          );
        };
        t.prototype.enable = function () {
          for (var A = this.equations, e = 0; e < A.length; e++) {
            A[e].enabled = true;
          }
        };
        t.prototype.disable = function () {
          for (var A = this.equations, e = 0; e < A.length; e++) {
            A[e].enabled = false;
          }
        };
        t.idCounter = 0;
      },
      {
        "../utils/Utils": 53,
      },
    ],
    14: [
      function (A, e) {
        function t(A, e, t, r) {
          n.call(this, A, e);
          if (t === undefined) {
            t = A.position.distanceTo(e.position);
          }
          if (r === undefined) {
            r = 1000000;
          }
          this.distance = t;
          var o = (this.distanceEquation = new i(A, e));
          this.equations.push(o);
          o.minForce = -r;
          o.maxForce = r;
        }
        e.exports = t;
        var n = A("./Constraint");
        var i = A("../equations/ContactEquation");
        t.prototype = new n();
        t.prototype.update = function () {
          var A = this.bodyA;
          var e = this.bodyB;
          var t = this.distanceEquation;
          var n = this.distance * 0.5;
          var i = t.ni;
          e.position.vsub(A.position, i);
          i.normalize();
          i.mult(n, t.ri);
          i.mult(-n, t.rj);
        };
      },
      {
        "../equations/ContactEquation": 19,
        "./Constraint": 13,
      },
    ],
    15: [
      function (A, e) {
        function t(A, e, t) {
          var s = (t = t || {}).maxForce !== undefined ? t.maxForce : 1000000;
          var a = t.pivotA ? t.pivotA.clone() : new o();
          var B = t.pivotB ? t.pivotB.clone() : new o();
          n.call(this, A, a, e, B, s);
          (this.axisA = t.axisA ? t.axisA.clone() : new o(1, 0, 0)).normalize();
          (this.axisB = t.axisB ? t.axisB.clone() : new o(1, 0, 0)).normalize();
          var c = (this.rotationalEquation1 = new i(A, e, t));
          var g = (this.rotationalEquation2 = new i(A, e, t));
          var E = (this.motorEquation = new r(A, e, s));
          E.enabled = false;
          this.equations.push(c, g, E);
        }
        e.exports = t;
        A("./Constraint");
        var n = A("./PointToPointConstraint");
        var i = A("../equations/RotationalEquation");
        var r = A("../equations/RotationalMotorEquation");
        A("../equations/ContactEquation");
        var o = A("../math/Vec3");
        t.prototype = new n();
        t.constructor = t;
        t.prototype.enableMotor = function () {
          this.motorEquation.enabled = true;
        };
        t.prototype.disableMotor = function () {
          this.motorEquation.enabled = false;
        };
        t.prototype.setMotorSpeed = function (A) {
          this.motorEquation.targetVelocity = A;
        };
        t.prototype.setMotorMaxForce = function (A) {
          this.motorEquation.maxForce = A;
          this.motorEquation.minForce = -A;
        };
        var s = new o();
        var a = new o();
        t.prototype.update = function () {
          var A = this.bodyA;
          var e = this.bodyB;
          var t = this.motorEquation;
          var i = this.rotationalEquation1;
          var r = this.rotationalEquation2;
          var o = s;
          var B = a;
          var c = this.axisA;
          var g = this.axisB;
          n.prototype.update.call(this);
          A.quaternion.vmult(c, o);
          e.quaternion.vmult(g, B);
          o.tangents(i.axisA, r.axisA);
          i.axisB.copy(B);
          r.axisB.copy(B);
          if (this.motorEquation.enabled) {
            A.quaternion.vmult(this.axisA, t.axisA);
            e.quaternion.vmult(this.axisB, t.axisB);
          }
        };
      },
      {
        "../equations/ContactEquation": 19,
        "../equations/RotationalEquation": 22,
        "../equations/RotationalMotorEquation": 23,
        "../math/Vec3": 30,
        "./Constraint": 13,
        "./PointToPointConstraint": 17,
      },
    ],
    16: [
      function (A, e) {
        function t(A, e, t) {
          var o = (t = t || {}).maxForce !== undefined ? t.maxForce : 1000000;
          var s = new r();
          var a = new r();
          var B = new r();
          A.position.vadd(e.position, B);
          B.scale(0.5, B);
          e.pointToLocalFrame(B, a);
          A.pointToLocalFrame(B, s);
          n.call(this, A, s, e, a, o);
          var c = (this.rotationalEquation1 = new i(A, e, t));
          var g = (this.rotationalEquation2 = new i(A, e, t));
          var E = (this.rotationalEquation3 = new i(A, e, t));
          this.equations.push(c, g, E);
        }
        e.exports = t;
        A("./Constraint");
        var n = A("./PointToPointConstraint");
        var i = A("../equations/RotationalEquation");
        A("../equations/RotationalMotorEquation");
        A("../equations/ContactEquation");
        var r = A("../math/Vec3");
        t.prototype = new n();
        t.constructor = t;
        new r();
        new r();
        t.prototype.update = function () {
          var A = this.bodyA;
          var e = this.bodyB;
          this.motorEquation;
          var t = this.rotationalEquation1;
          var i = this.rotationalEquation2;
          var o = this.rotationalEquation3;
          n.prototype.update.call(this);
          A.vectorToWorldFrame(r.UNIT_X, t.axisA);
          e.vectorToWorldFrame(r.UNIT_Y, t.axisB);
          A.vectorToWorldFrame(r.UNIT_Y, i.axisA);
          e.vectorToWorldFrame(r.UNIT_Z, i.axisB);
          A.vectorToWorldFrame(r.UNIT_Z, o.axisA);
          e.vectorToWorldFrame(r.UNIT_X, o.axisB);
        };
      },
      {
        "../equations/ContactEquation": 19,
        "../equations/RotationalEquation": 22,
        "../equations/RotationalMotorEquation": 23,
        "../math/Vec3": 30,
        "./Constraint": 13,
        "./PointToPointConstraint": 17,
      },
    ],
    17: [
      function (A, e) {
        function t(A, e, t, o, s) {
          n.call(this, A, t);
          s = s !== undefined ? s : 1000000;
          this.pivotA = e ? e.clone() : new r();
          this.pivotB = o ? o.clone() : new r();
          var a = (this.equationX = new i(A, t));
          var B = (this.equationY = new i(A, t));
          var c = (this.equationZ = new i(A, t));
          this.equations.push(a, B, c);
          a.minForce = B.minForce = c.minForce = -s;
          a.maxForce = B.maxForce = c.maxForce = s;
          a.ni.set(1, 0, 0);
          B.ni.set(0, 1, 0);
          c.ni.set(0, 0, 1);
        }
        e.exports = t;
        var n = A("./Constraint");
        var i = A("../equations/ContactEquation");
        var r = A("../math/Vec3");
        t.prototype = new n();
        t.prototype.update = function () {
          var A = this.bodyA;
          var e = this.bodyB;
          var t = this.equationX;
          var n = this.equationY;
          var i = this.equationZ;
          A.quaternion.vmult(this.pivotA, t.ri);
          e.quaternion.vmult(this.pivotB, t.rj);
          n.ri.copy(t.ri);
          n.rj.copy(t.rj);
          i.ri.copy(t.ri);
          i.rj.copy(t.rj);
        };
      },
      {
        "../equations/ContactEquation": 19,
        "../math/Vec3": 30,
        "./Constraint": 13,
      },
    ],
    18: [
      function (A, e) {
        function t(A, e, t) {
          var r = (t = t || {}).maxForce !== undefined ? t.maxForce : 1000000;
          i.call(this, A, e, -r, r);
          this.axisA = t.axisA ? t.axisA.clone() : new n(1, 0, 0);
          this.axisB = t.axisB ? t.axisB.clone() : new n(0, 1, 0);
          this.angle = t.angle !== undefined ? t.angle : 0;
        }
        e.exports = t;
        var n = A("../math/Vec3");
        A("../math/Mat3");
        var i = A("./Equation");
        t.prototype = new i();
        t.prototype.constructor = t;
        var r = new n();
        var o = new n();
        t.prototype.computeB = function (A) {
          var e = this.a;
          var t = this.b;
          var n = this.axisA;
          var i = this.axisB;
          var s = r;
          var a = o;
          var B = this.jacobianElementA;
          var c = this.jacobianElementB;
          n.cross(i, s);
          i.cross(n, a);
          B.rotational.copy(a);
          c.rotational.copy(s);
          return (
            -(Math.cos(this.angle) - n.dot(i)) * e -
            this.computeGW() * t -
            A * this.computeGiMf()
          );
        };
      },
      {
        "../math/Mat3": 27,
        "../math/Vec3": 30,
        "./Equation": 20,
      },
    ],
    19: [
      function (A, e) {
        function t(A, e, t) {
          t = t !== undefined ? t : 1000000;
          n.call(this, A, e, 0, t);
          this.restitution = 0;
          this.ri = new i();
          this.rj = new i();
          this.ni = new i();
        }
        e.exports = t;
        var n = A("./Equation");
        var i = A("../math/Vec3");
        A("../math/Mat3");
        t.prototype = new n();
        t.prototype.constructor = t;
        var r = new i();
        var o = new i();
        var s = new i();
        t.prototype.computeB = function (A) {
          var e = this.a;
          var t = this.b;
          var n = this.bi;
          var i = this.bj;
          var a = this.ri;
          var B = this.rj;
          var c = r;
          var g = o;
          var E = n.velocity;
          var Q = n.angularVelocity;
          n.force;
          n.torque;
          var u = i.velocity;
          var l = i.angularVelocity;
          i.force;
          i.torque;
          var h = s;
          var w = this.jacobianElementA;
          var C = this.jacobianElementB;
          var I = this.ni;
          a.cross(I, c);
          B.cross(I, g);
          I.negate(w.spatial);
          c.negate(w.rotational);
          C.spatial.copy(I);
          C.rotational.copy(g);
          h.copy(i.position);
          h.vadd(B, h);
          h.vsub(n.position, h);
          h.vsub(a, h);
          var M = I.dot(h);
          var d = this.restitution + 1;
          return (
            -M * e -
            (d * u.dot(I) - d * E.dot(I) + l.dot(g) - Q.dot(c)) * t -
            A * this.computeGiMf()
          );
        };
        var a = new i();
        var B = new i();
        var c = new i();
        var g = new i();
        var E = new i();
        t.prototype.getImpactVelocityAlongNormal = function () {
          var A = a;
          var e = B;
          var t = c;
          var n = g;
          var i = E;
          this.bi.position.vadd(this.ri, t);
          this.bj.position.vadd(this.rj, n);
          this.bi.getVelocityAtWorldPoint(t, A);
          this.bj.getVelocityAtWorldPoint(n, e);
          A.vsub(e, i);
          return this.ni.dot(i);
        };
      },
      {
        "../math/Mat3": 27,
        "../math/Vec3": 30,
        "./Equation": 20,
      },
    ],
    20: [
      function (A, e) {
        function t(A, e, i, r) {
          this.id = t.id++;
          this.minForce = i === undefined ? -1000000 : i;
          this.maxForce = r === undefined ? 1000000 : r;
          this.bi = A;
          this.bj = e;
          this.a = 0;
          this.b = 0;
          this.eps = 0;
          this.jacobianElementA = new n();
          this.jacobianElementB = new n();
          this.enabled = true;
          this.setSpookParams(10000000, 4, 1 / 60);
        }
        e.exports = t;
        var n = A("../math/JacobianElement");
        var i = A("../math/Vec3");
        t.prototype.constructor = t;
        t.id = 0;
        t.prototype.setSpookParams = function (A, e, t) {
          var n = e;
          var i = A;
          var r = t;
          this.a = 4 / (r * (1 + n * 4));
          this.b = (n * 4) / (1 + n * 4);
          this.eps = 4 / (r * r * i * (1 + n * 4));
        };
        t.prototype.computeB = function (A, e, t) {
          var n = this.computeGW();
          return -this.computeGq() * A - n * e - this.computeGiMf() * t;
        };
        t.prototype.computeGq = function () {
          var A = this.jacobianElementA;
          var e = this.jacobianElementB;
          var t = this.bi;
          var n = this.bj;
          var i = t.position;
          var r = n.position;
          return A.spatial.dot(i) + e.spatial.dot(r);
        };
        var r = new i();
        t.prototype.computeGW = function () {
          var A = this.jacobianElementA;
          var e = this.jacobianElementB;
          var t = this.bi;
          var n = this.bj;
          var i = t.velocity;
          var o = n.velocity;
          var s = t.angularVelocity || r;
          var a = n.angularVelocity || r;
          return A.multiplyVectors(i, s) + e.multiplyVectors(o, a);
        };
        t.prototype.computeGWlambda = function () {
          var A = this.jacobianElementA;
          var e = this.jacobianElementB;
          var t = this.bi;
          var n = this.bj;
          var i = t.vlambda;
          var o = n.vlambda;
          var s = t.wlambda || r;
          var a = n.wlambda || r;
          return A.multiplyVectors(i, s) + e.multiplyVectors(o, a);
        };
        var o = new i();
        var s = new i();
        var a = new i();
        var B = new i();
        t.prototype.computeGiMf = function () {
          var A = this.jacobianElementA;
          var e = this.jacobianElementB;
          var t = this.bi;
          var n = this.bj;
          var i = t.force;
          var r = t.torque;
          var c = n.force;
          var g = n.torque;
          var E = t.invMassSolve;
          var Q = n.invMassSolve;
          if (t.invInertiaWorldSolve) {
            t.invInertiaWorldSolve.vmult(r, a);
          } else {
            a.set(0, 0, 0);
          }
          if (n.invInertiaWorldSolve) {
            n.invInertiaWorldSolve.vmult(g, B);
          } else {
            B.set(0, 0, 0);
          }
          i.mult(E, o);
          c.mult(Q, s);
          return A.multiplyVectors(o, a) + e.multiplyVectors(s, B);
        };
        var c = new i();
        t.prototype.computeGiMGt = function () {
          var A = this.jacobianElementA;
          var e = this.jacobianElementB;
          var t = this.bi;
          var n = this.bj;
          var i = t.invMassSolve;
          var r = n.invMassSolve;
          var o = t.invInertiaWorldSolve;
          var s = n.invInertiaWorldSolve;
          var a = i + r;
          if (o) {
            o.vmult(A.rotational, c);
            a += c.dot(A.rotational);
          }
          if (s) {
            s.vmult(e.rotational, c);
            a += c.dot(e.rotational);
          }
          return a;
        };
        var g = new i();
        new i();
        new i();
        new i();
        new i();
        new i();
        t.prototype.addToWlambda = function (A) {
          var e = this.jacobianElementA;
          var t = this.jacobianElementB;
          var n = this.bi;
          var i = this.bj;
          var r = g;
          e.spatial.mult(n.invMassSolve * A, r);
          n.vlambda.vadd(r, n.vlambda);
          t.spatial.mult(i.invMassSolve * A, r);
          i.vlambda.vadd(r, i.vlambda);
          if (n.invInertiaWorldSolve) {
            n.invInertiaWorldSolve.vmult(e.rotational, r);
            r.mult(A, r);
            n.wlambda.vadd(r, n.wlambda);
          }
          if (i.invInertiaWorldSolve) {
            i.invInertiaWorldSolve.vmult(t.rotational, r);
            r.mult(A, r);
            i.wlambda.vadd(r, i.wlambda);
          }
        };
        t.prototype.computeC = function () {
          return this.computeGiMGt() + this.eps;
        };
      },
      {
        "../math/JacobianElement": 26,
        "../math/Vec3": 30,
      },
    ],
    21: [
      function (A, e) {
        function t(A, e, t) {
          n.call(this, A, e, -t, t);
          this.ri = new i();
          this.rj = new i();
          this.t = new i();
        }
        e.exports = t;
        var n = A("./Equation");
        var i = A("../math/Vec3");
        A("../math/Mat3");
        t.prototype = new n();
        t.prototype.constructor = t;
        var r = new i();
        var o = new i();
        t.prototype.computeB = function (A) {
          this.a;
          var e = this.b;
          this.bi;
          this.bj;
          var t = this.ri;
          var n = this.rj;
          var i = r;
          var s = o;
          var a = this.t;
          t.cross(a, i);
          n.cross(a, s);
          var B = this.jacobianElementA;
          var c = this.jacobianElementB;
          a.negate(B.spatial);
          i.negate(B.rotational);
          c.spatial.copy(a);
          c.rotational.copy(s);
          return -this.computeGW() * e - A * this.computeGiMf();
        };
      },
      {
        "../math/Mat3": 27,
        "../math/Vec3": 30,
        "./Equation": 20,
      },
    ],
    22: [
      function (A, e) {
        function t(A, e, t) {
          var r = (t = t || {}).maxForce !== undefined ? t.maxForce : 1000000;
          i.call(this, A, e, -r, r);
          this.axisA = t.axisA ? t.axisA.clone() : new n(1, 0, 0);
          this.axisB = t.axisB ? t.axisB.clone() : new n(0, 1, 0);
          this.maxAngle = Math.PI / 2;
        }
        e.exports = t;
        var n = A("../math/Vec3");
        A("../math/Mat3");
        var i = A("./Equation");
        t.prototype = new i();
        t.prototype.constructor = t;
        var r = new n();
        var o = new n();
        t.prototype.computeB = function (A) {
          var e = this.a;
          var t = this.b;
          var n = this.axisA;
          var i = this.axisB;
          var s = r;
          var a = o;
          var B = this.jacobianElementA;
          var c = this.jacobianElementB;
          n.cross(i, s);
          i.cross(n, a);
          B.rotational.copy(a);
          c.rotational.copy(s);
          return (
            -(Math.cos(this.maxAngle) - n.dot(i)) * e -
            this.computeGW() * t -
            A * this.computeGiMf()
          );
        };
      },
      {
        "../math/Mat3": 27,
        "../math/Vec3": 30,
        "./Equation": 20,
      },
    ],
    23: [
      function (A, e) {
        function t(A, e, t) {
          t = t !== undefined ? t : 1000000;
          i.call(this, A, e, -t, t);
          this.axisA = new n();
          this.axisB = new n();
          this.targetVelocity = 0;
        }
        e.exports = t;
        var n = A("../math/Vec3");
        A("../math/Mat3");
        var i = A("./Equation");
        t.prototype = new i();
        t.prototype.constructor = t;
        t.prototype.computeB = function (A) {
          this.a;
          var e = this.b;
          this.bi;
          this.bj;
          var t = this.axisA;
          var n = this.axisB;
          var i = this.jacobianElementA;
          var r = this.jacobianElementB;
          i.rotational.copy(t);
          n.negate(r.rotational);
          return (
            -(this.computeGW() - this.targetVelocity) * e -
            A * this.computeGiMf()
          );
        };
      },
      {
        "../math/Mat3": 27,
        "../math/Vec3": 30,
        "./Equation": 20,
      },
    ],
    24: [
      function (A, e) {
        function t(A, e, i) {
          i = n.defaults(i, {
            friction: 0.3,
            restitution: 0.3,
            contactEquationStiffness: 10000000,
            contactEquationRelaxation: 3,
            frictionEquationStiffness: 10000000,
            frictionEquationRelaxation: 3,
          });
          this.id = t.idCounter++;
          this.materials = [A, e];
          this.friction = i.friction;
          this.restitution = i.restitution;
          this.contactEquationStiffness = i.contactEquationStiffness;
          this.contactEquationRelaxation = i.contactEquationRelaxation;
          this.frictionEquationStiffness = i.frictionEquationStiffness;
          this.frictionEquationRelaxation = i.frictionEquationRelaxation;
        }
        var n = A("../utils/Utils");
        e.exports = t;
        t.idCounter = 0;
      },
      {
        "../utils/Utils": 53,
      },
    ],
    25: [
      function (A, e) {
        function t(A) {
          var e = "";
          if (typeof (A = A || {}) == "string") {
            e = A;
            A = {};
          } else if (typeof A == "object") {
            e = "";
          }
          this.name = e;
          this.id = t.idCounter++;
          this.friction = A.friction !== undefined ? A.friction : -1;
          this.restitution = A.restitution !== undefined ? A.restitution : -1;
        }
        e.exports = t;
        t.idCounter = 0;
      },
      {},
    ],
    26: [
      function (A, e) {
        function t() {
          this.spatial = new n();
          this.rotational = new n();
        }
        e.exports = t;
        var n = A("./Vec3");
        t.prototype.multiplyElement = function (A) {
          return (
            A.spatial.dot(this.spatial) + A.rotational.dot(this.rotational)
          );
        };
        t.prototype.multiplyVectors = function (A, e) {
          return A.dot(this.spatial) + e.dot(this.rotational);
        };
      },
      {
        "./Vec3": 30,
      },
    ],
    27: [
      function (A, e) {
        function t(A) {
          this.elements = A || [0, 0, 0, 0, 0, 0, 0, 0, 0];
        }
        e.exports = t;
        var n = A("./Vec3");
        t.prototype.identity = function () {
          var A = this.elements;
          A[0] = 1;
          A[1] = 0;
          A[2] = 0;
          A[3] = 0;
          A[4] = 1;
          A[5] = 0;
          A[6] = 0;
          A[7] = 0;
          A[8] = 1;
        };
        t.prototype.setZero = function () {
          var A = this.elements;
          A[0] = 0;
          A[1] = 0;
          A[2] = 0;
          A[3] = 0;
          A[4] = 0;
          A[5] = 0;
          A[6] = 0;
          A[7] = 0;
          A[8] = 0;
        };
        t.prototype.setTrace = function (A) {
          var e = this.elements;
          e[0] = A.x;
          e[4] = A.y;
          e[8] = A.z;
        };
        t.prototype.getTrace = function (A) {
          A = A || new n();
          var e = this.elements;
          A.x = e[0];
          A.y = e[4];
          A.z = e[8];
        };
        t.prototype.vmult = function (A, e) {
          e = e || new n();
          var t = this.elements;
          var i = A.x;
          var r = A.y;
          var o = A.z;
          e.x = t[0] * i + t[1] * r + t[2] * o;
          e.y = t[3] * i + t[4] * r + t[5] * o;
          e.z = t[6] * i + t[7] * r + t[8] * o;
          return e;
        };
        t.prototype.smult = function (A) {
          for (var e = 0; e < this.elements.length; e++) {
            this.elements[e] *= A;
          }
        };
        t.prototype.mmult = function (A, e) {
          var n = e || new t();
          for (var i = 0; i < 3; i++) {
            for (var r = 0; r < 3; r++) {
              var o = 0;
              for (var s = 0; s < 3; s++) {
                o += A.elements[i + s * 3] * this.elements[s + r * 3];
              }
              n.elements[i + r * 3] = o;
            }
          }
          return n;
        };
        t.prototype.scale = function (A, e) {
          e = e || new t();
          var n = this.elements;
          var i = e.elements;
          for (var r = 0; r !== 3; r++) {
            i[r * 3 + 0] = A.x * n[r * 3 + 0];
            i[r * 3 + 1] = A.y * n[r * 3 + 1];
            i[r * 3 + 2] = A.z * n[r * 3 + 2];
          }
          return e;
        };
        t.prototype.solve = function (A, e) {
          e = e || new n();
          var t = [];
          for (var i = 0; i < 12; i++) {
            t.push(0);
          }
          var r;
          for (i = 0; i < 3; i++) {
            for (r = 0; r < 3; r++) {
              t[i + r * 4] = this.elements[i + r * 3];
            }
          }
          t[3] = A.x;
          t[7] = A.y;
          t[11] = A.z;
          var o;
          var s;
          var a = 3;
          var B = a;
          do {
            if (t[(i = B - a) + i * 4] === 0) {
              for (r = i + 1; B > r; r++) {
                if (t[i + r * 4] !== 0) {
                  o = 4;
                  do {
                    t[(s = 4 - o) + i * 4] += t[s + r * 4];
                  } while (--o);
                  break;
                }
              }
            }
            if (t[i + i * 4] !== 0) {
              for (r = i + 1; B > r; r++) {
                var c = t[i + r * 4] / t[i + i * 4];
                o = 4;
                do {
                  t[(s = 4 - o) + r * 4] =
                    i >= s ? 0 : t[s + r * 4] - t[s + i * 4] * c;
                } while (--o);
              }
            }
          } while (--a);
          e.z = t[11] / t[10];
          e.y = (t[7] - t[6] * e.z) / t[5];
          e.x = (t[3] - t[2] * e.z - t[1] * e.y) / t[0];
          if (
            isNaN(e.x) ||
            isNaN(e.y) ||
            isNaN(e.z) ||
            e.x === Infinity ||
            e.y === Infinity ||
            e.z === Infinity
          ) {
            throw (
              "Could not solve equation! Got x=[" +
              e.toString() +
              "], b=[" +
              A.toString() +
              "], A=[" +
              this.toString() +
              "]"
            );
          }
          return e;
        };
        t.prototype.e = function (A, e, t) {
          if (t === undefined) {
            return this.elements[e + A * 3];
          } else {
            this.elements[e + A * 3] = t;
            return;
          }
        };
        t.prototype.copy = function (A) {
          for (var e = 0; e < A.elements.length; e++) {
            this.elements[e] = A.elements[e];
          }
          return this;
        };
        t.prototype.toString = function () {
          var A = "";
          for (var e = 0; e < 9; e++) {
            A += this.elements[e] + ",";
          }
          return A;
        };
        t.prototype.reverse = function (A) {
          A = A || new t();
          var e = [];
          for (var n = 0; n < 18; n++) {
            e.push(0);
          }
          var i;
          for (n = 0; n < 3; n++) {
            for (i = 0; i < 3; i++) {
              e[n + i * 6] = this.elements[n + i * 3];
            }
          }
          e[3] = 1;
          e[9] = 0;
          e[15] = 0;
          e[4] = 0;
          e[10] = 1;
          e[16] = 0;
          e[5] = 0;
          e[11] = 0;
          e[17] = 1;
          var r;
          var o;
          var s = 3;
          var a = s;
          do {
            if (e[(n = a - s) + n * 6] === 0) {
              for (i = n + 1; a > i; i++) {
                if (e[n + i * 6] !== 0) {
                  r = 6;
                  do {
                    e[(o = 6 - r) + n * 6] += e[o + i * 6];
                  } while (--r);
                  break;
                }
              }
            }
            if (e[n + n * 6] !== 0) {
              for (i = n + 1; a > i; i++) {
                var B = e[n + i * 6] / e[n + n * 6];
                r = 6;
                do {
                  e[(o = 6 - r) + i * 6] =
                    n >= o ? 0 : e[o + i * 6] - e[o + n * 6] * B;
                } while (--r);
              }
            }
          } while (--s);
          n = 2;
          do {
            i = n - 1;
            do {
              B = e[n + i * 6] / e[n + n * 6];
              r = 6;
              do {
                e[(o = 6 - r) + i * 6] = e[o + i * 6] - e[o + n * 6] * B;
              } while (--r);
            } while (i--);
          } while (--n);
          n = 2;
          do {
            B = 1 / e[n + n * 6];
            r = 6;
            do {
              e[(o = 6 - r) + n * 6] = e[o + n * 6] * B;
            } while (--r);
          } while (n--);
          n = 2;
          do {
            i = 2;
            do {
              o = e[3 + i + n * 6];
              if (isNaN(o) || o === Infinity) {
                throw "Could not reverse! A=[" + this.toString() + "]";
              }
              A.e(n, i, o);
            } while (i--);
          } while (n--);
          return A;
        };
        t.prototype.setRotationFromQuaternion = function (A) {
          var e = A.x;
          var t = A.y;
          var n = A.z;
          var i = A.w;
          var r = e + e;
          var o = t + t;
          var s = n + n;
          var a = e * r;
          var B = e * o;
          var c = e * s;
          var g = t * o;
          var E = t * s;
          var Q = n * s;
          var u = i * r;
          var l = i * o;
          var h = i * s;
          var w = this.elements;
          w[0] = 1 - (g + Q);
          w[1] = B - h;
          w[2] = c + l;
          w[3] = B + h;
          w[4] = 1 - (a + Q);
          w[5] = E - u;
          w[6] = c - l;
          w[7] = E + u;
          w[8] = 1 - (a + g);
          return this;
        };
        t.prototype.transpose = function (A) {
          var e = (A = A || new t()).elements;
          var n = this.elements;
          for (var i = 0; i !== 3; i++) {
            for (var r = 0; r !== 3; r++) {
              e[i * 3 + r] = n[r * 3 + i];
            }
          }
          return A;
        };
      },
      {
        "./Vec3": 30,
      },
    ],
    28: [
      function (A, e) {
        function t(A, e, t, n) {
          this.x = A !== undefined ? A : 0;
          this.y = e !== undefined ? e : 0;
          this.z = t !== undefined ? t : 0;
          this.w = n !== undefined ? n : 1;
        }
        e.exports = t;
        var n = A("./Vec3");
        t.prototype.set = function (A, e, t, n) {
          this.x = A;
          this.y = e;
          this.z = t;
          this.w = n;
        };
        t.prototype.toString = function () {
          return this.x + "," + this.y + "," + this.z + "," + this.w;
        };
        t.prototype.toArray = function () {
          return [this.x, this.y, this.z, this.w];
        };
        t.prototype.setFromAxisAngle = function (A, e) {
          var t = Math.sin(e * 0.5);
          this.x = A.x * t;
          this.y = A.y * t;
          this.z = A.z * t;
          this.w = Math.cos(e * 0.5);
        };
        t.prototype.toAxisAngle = function (A) {
          A = A || new n();
          this.normalize();
          var e = Math.acos(this.w) * 2;
          var t = Math.sqrt(1 - this.w * this.w);
          if (t < 0.001) {
            A.x = this.x;
            A.y = this.y;
            A.z = this.z;
          } else {
            A.x = this.x / t;
            A.y = this.y / t;
            A.z = this.z / t;
          }
          return [A, e];
        };
        var i = new n();
        var r = new n();
        t.prototype.setFromVectors = function (A, e) {
          if (A.isAntiparallelTo(e)) {
            var t = i;
            var n = r;
            A.tangents(t, n);
            this.setFromAxisAngle(t, Math.PI);
          } else {
            var o = A.cross(e);
            this.x = o.x;
            this.y = o.y;
            this.z = o.z;
            this.w =
              Math.sqrt(Math.pow(A.norm(), 2) * Math.pow(e.norm(), 2)) +
              A.dot(e);
            this.normalize();
          }
        };
        var o = new n();
        var s = new n();
        var a = new n();
        t.prototype.mult = function (A, e) {
          e = e || new t();
          var n = this.w;
          var i = o;
          var r = s;
          var B = a;
          i.set(this.x, this.y, this.z);
          r.set(A.x, A.y, A.z);
          e.w = n * A.w - i.dot(r);
          i.cross(r, B);
          e.x = n * r.x + A.w * i.x + B.x;
          e.y = n * r.y + A.w * i.y + B.y;
          e.z = n * r.z + A.w * i.z + B.z;
          return e;
        };
        t.prototype.inverse = function (A) {
          var e = this.x;
          var n = this.y;
          var i = this.z;
          var r = this.w;
          A = A || new t();
          this.conjugate(A);
          var o = 1 / (e * e + n * n + i * i + r * r);
          A.x *= o;
          A.y *= o;
          A.z *= o;
          A.w *= o;
          return A;
        };
        t.prototype.conjugate = function (A) {
          (A = A || new t()).x = -this.x;
          A.y = -this.y;
          A.z = -this.z;
          A.w = this.w;
          return A;
        };
        t.prototype.normalize = function () {
          var A = Math.sqrt(
            this.x * this.x +
              this.y * this.y +
              this.z * this.z +
              this.w * this.w,
          );
          if (A === 0) {
            this.x = 0;
            this.y = 0;
            this.z = 0;
            this.w = 0;
          } else {
            A = 1 / A;
            this.x *= A;
            this.y *= A;
            this.z *= A;
            this.w *= A;
          }
        };
        t.prototype.normalizeFast = function () {
          var A =
            (3 -
              (this.x * this.x +
                this.y * this.y +
                this.z * this.z +
                this.w * this.w)) /
            2;
          if (A === 0) {
            this.x = 0;
            this.y = 0;
            this.z = 0;
            this.w = 0;
          } else {
            this.x *= A;
            this.y *= A;
            this.z *= A;
            this.w *= A;
          }
        };
        t.prototype.vmult = function (A, e) {
          e = e || new n();
          var t = A.x;
          var i = A.y;
          var r = A.z;
          var o = this.x;
          var s = this.y;
          var a = this.z;
          var B = this.w;
          var c = B * t + s * r - a * i;
          var g = B * i + a * t - o * r;
          var E = B * r + o * i - s * t;
          var Q = -o * t - s * i - a * r;
          e.x = c * B + Q * -o + g * -a - E * -s;
          e.y = g * B + Q * -s + E * -o - c * -a;
          e.z = E * B + Q * -a + c * -s - g * -o;
          return e;
        };
        t.prototype.copy = function (A) {
          this.x = A.x;
          this.y = A.y;
          this.z = A.z;
          this.w = A.w;
          return this;
        };
        t.prototype.toEuler = function (A, e) {
          e = e || "YZX";
          var t;
          var n;
          var i;
          var r = this.x;
          var o = this.y;
          var s = this.z;
          var a = this.w;
          switch (e) {
            case "YZX":
              var B = r * o + s * a;
              if (B > 0.499) {
                t = Math.atan2(r, a) * 2;
                n = Math.PI / 2;
                i = 0;
              }
              if (B < -0.499) {
                t = Math.atan2(r, a) * -2;
                n = -Math.PI / 2;
                i = 0;
              }
              if (isNaN(t)) {
                var c = r * r;
                var g = o * o;
                var E = s * s;
                t = Math.atan2(o * 2 * a - r * 2 * s, 1 - g * 2 - E * 2);
                n = Math.asin(B * 2);
                i = Math.atan2(r * 2 * a - o * 2 * s, 1 - c * 2 - E * 2);
              }
              break;
            default:
              throw new Error("Euler order " + e + " not supported yet.");
          }
          A.y = t;
          A.z = n;
          A.x = i;
        };
        t.prototype.setFromEuler = function (A, e, t, n) {
          n = n || "XYZ";
          var i = Math.cos(A / 2);
          var r = Math.cos(e / 2);
          var o = Math.cos(t / 2);
          var s = Math.sin(A / 2);
          var a = Math.sin(e / 2);
          var B = Math.sin(t / 2);
          if (n === "XYZ") {
            this.x = s * r * o + i * a * B;
            this.y = i * a * o - s * r * B;
            this.z = i * r * B + s * a * o;
            this.w = i * r * o - s * a * B;
          } else if (n === "YXZ") {
            this.x = s * r * o + i * a * B;
            this.y = i * a * o - s * r * B;
            this.z = i * r * B - s * a * o;
            this.w = i * r * o + s * a * B;
          } else if (n === "ZXY") {
            this.x = s * r * o - i * a * B;
            this.y = i * a * o + s * r * B;
            this.z = i * r * B + s * a * o;
            this.w = i * r * o - s * a * B;
          } else if (n === "ZYX") {
            this.x = s * r * o - i * a * B;
            this.y = i * a * o + s * r * B;
            this.z = i * r * B - s * a * o;
            this.w = i * r * o + s * a * B;
          } else if (n === "YZX") {
            this.x = s * r * o + i * a * B;
            this.y = i * a * o + s * r * B;
            this.z = i * r * B - s * a * o;
            this.w = i * r * o - s * a * B;
          } else if (n === "XZY") {
            this.x = s * r * o - i * a * B;
            this.y = i * a * o - s * r * B;
            this.z = i * r * B + s * a * o;
            this.w = i * r * o + s * a * B;
          }
          return this;
        };
        t.prototype.clone = function () {
          return new t(this.x, this.y, this.z, this.w);
        };
      },
      {
        "./Vec3": 30,
      },
    ],
    29: [
      function (A, e) {
        function t(A) {
          A = A || {};
          this.position = new n();
          if (A.position) {
            this.position.copy(A.position);
          }
          this.quaternion = new i();
          if (A.quaternion) {
            this.quaternion.copy(A.quaternion);
          }
        }
        var n = A("./Vec3");
        var i = A("./Quaternion");
        e.exports = t;
        var r = new i();
        t.pointToLocalFrame = function (A, e, t, i) {
          i = i || new n();
          t.vsub(A, i);
          e.conjugate(r);
          r.vmult(i, i);
          return i;
        };
        t.prototype.pointToLocal = function (A, e) {
          return t.pointToLocalFrame(this.position, this.quaternion, A, e);
        };
        t.pointToWorldFrame = function (A, e, t, i) {
          i = i || new n();
          e.vmult(t, i);
          i.vadd(A, i);
          return i;
        };
        t.prototype.pointToWorld = function (A, e) {
          return t.pointToWorldFrame(this.position, this.quaternion, A, e);
        };
        t.prototype.vectorToWorldFrame = function (A, e) {
          e = e || new n();
          this.quaternion.vmult(A, e);
          return e;
        };
        t.vectorToWorldFrame = function (A, e, t) {
          A.vmult(e, t);
          return t;
        };
        t.vectorToLocalFrame = function (A, e, t, i) {
          i = i || new n();
          e.w *= -1;
          e.vmult(t, i);
          e.w *= -1;
          return i;
        };
      },
      {
        "./Quaternion": 28,
        "./Vec3": 30,
      },
    ],
    30: [
      function (A, e) {
        function t(A, e, t) {
          this.x = A || 0;
          this.y = e || 0;
          this.z = t || 0;
        }
        e.exports = t;
        var n = A("./Mat3");
        t.ZERO = new t(0, 0, 0);
        t.UNIT_X = new t(1, 0, 0);
        t.UNIT_Y = new t(0, 1, 0);
        t.UNIT_Z = new t(0, 0, 1);
        t.prototype.cross = function (A, e) {
          var n = A.x;
          var i = A.y;
          var r = A.z;
          var o = this.x;
          var s = this.y;
          var a = this.z;
          (e = e || new t()).x = s * r - a * i;
          e.y = a * n - o * r;
          e.z = o * i - s * n;
          return e;
        };
        t.prototype.set = function (A, e, t) {
          this.x = A;
          this.y = e;
          this.z = t;
          return this;
        };
        t.prototype.setZero = function () {
          this.x = this.y = this.z = 0;
        };
        t.prototype.vadd = function (A, e) {
          if (e) {
            e.x = A.x + this.x;
            e.y = A.y + this.y;
            e.z = A.z + this.z;
            return;
          } else {
            return new t(this.x + A.x, this.y + A.y, this.z + A.z);
          }
        };
        t.prototype.vsub = function (A, e) {
          if (e) {
            e.x = this.x - A.x;
            e.y = this.y - A.y;
            e.z = this.z - A.z;
            return;
          } else {
            return new t(this.x - A.x, this.y - A.y, this.z - A.z);
          }
        };
        t.prototype.crossmat = function () {
          return new n([
            0,
            -this.z,
            this.y,
            this.z,
            0,
            -this.x,
            -this.y,
            this.x,
            0,
          ]);
        };
        t.prototype.normalize = function () {
          var A = this.x;
          var e = this.y;
          var t = this.z;
          var n = Math.sqrt(A * A + e * e + t * t);
          if (n > 0) {
            var i = 1 / n;
            this.x *= i;
            this.y *= i;
            this.z *= i;
          } else {
            this.x = 0;
            this.y = 0;
            this.z = 0;
          }
          return n;
        };
        t.prototype.unit = function (A) {
          A = A || new t();
          var e = this.x;
          var n = this.y;
          var i = this.z;
          var r = Math.sqrt(e * e + n * n + i * i);
          if (r > 0) {
            r = 1 / r;
            A.x = e * r;
            A.y = n * r;
            A.z = i * r;
          } else {
            A.x = 1;
            A.y = 0;
            A.z = 0;
          }
          return A;
        };
        t.prototype.norm = function () {
          var A = this.x;
          var e = this.y;
          var t = this.z;
          return Math.sqrt(A * A + e * e + t * t);
        };
        t.prototype.length = t.prototype.norm;
        t.prototype.norm2 = function () {
          return this.dot(this);
        };
        t.prototype.lengthSquared = t.prototype.norm2;
        t.prototype.distanceTo = function (A) {
          var e = this.x;
          var t = this.y;
          var n = this.z;
          var i = A.x;
          var r = A.y;
          var o = A.z;
          return Math.sqrt(
            (i - e) * (i - e) + (r - t) * (r - t) + (o - n) * (o - n),
          );
        };
        t.prototype.distanceSquared = function (A) {
          var e = this.x;
          var t = this.y;
          var n = this.z;
          var i = A.x;
          var r = A.y;
          var o = A.z;
          return (i - e) * (i - e) + (r - t) * (r - t) + (o - n) * (o - n);
        };
        t.prototype.mult = function (A, e) {
          e = e || new t();
          var n = this.x;
          var i = this.y;
          var r = this.z;
          e.x = A * n;
          e.y = A * i;
          e.z = A * r;
          return e;
        };
        t.prototype.scale = t.prototype.mult;
        t.prototype.dot = function (A) {
          return this.x * A.x + this.y * A.y + this.z * A.z;
        };
        t.prototype.isZero = function () {
          return this.x === 0 && this.y === 0 && this.z === 0;
        };
        t.prototype.negate = function (A) {
          (A = A || new t()).x = -this.x;
          A.y = -this.y;
          A.z = -this.z;
          return A;
        };
        var i = new t();
        var r = new t();
        t.prototype.tangents = function (A, e) {
          var t = this.norm();
          if (t > 0) {
            var n = i;
            var o = 1 / t;
            n.set(this.x * o, this.y * o, this.z * o);
            var s = r;
            if (Math.abs(n.x) < 0.9) {
              s.set(1, 0, 0);
              n.cross(s, A);
            } else {
              s.set(0, 1, 0);
              n.cross(s, A);
            }
            n.cross(A, e);
          } else {
            A.set(1, 0, 0);
            e.set(0, 1, 0);
          }
        };
        t.prototype.toString = function () {
          return this.x + "," + this.y + "," + this.z;
        };
        t.prototype.toArray = function () {
          return [this.x, this.y, this.z];
        };
        t.prototype.copy = function (A) {
          this.x = A.x;
          this.y = A.y;
          this.z = A.z;
          return this;
        };
        t.prototype.lerp = function (A, e, t) {
          var n = this.x;
          var i = this.y;
          var r = this.z;
          t.x = n + (A.x - n) * e;
          t.y = i + (A.y - i) * e;
          t.z = r + (A.z - r) * e;
        };
        t.prototype.almostEquals = function (A, e = 0.000001) {
          return (
            !(Math.abs(this.x - A.x) > e) &&
            !(Math.abs(this.y - A.y) > e) &&
            !(Math.abs(this.z - A.z) > e)
          );
        };
        t.prototype.almostZero = function (A = 0.000001) {
          return (
            !(Math.abs(this.x) > A) &&
            !(Math.abs(this.y) > A) &&
            !(Math.abs(this.z) > A)
          );
        };
        var o = new t();
        t.prototype.isAntiparallelTo = function (A, e) {
          this.negate(o);
          return o.almostEquals(A, e);
        };
        t.prototype.clone = function () {
          return new t(this.x, this.y, this.z);
        };
      },
      {
        "./Mat3": 27,
      },
    ],
    31: [
      function (A, e) {
        function t(A) {
          A = A || {};
          n.apply(this);
          this.id = t.idCounter++;
          this.world = null;
          this.preStep = null;
          this.postStep = null;
          this.vlambda = new i();
          this.collisionFilterGroup =
            typeof A.collisionFilterGroup == "number"
              ? A.collisionFilterGroup
              : 1;
          this.collisionFilterMask =
            typeof A.collisionFilterMask == "number"
              ? A.collisionFilterMask
              : 1;
          this.collisionResponse = true;
          this.position = new i();
          if (A.position) {
            this.position.copy(A.position);
          }
          this.previousPosition = new i();
          this.initPosition = new i();
          this.velocity = new i();
          if (A.velocity) {
            this.velocity.copy(A.velocity);
          }
          this.initVelocity = new i();
          this.force = new i();
          var e = typeof A.mass == "number" ? A.mass : 0;
          this.mass = e;
          this.invMass = e > 0 ? 1 / e : 0;
          this.material = A.material || null;
          this.linearDamping =
            typeof A.linearDamping == "number" ? A.linearDamping : 0.01;
          this.type = e <= 0 ? t.STATIC : t.DYNAMIC;
          if (typeof A.type == typeof t.STATIC) {
            this.type = A.type;
          }
          this.allowSleep = A.allowSleep === undefined || A.allowSleep;
          this.sleepState = 0;
          this.sleepSpeedLimit =
            A.sleepSpeedLimit !== undefined ? A.sleepSpeedLimit : 0.1;
          this.sleepTimeLimit =
            A.sleepTimeLimit !== undefined ? A.sleepTimeLimit : 1;
          this.timeLastSleepy = 0;
          this._wakeUpAfterNarrowphase = false;
          this.torque = new i();
          this.quaternion = new o();
          if (A.quaternion) {
            this.quaternion.copy(A.quaternion);
          }
          this.initQuaternion = new o();
          this.angularVelocity = new i();
          if (A.angularVelocity) {
            this.angularVelocity.copy(A.angularVelocity);
          }
          this.initAngularVelocity = new i();
          this.interpolatedPosition = new i();
          this.interpolatedQuaternion = new o();
          this.shapes = [];
          this.shapeOffsets = [];
          this.shapeOrientations = [];
          this.inertia = new i();
          this.invInertia = new i();
          this.invInertiaWorld = new r();
          this.invMassSolve = 0;
          this.invInertiaSolve = new i();
          this.invInertiaWorldSolve = new r();
          this.fixedRotation = A.fixedRotation !== undefined && A.fixedRotation;
          this.angularDamping =
            A.angularDamping !== undefined ? A.angularDamping : 0.01;
          this.aabb = new s();
          this.aabbNeedsUpdate = true;
          this.wlambda = new i();
          if (A.shape) {
            this.addShape(A.shape);
          }
          this.updateMassProperties();
        }
        e.exports = t;
        var n = A("../utils/EventTarget");
        A("../shapes/Shape");
        var i = A("../math/Vec3");
        var r = A("../math/Mat3");
        var o = A("../math/Quaternion");
        A("../material/Material");
        var s = A("../collision/AABB");
        var a = A("../shapes/Box");
        t.prototype = new n();
        t.prototype.constructor = t;
        t.DYNAMIC = 1;
        t.STATIC = 2;
        t.KINEMATIC = 4;
        t.AWAKE = 0;
        t.SLEEPY = 1;
        t.SLEEPING = 2;
        t.idCounter = 0;
        t.prototype.wakeUp = function () {
          var A = this.sleepState;
          this.sleepState = 0;
          if (A === t.SLEEPING) {
            this.dispatchEvent({
              type: "wakeup",
            });
          }
        };
        t.prototype.sleep = function () {
          this.sleepState = t.SLEEPING;
          this.velocity.set(0, 0, 0);
          this.angularVelocity.set(0, 0, 0);
        };
        t.sleepyEvent = {
          type: "sleepy",
        };
        t.sleepEvent = {
          type: "sleep",
        };
        t.prototype.sleepTick = function (A) {
          if (this.allowSleep) {
            var e = this.sleepState;
            var n = this.velocity.norm2() + this.angularVelocity.norm2();
            var i = Math.pow(this.sleepSpeedLimit, 2);
            if (e === t.AWAKE && i > n) {
              this.sleepState = t.SLEEPY;
              this.timeLastSleepy = A;
              this.dispatchEvent(t.sleepyEvent);
            } else if (e === t.SLEEPY && n > i) {
              this.wakeUp();
            } else if (
              e === t.SLEEPY &&
              A - this.timeLastSleepy > this.sleepTimeLimit
            ) {
              this.sleep();
              this.dispatchEvent(t.sleepEvent);
            }
          }
        };
        t.prototype.updateSolveMassProperties = function () {
          if (this.sleepState === t.SLEEPING || this.type === t.KINEMATIC) {
            this.invMassSolve = 0;
            this.invInertiaSolve.setZero();
            this.invInertiaWorldSolve.setZero();
          } else {
            this.invMassSolve = this.invMass;
            this.invInertiaSolve.copy(this.invInertia);
            this.invInertiaWorldSolve.copy(this.invInertiaWorld);
          }
        };
        t.prototype.pointToLocalFrame = function (A, e) {
          e = e || new i();
          A.vsub(this.position, e);
          this.quaternion.conjugate().vmult(e, e);
          return e;
        };
        t.prototype.vectorToLocalFrame = function (A, e) {
          e = e || new i();
          this.quaternion.conjugate().vmult(A, e);
          return e;
        };
        t.prototype.pointToWorldFrame = function (A, e) {
          e = e || new i();
          this.quaternion.vmult(A, e);
          e.vadd(this.position, e);
          return e;
        };
        t.prototype.vectorToWorldFrame = function (A, e) {
          e = e || new i();
          this.quaternion.vmult(A, e);
          return e;
        };
        var B = new i();
        var c = new o();
        t.prototype.addShape = function (A, e, t) {
          var n = new i();
          var r = new o();
          if (e) {
            n.copy(e);
          }
          if (t) {
            r.copy(t);
          }
          this.shapes.push(A);
          this.shapeOffsets.push(n);
          this.shapeOrientations.push(r);
          this.updateMassProperties();
          this.updateBoundingRadius();
          this.aabbNeedsUpdate = true;
          return this;
        };
        t.prototype.updateBoundingRadius = function () {
          var A = this.shapes;
          var e = this.shapeOffsets;
          for (var t = A.length, n = 0, i = 0; i !== t; i++) {
            var r = A[i];
            r.updateBoundingSphereRadius();
            var o = e[i].norm();
            var s = r.boundingSphereRadius;
            if (o + s > n) {
              n = o + s;
            }
          }
          this.boundingRadius = n;
        };
        var g = new s();
        t.prototype.computeAABB = function () {
          var A = this.shapes;
          var e = this.shapeOffsets;
          var t = this.shapeOrientations;
          for (
            var n = A.length,
              i = B,
              r = c,
              o = this.quaternion,
              s = this.aabb,
              a = g,
              E = 0;
            E !== n;
            E++
          ) {
            var Q = A[E];
            t[E].mult(o, r);
            r.vmult(e[E], i);
            i.vadd(this.position, i);
            Q.calculateWorldAABB(i, r, a.lowerBound, a.upperBound);
            if (E === 0) {
              s.copy(a);
            } else {
              s.extend(a);
            }
          }
          this.aabbNeedsUpdate = false;
        };
        var E = new r();
        var Q = new r();
        new r();
        t.prototype.updateInertiaWorld = function (A) {
          var e = this.invInertia;
          if (e.x !== e.y || e.y !== e.z || A) {
            var t = E;
            var n = Q;
            t.setRotationFromQuaternion(this.quaternion);
            t.transpose(n);
            t.scale(e, t);
            t.mmult(n, this.invInertiaWorld);
          }
        };
        var u = new i();
        var l = new i();
        t.prototype.applyForce = function (A, e) {
          if (this.type === t.DYNAMIC) {
            var n = u;
            e.vsub(this.position, n);
            var i = l;
            n.cross(A, i);
            this.force.vadd(A, this.force);
            this.torque.vadd(i, this.torque);
          }
        };
        var h = new i();
        var w = new i();
        t.prototype.applyLocalForce = function (A, e) {
          if (this.type === t.DYNAMIC) {
            var n = h;
            var i = w;
            this.vectorToWorldFrame(A, n);
            this.pointToWorldFrame(e, i);
            this.applyForce(n, i);
          }
        };
        var C = new i();
        var I = new i();
        var M = new i();
        t.prototype.applyImpulse = function (A, e) {
          if (this.type === t.DYNAMIC) {
            var n = C;
            e.vsub(this.position, n);
            var i = I;
            i.copy(A);
            i.mult(this.invMass, i);
            this.velocity.vadd(i, this.velocity);
            var r = M;
            n.cross(A, r);
            this.invInertiaWorld.vmult(r, r);
            this.angularVelocity.vadd(r, this.angularVelocity);
          }
        };
        var d = new i();
        var p = new i();
        t.prototype.applyLocalImpulse = function (A, e) {
          if (this.type === t.DYNAMIC) {
            var n = d;
            var i = p;
            this.vectorToWorldFrame(A, n);
            this.pointToWorldFrame(e, i);
            this.applyImpulse(n, i);
          }
        };
        var m = new i();
        t.prototype.updateMassProperties = function () {
          var A = m;
          this.invMass = this.mass > 0 ? 1 / this.mass : 0;
          var e = this.inertia;
          var t = this.fixedRotation;
          this.computeAABB();
          A.set(
            (this.aabb.upperBound.x - this.aabb.lowerBound.x) / 2,
            (this.aabb.upperBound.y - this.aabb.lowerBound.y) / 2,
            (this.aabb.upperBound.z - this.aabb.lowerBound.z) / 2,
          );
          a.calculateInertia(A, this.mass, e);
          this.invInertia.set(
            e.x > 0 && !t ? 1 / e.x : 0,
            e.y > 0 && !t ? 1 / e.y : 0,
            e.z > 0 && !t ? 1 / e.z : 0,
          );
          this.updateInertiaWorld(true);
        };
        t.prototype.getVelocityAtWorldPoint = function (A, e) {
          var t = new i();
          A.vsub(this.position, t);
          this.angularVelocity.cross(t, e);
          this.velocity.vadd(e, e);
          return e;
        };
      },
      {
        "../collision/AABB": 3,
        "../material/Material": 25,
        "../math/Mat3": 27,
        "../math/Quaternion": 28,
        "../math/Vec3": 30,
        "../shapes/Box": 37,
        "../shapes/Shape": 43,
        "../utils/EventTarget": 49,
      },
    ],
    32: [
      function (A, e) {
        function t(A) {
          this.chassisBody = A.chassisBody;
          this.wheelInfos = [];
          this.sliding = false;
          this.world = null;
          this.indexRightAxis =
            A.indexRightAxis !== undefined ? A.indexRightAxis : 1;
          this.indexForwardAxis =
            A.indexForwardAxis !== undefined ? A.indexForwardAxis : 0;
          this.indexUpAxis = A.indexUpAxis !== undefined ? A.indexUpAxis : 2;
        }
        function n(A, e, t, n, r) {
          var o = 0;
          var s = t;
          var a = I;
          var B = M;
          var c = d;
          A.getVelocityAtWorldPoint(s, a);
          e.getVelocityAtWorldPoint(s, B);
          a.vsub(B, c);
          if ((o = -n.dot(c) * (1 / (i(A, t, n) + i(e, t, n)))) > r) {
            o = r;
          }
          if (-r > o) {
            o = -r;
          }
          return o;
        }
        function i(A, e, t) {
          var n = p;
          var i = m;
          var r = f;
          var o = F;
          e.vsub(A.position, n);
          n.cross(t, i);
          A.invInertiaWorld.vmult(i, o);
          o.cross(n, r);
          return A.invMass + t.dot(r);
        }
        function r(A, e, t, n, i, r) {
          if (i.norm2() > 1.1) {
            return 0;
          }
          var o = D;
          var s = Y;
          var a = N;
          A.getVelocityAtWorldPoint(e, o);
          t.getVelocityAtWorldPoint(n, s);
          o.vsub(s, a);
          return i.dot(a) * -0.2 * (1 / (A.invMass + t.invMass));
        }
        A("./Body");
        var o = A("../math/Vec3");
        var s = A("../math/Quaternion");
        A("../collision/RaycastResult");
        var a = A("../collision/Ray");
        var B = A("../objects/WheelInfo");
        e.exports = t;
        new o();
        new o();
        new o();
        var c = new o();
        var g = new o();
        var E = new o();
        new a();
        t.prototype.addWheel = function (A) {
          var e = new B((A = A || {}));
          var t = this.wheelInfos.length;
          this.wheelInfos.push(e);
          return t;
        };
        t.prototype.setSteeringValue = function (A, e) {
          this.wheelInfos[e].steering = A;
        };
        new o();
        t.prototype.applyEngineForce = function (A, e) {
          this.wheelInfos[e].engineForce = A;
        };
        t.prototype.setBrake = function (A, e) {
          this.wheelInfos[e].brake = A;
        };
        t.prototype.addToWorld = function (A) {
          this.constraints;
          A.add(this.chassisBody);
          var e = this;
          this.preStepCallback = function () {
            e.updateVehicle(A.dt);
          };
          A.addEventListener("preStep", this.preStepCallback);
          this.world = A;
        };
        t.prototype.getVehicleAxisWorld = function (A, e) {
          e.set(A === 0 ? 1 : 0, A === 1 ? 1 : 0, A === 2 ? 1 : 0);
          this.chassisBody.vectorToWorldFrame(e, e);
        };
        t.prototype.updateVehicle = function (A) {
          var e = this.wheelInfos;
          for (var t = e.length, n = this.chassisBody, i = 0; t > i; i++) {
            this.updateWheelTransform(i);
          }
          this.currentVehicleSpeedKmHour = n.velocity.norm() * 3.6;
          var r = new o();
          this.getVehicleAxisWorld(this.indexForwardAxis, r);
          if (r.dot(n.velocity) < 0) {
            this.currentVehicleSpeedKmHour *= -1;
          }
          i = 0;
          for (; t > i; i++) {
            this.castRay(e[i]);
          }
          this.updateSuspension(A);
          var s = new o();
          var a = new o();
          for (i = 0; t > i; i++) {
            var B = (Q = e[i]).suspensionForce;
            if (B > Q.maxSuspensionForce) {
              B = Q.maxSuspensionForce;
            }
            Q.raycastResult.hitNormalWorld.scale(B * A, s);
            Q.raycastResult.hitPointWorld.vsub(n.position, a);
            n.applyImpulse(s, Q.raycastResult.hitPointWorld);
          }
          this.updateFriction(A);
          var c = new o();
          var g = new o();
          var E = new o();
          for (i = 0; t > i; i++) {
            var Q = e[i];
            n.getVelocityAtWorldPoint(Q.chassisConnectionPointWorld, E);
            var u = 1;
            switch (this.indexUpAxis) {
              case 1:
                u = -1;
            }
            if (Q.isInContact) {
              this.getVehicleAxisWorld(this.indexForwardAxis, g);
              var l = g.dot(Q.raycastResult.hitNormalWorld);
              Q.raycastResult.hitNormalWorld.scale(l, c);
              g.vsub(c, g);
              var h = g.dot(E);
              Q.deltaRotation = (u * h * A) / Q.radius;
            }
            if (
              (!!Q.sliding || !Q.isInContact) &&
              Q.engineForce !== 0 &&
              !!Q.useCustomSlidingRotationalSpeed
            ) {
              Q.deltaRotation =
                (Q.engineForce > 0 ? 1 : -1) *
                Q.customSlidingRotationalSpeed *
                A;
            }
            if (Math.abs(Q.brake) > Math.abs(Q.engineForce)) {
              Q.deltaRotation = 0;
            }
            Q.rotation += Q.deltaRotation;
            Q.deltaRotation *= 0.99;
          }
        };
        t.prototype.updateSuspension = function () {
          var A = this.chassisBody.mass;
          var e = this.wheelInfos;
          for (var t = e.length, n = 0; t > n; n++) {
            var i = e[n];
            if (i.isInContact) {
              var r;
              var o = i.suspensionRestLength - i.suspensionLength;
              r = i.suspensionStiffness * o * i.clippedInvContactDotSuspension;
              var s = i.suspensionRelativeVelocity;
              r -= (s < 0 ? i.dampingCompression : i.dampingRelaxation) * s;
              i.suspensionForce = r * A;
              if (i.suspensionForce < 0) {
                i.suspensionForce = 0;
              }
            } else {
              i.suspensionForce = 0;
            }
          }
        };
        t.prototype.removeFromWorld = function (A) {
          this.constraints;
          A.remove(this.chassisBody);
          A.removeEventListener("preStep", this.preStepCallback);
          this.world = null;
        };
        var Q = new o();
        var u = new o();
        t.prototype.castRay = function (A) {
          var e = Q;
          var t = u;
          this.updateWheelTransformWorld(A);
          var n = this.chassisBody;
          var i = -1;
          var r = A.suspensionRestLength + A.radius;
          A.directionWorld.scale(r, e);
          var s = A.chassisConnectionPointWorld;
          s.vadd(e, t);
          var a = A.raycastResult;
          a.reset();
          var B = n.collisionResponse;
          n.collisionResponse = false;
          this.world.rayTest(s, t, a);
          n.collisionResponse = B;
          var c = a.body;
          A.raycastResult.groundObject = 0;
          if (c) {
            i = a.distance;
            A.raycastResult.hitNormalWorld = a.hitNormalWorld;
            A.isInContact = true;
            var g = a.distance;
            A.suspensionLength = g - A.radius;
            var E = A.suspensionRestLength - A.maxSuspensionTravel;
            var l = A.suspensionRestLength + A.maxSuspensionTravel;
            if (A.suspensionLength < E) {
              A.suspensionLength = E;
            }
            if (A.suspensionLength > l) {
              A.suspensionLength = l;
              A.raycastResult.reset();
            }
            var h = A.raycastResult.hitNormalWorld.dot(A.directionWorld);
            var w = new o();
            n.getVelocityAtWorldPoint(A.raycastResult.hitPointWorld, w);
            var C = A.raycastResult.hitNormalWorld.dot(w);
            if (h >= -0.1) {
              A.suspensionRelativeVelocity = 0;
              A.clippedInvContactDotSuspension = 10;
            } else {
              var I = -1 / h;
              A.suspensionRelativeVelocity = C * I;
              A.clippedInvContactDotSuspension = I;
            }
          } else {
            A.suspensionLength =
              A.suspensionRestLength + A.maxSuspensionTravel * 0;
            A.suspensionRelativeVelocity = 0;
            A.directionWorld.scale(-1, A.raycastResult.hitNormalWorld);
            A.clippedInvContactDotSuspension = 1;
          }
          return i;
        };
        t.prototype.updateWheelTransformWorld = function (A) {
          A.isInContact = false;
          var e = this.chassisBody;
          e.pointToWorldFrame(
            A.chassisConnectionPointLocal,
            A.chassisConnectionPointWorld,
          );
          e.vectorToWorldFrame(A.directionLocal, A.directionWorld);
          e.vectorToWorldFrame(A.axleLocal, A.axleWorld);
        };
        t.prototype.updateWheelTransform = function (A) {
          var e = c;
          var t = g;
          var n = E;
          var i = this.wheelInfos[A];
          this.updateWheelTransformWorld(i);
          i.directionLocal.scale(-1, e);
          t.copy(i.axleLocal);
          e.cross(t, n);
          n.normalize();
          t.normalize();
          var r = i.steering;
          var o = new s();
          o.setFromAxisAngle(e, r);
          var a = new s();
          a.setFromAxisAngle(t, i.rotation);
          var B = i.worldTransform.quaternion;
          this.chassisBody.quaternion.mult(o, B);
          B.mult(a, B);
          B.normalize();
          var Q = i.worldTransform.position;
          Q.copy(i.directionWorld);
          Q.scale(i.suspensionLength, Q);
          Q.vadd(i.chassisConnectionPointWorld, Q);
        };
        var l = [new o(1, 0, 0), new o(0, 1, 0), new o(0, 0, 1)];
        t.prototype.getWheelTransformWorld = function (A) {
          return this.wheelInfos[A].worldTransform;
        };
        var h = new o();
        var w = [];
        var C = [];
        t.prototype.updateFriction = function (A) {
          var e = h;
          var t = this.wheelInfos;
          for (
            var i = t.length, s = this.chassisBody, a = C, B = w, c = 0;
            i > c;
            c++
          ) {
            u = (Y = t[c]).raycastResult.body;
            Y.sideImpulse = 0;
            Y.forwardImpulse = 0;
            a[c] ||= new o();
            B[c] ||= new o();
          }
          for (c = 0; i > c; c++) {
            if ((u = (Y = t[c]).raycastResult.body)) {
              var g = B[c];
              this.getWheelTransformWorld(c).vectorToWorldFrame(
                l[this.indexRightAxis],
                g,
              );
              var E = Y.raycastResult.hitNormalWorld;
              var Q = g.dot(E);
              E.scale(Q, e);
              g.vsub(e, g);
              g.normalize();
              E.cross(g, a[c]);
              a[c].normalize();
              Y.sideImpulse = r(
                s,
                Y.raycastResult.hitPointWorld,
                u,
                Y.raycastResult.hitPointWorld,
                g,
              );
              Y.sideImpulse *= 1;
            }
          }
          this.sliding = false;
          c = 0;
          for (; i > c; c++) {
            var u = (Y = t[c]).raycastResult.body;
            var I = 0;
            Y.slipInfo = 1;
            if (u) {
              var M = Y.brake ? Y.brake : 0;
              I = n(s, u, Y.raycastResult.hitPointWorld, a[c], M);
              var d = M / (I += Y.engineForce * A);
              Y.slipInfo *= d;
            }
            Y.forwardImpulse = 0;
            Y.skidInfo = 1;
            if (u) {
              Y.skidInfo = 1;
              var p = Y.suspensionForce * A * Y.frictionSlip;
              var m = p * p;
              Y.forwardImpulse = I;
              var f = Y.forwardImpulse * 0.5;
              var F = Y.sideImpulse * 1;
              var D = f * f + F * F;
              Y.sliding = false;
              if (D > m) {
                this.sliding = true;
                Y.sliding = true;
                d = p / Math.sqrt(D);
                Y.skidInfo *= d;
              }
            }
          }
          if (this.sliding) {
            for (c = 0; i > c; c++) {
              if ((Y = t[c]).sideImpulse !== 0 && Y.skidInfo < 1) {
                Y.forwardImpulse *= Y.skidInfo;
                Y.sideImpulse *= Y.skidInfo;
              }
            }
          }
          for (c = 0; i > c; c++) {
            var Y = t[c];
            var N = new o();
            N.copy(Y.raycastResult.hitPointWorld);
            if (Y.forwardImpulse !== 0) {
              var y = new o();
              a[c].scale(Y.forwardImpulse, y);
              s.applyImpulse(y, N);
            }
            if (Y.sideImpulse !== 0) {
              u = Y.raycastResult.body;
              var U = new o();
              U.copy(Y.raycastResult.hitPointWorld);
              var T = new o();
              B[c].scale(Y.sideImpulse, T);
              s.pointToLocalFrame(N, N);
              N["xyz"[this.indexUpAxis]] *= Y.rollInfluence;
              s.pointToWorldFrame(N, N);
              s.applyImpulse(T, N);
              T.scale(-1, T);
              u.applyImpulse(T, U);
            }
          }
        };
        var I = new o();
        var M = new o();
        var d = new o();
        var p = new o();
        var m = new o();
        var f = new o();
        var F = new o();
        var D = new o();
        var Y = new o();
        var N = new o();
      },
      {
        "../collision/Ray": 9,
        "../collision/RaycastResult": 10,
        "../math/Quaternion": 28,
        "../math/Vec3": 30,
        "../objects/WheelInfo": 36,
        "./Body": 31,
      },
    ],
    33: [
      function (A, e) {
        function t(A) {
          this.wheelBodies = [];
          this.coordinateSystem =
            A.coordinateSystem === undefined
              ? new o(1, 2, 3)
              : A.coordinateSystem.clone();
          this.chassisBody = A.chassisBody;
          if (!this.chassisBody) {
            var e = new r(new o(5, 2, 0.5));
            this.chassisBody = new n(1, e);
          }
          this.constraints = [];
          this.wheelAxes = [];
          this.wheelForces = [];
        }
        var n = A("./Body");
        var i = A("../shapes/Sphere");
        var r = A("../shapes/Box");
        var o = A("../math/Vec3");
        var s = A("../constraints/HingeConstraint");
        e.exports = t;
        t.prototype.addWheel = function (A) {
          var e = (A = A || {}).body;
          e ||= new n(1, new i(1.2));
          this.wheelBodies.push(e);
          this.wheelForces.push(0);
          new o();
          var t = A.position !== undefined ? A.position.clone() : new o();
          var r = new o();
          this.chassisBody.pointToWorldFrame(t, r);
          e.position.set(r.x, r.y, r.z);
          var a = A.axis !== undefined ? A.axis.clone() : new o(0, 1, 0);
          this.wheelAxes.push(a);
          var B = new s(this.chassisBody, e, {
            pivotA: t,
            axisA: a,
            pivotB: o.ZERO,
            axisB: a,
            collideConnected: false,
          });
          this.constraints.push(B);
          return this.wheelBodies.length - 1;
        };
        t.prototype.setSteeringValue = function (A, e) {
          var t = this.wheelAxes[e];
          var n = Math.cos(A);
          var i = Math.sin(A);
          var r = t.x;
          var o = t.y;
          this.constraints[e].axisA.set(n * r - i * o, i * r + n * o, 0);
        };
        t.prototype.setMotorSpeed = function (A, e) {
          var t = this.constraints[e];
          t.enableMotor();
          t.motorTargetVelocity = A;
        };
        t.prototype.disableMotor = function (A) {
          this.constraints[A].disableMotor();
        };
        var a = new o();
        t.prototype.setWheelForce = function (A, e) {
          this.wheelForces[e] = A;
        };
        t.prototype.applyWheelForce = function (A, e) {
          var t = this.wheelAxes[e];
          var n = this.wheelBodies[e];
          var i = n.torque;
          t.scale(A, a);
          n.vectorToWorldFrame(a, a);
          i.vadd(a, i);
        };
        t.prototype.addToWorld = function (A) {
          var e = this.constraints;
          for (
            var t = this.wheelBodies.concat([this.chassisBody]), n = 0;
            n < t.length;
            n++
          ) {
            A.add(t[n]);
          }
          for (n = 0; n < e.length; n++) {
            A.addConstraint(e[n]);
          }
          A.addEventListener("preStep", this._update.bind(this));
        };
        t.prototype._update = function () {
          for (var A = this.wheelForces, e = 0; e < A.length; e++) {
            this.applyWheelForce(A[e], e);
          }
        };
        t.prototype.removeFromWorld = function (A) {
          var e = this.constraints;
          for (
            var t = this.wheelBodies.concat([this.chassisBody]), n = 0;
            n < t.length;
            n++
          ) {
            A.remove(t[n]);
          }
          for (n = 0; n < e.length; n++) {
            A.removeConstraint(e[n]);
          }
        };
        var B = new o();
        t.prototype.getWheelSpeed = function (A) {
          var e = this.wheelAxes[A];
          var t = this.wheelBodies[A].angularVelocity;
          this.chassisBody.vectorToWorldFrame(e, B);
          return t.dot(B);
        };
      },
      {
        "../constraints/HingeConstraint": 15,
        "../math/Vec3": 30,
        "../shapes/Box": 37,
        "../shapes/Sphere": 44,
        "./Body": 31,
      },
    ],
    34: [
      function (A, e) {
        function t() {
          this.particles = [];
          this.density = 1;
          this.smoothingRadius = 1;
          this.speedOfSound = 1;
          this.viscosity = 0.01;
          this.eps = 0.000001;
          this.pressures = [];
          this.densities = [];
          this.neighbors = [];
        }
        e.exports = t;
        A("../shapes/Shape");
        var n = A("../math/Vec3");
        A("../math/Quaternion");
        A("../shapes/Particle");
        A("../objects/Body");
        A("../material/Material");
        t.prototype.add = function (A) {
          this.particles.push(A);
          if (this.neighbors.length < this.particles.length) {
            this.neighbors.push([]);
          }
        };
        t.prototype.remove = function (A) {
          var e = this.particles.indexOf(A);
          if (e !== -1) {
            this.particles.splice(e, 1);
            if (this.neighbors.length > this.particles.length) {
              this.neighbors.pop();
            }
          }
        };
        var i = new n();
        t.prototype.getNeighbors = function (A, e) {
          for (
            var t = this.particles.length,
              n = A.id,
              r = this.smoothingRadius * this.smoothingRadius,
              o = i,
              s = 0;
            s !== t;
            s++
          ) {
            var a = this.particles[s];
            a.position.vsub(A.position, o);
            if (n !== a.id && o.norm2() < r) {
              e.push(a);
            }
          }
        };
        var r = new n();
        var o = new n();
        var s = new n();
        var a = new n();
        var B = new n();
        var c = new n();
        t.prototype.update = function () {
          for (
            var A = this.particles.length,
              e = r,
              t = this.speedOfSound,
              n = this.eps,
              i = 0;
            i !== A;
            i++
          ) {
            var g = this.particles[i];
            (f = this.neighbors[i]).length = 0;
            this.getNeighbors(g, f);
            f.push(this.particles[i]);
            for (var E = f.length, Q = 0, u = 0; u !== E; u++) {
              g.position.vsub(f[u].position, e);
              var l = e.norm();
              var h = this.w(l);
              Q += f[u].mass * h;
            }
            this.densities[i] = Q;
            this.pressures[i] = t * t * (this.densities[i] - this.density);
          }
          var w = o;
          var C = s;
          var I = a;
          var M = B;
          var d = c;
          for (i = 0; i !== A; i++) {
            var p;
            var m;
            var f;
            var F = this.particles[i];
            w.set(0, 0, 0);
            C.set(0, 0, 0);
            E = (f = this.neighbors[i]).length;
            u = 0;
            for (; u !== E; u++) {
              var D = f[u];
              F.position.vsub(D.position, M);
              var Y = M.norm();
              p =
                -D.mass *
                (this.pressures[i] /
                  (this.densities[i] * this.densities[i] + n) +
                  this.pressures[u] /
                    (this.densities[u] * this.densities[u] + n));
              this.gradw(M, I);
              I.mult(p, I);
              w.vadd(I, w);
              D.velocity.vsub(F.velocity, d);
              d.mult(
                (1 / (0.0001 + this.densities[i] * this.densities[u])) *
                  this.viscosity *
                  D.mass,
                d,
              );
              m = this.nablaw(Y);
              d.mult(m, d);
              C.vadd(d, C);
            }
            C.mult(F.mass, C);
            w.mult(F.mass, w);
            F.force.vadd(C, F.force);
            F.force.vadd(w, F.force);
          }
        };
        t.prototype.w = function (A) {
          var e = this.smoothingRadius;
          return (
            (315 / (Math.PI * 64 * Math.pow(e, 9))) * Math.pow(e * e - A * A, 3)
          );
        };
        t.prototype.gradw = function (A, e) {
          var t = A.norm();
          var n = this.smoothingRadius;
          A.mult(
            (945 / (Math.PI * 32 * Math.pow(n, 9))) *
              Math.pow(n * n - t * t, 2),
            e,
          );
        };
        t.prototype.nablaw = function (A) {
          var e = this.smoothingRadius;
          return (
            (945 / (Math.PI * 32 * Math.pow(e, 9))) *
            (e * e - A * A) *
            (A * 7 * A - e * 3 * e)
          );
        };
      },
      {
        "../material/Material": 25,
        "../math/Quaternion": 28,
        "../math/Vec3": 30,
        "../objects/Body": 31,
        "../shapes/Particle": 41,
        "../shapes/Shape": 43,
      },
    ],
    35: [
      function (A, e) {
        function t(A, e, t) {
          t = t || {};
          this.restLength = typeof t.restLength == "number" ? t.restLength : 1;
          this.stiffness = t.stiffness || 100;
          this.damping = t.damping || 1;
          this.bodyA = A;
          this.bodyB = e;
          this.localAnchorA = new n();
          this.localAnchorB = new n();
          if (t.localAnchorA) {
            this.localAnchorA.copy(t.localAnchorA);
          }
          if (t.localAnchorB) {
            this.localAnchorB.copy(t.localAnchorB);
          }
          if (t.worldAnchorA) {
            this.setWorldAnchorA(t.worldAnchorA);
          }
          if (t.worldAnchorB) {
            this.setWorldAnchorB(t.worldAnchorB);
          }
        }
        var n = A("../math/Vec3");
        e.exports = t;
        t.prototype.setWorldAnchorA = function (A) {
          this.bodyA.pointToLocalFrame(A, this.localAnchorA);
        };
        t.prototype.setWorldAnchorB = function (A) {
          this.bodyB.pointToLocalFrame(A, this.localAnchorB);
        };
        t.prototype.getWorldAnchorA = function (A) {
          this.bodyA.pointToWorldFrame(this.localAnchorA, A);
        };
        t.prototype.getWorldAnchorB = function (A) {
          this.bodyB.pointToWorldFrame(this.localAnchorB, A);
        };
        var i = new n();
        var r = new n();
        var o = new n();
        var s = new n();
        var a = new n();
        var B = new n();
        var c = new n();
        var g = new n();
        var E = new n();
        var Q = new n();
        var u = new n();
        t.prototype.applyForce = function () {
          var A = this.stiffness;
          var e = this.damping;
          var t = this.restLength;
          var n = this.bodyA;
          var l = this.bodyB;
          var h = i;
          var w = r;
          var C = o;
          var I = s;
          var M = u;
          var d = a;
          var p = B;
          var m = c;
          var f = g;
          var F = E;
          var D = Q;
          this.getWorldAnchorA(d);
          this.getWorldAnchorB(p);
          d.vsub(n.position, m);
          p.vsub(l.position, f);
          p.vsub(d, h);
          var Y = h.norm();
          w.copy(h);
          w.normalize();
          l.velocity.vsub(n.velocity, C);
          l.angularVelocity.cross(f, M);
          C.vadd(M, C);
          n.angularVelocity.cross(m, M);
          C.vsub(M, C);
          w.mult(-A * (Y - t) - e * C.dot(w), I);
          n.force.vsub(I, n.force);
          l.force.vadd(I, l.force);
          m.cross(I, F);
          f.cross(I, D);
          n.torque.vsub(F, n.torque);
          l.torque.vadd(D, l.torque);
        };
      },
      {
        "../math/Vec3": 30,
      },
    ],
    36: [
      function (A, e) {
        function t(A) {
          A = o.defaults(A, {
            chassisConnectionPointLocal: new n(),
            chassisConnectionPointWorld: new n(),
            directionLocal: new n(),
            directionWorld: new n(),
            axleLocal: new n(),
            axleWorld: new n(),
            suspensionRestLength: 1,
            suspensionMaxLength: 2,
            radius: 1,
            suspensionStiffness: 100,
            dampingCompression: 10,
            dampingRelaxation: 10,
            frictionSlip: 10000,
            steering: 0,
            rotation: 0,
            deltaRotation: 0,
            rollInfluence: 0.01,
            maxSuspensionForce: Number.MAX_VALUE,
            isFrontWheel: true,
            clippedInvContactDotSuspension: 1,
            suspensionRelativeVelocity: 0,
            suspensionForce: 0,
            skidInfo: 0,
            suspensionLength: 0,
            maxSuspensionTravel: 1,
            useCustomSlidingRotationalSpeed: false,
            customSlidingRotationalSpeed: -0.1,
          });
          this.maxSuspensionTravel = A.maxSuspensionTravel;
          this.customSlidingRotationalSpeed = A.customSlidingRotationalSpeed;
          this.useCustomSlidingRotationalSpeed =
            A.useCustomSlidingRotationalSpeed;
          this.sliding = false;
          this.chassisConnectionPointLocal =
            A.chassisConnectionPointLocal.clone();
          this.chassisConnectionPointWorld =
            A.chassisConnectionPointWorld.clone();
          this.directionLocal = A.directionLocal.clone();
          this.directionWorld = A.directionWorld.clone();
          this.axleLocal = A.axleLocal.clone();
          this.axleWorld = A.axleWorld.clone();
          this.suspensionRestLength = A.suspensionRestLength;
          this.suspensionMaxLength = A.suspensionMaxLength;
          this.radius = A.radius;
          this.suspensionStiffness = A.suspensionStiffness;
          this.dampingCompression = A.dampingCompression;
          this.dampingRelaxation = A.dampingRelaxation;
          this.frictionSlip = A.frictionSlip;
          this.steering = 0;
          this.rotation = 0;
          this.deltaRotation = 0;
          this.rollInfluence = A.rollInfluence;
          this.maxSuspensionForce = A.maxSuspensionForce;
          this.engineForce = 0;
          this.brake = 0;
          this.isFrontWheel = A.isFrontWheel;
          this.clippedInvContactDotSuspension = 1;
          this.suspensionRelativeVelocity = 0;
          this.suspensionForce = 0;
          this.skidInfo = 0;
          this.suspensionLength = 0;
          this.sideImpulse = 0;
          this.forwardImpulse = 0;
          this.raycastResult = new r();
          this.worldTransform = new i();
          this.isInContact = false;
        }
        var n = A("../math/Vec3");
        var i = A("../math/Transform");
        var r = A("../collision/RaycastResult");
        var o = A("../utils/Utils");
        e.exports = t;
        var s = new n();
        var a = new n();
        s = new n();
        t.prototype.updateWheel = function (A) {
          var e = this.raycastResult;
          if (this.isInContact) {
            var t = e.hitNormalWorld.dot(e.directionWorld);
            e.hitPointWorld.vsub(A.position, a);
            A.getVelocityAtWorldPoint(a, s);
            var n = e.hitNormalWorld.dot(s);
            if (t >= -0.1) {
              this.suspensionRelativeVelocity = 0;
              this.clippedInvContactDotSuspension = 10;
            } else {
              var i = -1 / t;
              this.suspensionRelativeVelocity = n * i;
              this.clippedInvContactDotSuspension = i;
            }
          } else {
            e.suspensionLength = this.suspensionRestLength;
            this.suspensionRelativeVelocity = 0;
            e.directionWorld.scale(-1, e.hitNormalWorld);
            this.clippedInvContactDotSuspension = 1;
          }
        };
      },
      {
        "../collision/RaycastResult": 10,
        "../math/Transform": 29,
        "../math/Vec3": 30,
        "../utils/Utils": 53,
      },
    ],
    37: [
      function (A, e) {
        function t(A) {
          n.call(this);
          this.type = n.types.BOX;
          this.halfExtents = A;
          this.convexPolyhedronRepresentation = null;
          this.updateConvexPolyhedronRepresentation();
          this.updateBoundingSphereRadius();
        }
        e.exports = t;
        var n = A("./Shape");
        var i = A("../math/Vec3");
        var r = A("./ConvexPolyhedron");
        t.prototype = new n();
        t.prototype.constructor = t;
        t.prototype.updateConvexPolyhedronRepresentation = function () {
          var A = this.halfExtents.x;
          var e = this.halfExtents.y;
          var t = this.halfExtents.z;
          var n = i;
          var o = [
            new n(-A, -e, -t),
            new n(A, -e, -t),
            new n(A, e, -t),
            new n(-A, e, -t),
            new n(-A, -e, t),
            new n(A, -e, t),
            new n(A, e, t),
            new n(-A, e, t),
          ];
          new n(0, 0, 1);
          new n(0, 1, 0);
          new n(1, 0, 0);
          var s = new r(o, [
            [3, 2, 1, 0],
            [4, 5, 6, 7],
            [5, 4, 0, 1],
            [2, 3, 7, 6],
            [0, 4, 7, 3],
            [1, 2, 6, 5],
          ]);
          this.convexPolyhedronRepresentation = s;
          s.material = this.material;
        };
        t.prototype.calculateLocalInertia = function (A, e) {
          e = e || new i();
          t.calculateInertia(this.halfExtents, A, e);
          return e;
        };
        t.calculateInertia = function (A, e, t) {
          var n = A;
          t.x = (1 / 12) * e * (n.y * 2 * 2 * n.y + n.z * 2 * 2 * n.z);
          t.y = (1 / 12) * e * (n.x * 2 * 2 * n.x + n.z * 2 * 2 * n.z);
          t.z = (1 / 12) * e * (n.y * 2 * 2 * n.y + n.x * 2 * 2 * n.x);
        };
        t.prototype.getSideNormals = function (A, e) {
          var t = A;
          var n = this.halfExtents;
          t[0].set(n.x, 0, 0);
          t[1].set(0, n.y, 0);
          t[2].set(0, 0, n.z);
          t[3].set(-n.x, 0, 0);
          t[4].set(0, -n.y, 0);
          t[5].set(0, 0, -n.z);
          if (e !== undefined) {
            for (var i = 0; i !== t.length; i++) {
              e.vmult(t[i], t[i]);
            }
          }
          return t;
        };
        t.prototype.volume = function () {
          return (
            this.halfExtents.x * 8 * this.halfExtents.y * this.halfExtents.z
          );
        };
        t.prototype.updateBoundingSphereRadius = function () {
          this.boundingSphereRadius = this.halfExtents.norm();
        };
        var o = new i();
        new i();
        t.prototype.forEachWorldCorner = function (A, e, t) {
          var n = this.halfExtents;
          for (
            var i = [
                [n.x, n.y, n.z],
                [-n.x, n.y, n.z],
                [-n.x, -n.y, n.z],
                [-n.x, -n.y, -n.z],
                [n.x, -n.y, -n.z],
                [n.x, n.y, -n.z],
                [-n.x, n.y, -n.z],
                [n.x, -n.y, n.z],
              ],
              r = 0;
            r < i.length;
            r++
          ) {
            o.set(i[r][0], i[r][1], i[r][2]);
            e.vmult(o, o);
            A.vadd(o, o);
            t(o.x, o.y, o.z);
          }
        };
        var s = [
          new i(),
          new i(),
          new i(),
          new i(),
          new i(),
          new i(),
          new i(),
          new i(),
        ];
        t.prototype.calculateWorldAABB = function (A, e, t, n) {
          var i = this.halfExtents;
          s[0].set(i.x, i.y, i.z);
          s[1].set(-i.x, i.y, i.z);
          s[2].set(-i.x, -i.y, i.z);
          s[3].set(-i.x, -i.y, -i.z);
          s[4].set(i.x, -i.y, -i.z);
          s[5].set(i.x, i.y, -i.z);
          s[6].set(-i.x, i.y, -i.z);
          s[7].set(i.x, -i.y, i.z);
          var r = s[0];
          e.vmult(r, r);
          A.vadd(r, r);
          n.copy(r);
          t.copy(r);
          for (var o = 1; o < 8; o++) {
            r = s[o];
            e.vmult(r, r);
            A.vadd(r, r);
            var a = r.x;
            var B = r.y;
            var c = r.z;
            if (a > n.x) {
              n.x = a;
            }
            if (B > n.y) {
              n.y = B;
            }
            if (c > n.z) {
              n.z = c;
            }
            if (a < t.x) {
              t.x = a;
            }
            if (B < t.y) {
              t.y = B;
            }
            if (c < t.z) {
              t.z = c;
            }
          }
        };
      },
      {
        "../math/Vec3": 30,
        "./ConvexPolyhedron": 38,
        "./Shape": 43,
      },
    ],
    38: [
      function (A, e) {
        function t(A, e, t) {
          n.call(this);
          this.type = n.types.CONVEXPOLYHEDRON;
          this.vertices = A || [];
          this.worldVertices = [];
          this.worldVerticesNeedsUpdate = true;
          this.faces = e || [];
          this.faceNormals = [];
          this.computeNormals();
          this.worldFaceNormalsNeedsUpdate = true;
          this.worldFaceNormals = [];
          this.uniqueEdges = [];
          this.uniqueAxes = t ? t.slice() : null;
          this.computeEdges();
          this.updateBoundingSphereRadius();
        }
        e.exports = t;
        var n = A("./Shape");
        var i = A("../math/Vec3");
        A("../math/Quaternion");
        var r = A("../math/Transform");
        t.prototype = new n();
        t.prototype.constructor = t;
        var o = new i();
        t.prototype.computeEdges = function () {
          var A = this.faces;
          var e = this.vertices;
          e.length;
          var t = this.uniqueEdges;
          t.length = 0;
          var n = o;
          for (var i = 0; i !== A.length; i++) {
            var r = A[i];
            for (var s = r.length, a = 0; a !== s; a++) {
              var B = (a + 1) % s;
              e[r[a]].vsub(e[r[B]], n);
              n.normalize();
              var c = false;
              for (var g = 0; g !== t.length; g++) {
                if (t[g].almostEquals(n) || t[g].almostEquals(n)) {
                  c = true;
                  break;
                }
              }
              if (!c) {
                t.push(n.clone());
              }
            }
          }
        };
        t.prototype.computeNormals = function () {
          this.faceNormals.length = this.faces.length;
          for (var A = 0; A < this.faces.length; A++) {
            for (var e = 0; e < this.faces[A].length; e++) {
              if (!this.vertices[this.faces[A][e]]) {
                throw new Error("Vertex " + this.faces[A][e] + " not found!");
              }
            }
            var t = this.faceNormals[A] || new i();
            this.getFaceNormal(A, t);
            t.negate(t);
            this.faceNormals[A] = t;
            var n = this.vertices[this.faces[A][0]];
            if (t.dot(n) < 0) {
              console.error(
                ".faceNormals[" +
                  A +
                  "] = Vec3(" +
                  t.toString() +
                  ") looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.",
              );
              e = 0;
              for (; e < this.faces[A].length; e++) {
                console.warn(
                  ".vertices[" +
                    this.faces[A][e] +
                    "] = Vec3(" +
                    this.vertices[this.faces[A][e]].toString() +
                    ")",
                );
              }
            }
          }
        };
        var s = new i();
        var a = new i();
        t.computeNormal = function (A, e, t, n) {
          e.vsub(A, a);
          t.vsub(e, s);
          s.cross(a, n);
          if (!n.isZero()) {
            n.normalize();
          }
        };
        t.prototype.getFaceNormal = function (A, e) {
          var n = this.faces[A];
          var i = this.vertices[n[0]];
          var r = this.vertices[n[1]];
          var o = this.vertices[n[2]];
          return t.computeNormal(i, r, o, e);
        };
        var B = new i();
        t.prototype.clipAgainstHull = function (A, e, t, n, r, o, s, a, c) {
          var g = B;
          var E = -1;
          var Q = -Number.MAX_VALUE;
          for (var u = 0; u < t.faces.length; u++) {
            g.copy(t.faceNormals[u]);
            r.vmult(g, g);
            var l = g.dot(o);
            if (l > Q) {
              Q = l;
              E = u;
            }
          }
          var h = [];
          var w = t.faces[E];
          for (var C = w.length, I = 0; C > I; I++) {
            var M = t.vertices[w[I]];
            var d = new i();
            d.copy(M);
            r.vmult(d, d);
            n.vadd(d, d);
            h.push(d);
          }
          if (E >= 0) {
            this.clipFaceAgainstHull(o, A, e, h, s, a, c);
          }
        };
        var c = new i();
        var g = new i();
        var E = new i();
        var Q = new i();
        var u = new i();
        var l = new i();
        t.prototype.findSeparatingAxis = function (A, e, t, n, i, r, o, s) {
          var a = c;
          var B = g;
          var h = E;
          var w = Q;
          var C = u;
          var I = l;
          var M = Number.MAX_VALUE;
          var d = this;
          if (d.uniqueAxes) {
            for (var p = 0; p !== d.uniqueAxes.length; p++) {
              t.vmult(d.uniqueAxes[p], a);
              if ((D = d.testSepAxis(a, A, e, t, n, i)) === false) {
                return false;
              }
              if (M > D) {
                M = D;
                r.copy(a);
              }
            }
          } else {
            var m = o ? o.length : d.faces.length;
            for (p = 0; m > p; p++) {
              var f = o ? o[p] : p;
              a.copy(d.faceNormals[f]);
              t.vmult(a, a);
              if ((D = d.testSepAxis(a, A, e, t, n, i)) === false) {
                return false;
              }
              if (M > D) {
                M = D;
                r.copy(a);
              }
            }
          }
          if (A.uniqueAxes) {
            for (p = 0; p !== A.uniqueAxes.length; p++) {
              i.vmult(A.uniqueAxes[p], B);
              if ((D = d.testSepAxis(B, A, e, t, n, i)) === false) {
                return false;
              }
              if (M > D) {
                M = D;
                r.copy(B);
              }
            }
          } else {
            var F = s ? s.length : A.faces.length;
            for (p = 0; F > p; p++) {
              var D;
              f = s ? s[p] : p;
              B.copy(A.faceNormals[f]);
              i.vmult(B, B);
              if ((D = d.testSepAxis(B, A, e, t, n, i)) === false) {
                return false;
              }
              if (M > D) {
                M = D;
                r.copy(B);
              }
            }
          }
          for (var Y = 0; Y !== d.uniqueEdges.length; Y++) {
            t.vmult(d.uniqueEdges[Y], w);
            for (var N = 0; N !== A.uniqueEdges.length; N++) {
              i.vmult(A.uniqueEdges[N], C);
              w.cross(C, I);
              if (!I.almostZero()) {
                I.normalize();
                var y = d.testSepAxis(I, A, e, t, n, i);
                if (y === false) {
                  return false;
                }
                if (M > y) {
                  M = y;
                  r.copy(I);
                }
              }
            }
          }
          n.vsub(e, h);
          if (h.dot(r) > 0) {
            r.negate(r);
          }
          return true;
        };
        var h = [];
        var w = [];
        t.prototype.testSepAxis = function (A, e, n, i, r, o) {
          t.project(this, A, n, i, h);
          t.project(e, A, r, o, w);
          var s = h[0];
          var a = h[1];
          var B = w[0];
          var c = w[1];
          if (c > s || a > B) {
            return false;
          }
          var g = s - c;
          var E = B - a;
          if (E > g) {
            return g;
          } else {
            return E;
          }
        };
        var C = new i();
        var I = new i();
        t.prototype.calculateLocalInertia = function (A, e) {
          this.computeLocalAABB(C, I);
          var t = I.x - C.x;
          var n = I.y - C.y;
          var i = I.z - C.z;
          e.x = (1 / 12) * A * (n * 2 * 2 * n + i * 2 * 2 * i);
          e.y = (1 / 12) * A * (t * 2 * 2 * t + i * 2 * 2 * i);
          e.z = (1 / 12) * A * (n * 2 * 2 * n + t * 2 * 2 * t);
        };
        t.prototype.getPlaneConstantOfFace = function (A) {
          var e = this.faces[A];
          var t = this.faceNormals[A];
          var n = this.vertices[e[0]];
          return -t.dot(n);
        };
        var M = new i();
        var d = new i();
        var p = new i();
        var m = new i();
        var f = new i();
        var F = new i();
        var D = new i();
        var Y = new i();
        t.prototype.clipFaceAgainstHull = function (A, e, t, n, i, r, o) {
          var s = M;
          var a = d;
          var B = p;
          var c = m;
          var g = f;
          var E = F;
          var Q = D;
          var u = Y;
          for (
            var l = this, h = n, w = [], C = -1, I = Number.MAX_VALUE, N = 0;
            N < l.faces.length;
            N++
          ) {
            s.copy(l.faceNormals[N]);
            t.vmult(s, s);
            var y = s.dot(A);
            if (I > y) {
              I = y;
              C = N;
            }
          }
          if (!(C < 0)) {
            var U = l.faces[C];
            U.connectedFaces = [];
            for (var T = 0; T < l.faces.length; T++) {
              for (var x = 0; x < l.faces[T].length; x++) {
                if (
                  U.indexOf(l.faces[T][x]) !== -1 &&
                  T !== C &&
                  U.connectedFaces.indexOf(T) === -1
                ) {
                  U.connectedFaces.push(T);
                }
              }
            }
            for (var R = (h.length, U.length), G = 0; R > G; G++) {
              var b = l.vertices[U[G]];
              var S = l.vertices[U[(G + 1) % R]];
              b.vsub(S, a);
              B.copy(a);
              t.vmult(B, B);
              e.vadd(B, B);
              c.copy(this.faceNormals[C]);
              t.vmult(c, c);
              e.vadd(c, c);
              B.cross(c, g);
              g.negate(g);
              E.copy(b);
              t.vmult(E, E);
              e.vadd(E, E);
              E.dot(g);
              var H = U.connectedFaces[G];
              Q.copy(this.faceNormals[H]);
              var v = this.getPlaneConstantOfFace(H);
              u.copy(Q);
              t.vmult(u, u);
              var k = v - u.dot(e);
              for (this.clipFaceAgainstPlane(h, w, u, k); h.length;) {
                h.shift();
              }
              while (w.length) {
                h.push(w.shift());
              }
            }
            Q.copy(this.faceNormals[C]);
            v = this.getPlaneConstantOfFace(C);
            u.copy(Q);
            t.vmult(u, u);
            k = v - u.dot(e);
            T = 0;
            for (; T < h.length; T++) {
              var j = u.dot(h[T]) + k;
              if (i >= j) {
                console.log("clamped: depth=" + j + " to minDist=" + i);
                j = i;
              }
              if (r >= j) {
                var J = h[T];
                if (j <= 0) {
                  var z = {
                    point: J,
                    normal: u,
                    depth: j,
                  };
                  o.push(z);
                }
              }
            }
          }
        };
        t.prototype.clipFaceAgainstPlane = function (A, e, t, n) {
          var r;
          var o;
          var s = A.length;
          if (s < 2) {
            return e;
          }
          var a = A[A.length - 1];
          var B = A[0];
          r = t.dot(a) + n;
          for (var c = 0; s > c; c++) {
            B = A[c];
            o = t.dot(B) + n;
            if (r < 0) {
              if (o < 0) {
                (g = new i()).copy(B);
                e.push(g);
              } else {
                var g = new i();
                a.lerp(B, r / (r - o), g);
                e.push(g);
              }
            } else if (o < 0) {
              g = new i();
              a.lerp(B, r / (r - o), g);
              e.push(g);
              e.push(B);
            }
            a = B;
            r = o;
          }
          return e;
        };
        t.prototype.computeWorldVertices = function (A, e) {
          for (var t = this.vertices.length; this.worldVertices.length < t;) {
            this.worldVertices.push(new i());
          }
          var n = this.vertices;
          var r = this.worldVertices;
          for (var o = 0; o !== t; o++) {
            e.vmult(n[o], r[o]);
            A.vadd(r[o], r[o]);
          }
          this.worldVerticesNeedsUpdate = false;
        };
        new i();
        t.prototype.computeLocalAABB = function (A, e) {
          var t = this.vertices.length;
          var n = this.vertices;
          A.set(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          e.set(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          for (var i = 0; t > i; i++) {
            var r = n[i];
            if (r.x < A.x) {
              A.x = r.x;
            } else if (r.x > e.x) {
              e.x = r.x;
            }
            if (r.y < A.y) {
              A.y = r.y;
            } else if (r.y > e.y) {
              e.y = r.y;
            }
            if (r.z < A.z) {
              A.z = r.z;
            } else if (r.z > e.z) {
              e.z = r.z;
            }
          }
        };
        t.prototype.computeWorldFaceNormals = function (A) {
          for (
            var e = this.faceNormals.length;
            this.worldFaceNormals.length < e;
          ) {
            this.worldFaceNormals.push(new i());
          }
          var t = this.faceNormals;
          var n = this.worldFaceNormals;
          for (var r = 0; r !== e; r++) {
            A.vmult(t[r], n[r]);
          }
          this.worldFaceNormalsNeedsUpdate = false;
        };
        t.prototype.updateBoundingSphereRadius = function () {
          var A = 0;
          var e = this.vertices;
          for (var t = 0, n = e.length; t !== n; t++) {
            var i = e[t].norm2();
            if (i > A) {
              A = i;
            }
          }
          this.boundingSphereRadius = Math.sqrt(A);
        };
        var N = new i();
        t.prototype.calculateWorldAABB = function (A, e, t, n) {
          var i;
          var r;
          var o;
          var s;
          var a;
          var B;
          for (
            var c = this.vertices.length, g = this.vertices, E = 0;
            c > E;
            E++
          ) {
            N.copy(g[E]);
            e.vmult(N, N);
            A.vadd(N, N);
            var Q = N;
            if (Q.x < i || i === undefined) {
              i = Q.x;
            } else if (Q.x > s || s === undefined) {
              s = Q.x;
            }
            if (Q.y < r || r === undefined) {
              r = Q.y;
            } else if (Q.y > a || a === undefined) {
              a = Q.y;
            }
            if (Q.z < o || o === undefined) {
              o = Q.z;
            } else if (Q.z > B || B === undefined) {
              B = Q.z;
            }
          }
          t.set(i, r, o);
          n.set(s, a, B);
        };
        t.prototype.volume = function () {
          return (Math.PI * 4 * this.boundingSphereRadius) / 3;
        };
        t.prototype.getAveragePointLocal = function (A) {
          A = A || new i();
          for (
            var e = this.vertices.length, t = this.vertices, n = 0;
            e > n;
            n++
          ) {
            A.vadd(t[n], A);
          }
          A.mult(1 / e, A);
          return A;
        };
        t.prototype.transformAllPoints = function (A, e) {
          var t = this.vertices.length;
          var n = this.vertices;
          if (e) {
            for (var i = 0; t > i; i++) {
              var r = n[i];
              e.vmult(r, r);
            }
            for (i = 0; i < this.faceNormals.length; i++) {
              r = this.faceNormals[i];
              e.vmult(r, r);
            }
          }
          if (A) {
            for (i = 0; t > i; i++) {
              (r = n[i]).vadd(A, r);
            }
          }
        };
        var y = new i();
        var U = new i();
        var T = new i();
        t.prototype.pointIsInside = function (A) {
          var e = this.vertices.length;
          var t = this.vertices;
          var n = this.faces;
          var i = this.faceNormals;
          var r = this.faces.length;
          var o = y;
          this.getAveragePointLocal(o);
          for (var s = 0; r > s; s++) {
            this.faces[s].length;
            e = i[s];
            var a = t[n[s][0]];
            var B = U;
            A.vsub(a, B);
            var c = e.dot(B);
            var g = T;
            o.vsub(a, g);
            var E = e.dot(g);
            if ((c < 0 && E > 0) || (c > 0 && E < 0)) {
              return false;
            }
          }
          return -1;
        };
        new i();
        var x = new i();
        var R = new i();
        t.project = function (A, e, t, n, i) {
          var o = A.vertices.length;
          var s = x;
          var a = 0;
          var B = 0;
          var c = R;
          var g = A.vertices;
          c.setZero();
          r.vectorToLocalFrame(t, n, e, s);
          r.pointToLocalFrame(t, n, c, c);
          var E = c.dot(s);
          B = a = g[0].dot(s);
          for (var Q = 1; o > Q; Q++) {
            var u = g[Q].dot(s);
            if (u > a) {
              a = u;
            }
            if (B > u) {
              B = u;
            }
          }
          if ((B -= E) > (a -= E)) {
            var l = B;
            B = a;
            a = l;
          }
          i[0] = a;
          i[1] = B;
        };
      },
      {
        "../math/Quaternion": 28,
        "../math/Transform": 29,
        "../math/Vec3": 30,
        "./Shape": 43,
      },
    ],
    39: [
      function (A, e) {
        function t(A, e, t, o) {
          var s = o;
          var a = [];
          var B = [];
          var c = [];
          var g = [];
          var E = [];
          var Q = Math.cos;
          var u = Math.sin;
          a.push(new i(e * Q(0), e * u(0), -t * 0.5));
          g.push(0);
          a.push(new i(A * Q(0), A * u(0), t * 0.5));
          E.push(1);
          for (var l = 0; s > l; l++) {
            var h = ((Math.PI * 2) / s) * (l + 1);
            var w = ((Math.PI * 2) / s) * (l + 0.5);
            if (s - 1 > l) {
              a.push(new i(e * Q(h), e * u(h), -t * 0.5));
              g.push(l * 2 + 2);
              a.push(new i(A * Q(h), A * u(h), t * 0.5));
              E.push(l * 2 + 3);
              c.push([l * 2 + 2, l * 2 + 3, l * 2 + 1, l * 2]);
            } else {
              c.push([0, 1, l * 2 + 1, l * 2]);
            }
            if (s % 2 == 1 || s / 2 > l) {
              B.push(new i(Q(w), u(w), 0));
            }
          }
          c.push(E);
          B.push(new i(0, 0, 1));
          var C = [];
          for (l = 0; l < g.length; l++) {
            C.push(g[g.length - l - 1]);
          }
          c.push(C);
          this.type = n.types.CONVEXPOLYHEDRON;
          r.call(this, a, c, B);
        }
        e.exports = t;
        var n = A("./Shape");
        var i = A("../math/Vec3");
        A("../math/Quaternion");
        var r = A("./ConvexPolyhedron");
        t.prototype = new r();
      },
      {
        "../math/Quaternion": 28,
        "../math/Vec3": 30,
        "./ConvexPolyhedron": 38,
        "./Shape": 43,
      },
    ],
    40: [
      function (A, e) {
        function t(A, e) {
          e = o.defaults(e, {
            maxValue: null,
            minValue: null,
            elementSize: 1,
          });
          this.data = A;
          this.maxValue = e.maxValue;
          this.minValue = e.minValue;
          this.elementSize = e.elementSize;
          if (e.minValue === null) {
            this.updateMinValue();
          }
          if (e.maxValue === null) {
            this.updateMaxValue();
          }
          this.cacheEnabled = true;
          n.call(this);
          this.pillarConvex = new i();
          this.pillarOffset = new r();
          this.type = n.types.HEIGHTFIELD;
          this.updateBoundingSphereRadius();
          this._cachedPillars = {};
        }
        var n = A("./Shape");
        var i = A("./ConvexPolyhedron");
        var r = A("../math/Vec3");
        var o = A("../utils/Utils");
        e.exports = t;
        t.prototype = new n();
        t.prototype.update = function () {
          this._cachedPillars = {};
        };
        t.prototype.updateMinValue = function () {
          for (var A = this.data, e = A[0][0], t = 0; t !== A.length; t++) {
            for (var n = 0; n !== A[t].length; n++) {
              var i = A[t][n];
              if (e > i) {
                e = i;
              }
            }
          }
          this.minValue = e;
        };
        t.prototype.updateMaxValue = function () {
          for (var A = this.data, e = A[0][0], t = 0; t !== A.length; t++) {
            for (var n = 0; n !== A[t].length; n++) {
              var i = A[t][n];
              if (i > e) {
                e = i;
              }
            }
          }
          this.maxValue = e;
        };
        t.prototype.setHeightValueAtIndex = function (A, e, t) {
          this.data[A][e] = t;
          this.clearCachedConvexTrianglePillar(A, e, false);
          if (A > 0) {
            this.clearCachedConvexTrianglePillar(A - 1, e, true);
            this.clearCachedConvexTrianglePillar(A - 1, e, false);
          }
          if (e > 0) {
            this.clearCachedConvexTrianglePillar(A, e - 1, true);
            this.clearCachedConvexTrianglePillar(A, e - 1, false);
          }
          if (e > 0 && A > 0) {
            this.clearCachedConvexTrianglePillar(A - 1, e - 1, true);
          }
        };
        t.prototype.getRectMinMax = function (A, e, t, n, i) {
          i = i || [];
          var r = this.data;
          var o = this.minValue;
          for (var s = A; t >= s; s++) {
            for (var a = e; n >= a; a++) {
              var B = r[s][a];
              if (B > o) {
                o = B;
              }
            }
          }
          i[0] = this.minValue;
          i[1] = o;
        };
        t.prototype.getIndexOfPosition = function (A, e, t, n) {
          var i = this.elementSize;
          var r = this.data;
          var o = Math.floor(A / i);
          var s = Math.floor(e / i);
          t[0] = o;
          t[1] = s;
          if (n) {
            if (o < 0) {
              o = 0;
            }
            if (s < 0) {
              s = 0;
            }
            if (o >= r.length - 1) {
              o = r.length - 1;
            }
            if (s >= r[0].length - 1) {
              s = r[0].length - 1;
            }
          }
          return (
            !(o < 0) &&
            !(s < 0) &&
            !(o >= r.length - 1) &&
            !(s >= r[0].length - 1)
          );
        };
        t.prototype.getHeightAt = function (A, e, t) {
          var n = [];
          this.getIndexOfPosition(A, e, n, t);
          var i = [];
          this.getRectMinMax(n[0], n[1] + 1, n[0], n[1] + 1, i);
          return (i[0] + i[1]) / 2;
        };
        t.prototype.getCacheConvexTrianglePillarKey = function (A, e, t) {
          return A + "_" + e + "_" + (t ? 1 : 0);
        };
        t.prototype.getCachedConvexTrianglePillar = function (A, e, t) {
          return this._cachedPillars[
            this.getCacheConvexTrianglePillarKey(A, e, t)
          ];
        };
        t.prototype.setCachedConvexTrianglePillar = function (A, e, t, n, i) {
          this._cachedPillars[this.getCacheConvexTrianglePillarKey(A, e, t)] = {
            convex: n,
            offset: i,
          };
        };
        t.prototype.clearCachedConvexTrianglePillar = function (A, e, t) {
          delete this._cachedPillars[
            this.getCacheConvexTrianglePillarKey(A, e, t)
          ];
        };
        t.prototype.getConvexTrianglePillar = function (A, e, t) {
          var n = this.pillarConvex;
          var o = this.pillarOffset;
          if (this.cacheEnabled) {
            if ((s = this.getCachedConvexTrianglePillar(A, e, t))) {
              this.pillarConvex = s.convex;
              this.pillarOffset = s.offset;
              return;
            }
            n = new i();
            o = new r();
            this.pillarConvex = n;
            this.pillarOffset = o;
          }
          var s = this.data;
          var a = this.elementSize;
          var B = n.faces;
          n.vertices.length = 6;
          for (var c = 0; c < 6; c++) {
            n.vertices[c] ||= new r();
          }
          B.length = 5;
          c = 0;
          for (; c < 5; c++) {
            B[c] ||= [];
          }
          var g = n.vertices;
          var E =
            (Math.min(s[A][e], s[A + 1][e], s[A][e + 1], s[A + 1][e + 1]) -
              this.minValue) /
              2 +
            this.minValue;
          if (t) {
            o.set((A + 0.75) * a, (e + 0.75) * a, E);
            g[0].set(a * 0.25, a * 0.25, s[A + 1][e + 1] - E);
            g[1].set(a * -0.75, a * 0.25, s[A][e + 1] - E);
            g[2].set(a * 0.25, a * -0.75, s[A + 1][e] - E);
            g[3].set(a * 0.25, a * 0.25, -E - 1);
            g[4].set(a * -0.75, a * 0.25, -E - 1);
            g[5].set(a * 0.25, a * -0.75, -E - 1);
            B[0][0] = 0;
            B[0][1] = 1;
            B[0][2] = 2;
            B[1][0] = 5;
            B[1][1] = 4;
            B[1][2] = 3;
            B[2][0] = 2;
            B[2][1] = 5;
            B[2][2] = 3;
            B[2][3] = 0;
            B[3][0] = 3;
            B[3][1] = 4;
            B[3][2] = 1;
            B[3][3] = 0;
            B[4][0] = 1;
            B[4][1] = 4;
            B[4][2] = 5;
            B[4][3] = 2;
          } else {
            o.set((A + 0.25) * a, (e + 0.25) * a, E);
            g[0].set(a * -0.25, a * -0.25, s[A][e] - E);
            g[1].set(a * 0.75, a * -0.25, s[A + 1][e] - E);
            g[2].set(a * -0.25, a * 0.75, s[A][e + 1] - E);
            g[3].set(a * -0.25, a * -0.25, -E - 1);
            g[4].set(a * 0.75, a * -0.25, -E - 1);
            g[5].set(a * -0.25, a * 0.75, -E - 1);
            B[0][0] = 0;
            B[0][1] = 1;
            B[0][2] = 2;
            B[1][0] = 5;
            B[1][1] = 4;
            B[1][2] = 3;
            B[2][0] = 0;
            B[2][1] = 2;
            B[2][2] = 5;
            B[2][3] = 3;
            B[3][0] = 1;
            B[3][1] = 0;
            B[3][2] = 3;
            B[3][3] = 4;
            B[4][0] = 4;
            B[4][1] = 5;
            B[4][2] = 2;
            B[4][3] = 1;
          }
          n.computeNormals();
          n.computeEdges();
          n.updateBoundingSphereRadius();
          this.setCachedConvexTrianglePillar(A, e, t, n, o);
        };
        t.prototype.calculateLocalInertia = function (A, e) {
          (e = e || new r()).set(0, 0, 0);
          return e;
        };
        t.prototype.volume = function () {
          return Number.MAX_VALUE;
        };
        t.prototype.calculateWorldAABB = function (A, e, t, n) {
          t.set(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
          n.set(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
        };
        t.prototype.updateBoundingSphereRadius = function () {
          var A = this.data;
          var e = this.elementSize;
          this.boundingSphereRadius = new r(
            A.length * e,
            A[0].length * e,
            Math.max(Math.abs(this.maxValue), Math.abs(this.minValue)),
          ).norm();
        };
      },
      {
        "../math/Vec3": 30,
        "../utils/Utils": 53,
        "./ConvexPolyhedron": 38,
        "./Shape": 43,
      },
    ],
    41: [
      function (A, e) {
        function t() {
          n.call(this);
          this.type = n.types.PARTICLE;
        }
        e.exports = t;
        var n = A("./Shape");
        var i = A("../math/Vec3");
        t.prototype = new n();
        t.prototype.constructor = t;
        t.prototype.calculateLocalInertia = function (A, e) {
          (e = e || new i()).set(0, 0, 0);
          return e;
        };
        t.prototype.volume = function () {
          return 0;
        };
        t.prototype.updateBoundingSphereRadius = function () {
          this.boundingSphereRadius = 0;
        };
        t.prototype.calculateWorldAABB = function (A, e, t, n) {
          t.copy(A);
          n.copy(A);
        };
      },
      {
        "../math/Vec3": 30,
        "./Shape": 43,
      },
    ],
    42: [
      function (A, e) {
        function t() {
          n.call(this);
          this.type = n.types.PLANE;
          this.worldNormal = new i();
          this.worldNormalNeedsUpdate = true;
          this.boundingSphereRadius = Number.MAX_VALUE;
        }
        e.exports = t;
        var n = A("./Shape");
        var i = A("../math/Vec3");
        t.prototype = new n();
        t.prototype.constructor = t;
        t.prototype.computeWorldNormal = function (A) {
          var e = this.worldNormal;
          e.set(0, 0, 1);
          A.vmult(e, e);
          this.worldNormalNeedsUpdate = false;
        };
        t.prototype.calculateLocalInertia = function (A, e) {
          return e || new i();
        };
        t.prototype.volume = function () {
          return Number.MAX_VALUE;
        };
        var r = new i();
        t.prototype.calculateWorldAABB = function (A, e, t, n) {
          r.set(0, 0, 1);
          e.vmult(r, r);
          var i = Number.MAX_VALUE;
          t.set(-i, -i, -i);
          n.set(i, i, i);
          if (r.x === 1) {
            n.x = A.x;
          }
          if (r.y === 1) {
            n.y = A.y;
          }
          if (r.z === 1) {
            n.z = A.z;
          }
          if (r.x === -1) {
            t.x = A.x;
          }
          if (r.y === -1) {
            t.y = A.y;
          }
          if (r.z === -1) {
            t.z = A.z;
          }
        };
        t.prototype.updateBoundingSphereRadius = function () {
          this.boundingSphereRadius = Number.MAX_VALUE;
        };
      },
      {
        "../math/Vec3": 30,
        "./Shape": 43,
      },
    ],
    43: [
      function (A, e) {
        function t() {
          this.id = t.idCounter++;
          this.type = 0;
          this.boundingSphereRadius = 0;
          this.collisionResponse = true;
          this.material = null;
        }
        e.exports = t;
        var t = A("./Shape");
        A("../math/Vec3");
        A("../math/Quaternion");
        A("../material/Material");
        t.prototype.constructor = t;
        t.prototype.updateBoundingSphereRadius = function () {
          throw (
            "computeBoundingSphereRadius() not implemented for shape type " +
            this.type
          );
        };
        t.prototype.volume = function () {
          throw "volume() not implemented for shape type " + this.type;
        };
        t.prototype.calculateLocalInertia = function () {
          throw (
            "calculateLocalInertia() not implemented for shape type " +
            this.type
          );
        };
        t.idCounter = 0;
        t.types = {
          SPHERE: 1,
          PLANE: 2,
          BOX: 4,
          COMPOUND: 8,
          CONVEXPOLYHEDRON: 16,
          HEIGHTFIELD: 32,
          PARTICLE: 64,
          CYLINDER: 128,
          TRIMESH: 256,
        };
      },
      {
        "../material/Material": 25,
        "../math/Quaternion": 28,
        "../math/Vec3": 30,
        "./Shape": 43,
      },
    ],
    44: [
      function (A, e) {
        function t(A) {
          n.call(this);
          this.radius = A !== undefined ? Number(A) : 1;
          this.type = n.types.SPHERE;
          if (this.radius < 0) {
            throw new Error("The sphere radius cannot be negative.");
          }
          this.updateBoundingSphereRadius();
        }
        e.exports = t;
        var n = A("./Shape");
        var i = A("../math/Vec3");
        t.prototype = new n();
        t.prototype.constructor = t;
        t.prototype.calculateLocalInertia = function (A, e) {
          e = e || new i();
          var t = (A * 2 * this.radius * this.radius) / 5;
          e.x = t;
          e.y = t;
          e.z = t;
          return e;
        };
        t.prototype.volume = function () {
          return (Math.PI * 4 * this.radius) / 3;
        };
        t.prototype.updateBoundingSphereRadius = function () {
          this.boundingSphereRadius = this.radius;
        };
        t.prototype.calculateWorldAABB = function (A, e, t, n) {
          var i = this.radius;
          for (var r = ["x", "y", "z"], o = 0; o < r.length; o++) {
            var s = r[o];
            t[s] = A[s] - i;
            n[s] = A[s] + i;
          }
        };
      },
      {
        "../math/Vec3": 30,
        "./Shape": 43,
      },
    ],
    45: [
      function (A, e) {
        function t(A, e) {
          n.call(this);
          this.type = n.types.TRIMESH;
          this.vertices = new Float32Array(A);
          this.indices = new Int16Array(e);
          this.normals = new Float32Array(e.length);
          this.aabb = new o();
          this.edges = null;
          this.scale = new i(1, 1, 1);
          this.tree = new s();
          this.updateEdges();
          this.updateNormals();
          this.updateAABB();
          this.updateBoundingSphereRadius();
          this.updateTree();
        }
        e.exports = t;
        var n = A("./Shape");
        var i = A("../math/Vec3");
        A("../math/Quaternion");
        var r = A("../math/Transform");
        var o = A("../collision/AABB");
        var s = A("../utils/Octree");
        t.prototype = new n();
        t.prototype.constructor = t;
        var a = new i();
        t.prototype.updateTree = function () {
          var A = this.tree;
          A.reset();
          A.aabb.copy(this.aabb);
          var e = this.scale;
          A.aabb.lowerBound.x *= 1 / e.x;
          A.aabb.lowerBound.y *= 1 / e.y;
          A.aabb.lowerBound.z *= 1 / e.z;
          A.aabb.upperBound.x *= 1 / e.x;
          A.aabb.upperBound.y *= 1 / e.y;
          A.aabb.upperBound.z *= 1 / e.z;
          var t = new o();
          var n = new i();
          var r = new i();
          var s = new i();
          var a = [n, r, s];
          for (var B = 0; B < this.indices.length / 3; B++) {
            var c = B * 3;
            this._getUnscaledVertex(this.indices[c], n);
            this._getUnscaledVertex(this.indices[c + 1], r);
            this._getUnscaledVertex(this.indices[c + 2], s);
            t.setFromPoints(a);
            A.insert(t, B);
          }
          A.removeEmptyNodes();
        };
        var B = new o();
        t.prototype.getTrianglesInAABB = function (A, e) {
          B.copy(A);
          var t = this.scale;
          var n = t.x;
          var i = t.y;
          var r = t.z;
          var o = B.lowerBound;
          var s = B.upperBound;
          o.x /= n;
          o.y /= i;
          o.z /= r;
          s.x /= n;
          s.y /= i;
          s.z /= r;
          return this.tree.aabbQuery(B, e);
        };
        t.prototype.setScale = function (A) {
          var e = (this.scale.x === this.scale.y) === this.scale.z;
          var t = (A.x === A.y) === A.z;
          if (!e || !t) {
            this.updateNormals();
          }
          this.scale.copy(A);
          this.updateAABB();
          this.updateBoundingSphereRadius();
        };
        t.prototype.updateNormals = function () {
          var A = a;
          var e = this.normals;
          for (var n = 0; n < this.indices.length / 3; n++) {
            var i = n * 3;
            var r = this.indices[i];
            var o = this.indices[i + 1];
            var s = this.indices[i + 2];
            this.getVertex(r, u);
            this.getVertex(o, l);
            this.getVertex(s, h);
            t.computeNormal(l, u, h, A);
            e[i] = A.x;
            e[i + 1] = A.y;
            e[i + 2] = A.z;
          }
        };
        t.prototype.updateEdges = function () {
          var A = {};
          var e = function () {
            var e = r > i ? i + "_" + r : r + "_" + i;
            A[e] = true;
          };
          for (var t = 0; t < this.indices.length / 3; t++) {
            var n = t * 3;
            var i = this.indices[n];
            var r = this.indices[n + 1];
            this.indices[n + 2];
            e();
            e();
            e();
          }
          var o = Object.keys(A);
          this.edges = new Int16Array(o.length * 2);
          t = 0;
          for (; t < o.length; t++) {
            var s = o[t].split("_");
            this.edges[t * 2] = parseInt(s[0], 10);
            this.edges[t * 2 + 1] = parseInt(s[1], 10);
          }
        };
        t.prototype.getEdgeVertex = function (A, e, t) {
          var n = this.edges[A * 2 + (e ? 1 : 0)];
          this.getVertex(n, t);
        };
        var c = new i();
        var g = new i();
        t.prototype.getEdgeVector = function (A, e) {
          var t = c;
          var n = g;
          this.getEdgeVertex(A, 0, t);
          this.getEdgeVertex(A, 1, n);
          n.vsub(t, e);
        };
        var E = new i();
        var Q = new i();
        t.computeNormal = function (A, e, t, n) {
          e.vsub(A, Q);
          t.vsub(e, E);
          E.cross(Q, n);
          if (!n.isZero()) {
            n.normalize();
          }
        };
        var u = new i();
        var l = new i();
        var h = new i();
        t.prototype.getVertex = function (A, e) {
          var t = this.scale;
          this._getUnscaledVertex(A, e);
          e.x *= t.x;
          e.y *= t.y;
          e.z *= t.z;
          return e;
        };
        t.prototype._getUnscaledVertex = function (A, e) {
          var t = A * 3;
          var n = this.vertices;
          return e.set(n[t], n[t + 1], n[t + 2]);
        };
        t.prototype.getWorldVertex = function (A, e, t, n) {
          this.getVertex(A, n);
          r.pointToWorldFrame(e, t, n, n);
          return n;
        };
        t.prototype.getTriangleVertices = function (A, e, t, n) {
          var i = A * 3;
          this.getVertex(this.indices[i], e);
          this.getVertex(this.indices[i + 1], t);
          this.getVertex(this.indices[i + 2], n);
        };
        t.prototype.getNormal = function (A, e) {
          var t = A * 3;
          return e.set(
            this.normals[t],
            this.normals[t + 1],
            this.normals[t + 2],
          );
        };
        var w = new o();
        t.prototype.calculateLocalInertia = function (A, e) {
          this.computeLocalAABB(w);
          var t = w.upperBound.x - w.lowerBound.x;
          var n = w.upperBound.y - w.lowerBound.y;
          var i = w.upperBound.z - w.lowerBound.z;
          return e.set(
            (1 / 12) * A * (n * 2 * 2 * n + i * 2 * 2 * i),
            (1 / 12) * A * (t * 2 * 2 * t + i * 2 * 2 * i),
            (1 / 12) * A * (n * 2 * 2 * n + t * 2 * 2 * t),
          );
        };
        var C = new i();
        t.prototype.computeLocalAABB = function (A) {
          var e = A.lowerBound;
          var t = A.upperBound;
          var n = this.vertices.length;
          this.vertices;
          var i = C;
          this.getVertex(0, i);
          e.copy(i);
          t.copy(i);
          for (var r = 0; r !== n; r++) {
            this.getVertex(r, i);
            if (i.x < e.x) {
              e.x = i.x;
            } else if (i.x > t.x) {
              t.x = i.x;
            }
            if (i.y < e.y) {
              e.y = i.y;
            } else if (i.y > t.y) {
              t.y = i.y;
            }
            if (i.z < e.z) {
              e.z = i.z;
            } else if (i.z > t.z) {
              t.z = i.z;
            }
          }
        };
        t.prototype.updateAABB = function () {
          this.computeLocalAABB(this.aabb);
        };
        t.prototype.updateBoundingSphereRadius = function () {
          var A = 0;
          var e = this.vertices;
          var t = new i();
          for (var n = 0, r = e.length / 3; n !== r; n++) {
            this.getVertex(n, t);
            var o = t.norm2();
            if (o > A) {
              A = o;
            }
          }
          this.boundingSphereRadius = Math.sqrt(A);
        };
        new i();
        var I = new r();
        var M = new o();
        t.prototype.calculateWorldAABB = function (A, e, t, n) {
          var i = I;
          var r = M;
          i.position = A;
          i.quaternion = e;
          this.aabb.toWorldFrame(i, r);
          t.copy(r.lowerBound);
          n.copy(r.upperBound);
        };
        t.prototype.volume = function () {
          return (Math.PI * 4 * this.boundingSphereRadius) / 3;
        };
        t.createTorus = function (A, e, n, i, r) {
          A = A || 1;
          e = e || 0.5;
          n = n || 8;
          i = i || 6;
          r = r || Math.PI * 2;
          var o = [];
          var s = [];
          for (var a = 0; n >= a; a++) {
            for (var B = 0; i >= B; B++) {
              var c = (B / i) * r;
              var g = (a / n) * Math.PI * 2;
              var E = (A + e * Math.cos(g)) * Math.cos(c);
              var Q = (A + e * Math.cos(g)) * Math.sin(c);
              var u = e * Math.sin(g);
              o.push(E, Q, u);
            }
          }
          for (a = 1; n >= a; a++) {
            for (B = 1; i >= B; B++) {
              var l = (i + 1) * a + B - 1;
              var h = (i + 1) * (a - 1) + B - 1;
              var w = (i + 1) * (a - 1) + B;
              var C = (i + 1) * a + B;
              s.push(l, h, C);
              s.push(h, w, C);
            }
          }
          return new t(o, s);
        };
      },
      {
        "../collision/AABB": 3,
        "../math/Quaternion": 28,
        "../math/Transform": 29,
        "../math/Vec3": 30,
        "../utils/Octree": 50,
        "./Shape": 43,
      },
    ],
    46: [
      function (A, e) {
        function t() {
          n.call(this);
          this.iterations = 10;
          this.tolerance = 1e-7;
        }
        e.exports = t;
        A("../math/Vec3");
        A("../math/Quaternion");
        var n = A("./Solver");
        t.prototype = new n();
        var i = [];
        var r = [];
        var o = [];
        t.prototype.solve = function (A, e) {
          var t;
          var n;
          var s;
          var a;
          var B;
          var c = 0;
          var g = this.iterations;
          var E = this.tolerance * this.tolerance;
          var Q = this.equations;
          var u = Q.length;
          var l = e.bodies;
          var h = l.length;
          var w = A;
          if (u !== 0) {
            for (var C = 0; C !== h; C++) {
              l[C].updateSolveMassProperties();
            }
          }
          var I = r;
          var M = o;
          var d = i;
          I.length = u;
          M.length = u;
          d.length = u;
          C = 0;
          for (; C !== u; C++) {
            var p = Q[C];
            d[C] = 0;
            M[C] = p.computeB(w);
            I[C] = 1 / p.computeC();
          }
          if (u !== 0) {
            for (C = 0; C !== h; C++) {
              var m = (D = l[C]).vlambda;
              var f = D.wlambda;
              m.set(0, 0, 0);
              if (f) {
                f.set(0, 0, 0);
              }
            }
            for (c = 0; c !== g; c++) {
              a = 0;
              for (var F = 0; F !== u; F++) {
                p = Q[F];
                t = M[F];
                n = I[F];
                if (
                  (B = d[F]) + (s = n * (t - p.computeGWlambda() - p.eps * B)) <
                  p.minForce
                ) {
                  s = p.minForce - B;
                } else if (B + s > p.maxForce) {
                  s = p.maxForce - B;
                }
                d[F] += s;
                a += s > 0 ? s : -s;
                p.addToWlambda(s);
              }
              if (E > a * a) {
                break;
              }
            }
            for (C = 0; C !== h; C++) {
              var D;
              var Y = (D = l[C]).velocity;
              var N = D.angularVelocity;
              Y.vadd(D.vlambda, Y);
              if (N) {
                N.vadd(D.wlambda, N);
              }
            }
          }
          return c;
        };
      },
      {
        "../math/Quaternion": 28,
        "../math/Vec3": 30,
        "./Solver": 47,
      },
    ],
    47: [
      function (A, e) {
        function t() {
          this.equations = [];
        }
        e.exports = t;
        t.prototype.solve = function () {
          return 0;
        };
        t.prototype.addEquation = function (A) {
          if (A.enabled) {
            this.equations.push(A);
          }
        };
        t.prototype.removeEquation = function (A) {
          var e = this.equations;
          var t = e.indexOf(A);
          if (t !== -1) {
            e.splice(t, 1);
          }
        };
        t.prototype.removeAllEquations = function () {
          this.equations.length = 0;
        };
      },
      {},
    ],
    48: [
      function (A, e) {
        function t(A) {
          s.call(this);
          this.iterations = 10;
          this.tolerance = 1e-7;
          this.subsolver = A;
          this.nodes = [];
          this.nodePool = [];
          while (this.nodePool.length < 128) {
            this.nodePool.push(this.createNode());
          }
        }
        function n(A) {
          for (var e = A.length, t = 0; t !== e; t++) {
            var n = A[t];
            if (!n.visited && !(n.body.type & E)) {
              return n;
            }
          }
          return false;
        }
        function i(A, e, t, i) {
          Q.push(A);
          A.visited = true;
          e(A, t, i);
          while (Q.length) {
            for (var r, o = Q.pop(); (r = n(o.children));) {
              r.visited = true;
              e(r, t, i);
              Q.push(r);
            }
          }
        }
        function r(A, e, t) {
          e.push(A.body);
          for (var n = A.eqs.length, i = 0; i !== n; i++) {
            var r = A.eqs[i];
            if (t.indexOf(r) === -1) {
              t.push(r);
            }
          }
        }
        function o(A, e) {
          return e.id - A.id;
        }
        e.exports = t;
        A("../math/Vec3");
        A("../math/Quaternion");
        var s = A("./Solver");
        var a = A("../objects/Body");
        t.prototype = new s();
        var B = [];
        var c = [];
        var g = {
          bodies: [],
        };
        var E = a.STATIC;
        var Q = [];
        t.prototype.createNode = function () {
          return {
            body: null,
            children: [],
            eqs: [],
            visited: false,
          };
        };
        t.prototype.solve = function (A, e) {
          var t = B;
          for (
            var s = this.nodePool,
              a = e.bodies,
              E = this.equations,
              Q = E.length,
              u = a.length,
              l = this.subsolver;
            s.length < u;
          ) {
            s.push(this.createNode());
          }
          t.length = u;
          for (var h = 0; u > h; h++) {
            t[h] = s[h];
          }
          for (h = 0; h !== u; h++) {
            var w = t[h];
            w.body = a[h];
            w.children.length = 0;
            w.eqs.length = 0;
            w.visited = false;
          }
          for (var C = 0; C !== Q; C++) {
            var I = E[C];
            h = a.indexOf(I.bi);
            var M = a.indexOf(I.bj);
            var d = t[h];
            var p = t[M];
            d.children.push(p);
            d.eqs.push(I);
            p.children.push(d);
            p.eqs.push(I);
          }
          var m;
          var f = 0;
          var F = c;
          l.tolerance = this.tolerance;
          l.iterations = this.iterations;
          var D = g;
          while ((m = n(t))) {
            F.length = 0;
            D.bodies.length = 0;
            i(m, r, D.bodies, F);
            var Y = F.length;
            F = F.sort(o);
            h = 0;
            for (; h !== Y; h++) {
              l.addEquation(F[h]);
            }
            l.solve(A, D);
            l.removeAllEquations();
            f++;
          }
          return f;
        };
      },
      {
        "../math/Quaternion": 28,
        "../math/Vec3": 30,
        "../objects/Body": 31,
        "./Solver": 47,
      },
    ],
    49: [
      function (A, e) {
        function t() {}
        e.exports = t;
        t.prototype = {
          constructor: t,
          addEventListener: function (A, e) {
            if (this._listeners === undefined) {
              this._listeners = {};
            }
            var t = this._listeners;
            if (t[A] === undefined) {
              t[A] = [];
            }
            if (t[A].indexOf(e) === -1) {
              t[A].push(e);
            }
            return this;
          },
          hasEventListener: function (A, e) {
            if (this._listeners === undefined) {
              return false;
            }
            var t = this._listeners;
            return t[A] !== undefined && t[A].indexOf(e) !== -1;
          },
          removeEventListener: function (A, e) {
            if (this._listeners === undefined) {
              return this;
            }
            var t = this._listeners;
            if (t[A] === undefined) {
              return this;
            }
            var n = t[A].indexOf(e);
            if (n !== -1) {
              t[A].splice(n, 1);
            }
            return this;
          },
          dispatchEvent: function (A) {
            if (this._listeners === undefined) {
              return this;
            }
            var e = this._listeners[A.type];
            if (e !== undefined) {
              A.target = this;
              for (var t = 0, n = e.length; n > t; t++) {
                e[t].call(this, A);
              }
            }
            return this;
          },
        };
      },
      {},
    ],
    50: [
      function (A, e) {
        function t(A) {
          A = A || {};
          this.root = A.root || null;
          this.aabb = A.aabb ? A.aabb.clone() : new i();
          this.data = [];
          this.children = [];
        }
        function n(A, e) {
          (e = e || {}).root = null;
          e.aabb = A;
          t.call(this, e);
          this.maxDepth = e.maxDepth !== undefined ? e.maxDepth : 8;
        }
        var i = A("../collision/AABB");
        var r = A("../math/Vec3");
        e.exports = n;
        n.prototype = new t();
        t.prototype.reset = function () {
          this.children.length = this.data.length = 0;
        };
        t.prototype.insert = function (A, e, t) {
          var n = this.data;
          t = t || 0;
          if (!this.aabb.contains(A)) {
            return false;
          }
          var i = this.children;
          if (t < (this.maxDepth || this.root.maxDepth)) {
            var r = false;
            if (!i.length) {
              this.subdivide();
              r = true;
            }
            for (var o = 0; o !== 8; o++) {
              if (i[o].insert(A, e, t + 1)) {
                return true;
              }
            }
            if (r) {
              i.length = 0;
            }
          }
          n.push(e);
          return true;
        };
        var o = new r();
        t.prototype.subdivide = function () {
          var A = this.aabb;
          var e = A.lowerBound;
          var n = A.upperBound;
          var s = this.children;
          s.push(
            new t({
              aabb: new i({
                lowerBound: new r(0, 0, 0),
              }),
            }),
            new t({
              aabb: new i({
                lowerBound: new r(1, 0, 0),
              }),
            }),
            new t({
              aabb: new i({
                lowerBound: new r(1, 1, 0),
              }),
            }),
            new t({
              aabb: new i({
                lowerBound: new r(1, 1, 1),
              }),
            }),
            new t({
              aabb: new i({
                lowerBound: new r(0, 1, 1),
              }),
            }),
            new t({
              aabb: new i({
                lowerBound: new r(0, 0, 1),
              }),
            }),
            new t({
              aabb: new i({
                lowerBound: new r(1, 0, 1),
              }),
            }),
            new t({
              aabb: new i({
                lowerBound: new r(0, 1, 0),
              }),
            }),
          );
          n.vsub(e, o);
          o.scale(0.5, o);
          var a = this.root || this;
          for (var B = 0; B !== 8; B++) {
            var c = s[B];
            c.root = a;
            var g = c.aabb.lowerBound;
            g.x *= o.x;
            g.y *= o.y;
            g.z *= o.z;
            g.vadd(e, g);
            g.vadd(o, c.aabb.upperBound);
          }
        };
        t.prototype.aabbQuery = function (A, e) {
          this.data;
          this.children;
          for (var t = [this]; t.length;) {
            var n = t.pop();
            if (n.aabb.overlaps(A)) {
              Array.prototype.push.apply(e, n.data);
            }
            Array.prototype.push.apply(t, n.children);
          }
          return e;
        };
        var s = new i();
        t.prototype.rayQuery = function (A, e, t) {
          A.getAABB(s);
          s.toLocalFrame(e, s);
          this.aabbQuery(s, t);
          return t;
        };
        t.prototype.removeEmptyNodes = function () {
          for (var A = [this]; A.length;) {
            var e = A.pop();
            for (var t = e.children.length - 1; t >= 0; t--) {
              if (!e.children[t].data.length) {
                e.children.splice(t, 1);
              }
            }
            Array.prototype.push.apply(A, e.children);
          }
        };
      },
      {
        "../collision/AABB": 3,
        "../math/Vec3": 30,
      },
    ],
    51: [
      function (A, e) {
        function t() {
          this.objects = [];
          this.type = Object;
        }
        e.exports = t;
        t.prototype.release = function () {
          for (var A = arguments.length, e = 0; e !== A; e++) {
            this.objects.push(arguments[e]);
          }
        };
        t.prototype.get = function () {
          if (this.objects.length === 0) {
            return this.constructObject();
          } else {
            return this.objects.pop();
          }
        };
        t.prototype.constructObject = function () {
          throw new Error(
            "constructObject() not implemented in this Pool subclass yet!",
          );
        };
      },
      {},
    ],
    52: [
      function (A, e) {
        function t() {
          this.data = {
            keys: [],
          };
        }
        e.exports = t;
        t.prototype.get = function (A, e) {
          if (A > e) {
            var t = e;
            e = A;
            A = t;
          }
          return this.data[A + "-" + e];
        };
        t.prototype.set = function (A, e, t) {
          if (A > e) {
            var n = e;
            e = A;
            A = n;
          }
          var i = A + "-" + e;
          if (!this.get(A, e)) {
            this.data.keys.push(i);
          }
          this.data[i] = t;
        };
        t.prototype.reset = function () {
          var A = this.data;
          for (var e = A.keys; e.length > 0;) {
            delete A[e.pop()];
          }
        };
      },
      {},
    ],
    53: [
      function (A, e) {
        function t() {}
        e.exports = t;
        t.defaults = function (A, e) {
          A = A || {};
          for (var t in e) {
            if (!(t in A)) {
              A[t] = e[t];
            }
          }
          return A;
        };
      },
      {},
    ],
    54: [
      function (A, e) {
        function t() {
          i.call(this);
          this.type = n;
        }
        e.exports = t;
        var n = A("../math/Vec3");
        var i = A("./Pool");
        t.prototype = new i();
        t.prototype.constructObject = function () {
          return new n();
        };
      },
      {
        "../math/Vec3": 30,
        "./Pool": 51,
      },
    ],
    55: [
      function (A, e) {
        function t(A) {
          this.contactPointPool = [];
          this.frictionEquationPool = [];
          this.result = [];
          this.frictionResult = [];
          this.v3pool = new c();
          this.world = A;
          this.currentContactMaterial = null;
          this.enableFrictionReduction = false;
        }
        function n(A, e, t) {
          var n = null;
          for (var i = A.length, r = 0; r !== i; r++) {
            var o = A[r];
            var s = j;
            A[(r + 1) % i].vsub(o, s);
            var a = J;
            s.cross(e, a);
            var B = z;
            t.vsub(o, B);
            var c = a.dot(B);
            if (
              n !== null &&
              (!(c > 0) || n !== true) &&
              (!(c <= 0) || n !== false)
            ) {
              return false;
            }
            if (n === null) {
              n = c > 0;
            }
          }
          return true;
        }
        e.exports = t;
        var i = A("../collision/AABB");
        var r = A("../shapes/Shape");
        var o = A("../collision/Ray");
        var s = A("../math/Vec3");
        var a = A("../math/Transform");
        A("../shapes/ConvexPolyhedron");
        var B = A("../math/Quaternion");
        A("../solver/Solver");
        var c = A("../utils/Vec3Pool");
        var g = A("../equations/ContactEquation");
        var E = A("../equations/FrictionEquation");
        t.prototype.createContactEquation = function (A, e, t, n, i, r) {
          var o;
          if (this.contactPointPool.length) {
            (o = this.contactPointPool.pop()).bi = A;
            o.bj = e;
          } else {
            o = new g(A, e);
          }
          o.enabled =
            A.collisionResponse &&
            e.collisionResponse &&
            t.collisionResponse &&
            n.collisionResponse;
          var s = this.currentContactMaterial;
          o.restitution = s.restitution;
          o.setSpookParams(
            s.contactEquationStiffness,
            s.contactEquationRelaxation,
            this.world.dt,
          );
          var a = t.material || A.material;
          var B = n.material || e.material;
          if (a && B && a.restitution >= 0 && B.restitution >= 0) {
            o.restitution = a.restitution * B.restitution;
          }
          o.si = i || t;
          o.sj = r || n;
          return o;
        };
        t.prototype.createFrictionEquationsFromContact = function (A, e) {
          var t = A.bi;
          var n = A.bj;
          var i = A.si;
          var r = A.sj;
          var o = this.world;
          var s = this.currentContactMaterial;
          var a = s.friction;
          var B = i.material || t.material;
          var c = r.material || n.material;
          if (B && c && B.friction >= 0 && c.friction >= 0) {
            a = B.friction * c.friction;
          }
          if (a > 0) {
            var g = a * o.gravity.length();
            var Q = t.invMass + n.invMass;
            if (Q > 0) {
              Q = 1 / Q;
            }
            var u = this.frictionEquationPool;
            var l = u.length ? u.pop() : new E(t, n, g * Q);
            var h = u.length ? u.pop() : new E(t, n, g * Q);
            l.bi = h.bi = t;
            l.bj = h.bj = n;
            l.minForce = h.minForce = -g * Q;
            l.maxForce = h.maxForce = g * Q;
            l.ri.copy(A.ri);
            l.rj.copy(A.rj);
            h.ri.copy(A.ri);
            h.rj.copy(A.rj);
            A.ni.tangents(l.t, h.t);
            l.setSpookParams(
              s.frictionEquationStiffness,
              s.frictionEquationRelaxation,
              o.dt,
            );
            h.setSpookParams(
              s.frictionEquationStiffness,
              s.frictionEquationRelaxation,
              o.dt,
            );
            l.enabled = h.enabled = A.enabled;
            e.push(l, h);
            return true;
          }
          return false;
        };
        var Q = new s();
        var u = new s();
        var l = new s();
        t.prototype.createFrictionFromAverage = function (A) {
          var e = this.result[this.result.length - 1];
          if (
            this.createFrictionEquationsFromContact(e, this.frictionResult) &&
            A !== 1
          ) {
            var t = this.frictionResult[this.frictionResult.length - 2];
            var n = this.frictionResult[this.frictionResult.length - 1];
            Q.setZero();
            u.setZero();
            l.setZero();
            var i = e.bi;
            e.bj;
            for (var r = 0; r !== A; r++) {
              if ((e = this.result[this.result.length - 1 - r]).bodyA !== i) {
                Q.vadd(e.ni, Q);
                u.vadd(e.ri, u);
                l.vadd(e.rj, l);
              } else {
                Q.vsub(e.ni, Q);
                u.vadd(e.rj, u);
                l.vadd(e.ri, l);
              }
            }
            var o = 1 / A;
            u.scale(o, t.ri);
            l.scale(o, t.rj);
            n.ri.copy(t.ri);
            n.rj.copy(t.rj);
            Q.normalize();
            Q.tangents(t.t, n.t);
          }
        };
        var h = new s();
        var w = new s();
        var C = new B();
        var I = new B();
        t.prototype.getContacts = function (A, e, t, n, i, r, o) {
          this.contactPointPool = i;
          this.frictionEquationPool = o;
          this.result = n;
          this.frictionResult = r;
          var s = C;
          var a = I;
          var B = h;
          var c = w;
          for (var g = 0, E = A.length; g !== E; g++) {
            var Q = A[g];
            var u = e[g];
            var l = null;
            if (Q.material && u.material) {
              l = t.getContactMaterial(Q.material, u.material) || null;
            }
            for (var M = 0; M < Q.shapes.length; M++) {
              Q.quaternion.mult(Q.shapeOrientations[M], s);
              Q.quaternion.vmult(Q.shapeOffsets[M], B);
              B.vadd(Q.position, B);
              var d = Q.shapes[M];
              for (var p = 0; p < u.shapes.length; p++) {
                u.quaternion.mult(u.shapeOrientations[p], a);
                u.quaternion.vmult(u.shapeOffsets[p], c);
                c.vadd(u.position, c);
                var m = u.shapes[p];
                if (
                  !(
                    B.distanceTo(c) >
                    d.boundingSphereRadius + m.boundingSphereRadius
                  )
                ) {
                  var f = null;
                  if (d.material && m.material) {
                    f = t.getContactMaterial(d.material, m.material) || null;
                  }
                  this.currentContactMaterial =
                    f || l || t.defaultContactMaterial;
                  var F = this[d.type | m.type];
                  if (F) {
                    if (d.type < m.type) {
                      F.call(this, d, m, B, c, s, a, Q, u, d, m);
                    } else {
                      F.call(this, m, d, c, B, a, s, u, Q, d, m);
                    }
                  }
                }
              }
            }
          }
        };
        t.prototype[r.types.BOX | r.types.BOX] = t.prototype.boxBox = function (
          A,
          e,
          t,
          n,
          i,
          r,
          o,
          s,
        ) {
          A.convexPolyhedronRepresentation.material = A.material;
          e.convexPolyhedronRepresentation.material = e.material;
          A.convexPolyhedronRepresentation.collisionResponse =
            A.collisionResponse;
          e.convexPolyhedronRepresentation.collisionResponse =
            e.collisionResponse;
          this.convexConvex(
            A.convexPolyhedronRepresentation,
            e.convexPolyhedronRepresentation,
            t,
            n,
            i,
            r,
            o,
            s,
            A,
            e,
          );
        };
        t.prototype[r.types.BOX | r.types.CONVEXPOLYHEDRON] =
          t.prototype.boxConvex = function (A, e, t, n, i, r, o, s) {
            A.convexPolyhedronRepresentation.material = A.material;
            A.convexPolyhedronRepresentation.collisionResponse =
              A.collisionResponse;
            this.convexConvex(
              A.convexPolyhedronRepresentation,
              e,
              t,
              n,
              i,
              r,
              o,
              s,
              A,
              e,
            );
          };
        t.prototype[r.types.BOX | r.types.PARTICLE] = t.prototype.boxParticle =
          function (A, e, t, n, i, r, o, s) {
            A.convexPolyhedronRepresentation.material = A.material;
            A.convexPolyhedronRepresentation.collisionResponse =
              A.collisionResponse;
            this.convexParticle(
              A.convexPolyhedronRepresentation,
              e,
              t,
              n,
              i,
              r,
              o,
              s,
              A,
              e,
            );
          };
        t.prototype[r.types.SPHERE] = t.prototype.sphereSphere = function (
          A,
          e,
          t,
          n,
          i,
          r,
          o,
          s,
        ) {
          var a = this.createContactEquation(o, s, A, e);
          n.vsub(t, a.ni);
          a.ni.normalize();
          a.ri.copy(a.ni);
          a.rj.copy(a.ni);
          a.ri.mult(A.radius, a.ri);
          a.rj.mult(-e.radius, a.rj);
          a.ri.vadd(t, a.ri);
          a.ri.vsub(o.position, a.ri);
          a.rj.vadd(n, a.rj);
          a.rj.vsub(s.position, a.rj);
          this.result.push(a);
          this.createFrictionEquationsFromContact(a, this.frictionResult);
        };
        var M = new s();
        var d = new s();
        var p = new s();
        t.prototype[r.types.PLANE | r.types.TRIMESH] =
          t.prototype.planeTrimesh = function (A, e, t, n, i, r, o, B) {
            var c = new s();
            var g = M;
            g.set(0, 0, 1);
            i.vmult(g, g);
            for (var E = 0; E < e.vertices.length / 3; E++) {
              e.getVertex(E, c);
              var Q = new s();
              Q.copy(c);
              a.pointToWorldFrame(n, r, Q, c);
              var u = d;
              c.vsub(t, u);
              if (g.dot(u) <= 0) {
                var l = this.createContactEquation(o, B, A, e);
                l.ni.copy(g);
                var h = p;
                g.scale(u.dot(g), h);
                c.vsub(h, h);
                l.ri.copy(h);
                l.ri.vsub(o.position, l.ri);
                l.rj.copy(c);
                l.rj.vsub(B.position, l.rj);
                this.result.push(l);
                this.createFrictionEquationsFromContact(l, this.frictionResult);
              }
            }
          };
        var m = new s();
        var f = new s();
        new s();
        var F = new s();
        var D = new s();
        var Y = new s();
        var N = new s();
        var y = new s();
        var U = new s();
        var T = new s();
        var x = new s();
        var R = new s();
        var G = new s();
        var b = new s();
        var S = new i();
        var H = [];
        t.prototype[r.types.SPHERE | r.types.TRIMESH] =
          t.prototype.sphereTrimesh = function (A, e, t, n, i, r, s, B) {
            var c = Y;
            var g = N;
            var E = y;
            var Q = U;
            var u = T;
            var l = x;
            var h = S;
            var w = D;
            var C = f;
            var I = H;
            a.pointToLocalFrame(n, r, t, u);
            var M = A.radius;
            h.lowerBound.set(u.x - M, u.y - M, u.z - M);
            h.upperBound.set(u.x + M, u.y + M, u.z + M);
            e.getTrianglesInAABB(h, I);
            var d = F;
            var p = A.radius * A.radius;
            for (var v = 0; v < I.length; v++) {
              for (var k = 0; k < 3; k++) {
                e.getVertex(e.indices[I[v] * 3 + k], d);
                d.vsub(u, C);
                if (C.norm2() <= p) {
                  w.copy(d);
                  a.pointToWorldFrame(n, r, w, d);
                  d.vsub(t, C);
                  (z = this.createContactEquation(s, B, A, e)).ni.copy(C);
                  z.ni.normalize();
                  z.ri.copy(z.ni);
                  z.ri.scale(A.radius, z.ri);
                  z.ri.vadd(t, z.ri);
                  z.ri.vsub(s.position, z.ri);
                  z.rj.copy(d);
                  z.rj.vsub(B.position, z.rj);
                  this.result.push(z);
                  this.createFrictionEquationsFromContact(
                    z,
                    this.frictionResult,
                  );
                }
              }
            }
            for (v = 0; v < I.length; v++) {
              for (k = 0; k < 3; k++) {
                e.getVertex(e.indices[I[v] * 3 + k], c);
                e.getVertex(e.indices[I[v] * 3 + ((k + 1) % 3)], g);
                g.vsub(c, E);
                u.vsub(g, l);
                var j = l.dot(E);
                u.vsub(c, l);
                var J = l.dot(E);
                if (
                  J > 0 &&
                  j < 0 &&
                  (u.vsub(c, l),
                  Q.copy(E),
                  Q.normalize(),
                  (J = l.dot(Q)),
                  Q.scale(J, l),
                  l.vadd(c, l),
                  (K = l.distanceTo(u)) < A.radius)
                ) {
                  var z = this.createContactEquation(s, B, A, e);
                  l.vsub(u, z.ni);
                  z.ni.normalize();
                  z.ni.scale(A.radius, z.ri);
                  a.pointToWorldFrame(n, r, l, l);
                  l.vsub(B.position, z.rj);
                  a.vectorToWorldFrame(r, z.ni, z.ni);
                  a.vectorToWorldFrame(r, z.ri, z.ri);
                  this.result.push(z);
                  this.createFrictionEquationsFromContact(
                    z,
                    this.frictionResult,
                  );
                }
              }
            }
            var L = R;
            var O = G;
            var P = b;
            var V = m;
            v = 0;
            for (var W = I.length; v !== W; v++) {
              e.getTriangleVertices(I[v], L, O, P);
              e.getNormal(I[v], V);
              u.vsub(L, l);
              var K = l.dot(V);
              V.scale(K, l);
              u.vsub(l, l);
              K = l.distanceTo(u);
              if (o.pointInTriangle(l, L, O, P) && K < A.radius) {
                z = this.createContactEquation(s, B, A, e);
                l.vsub(u, z.ni);
                z.ni.normalize();
                z.ni.scale(A.radius, z.ri);
                a.pointToWorldFrame(n, r, l, l);
                l.vsub(B.position, z.rj);
                a.vectorToWorldFrame(r, z.ni, z.ni);
                a.vectorToWorldFrame(r, z.ri, z.ri);
                this.result.push(z);
                this.createFrictionEquationsFromContact(z, this.frictionResult);
              }
            }
            I.length = 0;
          };
        var v = new s();
        var k = new s();
        t.prototype[r.types.SPHERE | r.types.PLANE] = t.prototype.spherePlane =
          function (A, e, t, n, i, r, o, s) {
            var a = this.createContactEquation(o, s, A, e);
            a.ni.set(0, 0, 1);
            r.vmult(a.ni, a.ni);
            a.ni.negate(a.ni);
            a.ni.normalize();
            a.ni.mult(A.radius, a.ri);
            t.vsub(n, v);
            a.ni.mult(a.ni.dot(v), k);
            v.vsub(k, a.rj);
            if (-v.dot(a.ni) <= A.radius) {
              var B = a.ri;
              var c = a.rj;
              B.vadd(t, B);
              B.vsub(o.position, B);
              c.vadd(n, c);
              c.vsub(s.position, c);
              this.result.push(a);
              this.createFrictionEquationsFromContact(a, this.frictionResult);
            }
          };
        var j = new s();
        var J = new s();
        var z = new s();
        var L = new s();
        var O = new s();
        var P = new s();
        var V = new s();
        var W = [new s(), new s(), new s(), new s(), new s(), new s()];
        var K = new s();
        var X = new s();
        var _ = new s();
        var Z = new s();
        t.prototype[r.types.SPHERE | r.types.BOX] = t.prototype.sphereBox =
          function (A, e, t, n, i, r, o, s) {
            var a = this.v3pool;
            var B = W;
            t.vsub(n, L);
            e.getSideNormals(B, r);
            var c = A.radius;
            for (
              var g = false,
                E = X,
                Q = _,
                u = Z,
                l = null,
                h = 0,
                w = 0,
                C = 0,
                I = null,
                M = 0,
                d = B.length;
              M !== d && g === false;
              M++
            ) {
              var p = O;
              p.copy(B[M]);
              var m = p.norm();
              p.normalize();
              var f = L.dot(p);
              if (m + c > f && f > 0) {
                var F = P;
                var D = V;
                F.copy(B[(M + 1) % 3]);
                D.copy(B[(M + 2) % 3]);
                var Y = F.norm();
                var N = D.norm();
                F.normalize();
                D.normalize();
                var y = L.dot(F);
                var U = L.dot(D);
                if (Y > y && y > -Y && N > U && U > -N) {
                  var T = Math.abs(f - m - c);
                  if (I === null || I > T) {
                    I = T;
                    w = y;
                    C = U;
                    l = m;
                    E.copy(p);
                    Q.copy(F);
                    u.copy(D);
                    h++;
                  }
                }
              }
            }
            if (h) {
              g = true;
              var x = this.createContactEquation(o, s, A, e);
              E.mult(-c, x.ri);
              x.ni.copy(E);
              x.ni.negate(x.ni);
              E.mult(l, E);
              Q.mult(w, Q);
              E.vadd(Q, E);
              u.mult(C, u);
              E.vadd(u, x.rj);
              x.ri.vadd(t, x.ri);
              x.ri.vsub(o.position, x.ri);
              x.rj.vadd(n, x.rj);
              x.rj.vsub(s.position, x.rj);
              this.result.push(x);
              this.createFrictionEquationsFromContact(x, this.frictionResult);
            }
            var R = a.get();
            var G = K;
            for (var b = 0; b !== 2 && !g; b++) {
              for (var S = 0; S !== 2 && !g; S++) {
                for (var H = 0; H !== 2 && !g; H++) {
                  R.set(0, 0, 0);
                  if (b) {
                    R.vadd(B[0], R);
                  } else {
                    R.vsub(B[0], R);
                  }
                  if (S) {
                    R.vadd(B[1], R);
                  } else {
                    R.vsub(B[1], R);
                  }
                  if (H) {
                    R.vadd(B[2], R);
                  } else {
                    R.vsub(B[2], R);
                  }
                  n.vadd(R, G);
                  G.vsub(t, G);
                  if (G.norm2() < c * c) {
                    g = true;
                    (x = this.createContactEquation(o, s, A, e)).ri.copy(G);
                    x.ri.normalize();
                    x.ni.copy(x.ri);
                    x.ri.mult(c, x.ri);
                    x.rj.copy(R);
                    x.ri.vadd(t, x.ri);
                    x.ri.vsub(o.position, x.ri);
                    x.rj.vadd(n, x.rj);
                    x.rj.vsub(s.position, x.rj);
                    this.result.push(x);
                    this.createFrictionEquationsFromContact(
                      x,
                      this.frictionResult,
                    );
                  }
                }
              }
            }
            a.release(R);
            R = null;
            var v = a.get();
            var k = a.get();
            x = a.get();
            var j = a.get();
            T = a.get();
            var J = B.length;
            for (b = 0; b !== J && !g; b++) {
              for (S = 0; S !== J && !g; S++) {
                if (b % 3 != S % 3) {
                  B[S].cross(B[b], v);
                  v.normalize();
                  B[b].vadd(B[S], k);
                  x.copy(t);
                  x.vsub(k, x);
                  x.vsub(n, x);
                  var z = x.dot(v);
                  v.mult(z, j);
                  H = 0;
                  while (H === b % 3 || H === S % 3) {
                    H++;
                  }
                  T.copy(t);
                  T.vsub(j, T);
                  T.vsub(k, T);
                  T.vsub(n, T);
                  var q = Math.abs(z);
                  var $ = T.norm();
                  if (q < B[H].norm() && c > $) {
                    g = true;
                    var AA = this.createContactEquation(o, s, A, e);
                    k.vadd(j, AA.rj);
                    AA.rj.copy(AA.rj);
                    T.negate(AA.ni);
                    AA.ni.normalize();
                    AA.ri.copy(AA.rj);
                    AA.ri.vadd(n, AA.ri);
                    AA.ri.vsub(t, AA.ri);
                    AA.ri.normalize();
                    AA.ri.mult(c, AA.ri);
                    AA.ri.vadd(t, AA.ri);
                    AA.ri.vsub(o.position, AA.ri);
                    AA.rj.vadd(n, AA.rj);
                    AA.rj.vsub(s.position, AA.rj);
                    this.result.push(AA);
                    this.createFrictionEquationsFromContact(
                      AA,
                      this.frictionResult,
                    );
                  }
                }
              }
            }
            a.release(v, k, x, j, T);
          };
        var q = new s();
        var $ = new s();
        var AA = new s();
        var eA = new s();
        var tA = new s();
        var nA = new s();
        var iA = new s();
        var rA = new s();
        var oA = new s();
        var sA = new s();
        t.prototype[r.types.SPHERE | r.types.CONVEXPOLYHEDRON] =
          t.prototype.sphereConvex = function (A, e, t, i, r, o, s, a) {
            var B = this.v3pool;
            t.vsub(i, q);
            var c = e.faceNormals;
            var g = e.faces;
            for (var E = e.vertices, Q = A.radius, u = 0; u !== E.length; u++) {
              var l = E[u];
              var h = tA;
              o.vmult(l, h);
              i.vadd(h, h);
              var w = eA;
              h.vsub(t, w);
              if (w.norm2() < Q * Q) {
                C = true;
                (x = this.createContactEquation(s, a, A, e)).ri.copy(w);
                x.ri.normalize();
                x.ni.copy(x.ri);
                x.ri.mult(Q, x.ri);
                h.vsub(i, x.rj);
                x.ri.vadd(t, x.ri);
                x.ri.vsub(s.position, x.ri);
                x.rj.vadd(i, x.rj);
                x.rj.vsub(a.position, x.rj);
                this.result.push(x);
                this.createFrictionEquationsFromContact(x, this.frictionResult);
                return;
              }
            }
            for (
              var C = false, I = ((u = 0), g.length);
              u !== I && C === false;
              u++
            ) {
              var M = c[u];
              var d = g[u];
              var p = nA;
              o.vmult(M, p);
              var m = iA;
              o.vmult(E[d[0]], m);
              m.vadd(i, m);
              var f = rA;
              p.mult(-Q, f);
              t.vadd(f, f);
              var F = oA;
              f.vsub(m, F);
              var D = F.dot(p);
              var Y = sA;
              t.vsub(m, Y);
              if (D < 0 && Y.dot(p) > 0) {
                var N = [];
                for (var y = 0, U = d.length; y !== U; y++) {
                  var T = B.get();
                  o.vmult(E[d[y]], T);
                  i.vadd(T, T);
                  N.push(T);
                }
                if (n(N, p, t)) {
                  C = true;
                  var x = this.createContactEquation(s, a, A, e);
                  p.mult(-Q, x.ri);
                  p.negate(x.ni);
                  var R = B.get();
                  p.mult(-D, R);
                  var G = B.get();
                  p.mult(-Q, G);
                  t.vsub(i, x.rj);
                  x.rj.vadd(G, x.rj);
                  x.rj.vadd(R, x.rj);
                  x.rj.vadd(i, x.rj);
                  x.rj.vsub(a.position, x.rj);
                  x.ri.vadd(t, x.ri);
                  x.ri.vsub(s.position, x.ri);
                  B.release(R);
                  B.release(G);
                  this.result.push(x);
                  this.createFrictionEquationsFromContact(
                    x,
                    this.frictionResult,
                  );
                  y = 0;
                  for (var b = N.length; y !== b; y++) {
                    B.release(N[y]);
                  }
                  return;
                }
                for (y = 0; y !== d.length; y++) {
                  var S = B.get();
                  var H = B.get();
                  o.vmult(E[d[(y + 1) % d.length]], S);
                  o.vmult(E[d[(y + 2) % d.length]], H);
                  i.vadd(S, S);
                  i.vadd(H, H);
                  var v = $;
                  H.vsub(S, v);
                  var k = AA;
                  v.unit(k);
                  var j = B.get();
                  var J = B.get();
                  t.vsub(S, J);
                  var z = J.dot(k);
                  k.mult(z, j);
                  j.vadd(S, j);
                  var L = B.get();
                  j.vsub(t, L);
                  if (z > 0 && z * z < v.norm2() && L.norm2() < Q * Q) {
                    x = this.createContactEquation(s, a, A, e);
                    j.vsub(i, x.rj);
                    j.vsub(t, x.ni);
                    x.ni.normalize();
                    x.ni.mult(Q, x.ri);
                    x.rj.vadd(i, x.rj);
                    x.rj.vsub(a.position, x.rj);
                    x.ri.vadd(t, x.ri);
                    x.ri.vsub(s.position, x.ri);
                    this.result.push(x);
                    this.createFrictionEquationsFromContact(
                      x,
                      this.frictionResult,
                    );
                    y = 0;
                    b = N.length;
                    for (; y !== b; y++) {
                      B.release(N[y]);
                    }
                    B.release(S);
                    B.release(H);
                    B.release(j);
                    B.release(L);
                    B.release(J);
                    return;
                  }
                  B.release(S);
                  B.release(H);
                  B.release(j);
                  B.release(L);
                  B.release(J);
                }
                y = 0;
                b = N.length;
                for (; y !== b; y++) {
                  B.release(N[y]);
                }
              }
            }
          };
        new s();
        new s();
        t.prototype[r.types.PLANE | r.types.BOX] = t.prototype.planeBox =
          function (A, e, t, n, i, r, o, s) {
            e.convexPolyhedronRepresentation.material = e.material;
            e.convexPolyhedronRepresentation.collisionResponse =
              e.collisionResponse;
            this.planeConvex(
              A,
              e.convexPolyhedronRepresentation,
              t,
              n,
              i,
              r,
              o,
              s,
            );
          };
        var aA = new s();
        var BA = new s();
        var cA = new s();
        var gA = new s();
        t.prototype[r.types.PLANE | r.types.CONVEXPOLYHEDRON] =
          t.prototype.planeConvex = function (A, e, t, n, i, r, o, s) {
            var a = aA;
            var B = BA;
            B.set(0, 0, 1);
            i.vmult(B, B);
            var c = 0;
            var g = cA;
            for (var E = 0; E !== e.vertices.length; E++) {
              a.copy(e.vertices[E]);
              r.vmult(a, a);
              n.vadd(a, a);
              a.vsub(t, g);
              if (B.dot(g) <= 0) {
                var Q = this.createContactEquation(o, s, A, e);
                var u = gA;
                B.mult(B.dot(g), u);
                a.vsub(u, u);
                u.vsub(t, Q.ri);
                Q.ni.copy(B);
                a.vsub(n, Q.rj);
                Q.ri.vadd(t, Q.ri);
                Q.ri.vsub(o.position, Q.ri);
                Q.rj.vadd(n, Q.rj);
                Q.rj.vsub(s.position, Q.rj);
                this.result.push(Q);
                c++;
                if (!this.enableFrictionReduction) {
                  this.createFrictionEquationsFromContact(
                    Q,
                    this.frictionResult,
                  );
                }
              }
            }
            if (this.enableFrictionReduction && c) {
              this.createFrictionFromAverage(c);
            }
          };
        var EA = new s();
        var QA = new s();
        t.prototype[r.types.CONVEXPOLYHEDRON] = t.prototype.convexConvex =
          function (A, e, t, n, i, r, o, s, a, B, c, g) {
            var E = EA;
            if (
              !(
                t.distanceTo(n) >
                A.boundingSphereRadius + e.boundingSphereRadius
              ) &&
              A.findSeparatingAxis(e, t, i, n, r, E, c, g)
            ) {
              var Q = [];
              var u = QA;
              A.clipAgainstHull(t, i, e, n, r, E, -100, 100, Q);
              var l = 0;
              for (var h = 0; h !== Q.length; h++) {
                var w = this.createContactEquation(o, s, A, e, a, B);
                var C = w.ri;
                var I = w.rj;
                E.negate(w.ni);
                Q[h].normal.negate(u);
                u.mult(Q[h].depth, u);
                Q[h].point.vadd(u, C);
                I.copy(Q[h].point);
                C.vsub(t, C);
                I.vsub(n, I);
                C.vadd(t, C);
                C.vsub(o.position, C);
                I.vadd(n, I);
                I.vsub(s.position, I);
                this.result.push(w);
                l++;
                if (!this.enableFrictionReduction) {
                  this.createFrictionEquationsFromContact(
                    w,
                    this.frictionResult,
                  );
                }
              }
              if (this.enableFrictionReduction && l) {
                this.createFrictionFromAverage(l);
              }
            }
          };
        var uA = new s();
        var lA = new s();
        var hA = new s();
        t.prototype[r.types.PLANE | r.types.PARTICLE] =
          t.prototype.planeParticle = function (A, e, t, n, i, r, o, s) {
            var a = uA;
            a.set(0, 0, 1);
            o.quaternion.vmult(a, a);
            var B = lA;
            n.vsub(o.position, B);
            if (a.dot(B) <= 0) {
              var c = this.createContactEquation(s, o, e, A);
              c.ni.copy(a);
              c.ni.negate(c.ni);
              c.ri.set(0, 0, 0);
              var g = hA;
              a.mult(a.dot(n), g);
              n.vsub(g, g);
              c.rj.copy(g);
              this.result.push(c);
              this.createFrictionEquationsFromContact(c, this.frictionResult);
            }
          };
        var wA = new s();
        t.prototype[r.types.PARTICLE | r.types.SPHERE] =
          t.prototype.sphereParticle = function (A, e, t, n, i, r, o, s) {
            var a = wA;
            a.set(0, 0, 1);
            n.vsub(t, a);
            if (a.norm2() <= A.radius * A.radius) {
              var B = this.createContactEquation(s, o, e, A);
              a.normalize();
              B.rj.copy(a);
              B.rj.mult(A.radius, B.rj);
              B.ni.copy(a);
              B.ni.negate(B.ni);
              B.ri.set(0, 0, 0);
              this.result.push(B);
              this.createFrictionEquationsFromContact(B, this.frictionResult);
            }
          };
        var CA = new B();
        var IA = new s();
        new s();
        var MA = new s();
        var dA = new s();
        var pA = new s();
        t.prototype[r.types.PARTICLE | r.types.CONVEXPOLYHEDRON] =
          t.prototype.convexParticle = function (A, e, t, n, i, r, o, s) {
            var a = -1;
            var B = MA;
            var c = pA;
            var g = null;
            var E = IA;
            E.copy(n);
            E.vsub(t, E);
            i.conjugate(CA);
            CA.vmult(E, E);
            if (A.pointIsInside(E)) {
              if (A.worldVerticesNeedsUpdate) {
                A.computeWorldVertices(t, i);
              }
              if (A.worldFaceNormalsNeedsUpdate) {
                A.computeWorldFaceNormals(i);
              }
              for (var Q = 0, u = A.faces.length; Q !== u; Q++) {
                var l = [A.worldVertices[A.faces[Q][0]]];
                var h = A.worldFaceNormals[Q];
                n.vsub(l[0], dA);
                var w = -h.dot(dA);
                if (g === null || Math.abs(w) < Math.abs(g)) {
                  g = w;
                  a = Q;
                  B.copy(h);
                }
              }
              if (a !== -1) {
                var C = this.createContactEquation(s, o, e, A);
                B.mult(g, c);
                c.vadd(n, c);
                c.vsub(t, c);
                C.rj.copy(c);
                B.negate(C.ni);
                C.ri.set(0, 0, 0);
                var I = C.ri;
                var M = C.rj;
                I.vadd(n, I);
                I.vsub(s.position, I);
                M.vadd(t, M);
                M.vsub(o.position, M);
                this.result.push(C);
                this.createFrictionEquationsFromContact(C, this.frictionResult);
              } else {
                console.warn(
                  "Point found inside convex, but did not find penetrating face!",
                );
              }
            }
          };
        t.prototype[r.types.BOX | r.types.HEIGHTFIELD] =
          t.prototype.boxHeightfield = function (A, e, t, n, i, r, o, s) {
            A.convexPolyhedronRepresentation.material = A.material;
            A.convexPolyhedronRepresentation.collisionResponse =
              A.collisionResponse;
            this.convexHeightfield(
              A.convexPolyhedronRepresentation,
              e,
              t,
              n,
              i,
              r,
              o,
              s,
            );
          };
        var mA = new s();
        var fA = new s();
        var FA = [0];
        t.prototype[r.types.CONVEXPOLYHEDRON | r.types.HEIGHTFIELD] =
          t.prototype.convexHeightfield = function (A, e, t, n, i, r, o, s) {
            var B = e.data;
            var c = e.elementSize;
            var g = A.boundingSphereRadius;
            var E = fA;
            var Q = FA;
            var u = mA;
            a.pointToLocalFrame(n, r, t, u);
            var l = Math.floor((u.x - g) / c) - 1;
            var h = Math.ceil((u.x + g) / c) + 1;
            var w = Math.floor((u.y - g) / c) - 1;
            var C = Math.ceil((u.y + g) / c) + 1;
            if (!(h < 0) && !(C < 0) && !(l > B.length) && !(w > B[0].length)) {
              if (l < 0) {
                l = 0;
              }
              if (h < 0) {
                h = 0;
              }
              if (w < 0) {
                w = 0;
              }
              if (C < 0) {
                C = 0;
              }
              if (l >= B.length) {
                l = B.length - 1;
              }
              if (h >= B.length) {
                h = B.length - 1;
              }
              if (C >= B[0].length) {
                C = B[0].length - 1;
              }
              if (w >= B[0].length) {
                w = B[0].length - 1;
              }
              var I = [];
              e.getRectMinMax(l, w, h, C, I);
              var M = I[0];
              var d = I[1];
              if (!(u.z - g > d) && !(u.z + g < M)) {
                for (var p = l; h > p; p++) {
                  for (var m = w; C > m; m++) {
                    e.getConvexTrianglePillar(p, m, false);
                    a.pointToWorldFrame(n, r, e.pillarOffset, E);
                    if (
                      t.distanceTo(E) <
                      e.pillarConvex.boundingSphereRadius +
                        A.boundingSphereRadius
                    ) {
                      this.convexConvex(
                        A,
                        e.pillarConvex,
                        t,
                        E,
                        i,
                        r,
                        o,
                        s,
                        null,
                        null,
                        Q,
                        null,
                      );
                    }
                    e.getConvexTrianglePillar(p, m, true);
                    a.pointToWorldFrame(n, r, e.pillarOffset, E);
                    if (
                      t.distanceTo(E) <
                      e.pillarConvex.boundingSphereRadius +
                        A.boundingSphereRadius
                    ) {
                      this.convexConvex(
                        A,
                        e.pillarConvex,
                        t,
                        E,
                        i,
                        r,
                        o,
                        s,
                        null,
                        null,
                        Q,
                        null,
                      );
                    }
                  }
                }
              }
            }
          };
        var DA = new s();
        var YA = new s();
        t.prototype[r.types.SPHERE | r.types.HEIGHTFIELD] =
          t.prototype.sphereHeightfield = function (A, e, t, n, i, r, o, s) {
            var B = e.data;
            var c = A.radius;
            var g = e.elementSize;
            var E = YA;
            var Q = DA;
            a.pointToLocalFrame(n, r, t, Q);
            var u = Math.floor((Q.x - c) / g) - 1;
            var l = Math.ceil((Q.x + c) / g) + 1;
            var h = Math.floor((Q.y - c) / g) - 1;
            var w = Math.ceil((Q.y + c) / g) + 1;
            if (!(l < 0) && !(w < 0) && !(u > B.length) && !(w > B[0].length)) {
              if (u < 0) {
                u = 0;
              }
              if (l < 0) {
                l = 0;
              }
              if (h < 0) {
                h = 0;
              }
              if (w < 0) {
                w = 0;
              }
              if (u >= B.length) {
                u = B.length - 1;
              }
              if (l >= B.length) {
                l = B.length - 1;
              }
              if (w >= B[0].length) {
                w = B[0].length - 1;
              }
              if (h >= B[0].length) {
                h = B[0].length - 1;
              }
              var C = [];
              e.getRectMinMax(u, h, l, w, C);
              var I = C[0];
              var M = C[1];
              if (!(Q.z - c > M) && !(Q.z + c < I)) {
                var d = this.result;
                for (var p = u; l > p; p++) {
                  for (var m = h; w > m; m++) {
                    var f = d.length;
                    e.getConvexTrianglePillar(p, m, false);
                    a.pointToWorldFrame(n, r, e.pillarOffset, E);
                    if (
                      t.distanceTo(E) <
                      e.pillarConvex.boundingSphereRadius +
                        A.boundingSphereRadius
                    ) {
                      this.sphereConvex(A, e.pillarConvex, t, E, i, r, o, s);
                    }
                    e.getConvexTrianglePillar(p, m, true);
                    a.pointToWorldFrame(n, r, e.pillarOffset, E);
                    if (
                      t.distanceTo(E) <
                      e.pillarConvex.boundingSphereRadius +
                        A.boundingSphereRadius
                    ) {
                      this.sphereConvex(A, e.pillarConvex, t, E, i, r, o, s);
                    }
                    if (d.length - f > 2) {
                      return;
                    }
                  }
                }
              }
            }
          };
      },
      {
        "../collision/AABB": 3,
        "../collision/Ray": 9,
        "../equations/ContactEquation": 19,
        "../equations/FrictionEquation": 21,
        "../math/Quaternion": 28,
        "../math/Transform": 29,
        "../math/Vec3": 30,
        "../shapes/ConvexPolyhedron": 38,
        "../shapes/Shape": 43,
        "../solver/Solver": 47,
        "../utils/Vec3Pool": 54,
      },
    ],
    56: [
      function (A, e) {
        function t() {
          a.apply(this);
          this.dt = -1;
          this.allowSleep = false;
          this.contacts = [];
          this.frictionEquations = [];
          this.quatNormalizeSkip = 0;
          this.quatNormalizeFast = false;
          this.time = 0;
          this.stepnumber = 0;
          this.default_dt = 1 / 60;
          this.nextId = 0;
          this.gravity = new i();
          this.broadphase = new w();
          this.bodies = [];
          this.solver = new o();
          this.constraints = [];
          this.narrowphase = new s(this);
          this.collisionMatrix = new B();
          this.collisionMatrixPrevious = new B();
          this.materials = [];
          this.contactmaterials = [];
          this.contactMaterialTable = new Q();
          this.defaultMaterial = new c("default");
          this.defaultContactMaterial = new g(
            this.defaultMaterial,
            this.defaultMaterial,
            {
              friction: 0.3,
              restitution: 0,
            },
          );
          this.doProfiling = false;
          this.profile = {
            solve: 0,
            makeContactConstraints: 0,
            broadphase: 0,
            integrate: 0,
            narrowphase: 0,
          };
          this.subsystems = [];
          this.addBodyEvent = {
            type: "addBody",
            body: null,
          };
          this.removeBodyEvent = {
            type: "removeBody",
            body: null,
          };
        }
        e.exports = t;
        var n = A("../shapes/Shape");
        var i = A("../math/Vec3");
        var r = A("../math/Quaternion");
        var o = A("../solver/GSSolver");
        A("../utils/Vec3Pool");
        A("../equations/ContactEquation");
        A("../equations/FrictionEquation");
        var s = A("./Narrowphase");
        var a = A("../utils/EventTarget");
        var B = A("../collision/ArrayCollisionMatrix");
        var c = A("../material/Material");
        var g = A("../material/ContactMaterial");
        var E = A("../objects/Body");
        var Q = A("../utils/TupleDictionary");
        var u = A("../collision/RaycastResult");
        var l = A("../collision/AABB");
        var h = A("../collision/Ray");
        var w = A("../collision/NaiveBroadphase");
        t.prototype = new a();
        new l();
        var C = new h();
        t.prototype.getContactMaterial = function (A, e) {
          return this.contactMaterialTable.get(A.id, e.id);
        };
        t.prototype.numObjects = function () {
          return this.bodies.length;
        };
        t.prototype.collisionMatrixTick = function () {
          var A = this.collisionMatrixPrevious;
          this.collisionMatrixPrevious = this.collisionMatrix;
          this.collisionMatrix = A;
          this.collisionMatrix.reset();
        };
        t.prototype.add = t.prototype.addBody = function (A) {
          if (this.bodies.indexOf(A) === -1) {
            A.index = this.bodies.length;
            this.bodies.push(A);
            A.world = this;
            A.initPosition.copy(A.position);
            A.initVelocity.copy(A.velocity);
            A.timeLastSleepy = this.time;
            if (A instanceof E) {
              A.initAngularVelocity.copy(A.angularVelocity);
              A.initQuaternion.copy(A.quaternion);
            }
            this.collisionMatrix.setNumObjects(this.bodies.length);
            this.addBodyEvent.body = A;
            this.dispatchEvent(this.addBodyEvent);
          }
        };
        t.prototype.addConstraint = function (A) {
          this.constraints.push(A);
        };
        t.prototype.removeConstraint = function (A) {
          var e = this.constraints.indexOf(A);
          if (e !== -1) {
            this.constraints.splice(e, 1);
          }
        };
        t.prototype.rayTest = function (A, e, t) {
          if (t instanceof u) {
            this.raycastClosest(
              A,
              e,
              {
                skipBackfaces: true,
              },
              t,
            );
          } else {
            this.raycastAll(
              A,
              e,
              {
                skipBackfaces: true,
              },
              t,
            );
          }
        };
        t.prototype.raycastAll = function (A, e, t, n) {
          t.mode = h.ALL;
          t.from = A;
          t.to = e;
          t.callback = n;
          return C.intersectWorld(this, t);
        };
        t.prototype.raycastAny = function (A, e, t, n) {
          t.mode = h.ANY;
          t.from = A;
          t.to = e;
          t.result = n;
          return C.intersectWorld(this, t);
        };
        t.prototype.raycastClosest = function (A, e, t, n) {
          t.mode = h.CLOSEST;
          t.from = A;
          t.to = e;
          t.result = n;
          return C.intersectWorld(this, t);
        };
        t.prototype.remove = function (A) {
          A.world = null;
          var e = this.bodies.length - 1;
          var t = this.bodies;
          var n = t.indexOf(A);
          if (n !== -1) {
            t.splice(n, 1);
            for (var i = 0; i !== t.length; i++) {
              t[i].index = i;
            }
            this.collisionMatrix.setNumObjects(e);
            this.removeBodyEvent.body = A;
            this.dispatchEvent(this.removeBodyEvent);
          }
        };
        t.prototype.removeBody = t.prototype.remove;
        t.prototype.addMaterial = function (A) {
          this.materials.push(A);
        };
        t.prototype.addContactMaterial = function (A) {
          this.contactmaterials.push(A);
          this.contactMaterialTable.set(
            A.materials[0].id,
            A.materials[1].id,
            A,
          );
        };
        if (typeof performance == "undefined") {
          performance = {};
        }
        if (!performance.now) {
          var I = Date.now();
          if (performance.timing && performance.timing.navigationStart) {
            I = performance.timing.navigationStart;
          }
          performance.now = function () {
            return Date.now() - I;
          };
        }
        var M = new i();
        t.prototype.step = function (A, e, t) {
          t = t || 10;
          if ((e = e || 0) === 0) {
            this.internalStep(A);
            this.time += A;
          } else {
            var n = Math.floor((this.time + e) / A) - Math.floor(this.time / A);
            n = Math.min(n, t);
            for (
              var i = performance.now(), r = 0;
              r !== n &&
              (this.internalStep(A), !(performance.now() - i > A * 1000));
              r++
            );
            this.time += e;
            var o = (this.time % A) / A;
            var s = M;
            for (var a = this.bodies, B = 0; B !== a.length; B++) {
              var c = a[B];
              if (c.type !== E.STATIC && c.sleepState !== E.SLEEPING) {
                c.position.vsub(c.previousPosition, s);
                s.scale(o, s);
                c.position.vadd(s, c.interpolatedPosition);
              } else {
                c.interpolatedPosition.copy(c.position);
                c.interpolatedQuaternion.copy(c.quaternion);
              }
            }
          }
        };
        var d = {
          type: "postStep",
        };
        var p = {
          type: "preStep",
        };
        var m = {
          type: "collide",
          body: null,
          contact: null,
        };
        var f = [];
        var F = [];
        var D = [];
        var Y = [];
        new i();
        new i();
        new i();
        new i();
        new i();
        new i();
        new i();
        new i();
        new i();
        new r();
        var N = new r();
        var y = new r();
        var U = new i();
        t.prototype.internalStep = function (A) {
          this.dt = A;
          var e;
          var t = this.contacts;
          var i = D;
          var r = Y;
          var o = this.numObjects();
          var s = this.bodies;
          var a = this.solver;
          var B = this.gravity;
          var c = this.doProfiling;
          var g = this.profile;
          var Q = E.DYNAMIC;
          var u = this.constraints;
          var l = F;
          B.norm();
          var h = B.x;
          var w = B.y;
          var C = B.z;
          var I = 0;
          if (c) {
            e = performance.now();
          }
          I = 0;
          for (; I !== o; I++) {
            if ((j = s[I]).type & Q) {
              var M = j.force;
              var T = j.mass;
              M.x += T * h;
              M.y += T * w;
              M.z += T * C;
            }
          }
          I = 0;
          for (var x = this.subsystems.length; I !== x; I++) {
            this.subsystems[I].update();
          }
          if (c) {
            e = performance.now();
          }
          i.length = 0;
          r.length = 0;
          this.broadphase.collisionPairs(this, i, r);
          if (c) {
            g.broadphase = performance.now() - e;
          }
          var R = u.length;
          for (I = 0; I !== R; I++) {
            if (!(z = u[I]).collideConnected) {
              for (var G = i.length - 1; G >= 0; G -= 1) {
                if (
                  (z.bodyA === i[G] && z.bodyB === r[G]) ||
                  (z.bodyB === i[G] && z.bodyA === r[G])
                ) {
                  i.splice(G, 1);
                  r.splice(G, 1);
                }
              }
            }
          }
          this.collisionMatrixTick();
          if (c) {
            e = performance.now();
          }
          var b = f;
          var S = t.length;
          for (I = 0; I !== S; I++) {
            b.push(t[I]);
          }
          t.length = 0;
          var H = this.frictionEquations.length;
          for (I = 0; I !== H; I++) {
            l.push(this.frictionEquations[I]);
          }
          this.frictionEquations.length = 0;
          this.narrowphase.getContacts(
            i,
            r,
            this,
            t,
            b,
            this.frictionEquations,
            l,
          );
          if (c) {
            g.narrowphase = performance.now() - e;
          }
          if (c) {
            e = performance.now();
          }
          I = 0;
          for (; I < this.frictionEquations.length; I++) {
            a.addEquation(this.frictionEquations[I]);
          }
          for (var v = t.length, k = 0; k !== v; k++) {
            var j = (z = t[k]).bi;
            var J = z.bj;
            z.si;
            z.sj;
            (
              (j.material &&
                J.material &&
                this.getContactMaterial(j.material, J.material)) ||
              this.defaultContactMaterial
            ).friction;
            if (j.material && J.material) {
              if (j.material.friction >= 0 && J.material.friction >= 0) {
                j.material.friction;
                J.material.friction;
              }
              if (j.material.restitution >= 0 && J.material.restitution >= 0) {
                z.restitution = j.material.restitution * J.material.restitution;
              }
            }
            a.addEquation(z);
            if (
              j.allowSleep &&
              j.type === E.DYNAMIC &&
              j.sleepState === E.SLEEPING &&
              J.sleepState === E.AWAKE &&
              J.type !== E.STATIC &&
              J.velocity.norm2() + J.angularVelocity.norm2() >=
                Math.pow(J.sleepSpeedLimit, 2) * 2
            ) {
              j._wakeUpAfterNarrowphase = true;
            }
            if (
              J.allowSleep &&
              J.type === E.DYNAMIC &&
              J.sleepState === E.SLEEPING &&
              j.sleepState === E.AWAKE &&
              j.type !== E.STATIC &&
              j.velocity.norm2() + j.angularVelocity.norm2() >=
                Math.pow(j.sleepSpeedLimit, 2) * 2
            ) {
              J._wakeUpAfterNarrowphase = true;
            }
            this.collisionMatrix.set(j, J, true);
            if (!this.collisionMatrixPrevious.get(j, J)) {
              m.body = J;
              m.contact = z;
              j.dispatchEvent(m);
              m.body = j;
              J.dispatchEvent(m);
            }
          }
          if (c) {
            g.makeContactConstraints = performance.now() - e;
            e = performance.now();
          }
          I = 0;
          for (; I !== o; I++) {
            if ((j = s[I])._wakeUpAfterNarrowphase) {
              j.wakeUp();
              j._wakeUpAfterNarrowphase = false;
            }
          }
          R = u.length;
          I = 0;
          for (; I !== R; I++) {
            var z;
            (z = u[I]).update();
            G = 0;
            for (var L = z.equations.length; G !== L; G++) {
              var O = z.equations[G];
              a.addEquation(O);
            }
          }
          a.solve(A, this);
          if (c) {
            g.solve = performance.now() - e;
          }
          a.removeAllEquations();
          var P = Math.pow;
          for (I = 0; I !== o; I++) {
            if ((j = s[I]).type & Q) {
              var V = P(1 - j.linearDamping, A);
              var W = j.velocity;
              W.mult(V, W);
              var K = j.angularVelocity;
              if (K) {
                var X = P(1 - j.angularDamping, A);
                K.mult(X, K);
              }
            }
          }
          this.dispatchEvent(p);
          I = 0;
          for (; I !== o; I++) {
            if ((j = s[I]).preStep) {
              j.preStep.call(j);
            }
          }
          if (c) {
            e = performance.now();
          }
          var _ = N;
          var Z = y;
          var q = this.stepnumber;
          var $ = E.DYNAMIC | E.KINEMATIC;
          var AA = q % (this.quatNormalizeSkip + 1) == 0;
          var eA = this.quatNormalizeFast;
          var tA = A * 0.5;
          n.types.PLANE;
          n.types.CONVEXPOLYHEDRON;
          I = 0;
          for (; I !== o; I++) {
            var nA = s[I];
            var iA = nA.force;
            var rA = nA.torque;
            if (nA.type & $ && nA.sleepState !== E.SLEEPING) {
              var oA = nA.velocity;
              var sA = nA.angularVelocity;
              var aA = nA.position;
              var BA = nA.quaternion;
              var cA = nA.invMass;
              var gA = nA.invInertiaWorld;
              oA.x += iA.x * cA * A;
              oA.y += iA.y * cA * A;
              oA.z += iA.z * cA * A;
              if (nA.angularVelocity) {
                gA.vmult(rA, U);
                U.mult(A, U);
                U.vadd(sA, sA);
              }
              aA.x += oA.x * A;
              aA.y += oA.y * A;
              aA.z += oA.z * A;
              if (nA.angularVelocity) {
                _.set(sA.x, sA.y, sA.z, 0);
                _.mult(BA, Z);
                BA.x += tA * Z.x;
                BA.y += tA * Z.y;
                BA.z += tA * Z.z;
                BA.w += tA * Z.w;
                if (AA) {
                  if (eA) {
                    BA.normalizeFast();
                  } else {
                    BA.normalize();
                  }
                }
              }
              if (nA.aabb) {
                nA.aabbNeedsUpdate = true;
              }
              if (nA.updateInertiaWorld) {
                nA.updateInertiaWorld();
              }
            }
          }
          this.clearForces();
          this.broadphase.dirty = true;
          if (c) {
            g.integrate = performance.now() - e;
          }
          this.time += A;
          this.stepnumber += 1;
          this.dispatchEvent(d);
          I = 0;
          for (; I !== o; I++) {
            var EA = (j = s[I]).postStep;
            if (EA) {
              EA.call(j);
            }
          }
          if (this.allowSleep) {
            for (I = 0; I !== o; I++) {
              s[I].sleepTick(this.time);
            }
          }
        };
        t.prototype.clearForces = function () {
          var A = this.bodies;
          for (var e = A.length, t = 0; t !== e; t++) {
            var n = A[t];
            n.force;
            n.torque;
            n.force.set(0, 0, 0);
            n.torque.set(0, 0, 0);
          }
        };
      },
      {
        "../collision/AABB": 3,
        "../collision/ArrayCollisionMatrix": 4,
        "../collision/NaiveBroadphase": 7,
        "../collision/Ray": 9,
        "../collision/RaycastResult": 10,
        "../equations/ContactEquation": 19,
        "../equations/FrictionEquation": 21,
        "../material/ContactMaterial": 24,
        "../material/Material": 25,
        "../math/Quaternion": 28,
        "../math/Vec3": 30,
        "../objects/Body": 31,
        "../shapes/Shape": 43,
        "../solver/GSSolver": 46,
        "../utils/EventTarget": 49,
        "../utils/TupleDictionary": 52,
        "../utils/Vec3Pool": 54,
        "./Narrowphase": 55,
      },
    ],
  },
  {},
  [2],
)(2);
