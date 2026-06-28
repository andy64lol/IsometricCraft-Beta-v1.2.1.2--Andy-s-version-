require("./4.js");
const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
const o = require("./433.js");
const s = require("./434.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.CANNON = o;
    this.world = new this.CANNON.World();
    this._3d = {};
    this.Three = {};
    if (vm.runtime.ext_jg3d) {
      this._3d = vm.runtime.ext_jg3d;
      this.Three = this._3d.three;
    } else {
      vm.extensionManager.loadExtensionURL("jg3d").then(() => {
        this._3d = vm.runtime.ext_jg3d;
        this.Three = this._3d.three;
      });
    }
  }
  getInfo() {
    return {
      id: "fr3d",
      name: "3D Physics",
      color1: "#D066FE",
      color2: "#8000BC",
      blockIconURI: s,
      blocks: [
        {
          opcode: "step",
          text: "step simulation",
          blockType: n.COMMAND,
        },
        {
          opcode: "addp",
          text: "enable physics for [NAME1]",
          blockType: n.COMMAND,
          arguments: {
            NAME1: {
              type: i.STRING,
              defaultValue: "Object1",
            },
          },
        },
        {
          opcode: "rmp",
          text: "disable physics for [NAME1]",
          blockType: n.COMMAND,
          arguments: {
            NAME1: {
              type: i.STRING,
              defaultValue: "Object1",
            },
          },
        },
      ],
    };
  }
  createShapeFromGeometry(A) {
    if (A instanceof this.Three.BufferGeometry) {
      const e = A.attributes.position.array;
      const t = [];
      for (let A = 0; A < e.length / 3; A++) {
        t.push(A);
      }
      return new this.CANNON.Trimesh(e, t);
    }
    if (A instanceof this.Three.Geometry) {
      return new this.CANNON.ConvexPolyhedron(
        A.vertices.map((A) => new this.CANNON.Vec3(A.x, A.y, A.z)),
        A.faces.map((A) => [A.a, A.b, A.c]),
      );
    } else {
      console.warn(
        "Unsupported geometry type for collision shape creation:",
        A.type,
      );
      return null;
    }
  }
  enablePhysicsForObject(A) {
    if (!this._3d.scene) {
      return;
    }
    const e = this._3d.scene.getObjectByName(A);
    if (!e || !this._3d.scene) {
      return;
    }
    const t = this.createShapeFromGeometry(e.geometry);
    if (!t) {
      console.warn("Failed to create a valid shape for the object:", e.name);
      return;
    }
    const n = new this.CANNON.Body({
      mass: 1,
    });
    n.addShape(t);
    this.world.addBody(n);
    e.userData.physicsBody = n;
  }
  disablePhysicsForObject(A) {
    const e = this._3d.scene.getObjectByName(A);
    if (e && e.userData && e.userData.physicsBody) {
      this.world.removeBody(e.userData.physicsBody);
      delete e.userData.physicsBody;
    }
  }
  step() {
    this.world.step(1 / 60);
    this._3d.scene.traverse((A) => {
      if (A.userData && A.userData.physicsBody) {
        A.position.copy(A.userData.physicsBody.position);
        A.quaternion.copy(A.userData.physicsBody.quaternion);
      }
    });
  }
  addp(A) {
    this.enablePhysicsForObject(r.toString(A.NAME1));
  }
  rmp(A) {
    this.disablePhysicsForObject(r.toString(A.NAME1));
  }
};
