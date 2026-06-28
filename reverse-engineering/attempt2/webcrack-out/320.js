const n = require("./2.js");
const i = require("./7.js");
const r = require("./321.js");
const o = require("./0.js");
const s = require("./60.js");
const a = require("./559.js").ConvexGeometry;
const B = require("./331.js").OBJLoader;
const c = require("./332.js").GLTFLoader;
const g = require("./558.js").FBXLoader;
const E = require("./8.js");
const Q = {
  OBJ: new B(),
  GLTF: new c(),
  FBX: new g(),
};
function u(A) {
  return A * (Math.PI / 180);
}
function l(A) {
  const e = Math.sqrt(A.x * A.x + A.y * A.y + A.z * A.z);
  return new o.Vector3(A.x / e, A.y / e, A.z / e);
}
function h(A) {
  const e = (function (A) {
    return A * (180 / Math.PI);
  })(A);
  if (!String(e).includes(".")) {
    return e;
  }
  const t = String(e).split(".");
  const n = t[1].substring(0, 3);
  if (n === "999" && t[1].charAt(3) === "9") {
    return Number(t[0]) + 1;
  } else {
    return Number(t[0] + "." + n);
  }
}
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.three = o;
    this.BufferGeometryUtils = s;
    this.ConvexGeometry = a;
    this.OBJLoader = B;
    this.GLTFLoader = c;
    this.FBXLoader = g;
    this.runtime.prism_screenshot_checkForExternalCanvas = true;
    this.runtime.prism_screenshot_externalCanvas = null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.existingSceneObjects = [];
    this.existingSceneLights = [];
    this.lastStageSizeWhenRendering = {
      width: 0,
      height: 0,
    };
    this.savedMeshes = {};
    this.sceneLayer = "front";
    this.lastStageColor = [255, 255, 255, 0];
    this.runtime.on("PROJECT_STOP_ALL", () => {
      this.dispose();
      this.sceneLayer = "front";
      this.updateScratchCanvasRelayering();
    });
  }
  dispose() {
    this.existingSceneObjects = [];
    this.existingSceneLights = [];
    if (this.scene) {
      this.scene.remove();
      this.scene = null;
    }
    if (this.camera) {
      this.camera.remove();
      this.camera = null;
    }
    if (this.renderer) {
      if (this.renderer.domElement) {
        this.renderer.domElement.remove();
      }
      this.renderer.dispose();
      this.renderer = null;
      this.runtime.prism_screenshot_externalCanvas = null;
    }
  }
  stackWarning(A, e) {
    if (!A) {
      return;
    }
    if (!A.thread) {
      return;
    }
    if (!A.thread.stackClick) {
      return;
    }
    const t = A.thread.blockGlowInFrame;
    this.runtime.visualReport(t, e);
  }
  getInfo() {
    return r;
  }
  getScratchCanvas() {
    return this.runtime.renderer.canvas;
  }
  restyleExternalCanvas(A) {
    A.style.position = "absolute";
    A.style.width = "100%";
    A.style.height = "100%";
    A.style.pointerEvents = "none";
  }
  appendElementAboveScratchCanvas(A) {
    A.style.zIndex = 450;
    if (this.sceneLayer === "back") {
      A.style.zIndex = 0;
    }
    this.getScratchCanvas().parentElement.prepend(A);
  }
  updateScratchCanvasRelayering() {
    const A = this.getScratchCanvas();
    A.style.backgroundColor = "transparent";
    A.style.position = "relative";
    if (n.toNumber(A.style.zIndex) < 1) {
      A.style.zIndex = 1;
    }
    let e = this.runtime.renderer._backgroundColor4f[3];
    if (this.sceneLayer === "front") {
      this.runtime.renderer.setBackgroundColor(
        this.lastStageColor[0],
        this.lastStageColor[1],
        this.lastStageColor[2],
        1,
      );
    }
    if (this.sceneLayer === "back") {
      if (
        this.runtime.renderer._backgroundColor4f[0] !==
          this.lastStageColor[0] ||
        this.runtime.renderer._backgroundColor4f[1] !==
          this.lastStageColor[1] ||
        this.runtime.renderer._backgroundColor4f[2] !== this.lastStageColor[2]
      ) {
        console.log("updated stage color");
        this.lastStageColor = this.runtime.renderer._backgroundColor4f;
      }
      this.runtime.renderer.setBackgroundColor(0, 0, 0, 0);
    }
    if (e !== this.runtime.renderer._backgroundColor4f[3]) {
      this.runtime.renderer.dirty = true;
    }
  }
  needsToResizeCanvas() {
    return (
      {
        width: this.runtime.stageWidth,
        height: this.runtime.stageHeight,
      } !== this.lastStageSizeWhenRendering
    );
  }
  mergeVertices(A) {
    const e = A.attributes.position.array;
    const t = {};
    const n = [];
    const i = [];
    let r = 0;
    for (let A = 0; A < e.length; A += 3) {
      const o = e[A];
      const s = e[A + 1];
      const a = e[A + 2];
      const B = `${o},${s},${a}`;
      if (t[B] === undefined) {
        t[B] = r;
        n.push(o, s, a);
        i.push(r);
        r++;
      } else {
        i.push(t[B]);
      }
    }
    A.setAttribute("position", new o.Float32BufferAttribute(n, 3));
    A.setIndex(new o.Uint32BufferAttribute(i, 1));
    return A;
  }
  performRaycast(A, e) {
    const t = e.geometry;
    const n = this.mergeVertices(t);
    const i = new o.BufferGeometry().copy(n);
    i.computeBoundingBox();
    i.boundingBox.applyMatrix4(e.matrixWorld);
    return A.intersectObject(e, true).length > 0;
  }
  initialize() {
    this.dispose();
    this.scene = new o.Scene();
    this.renderer = new o.WebGLRenderer({
      preserveDrawingBuffer: true,
      alpha: true,
    });
    this.renderer.penguinMod = {
      backgroundColor: 0,
      backgroundOpacity: 1,
    };
    this.renderer.setClearColor(0, 1);
    const A = this.renderer.domElement;
    this.runtime.prism_screenshot_externalCanvas = A;
    this.restyleExternalCanvas(A);
    this.appendElementAboveScratchCanvas(A);
    this.updateScratchCanvasRelayering();
  }
  render() {
    if (this.renderer && this.scene && this.camera) {
      if (this.needsToResizeCanvas()) {
        this.lastStageSizeWhenRendering = {
          width: this.runtime.stageWidth,
          height: this.runtime.stageHeight,
        };
        this.renderer.setSize(
          this.lastStageSizeWhenRendering.width * 2,
          this.lastStageSizeWhenRendering.height * 2,
        );
        this.restyleExternalCanvas(this.renderer.domElement);
      }
      this.appendElementAboveScratchCanvas(this.renderer.domElement);
      this.updateScratchCanvasRelayering();
      return new Promise((A) => {
        requestAnimationFrame(() => {
          if (this.renderer) {
            A(this.renderer.render(this.scene, this.camera));
          }
        });
      });
    }
  }
  setCameraPerspective2(A) {
    if (this.camera) {
      this.camera.remove();
      this.camera = null;
    }
    const e = n.toNumber(A.FOV);
    const t = n.toNumber(A.AR);
    const i = n.toNumber(A.NEAR);
    const r = n.toNumber(A.FAR);
    this.camera = new o.PerspectiveCamera(e, t, i, r);
  }
  setCameraPerspective1(A) {
    return this.setCameraPerspective2({
      FOV: A.FOV,
      AR: A.AR,
      NEAR: 0.1,
      FAR: 1000,
    });
  }
  setCameraPerspective0(A) {
    const e = this.runtime.stageWidth / this.runtime.stageHeight;
    return this.setCameraPerspective2({
      FOV: A.FOV,
      AR: e,
      NEAR: 0.1,
      FAR: 1000,
    });
  }
  setCameraPosition(A) {
    if (!this.camera) {
      return;
    }
    const e = {
      x: n.toNumber(A.X),
      y: n.toNumber(A.Y),
      z: n.toNumber(A.Z),
    };
    this.camera.position.set(e.x, e.y, e.z);
  }
  setCameraRotation(A) {
    if (!this.camera) {
      return;
    }
    const e = {
      x: n.toNumber(A.X),
      y: n.toNumber(A.Y),
      z: n.toNumber(A.Z),
    };
    const t = new o.Euler(0, 0, 0);
    this.camera.setRotationFromEuler(t);
    this.camera.rotateY(u(e.y));
    this.camera.rotateX(u(e.x));
    this.camera.rotateZ(u(e.z));
  }
  getCameraPosition(A) {
    if (!this.camera) {
      return "";
    }
    const e = A.VECTOR3;
    if (e && ["x", "y", "z"].includes(e)) {
      return n.toNumber(this.camera.position[e]);
    } else {
      return "";
    }
  }
  getCameraRotation(A) {
    if (!this.camera) {
      return "";
    }
    const e = A.VECTOR3;
    if (!e) {
      return "";
    }
    if (!["x", "y", "z"].includes(e)) {
      return "";
    }
    return h(n.toNumber(this.camera.rotation[e]));
  }
  setSceneLayer(A) {
    if (!this.renderer) {
      return;
    }
    let e = this.sceneLayer;
    this.sceneLayer = "front";
    if (n.toString(A.SIDE) === "back") {
      this.sceneLayer = "back";
    }
    if (this.sceneLayer !== e) {
      this.lastStageColor = this.runtime.renderer._backgroundColor4f;
    }
    this.appendElementAboveScratchCanvas(this.renderer.domElement);
    this.updateScratchCanvasRelayering();
  }
  setSceneBackgroundColor(A) {
    if (!this.renderer) {
      return;
    }
    const e = n.toRgbColorObject(A.COLOR);
    const t = E.rgbToDecimal(e);
    this.renderer.penguinMod.backgroundColor = t;
    this.renderer.setClearColor(t, this.renderer.penguinMod.backgroundOpacity);
  }
  setSceneBackgroundOpacity(A) {
    if (!this.renderer) {
      return;
    }
    let e = n.toNumber(A.OPACITY);
    if (e > 100) {
      e = 100;
    }
    if (e < 0) {
      e = 0;
    }
    const t = 1 - e / 100;
    this.renderer.penguinMod.backgroundOpacity = t;
    this.renderer.setClearColor(this.renderer.penguinMod.backgroundColor, t);
  }
  show3d() {
    this.renderer.domElement.style.display = "";
  }
  hide3d() {
    this.renderer.domElement.style.display = "none";
  }
  is3dVisible() {
    return (
      this.renderer.domElement.style.display === "" ||
      this.renderer.domElement.style.display === "absolute"
    );
  }
  getCameraZoom() {
    if (this.camera) {
      return n.toNumber(this.camera.zoom) * 100;
    } else {
      return "";
    }
  }
  setCameraZoom(A) {
    if (this.camera) {
      this.camera.zoom = n.toNumber(A.ZOOM) / 100;
      this.camera.updateProjectionMatrix();
    }
  }
  getCameraClipPlane(A) {
    if (!this.camera) {
      return "";
    }
    const e = A.CLIPPLANE;
    if (["near", "far"].includes(e)) {
      return this.camera[e];
    } else {
      return "";
    }
  }
  getCameraAspectRatio() {
    if (this.camera) {
      return n.toNumber(this.camera.aspect);
    } else {
      return "";
    }
  }
  getCameraFov() {
    if (this.camera) {
      return n.toNumber(this.camera.fov);
    } else {
      return "";
    }
  }
  isCameraPerspective() {
    return !!this.camera && n.toBoolean(this.camera.isPerspectiveCamera);
  }
  isCameraOrthographic() {
    return !!this.camera && n.toBoolean(!this.camera.isPerspectiveCamera);
  }
  doesObjectExist(A) {
    if (!this.scene) {
      return false;
    }
    const e = n.toString(A.NAME);
    return !!this.scene.getObjectByName(e);
  }
  createGameObject(A, e, t) {
    if (!this.scene) {
      return;
    }
    const i = n.toString(A.NAME);
    if (this.scene.getObjectByName(i)) {
      return this.stackWarning(e, "An object with this name already exists!");
    }
    const r = {
      x: n.toNumber(A.X),
      y: n.toNumber(A.Y),
      z: n.toNumber(A.Z),
    };
    let s;
    switch (t) {
      case "sphere": {
        const A = new o.SphereGeometry(1);
        const e = new o.MeshStandardMaterial({
          color: 16777215,
        });
        const t = new o.Mesh(A, e);
        s = t;
        break;
      }
      case "plane": {
        const A = new o.PlaneGeometry(1, 1);
        const e = new o.MeshStandardMaterial({
          color: 16777215,
        });
        const t = new o.Mesh(A, e);
        s = t;
        break;
      }
      case "mesh": {
        const t = n.toString(A.URL);
        let a = "obj";
        switch (n.toString(A.FILETYPE)) {
          case ".glb / .gltf":
            a = "glb";
            break;
          case ".fbx":
            a = "fbx";
        }
        return new Promise((A) => {
          let n = Q.OBJ;
          switch (a) {
            case "glb":
              n = Q.GLTF;
              break;
            case "fbx":
              n = Q.FBX;
          }
          if (t in this.savedMeshes) {
            const e = this.savedMeshes[t];
            s = e.clone();
            s.name = i;
            this.existingSceneObjects.push(i);
            s.isPenguinMod = true;
            s.isMeshObj = true;
            s.position.set(r.x, r.y, r.z);
            this.scene.add(s);
            A();
            return;
          }
          n.load(
            t,
            (e) => {
              if (n === Q.GLTF) {
                e = e.scene;
              }
              if (n === Q.OBJ) {
                const A = new o.MeshStandardMaterial({
                  color: 16777215,
                });
                A.wireframe = false;
                this.updateMaterialOfObjObject(e, A);
                this.savedMeshes[t] = e;
              }
              e.name = i;
              console.log(e);
              this.existingSceneObjects.push(i);
              e.isPenguinMod = true;
              e.isMeshObj = true;
              e.position.set(r.x, r.y, r.z);
              this.scene.add(e);
              A();
            },
            () => {},
            (t) => {
              console.warn("Failed to load 3D mesh obj;", t);
              this.stackWarning(e, "Failed to get the 3D mesh!");
              A();
            },
          );
        });
      }
      case "light": {
        n.toString(A.LIGHTTYPE);
        let e;
        e = new o.PointLight(16777215, 1, 100);
        s = e;
        this.existingSceneLights.push(i);
        break;
      }
      default: {
        const A = new o.BoxGeometry(1, 1, 1);
        const e = new o.MeshStandardMaterial({
          color: 16777215,
        });
        const t = new o.Mesh(A, e);
        s = t;
        break;
      }
    }
    s.name = i;
    this.existingSceneObjects.push(i);
    s.isPenguinMod = true;
    s.position.set(r.x, r.y, r.z);
    this.scene.add(s);
  }
  createCubeObject(A, e) {
    this.createGameObject(A, e, "cube");
  }
  createSphereObject(A, e) {
    this.createGameObject(A, e, "sphere");
  }
  createPlaneObject(A, e) {
    this.createGameObject(A, e, "plane");
  }
  createMeshObject(A, e) {
    this.createGameObject(A, e, "mesh");
  }
  createMeshObjectFileTyped(A, e) {
    this.createGameObject(A, e, "mesh");
  }
  createLightObject(A, e) {
    this.createGameObject(A, e, "light");
  }
  getMaterialOfObjObject(A) {
    let e;
    A.traverse((A) => {
      if (A instanceof o.Mesh) {
        e = A.material;
      }
    });
    return e;
  }
  updateMaterialOfObjObject(A, e) {
    A.traverse((A) => {
      if (A instanceof o.Mesh) {
        A.material = e;
      }
    });
  }
  setObjectPosition(A) {
    if (!this.scene) {
      return;
    }
    const e = n.toString(A.NAME);
    const t = {
      x: n.toNumber(A.X),
      y: n.toNumber(A.Y),
      z: n.toNumber(A.Z),
    };
    const i = this.scene.getObjectByName(e);
    if (i) {
      i.position.set(t.x, t.y, t.z);
    }
  }
  setObjectRotation(A) {
    if (!this.scene) {
      return;
    }
    const e = n.toString(A.NAME);
    const t = {
      x: n.toNumber(A.X),
      y: n.toNumber(A.Y),
      z: n.toNumber(A.Z),
    };
    const i = this.scene.getObjectByName(e);
    if (!i) {
      return;
    }
    const r = new o.Euler(0, 0, 0);
    i.setRotationFromEuler(r);
    i.rotateY(u(t.y));
    i.rotateX(u(t.x));
    i.rotateZ(u(t.z));
  }
  setObjectSize(A) {
    if (!this.scene) {
      return;
    }
    const e = n.toString(A.NAME);
    const t = {
      x: n.toNumber(A.X) / 100,
      y: n.toNumber(A.Y) / 100,
      z: n.toNumber(A.Z) / 100,
    };
    const i = this.scene.getObjectByName(e);
    if (i) {
      i.scale.set(t.x, t.y, t.z);
    }
  }
  moveObjectUnits(A) {
    if (!this.scene) {
      return;
    }
    const e = n.toString(A.NAME);
    const t = this.scene.getObjectByName(e);
    if (!t) {
      return;
    }
    const i = n.toNumber(A.AMOUNT);
    const r = new o.Vector3();
    t.getWorldDirection(r);
    t.position.add(r.multiplyScalar(i));
  }
  getObjectPosition(A) {
    if (!this.scene) {
      return "";
    }
    const e = n.toString(A.NAME);
    const t = this.scene.getObjectByName(e);
    if (!t) {
      return "";
    }
    const i = A.VECTOR3;
    if (i && ["x", "y", "z"].includes(i)) {
      return n.toNumber(t.position[i]);
    } else {
      return "";
    }
  }
  getObjectRotation(A) {
    if (!this.scene) {
      return "";
    }
    const e = n.toString(A.NAME);
    const t = this.scene.getObjectByName(e);
    if (!t) {
      return "";
    }
    const i = A.VECTOR3;
    if (!i) {
      return "";
    }
    if (!["x", "y", "z"].includes(i)) {
      return "";
    }
    return h(n.toNumber(t.rotation[i]));
  }
  getObjectSize(A) {
    if (!this.scene) {
      return "";
    }
    const e = n.toString(A.NAME);
    const t = this.scene.getObjectByName(e);
    if (!t) {
      return "";
    }
    const i = A.VECTOR3;
    if (i && ["x", "y", "z"].includes(i)) {
      return n.toNumber(t.scale[i]) * 100;
    } else {
      return "";
    }
  }
  getObjectColor(A) {
    if (!this.scene) {
      return "";
    }
    const e = n.toString(A.NAME);
    const t = this.scene.getObjectByName(e);
    if (t) {
      return "#" + t.material.color.getHexString();
    } else {
      return "";
    }
  }
  deleteObject(A) {
    if (!this.scene) {
      return;
    }
    const e = n.toString(A.NAME);
    const t = this.scene.getObjectByName(e);
    if (!t) {
      return;
    }
    const i = t.isLight;
    t.clear();
    this.scene.remove(t);
    const r = this.existingSceneObjects.indexOf(e);
    this.existingSceneObjects.splice(r, 1);
    if (i) {
      const A = this.existingSceneLights.indexOf(e);
      this.existingSceneLights.splice(A, 1);
    }
  }
  setObjectColor(A) {
    if (!this.scene) {
      return;
    }
    const e = n.toString(A.NAME);
    const t = n.toRgbColorObject(A.COLOR);
    const i = E.rgbToDecimal(t);
    const r = this.scene.getObjectByName(e);
    if (r) {
      if (r.isLight) {
        r.color.set(i);
      } else {
        if (r.isMeshObj) {
          const A = this.getMaterialOfObjObject(r);
          if (!A) {
            return;
          }
          A.color.set(i);
          this.updateMaterialOfObjObject(r, A);
          return;
        }
        r.material.color.set(i);
      }
    }
  }
  setObjectShading(A) {
    if (!this.scene) {
      return;
    }
    const e = n.toString(A.NAME);
    const t = n.toString(A.ONOFF) === "on";
    const i = this.scene.getObjectByName(e);
    if (!i) {
      return;
    }
    if (i.isLight) {
      return;
    }
    if (i.isMeshObj) {
      const A = this.getMaterialOfObjObject(i);
      if (!A) {
        return;
      }
      const e = "#" + A.color.getHexString();
      let n;
      n = t
        ? new o.MeshStandardMaterial({
            color: e,
          })
        : new o.MeshBasicMaterial({
            color: e,
          });
      n.color.set(e);
      this.updateMaterialOfObjObject(i, n);
      return;
    }
    const r = "#" + i.material.color.getHexString();
    i.material = t
      ? new o.MeshStandardMaterial({
          color: r,
        })
      : new o.MeshBasicMaterial({
          color: r,
        });
  }
  setObjectWireframe(A) {
    if (!this.scene) {
      return;
    }
    const e = n.toString(A.NAME);
    const t = n.toString(A.ONOFF) === "on";
    const i = this.scene.getObjectByName(e);
    if (i && !i.isLight) {
      if (i.isMeshObj) {
        const A = this.getMaterialOfObjObject(i);
        if (!A) {
          return;
        }
        A.wireframe = t;
        this.updateMaterialOfObjObject(i, A);
        return;
      }
      i.material.wireframe = t;
    }
  }
  existingObjectsArray(A) {
    const e = n.toString(A.OBJECTLIST);
    if (!["objects", "physical objects", "lights"].includes(e)) {
      return "[]";
    }
    switch (e) {
      case "objects":
        return JSON.stringify(this.existingSceneObjects);
      case "lights":
        return JSON.stringify(this.existingSceneLights);
      case "physical objects": {
        const A = this.existingSceneObjects.filter(
          (A) => !this.existingSceneLights.includes(A),
        );
        return JSON.stringify(A);
      }
      default:
        return "[]";
    }
  }
  objectTouchingObject(A) {
    if (!this.scene) {
      return false;
    }
    const e = n.toString(A.NAME1);
    const t = n.toString(A.NAME2);
    const i = this.scene.getObjectByName(e);
    const r = this.scene.getObjectByName(t);
    if (!i) {
      return false;
    }
    if (!r) {
      return false;
    }
    if (i.isLight) {
      return false;
    }
    if (r.isLight) {
      return false;
    }
    const s = new o.Box3().setFromObject(i);
    const a = new o.Box3().setFromObject(r);
    return s.intersectsBox(a);
  }
  pointTowardsObject(A) {
    if (!this.scene) {
      return false;
    }
    const e = n.toString(A.NAME1);
    const t = n.toString(A.NAME2);
    const i = this.scene.getObjectByName(e);
    const r = this.scene.getObjectByName(t);
    return !!i && !!r && void i.lookAt(r.position);
  }
  pointTowardsXYZ(A) {
    if (!this.scene) {
      return false;
    }
    const e = n.toString(A.NAME);
    const t = this.scene.getObjectByName(e);
    if (!t) {
      return false;
    }
    const i = {
      x: n.toNumber(A.X),
      y: n.toNumber(A.Y),
      z: n.toNumber(A.Z),
    };
    t.lookAt(i.x, i.y, i.z);
  }
  MoveCameraBy(A) {
    if (!this.camera) {
      return;
    }
    const e = n.toNumber(A.AMOUNT);
    const t = new o.Vector3();
    this.camera.getWorldDirection(t);
    this.camera.position.add(t.multiplyScalar(e));
  }
  changeCameraPosition(A) {
    if (this.camera) {
      this.camera.position.x += n.toNumber(A.X);
      this.camera.position.y += n.toNumber(A.Y);
      this.camera.position.z += n.toNumber(A.Z);
    }
  }
  changeCameraRotation(A) {
    if (this.camera) {
      this.camera.rotation.x += n.toNumber(A.X);
      this.camera.rotation.y += n.toNumber(A.Y);
      this.camera.rotation.z += n.toNumber(A.Z);
    }
  }
  raycastResultToReadable(A) {
    return i.simple(A).map((A) => {
      console.log(A.object.object.name);
      return A.object.object.name;
    });
  }
  rayCollision(A) {
    if (!this.scene) {
      return "";
    }
    const e = new o.Raycaster();
    const t = {
      x: n.toNumber(A.X),
      y: n.toNumber(A.Y),
      z: n.toNumber(A.Z),
    };
    const i = l({
      x: u(n.toNumber(A.DX)),
      y: u(n.toNumber(A.DY)),
      z: u(n.toNumber(A.DZ)),
    });
    e.set(new o.Vector3(t.x, t.y, t.z), new o.Vector3(i.x, i.y, i.z));
    const r = e.intersectObjects(this.scene.children, true);
    if (r.length === 0) {
      return "";
    }
    return r[0].object.name;
  }
  rayCollisionCamera() {
    if (!this.scene) {
      return "";
    }
    if (!this.camera) {
      return "";
    }
    const A = new o.Raycaster();
    A.setFromCamera(new o.Vector2(), this.camera);
    const e = A.intersectObjects(this.scene.children, true);
    if (e.length === 0) {
      return "";
    }
    return e[0].object.name;
  }
  rayCollisionArray(A) {
    if (!this.scene) {
      return "[]";
    }
    const e = new o.Raycaster();
    const t = {
      x: n.toNumber(A.X),
      y: n.toNumber(A.Y),
      z: n.toNumber(A.Z),
    };
    const i = l({
      x: u(n.toNumber(A.DX)),
      y: u(n.toNumber(A.DY)),
      z: u(n.toNumber(A.DZ)),
    });
    e.set(new o.Vector3(t.x, t.y, t.z), new o.Vector3(i.x, i.y, i.z));
    const r = e.intersectObjects(this.scene.children, true);
    if (r.length === 0) {
      return "[]";
    } else {
      return JSON.stringify(r);
    }
  }
  rayCollisionCameraArray() {
    if (!this.scene) {
      return "[]";
    }
    if (!this.camera) {
      return "[]";
    }
    const A = new o.Raycaster();
    A.setFromCamera(new o.Vector2(), this.camera);
    const e = A.intersectObjects(this.scene.children, true);
    if (e.length === 0) {
      return "[]";
    } else {
      return JSON.stringify(e);
    }
  }
  rayCollisionDistance(A) {
    if (!this.scene) {
      return "";
    }
    const e = new o.Vector3(n.toNumber(A.X), n.toNumber(A.Y), n.toNumber(A.Z));
    const t = l(
      new o.Vector3(
        u(n.toNumber(A.DX)),
        u(n.toNumber(A.DY)),
        u(n.toNumber(A.DZ)),
      ),
    );
    const i = new o.Raycaster(e, t, 0, A.DIS).intersectObjects(
      this.scene.children,
      true,
    );
    if (i.length === 0) {
      return "";
    }
    return i[0].object.name;
  }
  rayCollisionArrayDistance(A) {
    if (!this.scene) {
      return "[]";
    }
    const e = new o.Vector3(n.toNumber(A.X), n.toNumber(A.Y), n.toNumber(A.Z));
    const t = l(
      new o.Vector3(
        u(n.toNumber(A.DX)),
        u(n.toNumber(A.DY)),
        u(n.toNumber(A.DZ)),
      ),
    );
    const i = new o.Raycaster(e, t, 0, A.DIS).intersectObjects(
      this.scene.children,
      true,
    );
    if (i.length === 0) {
      return "[]";
    }
    const r = this.raycastResultToReadable(i);
    return JSON.stringify(r);
  }
  getObjectParent(A) {
    if (!this.scene) {
      return "";
    }
    const e = n.toString(A.NAME);
    const t = this.scene.getObjectByName(e);
    if (t && t.parent) {
      return t.parent.name;
    } else {
      return "";
    }
  }
};
