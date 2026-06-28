const n = require("./1.js");
const i = require("./3.js");
const r = {
  Cube: require("./322.js"),
  Sphere: require("./323.js"),
  Plane: require("./324.js"),
  Light: require("./325.js"),
  OBJ: require("./326.js"),
  Camera: require("./327.js"),
  Touching: require("./328.js"),
  Wireframe: require("./329.js"),
  Raycast: require("./330.js"),
};
function o(A) {
  return {
    acceptReporters: true,
    items: A.map((A) => ({
      text: A,
      value: A,
    })),
  };
}
function s(A) {
  return {
    blockType: n.LABEL,
    text: A,
  };
}
function a(A, e, t) {
  switch (typeof A) {
    case "number":
      return {
        type: i.NUMBER,
        defaultValue: A,
      };
    case "boolean":
      return {
        type: i.BOOLEAN,
        defaultValue: A,
      };
    case "string":
      switch (A) {
        case "COLOR":
          return {
            type: i.COLOR,
          };
        case "ANGLE":
          return {
            type: i.ANGLE,
          };
        case "MATRIX":
          return {
            type: i.MATRIX,
          };
        case "NOTE":
          return {
            type: i.NOTE,
            defaultValue: 60,
          };
        case "POLYGON":
          return {
            type: i.POLYGON,
            nodes: e,
          };
        case "IMAGE":
          return {
            type: i.IMAGE,
            dataURI: e,
            alt: t,
          };
        default:
          return {
            type: i.STRING,
            defaultValue: A,
          };
      }
  }
}
function B(A, e) {
  return {
    type: A,
    menu: e,
  };
}
function c(A, e, t, i, r) {
  const o = {
    opcode: A,
    text: e || A,
    blockType: n.COMMAND,
  };
  if (t) {
    o.arguments = t;
  }
  if (i) {
    o.blockIconURI = i;
  }
  if (r === true) {
    o.hideFromPalette = true;
  }
  return o;
}
function g(A, e, t, i, r) {
  const o = {
    opcode: A,
    text: e || A,
    blockType: n.REPORTER,
  };
  if (typeof r == "boolean") {
    o.disableMonitor = r;
  }
  if (t) {
    o.arguments = t;
  }
  if (i) {
    o.blockIconURI = i;
  }
  return o;
}
function E(A, e, t, i) {
  const r = {
    opcode: A,
    text: e || A,
    blockType: n.BOOLEAN,
    disableMonitor: true,
  };
  if (t) {
    r.arguments = t;
  }
  if (i) {
    r.blockIconURI = i;
  }
  return r;
}
module.exports = {
  id: "jg3d",
  name: "3D",
  color1: "#B100FE",
  color2: "#8600C3",
  color3: "#5B0088",
  blockIconURI:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAAT6SURBVHhe7ZtdqBVVFMfXnHuvXG9i9/ZhWYGVYWoggqGVFSV9ywUpohch+lARFXwRAu1BEB97kNAKheiphyAKEqKXICIyKuhFS0Qh+yKvZqLXj+sZ//+99syZU/ecMx975pzDzA/WzFpzzszstWatvfeZmSMV3WXArkvHOMSPyFJIKRiChI6PL2kKAsWDFEqRJ6SDhgGcdeoAFG4ZRCNeNpujFNauIk40AblBVZH6fpx0mrPW6wjMOmson0OeUTU/anadB9sgvMbG+fdfhYGrPp3zpIaW8PMDr9kNIk9DuP+LxsqJPDLgRsgpVUXunyfy3ZtQkpwJbt/9hsjx8CiG6yAXVHWH6wCEdT42InJ6D5QsZ8DRZm8SOXfJ2orTNrs62J+QW1QVmXxHZJj9vSPOToqMbraG8gfkNlWzkbUPWA/hVTfO/7gTBurYpfPk+pl63P2v2A0icyE87xPGykDGBFWW3ynyLeu8CHDWFbtEDp2wtpLaj6Q78vsYsJQhTGQvvwvFVSElZAjD5lTYGkPiliTZ4STkdlVxIT7A4orqXQUeeBhiIxyGLFa1M3H6gNUQprtxft9aGJzF9YLzBC1je7Zx1qAsgrC9DxurA+0yYAxyWlWRNfi58jF74i6leyzg9sLtIj//ZW1lFHJW1f/Tyh1uN9U1MkPk/F67pV9AIGZsQJJetXab1rf6gAk+OPUZ5ucc4fuUr4+hDnYb9RBkhdH+Q9s+YGA+FisRUFZUH1FnezFTWLlK7XbEmgh57E4ozUNO70HHMT+sJZgjxp8J8uCPQB4wVu/Bn2B0PGG2Jp8K8y4ey4J9aw9QH8aCE2N01mlIHgCLdx8WCIQ0etpCMf0SHK9xsM5A6gCEPGolYeqlJXDcc/Jb0EUACLMAnaT/kJp54c9x53iAmwBYzO0u9g/skBxSH8SCVz2HpwhOAxDgLcSCgch4dJ+ZxTq/We08yCUAAd6DWLCjTDp/YJ0j1b071MyTXAMQgvmDv8zqHTDlk2I8T0sxAQAex2uWRYtOrM5xnHWecjxPS2EBCPDuwoKBsPMHn+XBOnfcccal8AAEeJw74MeWF95j6g5dC0CvUAXArktLFQC7Li1VAOy6tFQBsOvSUgXArktLFQC7Li3tA8B7cf3MrM5PdFt9YzYkfKTs/4JFHo/F+ODV+YtvYACONd4XIC0j0SoD/oWE92a8BSL3PAmloNtUWVjwenznSbsS4CNy7mxuYh37FcYikYkLndOqG5ycQPueEzn6u92AAoB0bGwSbw5CnlUVycD0/Uf11LgoAVxCr/mN4rchW1TtTJrLeRli3gQcRpFM/kQtJRkDUFuNC9Fclon9STMMsm8wL0BfRCj4EOSlrbQKAg4v3YzzIt0jzs+EpKrNVDtF4NsC36gq8ulekfEYb2WEJM2A4Zp4q5qGo3shHKNSkzUAAXwva46quDK/YXFO9bbEDcAIGvqY1RUG3cmjWFcBCAiT8qYxkb/D3GhBjADMel7k/EVrKE7bnKYPaAcbN4/KqTMw0D+89yGt5GzZh/1R5xHn50JcXzD3B4zwAuQjVTGt/B7TS/7lIco0GfDFDyJP7bCGwkcoX6nqnjwDENA0UPnHsQj+ABENAPpx73GrK8ihxn+N+h2WGgNhZPF8jGBHIF9CDop/62jjMyuuS7NnQH/ecPSTPUNRpyml4S1I1PGNkIqKiqIRuQYHeAEU9sBGCQAAAABJRU5ErkJggg==",
  blocks: [
    s("Initializing your scene"),
    c("initialize", "create 3D scene"),
    c("dispose", "remove 3D scene"),
    "---",
    c(
      "setCameraPerspective0",
      "set scene camera to perspective camera with fov: [FOV]",
      {
        FOV: a(70),
      },
      r.Camera,
    ),
    c(
      "setCameraPerspective1",
      "set scene camera to perspective camera with fov: [FOV] aspect ratio: [AR]",
      {
        FOV: a(70),
        AR: a(480 / 360),
      },
      r.Camera,
    ),
    c(
      "setCameraPerspective2",
      "set scene camera to perspective camera with fov: [FOV] aspect ratio: [AR] and only render objects within [NEAR] and [FAR] units of the camera",
      {
        FOV: a(70),
        AR: a(480 / 360),
        NEAR: a(0.1),
        FAR: a(1000),
      },
      r.Camera,
    ),
    "---",
    c(
      "setCameraOrthographic0",
      "set scene camera to orthographic camera",
      null,
      r.Camera,
    ),
    c(
      "setCameraOrthographic1",
      "set scene camera to orthographic camera with left plane: [LEFT] right plane: [RIGHT] top plane: [TOP] bottom plane: [BOTTOM]",
      {
        LEFT: a(-240),
        RIGHT: a(240),
        TOP: a(180),
        BOTTOM: a(-180),
      },
      r.Camera,
    ),
    c(
      "setCameraOrthographic2",
      "set scene camera to orthographic camera with left plane: [LEFT] right plane: [RIGHT] top plane: [TOP] bottom plane: [BOTTOM] and only render objects within [NEAR] and [FAR] units of the camera",
      {
        LEFT: a(-240),
        RIGHT: a(240),
        TOP: a(180),
        BOTTOM: a(-180),
        NEAR: a(1),
        FAR: a(1000),
      },
      r.Camera,
    ),
    "---",
    c("render"),
    s("Scene customization"),
    c("setSceneLayer", "move 3D scene layer to [SIDE]", {
      SIDE: B(i.STRING, "frontBack"),
    }),
    c("setSceneBackgroundColor", "set background color to [COLOR]", {
      COLOR: a("COLOR"),
    }),
    c(
      "setSceneBackgroundOpacity",
      "set background transparency to [OPACITY]%",
      {
        OPACITY: a(100),
      },
    ),
    c("show3d", "show 3D scene", {}),
    c("hide3d", "hide 3D scene", {}),
    E("is3dVisible", "is 3D scene visible?", {}),
    s("Camera controls"),
    c(
      "MoveCameraBy",
      "move camera by [AMOUNT]",
      {
        AMOUNT: a(10),
      },
      r.Camera,
    ),
    c(
      "setCameraPosition",
      "set camera position to x: [X] y: [Y] z: [Z]",
      {
        X: a(0),
        Y: a(0),
        Z: a(0),
      },
      r.Camera,
    ),
    c(
      "changeCameraPosition",
      "change camera position by x: [X] y: [Y] z: [Z]",
      {
        X: a(0),
        Y: a(0),
        Z: a(0),
      },
      r.Camera,
    ),
    c(
      "setCameraRotation",
      "set camera rotation to x: [X] y: [Y] z: [Z]",
      {
        X: a("ANGLE"),
        Y: a("ANGLE"),
        Z: a("ANGLE"),
      },
      r.Camera,
    ),
    c(
      "changeCameraRotation",
      "change camera rotation by x: [X] y: [Y] z: [Z]",
      {
        X: a("ANGLE"),
        Y: a("ANGLE"),
        Z: a("ANGLE"),
      },
      r.Camera,
    ),
    c(
      "setCameraZoom",
      "set camera zoom to [ZOOM]%",
      {
        ZOOM: a(100),
      },
      r.Camera,
    ),
    g(
      "getCameraClipPlane",
      "camera [CLIPPLANE]",
      {
        CLIPPLANE: B(i.STRING, "clippingPlanes"),
      },
      r.Camera,
    ),
    g(
      "getCameraPosition",
      "camera [VECTOR3] position",
      {
        VECTOR3: B(i.STRING, "vector3"),
      },
      r.Camera,
    ),
    g(
      "getCameraRotation",
      "camera [VECTOR3] rotation",
      {
        VECTOR3: B(i.STRING, "vector3"),
      },
      r.Camera,
    ),
    g("getCameraAspectRatio", "camera aspect ratio", null, r.Camera),
    g("getCameraZoom", "camera zoom", null, r.Camera),
    g("getCameraFov", "camera fov", null, r.Camera),
    "---",
    E(
      "isCameraPerspective",
      "is scene camera a perspective camera?",
      null,
      r.Camera,
    ),
    E(
      "isCameraOrthographic",
      "is scene camera an orthographic camera?",
      null,
      r.Camera,
    ),
    s("Objects"),
    E("doesObjectExist", "object named [NAME] exists?", {
      NAME: a("Object1"),
    }),
    g("existingObjectsArray", "existing [OBJECTLIST]", {
      OBJECTLIST: B(i.STRING, "objectTypeList"),
    }),
    "---",
    c(
      "createCubeObject",
      "create cube named [NAME] at x: [X] y: [Y] z: [Z]",
      {
        NAME: a("Object1"),
        X: a(0),
        Y: a(0),
        Z: a(0),
      },
      r.Cube,
    ),
    c(
      "createSphereObject",
      "create sphere named [NAME] at x: [X] y: [Y] z: [Z]",
      {
        NAME: a("Object1"),
        X: a(0),
        Y: a(0),
        Z: a(0),
      },
      r.Sphere,
    ),
    c(
      "createPlaneObject",
      "create plane named [NAME] at x: [X] y: [Y] z: [Z]",
      {
        NAME: a("Object1"),
        X: a(0),
        Y: a(0),
        Z: a(0),
      },
      r.Plane,
    ),
    c(
      "createMeshObject",
      "create mesh named [NAME] with .obj data: [URL] at x: [X] y: [Y] z: [Z]",
      {
        NAME: a("Object1"),
        URL: a("data:text/plain;base64,"),
        X: a(0),
        Y: a(0),
        Z: a(0),
      },
      r.OBJ,
      true,
    ),
    c(
      "createMeshObjectFileTyped",
      "create mesh named [NAME] with [FILETYPE] data: [URL] at x: [X] y: [Y] z: [Z]",
      {
        NAME: a("Object1"),
        FILETYPE: B(i.STRING, "meshFileTypes"),
        URL: a("data:text/plain;base64,"),
        X: a(0),
        Y: a(0),
        Z: a(0),
      },
      r.OBJ,
    ),
    c(
      "createLightObject",
      "create [LIGHTTYPE] light named [NAME] at x: [X] y: [Y] z: [Z]",
      {
        LIGHTTYPE: B(i.STRING, "lightType"),
        NAME: a("Light1"),
        X: a(0),
        Y: a(0),
        Z: a(0),
      },
      r.Light,
    ),
    "---",
    c("moveObjectUnits", "move object named [NAME] by [AMOUNT]", {
      NAME: a("Object1"),
      AMOUNT: a(10),
    }),
    c("setObjectPosition", "move object named [NAME] to x: [X] y: [Y] z: [Z]", {
      NAME: a("Object1"),
      X: a(1),
      Y: a(1),
      Z: a(1),
    }),
    c(
      "setObjectRotation",
      "set rotation of object named [NAME] to x: [X] y: [Y] z: [Z]",
      {
        NAME: a("Object1"),
        X: a("ANGLE"),
        Y: a("ANGLE"),
        Z: a("ANGLE"),
      },
    ),
    c(
      "setObjectSize",
      "set size of object named [NAME] to x: [X]% y: [Y]% z: [Z]%",
      {
        NAME: a("Object1"),
        X: a(100),
        Y: a(100),
        Z: a(100),
      },
    ),
    c(
      "pointTowardsObject",
      "point object named [NAME1] towards object named [NAME2]",
      {
        NAME1: a("Object1"),
        NAME2: a("Object2"),
      },
    ),
    c(
      "pointTowardsXYZ",
      "point object named [NAME] towards x: [X] y: [Y] z: [Z]",
      {
        NAME: a("Object1"),
        X: a(31),
        Y: a(26),
        Z: a(47),
      },
    ),
    g("getObjectPosition", "[VECTOR3] position of object named [NAME]", {
      VECTOR3: B(i.STRING, "vector3"),
      NAME: a("Object1"),
    }),
    g("getObjectRotation", "[VECTOR3] rotation of object named [NAME]", {
      VECTOR3: B(i.STRING, "vector3"),
      NAME: a("Object1"),
    }),
    g("getObjectSize", "[VECTOR3] size of object named [NAME]", {
      VECTOR3: B(i.STRING, "vector3"),
      NAME: a("Object1"),
    }),
    g("getObjectColor", "hex color of object named [NAME]", {
      NAME: a("Object1"),
    }),
    g("getObjectParent", "parent of object named [NAME]", {
      NAME: a("Object1"),
    }),
    "---",
    E(
      "objectTouchingObject",
      "object [NAME1] touching object [NAME2]?",
      {
        NAME1: a("Object1"),
        NAME2: a("Object2"),
      },
      r.Touching,
    ),
    "---",
    c("deleteObject", "remove object named [NAME]", {
      NAME: a("Object1"),
    }),
    c("setObjectColor", "recolor object named [NAME] to [COLOR]", {
      NAME: a("Object1"),
      COLOR: a("COLOR"),
    }),
    c("setObjectShading", "turn [ONOFF] shading on object named [NAME]", {
      ONOFF: B(i.STRING, "onoff"),
      NAME: a("Object1"),
    }),
    c(
      "setObjectWireframe",
      "turn [ONOFF] wireframe view on object named [NAME]",
      {
        ONOFF: B(i.STRING, "onoff"),
        NAME: a("Object1"),
      },
      r.Wireframe,
    ),
    "---",
    g(
      "rayCollision",
      "first object in raycast from x: [X] y: [Y] z: [Z] with direction x: [DX] y: [DY] z: [DZ]",
      {
        X: a(0),
        Y: a(0),
        Z: a(0),
        DX: a(0),
        DY: a(0),
        DZ: a(0),
      },
      r.Raycast,
      true,
    ),
    g(
      "rayCollisionArray",
      "raycast result from x: [X] y: [Y] z: [Z] with direction x: [DX] y: [DY] z: [DZ]",
      {
        X: a(0),
        Y: a(0),
        Z: a(0),
        DX: a(0),
        DY: a(0),
        DZ: a(0),
      },
      r.Raycast,
      true,
    ),
    g(
      "rayCollisionDistance",
      "first object in raycast from x: [X] y: [Y] z: [Z] with direction x: [DX] y: [DY] z: [DZ] with a max distance of [DIS]",
      {
        X: a(0),
        Y: a(0),
        Z: a(0),
        DX: a(0),
        DY: a(0),
        DZ: a(0),
        DIS: a(10),
      },
      r.Raycast,
      true,
    ),
    g(
      "rayCollisionArrayDistance",
      "raycast result from x: [X] y: [Y] z: [Z] with direction x: [DX] y: [DY] z: [DZ] with a max distance of [DIS]",
      {
        X: a(0),
        Y: a(0),
        Z: a(0),
        DX: a(0),
        DY: a(0),
        DZ: a(0),
        DIS: a(10),
      },
      r.Raycast,
      true,
    ),
    g(
      "rayCollisionCamera",
      "first object from raycast in camera center",
      {},
      r.Raycast,
      true,
    ),
    g(
      "rayCollisionCameraArray",
      "raycast result starting from the camera center",
      {},
      r.Raycast,
      true,
    ),
  ],
  menus: {
    cameraType: o(["perspective", "orthographic"]),
    lightType: o(["point"]),
    clippingPlanes: o(["near", "far"]),
    frontBack: o(["front", "back"]),
    vector3: o(["x", "y", "z"]),
    vector2: o(["x", "y"]),
    onoff: o(["on", "off"]),
    objectTypeList: o(["objects", "physical objects", "lights"]),
    meshFileTypes: o([".obj", ".glb / .gltf", ".fbx"]),
  },
};
