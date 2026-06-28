function n(A) {
  if (A == null) {
    throw new TypeError("Cannot destructure " + A);
  }
}
function i(A, e) {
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
function r(A) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] ?? {};
    if (e % 2) {
      i(Object(t), true).forEach(function (e) {
        o(A, e, t[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(t));
    } else {
      i(Object(t)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(t, e));
      });
    }
  }
  return A;
}
function o(A, e, t) {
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
const s = require("./1.js");
require("./10.js");
const a = require("./3.js");
const B = require("./15.js");
const c = require("./2.js");
const g = require("./395.js");
let E = {
  Type: class {},
  Block: {},
  Argument: {},
};
let Q = {
  Type: class {},
  Block: {},
  Argument: {},
};
let u = {
  Type: class {},
  Block: {},
  Argument: {},
};
module.exports = class {
  constructor() {
    if (!vm.jwVector) {
      vm.extensionManager.loadExtensionIdSync("jwVector");
    }
    E = vm.jwVector;
    if (!vm.jwArray) {
      vm.extensionManager.loadExtensionIdSync("jwArray");
    }
    Q = vm.jwArray;
    if (!vm.jwTargets) {
      vm.extensionManager.loadExtensionIdSync("jwTargets");
    }
    u = vm.jwTargets;
    this.engine = g.Engine.create();
    this.bodies = {};
    this.bounds = null;
    vm.runtime.on("PROJECT_START", this.reset.bind(this));
    vm.PsychicDebug = this;
  }
  getInfo() {
    return {
      id: "jwPsychic",
      name: "Psychic",
      color1: "#b16bed",
      menuIconURI:
        "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM6Yng9Imh0dHBzOi8vYm94eS1zdmcuY29tIiB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4Ij48ZGVmcz48Yng6ZXhwb3J0PjxieDpmaWxlIGZvcm1hdD0ic3ZnIi8+PC9ieDpleHBvcnQ+PC9kZWZzPjxlbGxpcHNlIHN0eWxlPSJzdHJva2Utd2lkdGg6IDJweDsgcGFpbnQtb3JkZXI6IHN0cm9rZTsgZmlsbDogcmdiKDE3NywgMTA3LCAyMzcpOyBzdHJva2U6IHJnYigxNTksIDk2LCAyMTMpOyIgY3g9IjEwIiBjeT0iMTAiIHJ4PSI5IiByeT0iOSIvPjxyZWN0IHg9IjQuNjM0IiB5PSIxMC4yMjgiIHdpZHRoPSI0Ljc3IiBoZWlnaHQ9IjQuNzciIHN0eWxlPSJmaWxsOiByZ2IoMjU1LCAyNTUsIDI1NSk7Ii8+PHJlY3QgeD0iMTAuNTk2IiB5PSIxMC4yMjgiIHdpZHRoPSI0Ljc3IiBoZWlnaHQ9IjQuNzciIHN0eWxlPSJmaWxsOiByZ2IoMjU1LCAyNTUsIDI1NSk7Ii8+PHJlY3QgeD0iNy42MTUiIHdpZHRoPSI0Ljc3IiBoZWlnaHQ9IjQuNzciIHN0eWxlPSJmaWxsOiByZ2IoMjU1LCAyNTUsIDI1NSk7IiB5PSI0LjI2NyIvPjwvc3ZnPg==",
      blocks: [
        {
          opcode: "tick",
          text: "tick",
          blockType: s.COMMAND,
        },
        "---",
        {
          opcode: "boundaries",
          text: "set boundaries [OPTION]",
          blockType: s.COMMAND,
          arguments: {
            OPTION: {
              type: a.STRING,
              menu: "boundariesOption",
            },
          },
        },
        {
          opcode: "setGravity",
          text: "set gravity to [VECTOR]",
          blockType: s.COMMAND,
          arguments: {
            VECTOR: E.Argument,
          },
        },
        r(
          {
            opcode: "getGravity",
            text: "gravity",
          },
          E.Block,
        ),
        "---",
        {
          opcode: "enablePhysics",
          text: "enable physics as [OPTION]",
          blockType: s.COMMAND,
          arguments: {
            OPTION: {
              type: a.STRING,
              menu: "enablePhysicsOption",
            },
          },
          filter: [B.SPRITE],
        },
        {
          opcode: "disablePhysics",
          text: "disable physics",
          blockType: s.COMMAND,
          filter: [B.SPRITE],
        },
        "---",
        {
          opcode: "setPos",
          text: "set position to [VECTOR]",
          blockType: s.COMMAND,
          arguments: {
            VECTOR: E.Argument,
          },
          filter: [B.SPRITE],
        },
        r(
          {
            opcode: "getPos",
            text: "position",
            filter: [B.SPRITE],
          },
          E.Block,
        ),
        {
          opcode: "setVel",
          text: "set velocity to [VECTOR]",
          blockType: s.COMMAND,
          arguments: {
            VECTOR: E.Argument,
          },
          filter: [B.SPRITE],
        },
        r(
          {
            opcode: "getVel",
            text: "velocity",
            filter: [B.SPRITE],
          },
          E.Block,
        ),
        {
          opcode: "setRot",
          text: "set rotation to [ANGLE]",
          blockType: s.COMMAND,
          arguments: {
            ANGLE: {
              type: a.ANGLE,
              defaultValue: 90,
            },
          },
          filter: [B.SPRITE],
        },
        {
          opcode: "getRot",
          text: "rotation",
          blockType: s.REPORTER,
          filter: [B.SPRITE],
        },
        {
          opcode: "setAngVel",
          text: "set angular velocity to [ANGLE]",
          blockType: s.COMMAND,
          arguments: {
            ANGLE: {
              type: a.ANGLE,
              defaultValue: 0,
            },
          },
          filter: [B.SPRITE],
        },
        {
          opcode: "getAngVel",
          text: "angular velocity",
          blockType: s.REPORTER,
          filter: [B.SPRITE],
        },
        "---",
        {
          opcode: "getMass",
          text: "mass",
          blockType: s.REPORTER,
          filter: [B.SPRITE],
        },
        {
          opcode: "setDensity",
          text: "set density to [NUMBER]",
          blockType: s.COMMAND,
          arguments: {
            NUMBER: {
              type: a.NUMBER,
              defaultValue: 0.001,
            },
          },
          filter: [B.SPRITE],
        },
        {
          opcode: "getDensity",
          text: "density",
          blockType: s.REPORTER,
          filter: [B.SPRITE],
        },
        "---",
        {
          opcode: "setStatic",
          text: "set fixed to [BOOLEAN]",
          blockType: s.COMMAND,
          arguments: {
            BOOLEAN: {
              type: a.BOOLEAN,
            },
          },
          filter: [B.SPRITE],
        },
        {
          opcode: "getStatic",
          text: "fixed",
          blockType: s.BOOLEAN,
          filter: [B.SPRITE],
        },
        {
          opcode: "setRotatable",
          text: "set rotatable to [BOOLEAN]",
          blockType: s.COMMAND,
          arguments: {
            BOOLEAN: {
              type: a.BOOLEAN,
            },
          },
          filter: [B.SPRITE],
        },
        {
          opcode: "getRotatable",
          text: "rotatable",
          blockType: s.BOOLEAN,
          filter: [B.SPRITE],
        },
        "---",
        {
          opcode: "setFric",
          text: "set friction to [NUMBER]",
          blockType: s.COMMAND,
          arguments: {
            NUMBER: {
              type: a.NUMBER,
              defaultValue: 0.1,
            },
          },
          filter: [B.SPRITE],
        },
        {
          opcode: "getFric",
          text: "friction",
          blockType: s.REPORTER,
          filter: [B.SPRITE],
        },
        {
          opcode: "setAirFric",
          text: "set air resistance to [NUMBER]",
          blockType: s.COMMAND,
          arguments: {
            NUMBER: {
              type: a.NUMBER,
              defaultValue: 0.01,
            },
          },
          filter: [B.SPRITE],
        },
        {
          opcode: "getAirFric",
          text: "air resistance",
          blockType: s.REPORTER,
          filter: [B.SPRITE],
        },
        {
          opcode: "setRest",
          text: "set restitution to [NUMBER]",
          blockType: s.COMMAND,
          arguments: {
            NUMBER: {
              type: a.NUMBER,
              defaultValue: 0,
            },
          },
          filter: [B.SPRITE],
        },
        {
          opcode: "getRest",
          text: "restitution",
          blockType: s.REPORTER,
          filter: [B.SPRITE],
        },
        "---",
        r(
          {
            opcode: "getCollides",
            text: "targets colliding with [OPTION]",
            arguments: {
              OPTION: {
                type: a.STRING,
                menu: "touchingOption",
              },
            },
            filter: [B.SPRITE],
          },
          Q.Block,
        ),
      ],
      menus: {
        enablePhysicsOption: ["precise", "box", "circle"],
        boundariesOption: ["all", "floor", "none"],
        touchingOption: ["body", "feet", "head"],
      },
    };
  }
  vectorToMatter(A) {
    return g.Vector.create(A.x, -A.y);
  }
  matterToVector(A) {
    return new E.Type(A.x, -A.y);
  }
  angleToMatter(A) {
    return ((A - 90) * Math.PI) / 180;
  }
  matterToAngle(A) {
    return (A * 180) / Math.PI + 90;
  }
  reset() {
    this.engine = g.Engine.create();
    this.bodies = {};
    this.bounds = null;
  }
  correctBody(A) {
    let e = this.bodies[A];
    let t = vm.runtime.getTargetById(A);
    if (t == null) {
      g.Composite.remove(this.engine.world, e);
      delete this.bodies[A];
      return;
    }
    g.Body.setPosition(e, g.Vector.create(t.x, -t.y));
    g.Body.setAngle(e, this.angleToMatter(t.direction));
  }
  correctTarget(A) {
    let e = this.bodies[A];
    let t = vm.runtime.getTargetById(A);
    t.setXY(e.position.x, -e.position.y, false, true);
    t.setDirection(this.matterToAngle(e.angle));
  }
  tick() {
    let A = vm.runtime.frameLoop.framerate;
    if (A == 0) {
      A = 60;
    }
    for (let A of Object.keys(this.bodies)) {
      this.correctBody(A);
    }
    g.Engine.update(this.engine, 1000 / A);
    for (let A of Object.keys(this.bodies)) {
      this.correctTarget(A);
    }
  }
  boundaries(A) {
    let e = A.OPTION;
    if (this.bounds) {
      g.Composite.remove(this.engine.world, this.bounds);
      this.bounds = null;
    }
    let t = vm.runtime.stageWidth;
    let n = vm.runtime.stageHeight;
    this.bounds = g.Composite.create();
    switch (e) {
      case "all":
        g.Composite.add(this.bounds, [
          g.Bodies.rectangle(-t, 0, t, Number.MAX_SAFE_INTEGER / 2, {
            isStatic: true,
          }),
          g.Bodies.rectangle(t, 0, t, Number.MAX_SAFE_INTEGER / 2, {
            isStatic: true,
          }),
          g.Bodies.rectangle(0, -n, Number.MAX_SAFE_INTEGER / 2, n, {
            isStatic: true,
          }),
        ]);
      case "floor":
        g.Composite.add(
          this.bounds,
          g.Bodies.rectangle(0, n, Number.MAX_SAFE_INTEGER / 2, n, {
            isStatic: true,
          }),
        );
    }
    g.Composite.add(this.engine.world, this.bounds);
  }
  setGravity(A) {
    let e = A.VECTOR;
    let t = E.Type.toVector(e);
    this.engine.gravity.x = t.x;
    this.engine.gravity.y = -t.y;
  }
  getGravity() {
    return this.matterToVector(this.engine.gravity);
  }
  enablePhysics(A, e) {
    let t = A.OPTION;
    let n = e.target;
    let i = n.getCostumes()[n.currentCostume];
    let r = {
      x:
        (i.size[0] * (n.size / 100) * (n.stretch[0] / 100)) /
        i.bitmapResolution,
      y:
        (i.size[1] * (n.size / 100) * (n.stretch[1] / 100)) /
        i.bitmapResolution,
    };
    console.debug(r);
    let o = null;
    switch (t) {
      case "precise":
        throw "i need to finish precise mb";
      case "box":
        o = g.Bodies.rectangle(n.x, -n.y, r.x, r.y);
        break;
      case "circle":
        o = g.Bodies.circle(n.x, -n.y, Math.max(r.x, r.y) / 2);
        break;
      default:
        throw "Invalid physics option";
    }
    o.label = n.id;
    this.bodies[n.id] = o;
    g.Composite.add(this.engine.world, o);
    this.correctBody(n.id);
  }
  disablePhysics(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    if (t) {
      g.Composite.remove(this.engine.world, t);
      delete this.bodies[id];
    }
  }
  setPos(A, e) {
    let t = A.VECTOR;
    let n = E.Type.toVector(t);
    e.target.setXY(n.x, n.y);
  }
  getPos(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    if (t) {
      return this.matterToVector(t.position);
    } else {
      return new E.Type(e.target.x, e.target.y);
    }
  }
  setRot(A, e) {
    let t = A.ANGLE;
    let n = c.toNumber(t);
    e.target.setDirection(n);
  }
  getRot(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    if (t) {
      return this.matterToAngle(t.angle);
    } else {
      return e.target.direction;
    }
  }
  setVel(A, e) {
    let t = A.VECTOR;
    let n = this.bodies[e.target.id];
    if (!n) {
      return;
    }
    let i = E.Type.toVector(t);
    g.Body.setVelocity(n, this.vectorToMatter(i));
  }
  getVel(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    if (t) {
      return this.matterToVector(t.velocity);
    } else {
      return new E.Type(0, 0);
    }
  }
  setAngVel(A, e) {
    let t = A.ANGLE;
    let n = this.bodies[e.target.id];
    if (n) {
      g.Body.setAngularVelocity(n, c.toNumber(t));
    }
  }
  getAngVel(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    if (t) {
      return t.angularVelocity;
    } else {
      return 0;
    }
  }
  getMass(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    if (t) {
      return t.mass;
    } else {
      return 0;
    }
  }
  getDensity(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    if (t) {
      return t.density;
    } else {
      return 0.001;
    }
  }
  setDensity(A, e) {
    let t = A.NUMBER;
    if (this.bodies[e.target.id]) {
      g.Body.setDensity(c.toNumber(t));
    }
  }
  getStatic(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    return !!t && t.isStatic;
  }
  setStatic(A, e) {
    let t = A.BOOLEAN;
    let n = this.bodies[e.target.id];
    if (n) {
      n.isStatic = t;
    }
  }
  getRotatable(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    return !t || t.inertia !== Infinity;
  }
  setRotatable(A, e) {
    let t = A.BOOLEAN;
    let n = this.bodies[e.target.id];
    if (n) {
      if (t) {
        g.Body.setVertices(n, n.vertices);
      } else {
        g.Body.setInertia(n, Infinity);
      }
    }
  }
  setFric(A, e) {
    let t = A.NUMBER;
    let n = this.bodies[e.target.id];
    if (n) {
      n.friction = c.toNumber(t);
    }
  }
  getFric(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    if (t) {
      return t.friction;
    } else {
      return 0.1;
    }
  }
  setAirFric(A, e) {
    let t = A.NUMBER;
    let n = this.bodies[e.target.id];
    if (n) {
      n.frictionAir = c.toNumber(t);
    }
  }
  getAirFric(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    if (t) {
      return t.frictionAir;
    } else {
      return 0.01;
    }
  }
  setRest(A, e) {
    let t = A.NUMBER;
    let n = this.bodies[e.target.id];
    if (n) {
      n.restitution = c.toNumber(t);
    }
  }
  getRest(A, e) {
    n(A);
    let t = this.bodies[e.target.id];
    if (t) {
      return t.restitution;
    } else {
      return 0.01;
    }
  }
  getCollides(A, e) {
    let t = A.OPTION;
    let n = this.bodies[e.target.id];
    if (!n) {
      return new Q.Type();
    }
    let i = g.Query.collides(
      n,
      Object.values(this.bodies).filter((A) => A.label !== e.target.id),
    );
    if (t !== "body") {
      i = i.filter(
        (A) =>
          A.supports[0].x > n.bounds.min.x + 1 &&
          A.supports[0].x < n.bounds.max.x - 1,
      );
      console.debug(i);
      switch (t) {
        case "feet":
          i = i.filter((A) => {
            for (let e of A.supports) {
              if (e != null && e.y > n.bounds.max.y - 4) {
                return true;
              }
            }
          });
          break;
        case "head":
          i = i.filter((A) => {
            for (let e of A.supports) {
              if (e != null && e.y < n.bounds.min.y + 4) {
                return true;
              }
            }
          });
      }
      console.debug(i);
    }
    let r = i.map((A) => (n == A.bodyA ? A.bodyB : A.bodyA));
    r.filter((A) => A.label !== e.target.id);
    return new Q.Type(r.map((A) => new u.Type(A.label)));
  }
};
