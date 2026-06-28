function n(A, e) {
  var t = Object.keys(A);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(A);
    if (e) {
      n = n.filter(function (e) {
        return Object.getOwnPropertyDescriptor(A, e).enumerable;
      });
    }
    t.push.apply(t, n);
  }
  return t;
}
function i(A) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] ?? {};
    if (e % 2) {
      n(Object(t), true).forEach(function (e) {
        r(A, e, t[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(t));
    } else {
      n(Object(t)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(t, e));
      });
    }
  }
  return A;
}
function r(A, e, t) {
  if (
    (e = (function (A) {
      var e = (function (A, e) {
        if (typeof A != "object" || !A) {
          return A;
        }
        var t = A[Symbol.toPrimitive];
        if (t !== undefined) {
          var n = t.call(A, e || "default");
          if (typeof n != "object") {
            return n;
          }
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (e === "string" ? String : Number)(A);
      })(A, "string");
      if (typeof e == "symbol") {
        return e;
      } else {
        return e + "";
      }
    })(e)) in A
  ) {
    Object.defineProperty(A, e, {
      value: t,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    A[e] = t;
  }
  return A;
}
require("./49.js").translateForCamera;
module.exports = {
  setupInitialState: (A) => {
    const e = A.renderer;
    for (const t of A.targets) {
      const n = t._getRenderedDirectionAndScale();
      let r = i({}, A.getCamera(t.cameraBound));
      r.dir = r.dir / 180;
      r.scale = 1 + (r.scale - 1) / 100;
      if (e && t.interpolationData) {
        const A = t.drawableID;
        e.updateDrawablePosition(A, [t.x - r.pos[0], t.y - r.pos[1]]);
        e.updateDrawableDirectionScale(A, n.direction - r.dir, [
          n.scale[0] * r.scale,
          n.scale[1] * r.scale,
        ]);
        e.updateDrawableEffect(A, "ghost", t.effects.ghost);
      }
      if (t.visible && !t.isStage) {
        t.interpolationData = {
          x: t.x - r.pos[0],
          y: t.y - r.pos[1],
          direction: n.direction - r.dir,
          scale: [n.scale[0] * r.scale, n.scale[1] * r.scale],
          costume: t.currentCostume,
          ghost: t.effects.ghost,
        };
      } else {
        t.interpolationData = null;
      }
    }
  },
  interpolate: (A, e) => {
    const t = A.renderer;
    if (t) {
      for (const n of A.targets) {
        const r = n.interpolationData;
        if (!r) {
          continue;
        }
        if (!n.visible || (n.effects.ghost === 100 && r.ghost === 100)) {
          continue;
        }
        A.emit(A.constructor.BEFORE_INTERPOLATE, n);
        let o = i({}, A.getCamera(n.cameraBound));
        o.scale = 1 + (o.scale - 1) / 100;
        const s = n.drawableID;
        const a = n.x - r.x - o.pos[0];
        const B = n.y - r.y - o.pos[1];
        const c = Math.abs(a);
        const g = Math.abs(B);
        if (c > 0.1 || g > 0.1) {
          const A = t._allDrawables[s].getAABB();
          const n = Math.min(240, Math.max(50, (A.width + A.height) * 1.5));
          if (Math.sqrt(c ** 2 + g ** 2) < n) {
            const A = r.x + a * e;
            const n = r.y + B * e;
            t.updateDrawablePosition(s, [A, n]);
          }
        }
        const E = n.effects.ghost - r.ghost;
        const Q = Math.abs(E);
        if (Q > 0 && Q < 25) {
          const A = n.effects.ghost + E * e;
          t.updateDrawableEffect(s, "ghost", A);
        }
        if (r.costume === n.currentCostume) {
          let A = n._getRenderedDirectionAndScale();
          let i = A.direction;
          let a = A.scale;
          i -= o.dir / 180;
          let B = false;
          if (i !== r.direction && (i % 90 != 0 || r.direction % 90 != 0)) {
            const A = (i * Math.PI) / 180;
            const t = (r.direction * Math.PI) / 180;
            i =
              (Math.atan2(
                Math.sin(A) * e + Math.sin(t) * (1 - e),
                Math.cos(A) * e + Math.cos(t) * (1 - e),
              ) *
                180) /
              Math.PI;
            B = true;
          }
          const c = r.scale;
          a[0] = a[0] * o.scale;
          a[1] = a[1] * o.scale;
          if (
            (a[0] !== c[0] || a[1] !== c[1]) &&
            Math.sign(a[0]) === Math.sign(c[0]) &&
            Math.sign(a[1]) === Math.sign(c[1])
          ) {
            const A = a[0] - c[0];
            const t = a[1] - c[1];
            const n = Math.abs(A);
            const i = Math.abs(t);
            if (n < 100 && i < 100) {
              a[0] = c[0] + A * e;
              a[1] = c[1] + t * e;
              B = true;
            }
          }
          if (B) {
            t.updateDrawableDirectionScale(s, i, a);
          }
        }
        A.emit(A.constructor.AFTER_INTERPOLATE, n);
      }
    }
  },
};
