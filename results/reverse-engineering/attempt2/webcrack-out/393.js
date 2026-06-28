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
const a = require("./10.js");
const B = require("./3.js");
require("./15.js");
const c = require("./2.js");
function g(A) {
  let e = document.createElement("span");
  e.innerText = A;
  e.style.display = "hidden";
  e.style.whiteSpace = "nowrap";
  e.style.width = "100%";
  e.style.textAlign = "center";
  return e;
}
class E {
  constructor(A) {
    o(this, "customId", "jwTargets");
    o(this, "targetId", "");
    this.targetId = A;
  }
  static toTarget(A) {
    if (A instanceof E) {
      return A;
    } else {
      return new E(typeof A == "string" ? A : "");
    }
  }
  jwArrayHandler() {
    try {
      return `Target<${this.target.sprite.name}>`
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
    } catch (A) {
      return "Target";
    }
  }
  toString() {
    return this.targetId;
  }
  toMonitorContent() {
    try {
      return g(this.target.sprite.name);
    } catch (A) {
      return g(this.targetId);
    }
  }
  toReporterContent() {
    try {
      let A = this.target;
      let e = A.sprite.name;
      let t = !A.isOriginal;
      let n = A.getCostumes()[A.currentCostume].asset.encodeDataURI();
      let i = document.createElement("div");
      i.style.display = "flex";
      i.style.flexDirection = "column";
      i.style.justifyContent = "center";
      let r = document.createElement("img");
      r.src = n;
      r.style.maxWidth = "150px";
      r.style.maxHeight = "150px";
      i.appendChild(r);
      i.appendChild(g(`${e}${t ? " (clone)" : ""}`));
      return i;
    } catch (A) {
      return g("Unknown");
    }
  }
  get target() {
    return vm.runtime.getTargetById(this.targetId);
  }
}
const Q = {
  Type: E,
  Block: {
    blockType: s.REPORTER,
    blockShape: a.OCTAGONAL,
    forceOutputType: "Target",
    disableMonitor: true,
  },
  Argument: {
    check: ["Target"],
    shape: a.OCTAGONAL,
  },
};
let u = {
  Type: class {},
  Block: {},
  Argument: {},
};
module.exports = class {
  constructor() {
    vm.runtime.on("SPRITE_RENAMED", (A) => {
      if (!vm.editingTarget) {
        return;
      }
      let e = false;
      for (const t of Object.values(vm.editingTarget.blocks._blocks)) {
        if (t.opcode === "jwTargets_menu_sprite") {
          const n = t.fields.sprite;
          if (n.value === A.old) {
            n.value = A.new;
            if (t.parent) {
              e = true;
            }
          }
        }
      }
      if (e) {
        vm.runtime.requestBlocksUpdate();
      }
    });
    vm.jwTargets = Q;
    vm.runtime.registerSerializer(
      "jwTargets",
      (A) => A.targetId,
      (A) => new Q.Type(A),
    );
    if (!vm.jwArray) {
      vm.extensionManager.loadExtensionIdSync("jwArray");
    }
    u = vm.jwArray;
  }
  getInfo() {
    return {
      id: "jwTargets",
      name: "Targets",
      color1: "#4254f5",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM6Yng9Imh0dHBzOi8vYm94eS1zdmcuY29tIj4KICA8Y2lyY2xlIHN0eWxlPSJzdHJva2Utd2lkdGg6IDJweDsgcGFpbnQtb3JkZXI6IHN0cm9rZTsgZmlsbDogcmdiKDY2LCA4NCwgMjQ1KTsgc3Ryb2tlOiByZ2IoNDAsIDU1LCAxOTkpOyIgY3g9IjEwIiBjeT0iMTAiIHI9IjkiPjwvY2lyY2xlPgogIDxwYXRoIGQ9Ik0gMTAgMy4yMjIgQyA0Ljc4MyAzLjIyMiAxLjUyMyA4Ljg3IDQuMTMgMTMuMzg5IEMgNS4zNCAxNS40ODUgNy41OCAxNi43NzggMTAgMTYuNzc4IEMgMTUuMjE4IDE2Ljc3OCAxOC40OCAxMS4xMyAxNS44NjkgNi42MTEgQyAxNC42NjEgNC41MTUgMTIuNDIyIDMuMjIyIDEwIDMuMjIyIE0gMTAgNS40ODEgQyAxMy40NzkgNS40ODEgMTUuNjUzIDkuMjQ4IDEzLjkxMyAxMi4yNTkgQyAxMy4xMDYgMTMuNjU4IDExLjYxNiAxNC41MTkgMTAgMTQuNTE5IEMgNi41MjIgMTQuNTE5IDQuMzUgMTAuNzUyIDYuMDg3IDcuNzQxIEMgNi44OTUgNi4zNDIgOC4zODUgNS40ODEgMTAgNS40ODEgTSAxMCA3Ljc0MSBDIDguMjYyIDcuNzQxIDcuMTczIDkuNjIyIDguMDQ0IDExLjEzIEMgOC40NDggMTEuODI4IDkuMTkzIDEyLjI1OSAxMCAxMi4yNTkgQyAxMS43NCAxMi4yNTkgMTIuODI3IDEwLjM3OCAxMS45NTYgOC44NyBDIDExLjU1MyA4LjE3MiAxMC44MDggNy43NDEgMTAgNy43NDEiIGZpbGw9IiNmZmYiIHN0eWxlPSIiPjwvcGF0aD4KPC9zdmc+",
      blocks: [
        r(
          {
            opcode: "this",
            text: "this target",
            hideFromPalette: true,
          },
          Q.Block,
        ),
        r(
          {
            opcode: "stage",
            text: "stage target",
            hideFromPalette: true,
          },
          Q.Block,
        ),
        r(
          {
            opcode: "fromName",
            text: "[SPRITE] target",
            arguments: {
              SPRITE: {
                menu: "sprite",
              },
            },
          },
          Q.Block,
        ),
        r(
          {
            opcode: "cloneOrigin",
            text: "origin of [TARGET]",
            arguments: {
              TARGET: Q.Argument,
            },
          },
          Q.Block,
        ),
        "---",
        {
          opcode: "get",
          text: "[TARGET] [MENU]",
          blockType: s.REPORTER,
          arguments: {
            TARGET: Q.Argument,
            MENU: {
              menu: "targetProperty",
              defaultValue: "name",
            },
          },
        },
        {
          opcode: "set",
          text: "set [TARGET] [MENU] to [VALUE]",
          blockType: s.COMMAND,
          arguments: {
            TARGET: Q.Argument,
            MENU: {
              menu: "targetPropertySet",
              defaultValue: "x",
            },
            VALUE: {
              type: B.STRING,
              exemptFromNormalization: true,
            },
          },
        },
        "---",
        {
          opcode: "isClone",
          text: "is [TARGET] a clone",
          blockType: s.BOOLEAN,
          arguments: {
            TARGET: Q.Argument,
          },
        },
        {
          opcode: "isTouching",
          text: "is [A] touching [B]",
          blockType: s.BOOLEAN,
          arguments: {
            A: Q.Argument,
            B: Q.Argument,
          },
        },
        {
          opcode: "isTouchingObject",
          text: "is [A] touching [B]",
          blockType: s.BOOLEAN,
          arguments: {
            A: Q.Argument,
            B: {
              menu: "touchingObject",
            },
          },
        },
        "---",
        {
          opcode: "getVar",
          text: "var [NAME] of [TARGET]",
          blockType: s.REPORTER,
          allowDropAnywhere: true,
          arguments: {
            TARGET: Q.Argument,
            NAME: {
              type: B.STRING,
            },
          },
        },
        {
          opcode: "setVar",
          text: "set var [NAME] of [TARGET] to [VALUE]",
          blockType: s.COMMAND,
          arguments: {
            TARGET: Q.Argument,
            NAME: {
              type: B.STRING,
            },
            VALUE: {
              type: B.STRING,
              exemptFromNormalization: true,
            },
          },
        },
        "---",
        {
          opcode: "clone",
          text: "create clone of [TARGET]",
          blockType: s.COMMAND,
          arguments: {
            TARGET: Q.Argument,
          },
        },
        r(
          {
            opcode: "cloneR",
            text: "create clone of [TARGET]",
            arguments: {
              TARGET: Q.Argument,
            },
          },
          Q.Block,
        ),
        {
          opcode: "deleteClone",
          text: "delete clone [TARGET]",
          blockType: s.COMMAND,
          arguments: {
            TARGET: Q.Argument,
          },
        },
        "---",
        r(
          {
            opcode: "all",
            text: "all targets",
          },
          u.Block,
        ),
        r(
          {
            opcode: "touching",
            text: "targets touching [TARGET]",
            arguments: {
              TARGET: Q.Argument,
            },
          },
          u.Block,
        ),
        r(
          {
            opcode: "clones",
            text: "clones of [TARGET]",
            arguments: {
              TARGET: Q.Argument,
            },
          },
          u.Block,
        ),
        {
          opcode: "arrayHasTarget",
          text: "[ARRAY] has clone of [TARGET]",
          blockType: s.BOOLEAN,
          arguments: {
            ARRAY: u.Argument,
            TARGET: Q.Argument,
          },
        },
        "---",
        {
          blockType: s.XML,
          xml: '<block type="control_run_as_sprite" />',
        },
      ],
      menus: {
        sprite: {
          acceptReporters: true,
          items: "getSpriteMenu",
        },
        targetProperty: {
          acceptReporters: true,
          items: [
            "name",
            "id",
            "x",
            "y",
            "direction",
            "size",
            "stretch x",
            "stretch y",
            "costume #",
            "costume name",
            "visible",
            "layer",
            "volume",
          ],
        },
        targetPropertySet: {
          acceptReporters: true,
          items: [
            "x",
            "y",
            "direction",
            "size",
            "stretch x",
            "stretch y",
            "costume #",
            "costume name",
            "visible",
            "layer",
            "volume",
          ],
        },
        touchingObject: [
          {
            text: "mouse-pointer",
            value: "_mouse_",
          },
          {
            text: "edge",
            value: "_edge_",
          },
        ],
      },
    };
  }
  getSpriteMenu(A) {
    n(A);
    let e = ["this", "stage"];
    for (let A of vm.runtime.targets.filter(
      (A) => A !== vm.runtime._stageTarget,
    )) {
      if (!e.includes(A.sprite.name)) {
        e.push(A.sprite.name);
      }
    }
    return e;
  }
  this(A, e) {
    n(A);
    return new Q.Type(e.target.id);
  }
  stage() {
    return new Q.Type(vm.runtime._stageTarget.id);
  }
  fromName(A, e) {
    let t = A.SPRITE;
    t = c.toString(t);
    if (t == "this") {
      return this.this({}, e);
    }
    if (t == "stage") {
      return this.stage();
    }
    let n = vm.runtime.getSpriteTargetByName(t);
    return new Q.Type(n ? n.id : "");
  }
  cloneOrigin(A, e) {
    let t = A.TARGET;
    t = Q.Type.toTarget(t);
    if (t.target) {
      return this.fromName(
        {
          SPRITE: t.target.sprite.name,
        },
        e,
      );
    } else {
      return "";
    }
  }
  get(A) {
    let e = A.TARGET;
    let t = A.MENU;
    e = Q.Type.toTarget(e);
    t = c.toString(t);
    if (!e.target) {
      return "";
    }
    switch (t) {
      case "name":
        return e.target.sprite.name;
      case "id":
        return e.target.id;
      case "x":
        return e.target.x;
      case "y":
        return e.target.y;
      case "direction":
        return e.target.direction;
      case "size":
        return e.target.size;
      case "stretch x":
        return e.target.stretch[0];
      case "stretch y":
        return e.target.stretch[1];
      case "costume #":
        return e.target.currentCostume + 1;
      case "costume name":
        return e.target.getCurrentCostume().name;
      case "visible":
        return e.target.visible;
      case "layer":
        return e.target.getLayerOrder();
      case "volume":
        return e.target.volume;
    }
    return "";
  }
  set(A) {
    let e = A.TARGET;
    let t = A.MENU;
    let n = A.VALUE;
    e = Q.Type.toTarget(e);
    t = c.toString(t);
    if (e.target) {
      switch (t) {
        case "x":
          e.target.setXY(c.toNumber(n), e.target.y);
          break;
        case "y":
          e.target.setXY(e.target.x, c.toNumber(n));
          break;
        case "direction":
          e.target.setDirection(c.toNumber(n));
          break;
        case "size":
          e.target.setSize(c.toNumber(n));
          break;
        case "stretch x":
          e.target.setStretch(c.toNumber(n), e.target.stretch[1]);
          break;
        case "stretch y":
          e.target.setStretch(e.target.stretch[0], c.toNumber(n));
          break;
        case "costume #":
          e.target.setCostume(c.toNumber(n) - 1);
          break;
        case "costume name":
          let A = e.target
            .getCostumes()
            .indexOf(
              e.target.getCostumes().find((A) => A.name === c.toString(n)),
            );
          e.target.setCostume(A);
          break;
        case "visible":
          e.target.setVisible(c.toBoolean(n));
          break;
        case "layer":
          vm.runtime.ext_scratch3_looks.setSpriteLayer(
            {
              NUM: n,
            },
            {
              target: e.target,
            },
          );
          break;
        case "volume":
          vm.runtime.ext_scratch3_sound._updateVolume(c.toNumber(n), e.target);
      }
    }
  }
  isClone(A) {
    let e = A.TARGET;
    e = Q.Type.toTarget(e);
    return !!e.target && !e.target.isOriginal;
  }
  isTouching(A) {
    let e = A.A;
    let t = A.B;
    e = Q.Type.toTarget(e);
    t = Q.Type.toTarget(t);
    return !!e.target && !!t.target && e.target.isTouchingTarget(t.target.id);
  }
  isTouchingObject(A) {
    let e = A.A;
    let t = A.B;
    e = Q.Type.toTarget(e);
    return !!e.target && e.target.isTouchingObject(t);
  }
  getVar(A) {
    let e = A.TARGET;
    let t = A.NAME;
    e = Q.Type.toTarget(e);
    t = c.toString(t);
    if (!e.target) {
      return "";
    }
    let n = Object.values(e.target.variables).find((A) => A.name == t);
    if (n) {
      return n.value;
    } else {
      return "";
    }
  }
  setVar(A) {
    let e = A.TARGET;
    let t = A.NAME;
    let n = A.VALUE;
    e = Q.Type.toTarget(e);
    t = c.toString(t);
    if (!e.target) {
      return;
    }
    let i = Object.values(e.target.variables).find((A) => A.name == t);
    if (i) {
      i.value = n;
    }
  }
  clone(A) {
    this.cloneR(A);
  }
  cloneR(A) {
    let e = A.TARGET;
    e = Q.Type.toTarget(e);
    if (!e.target) {
      return;
    }
    let t = e.target;
    let n = t.makeClone();
    if (n) {
      vm.runtime.addTarget(n);
      n.goBehindOther(t);
    }
    return new Q.Type(n ? n.id : "");
  }
  deleteClone(A) {
    let e = A.TARGET;
    e = Q.Type.toTarget(e);
    if (e.target) {
      if (!e.target.isOriginal) {
        vm.runtime.stopForTarget(e.target);
        vm.runtime.disposeTarget(e.target);
      }
    }
  }
  all() {
    return new u.Type(vm.runtime.targets.map((A) => new Q.Type(A.id)));
  }
  touching(A) {
    let e = A.TARGET;
    e = Q.Type.toTarget(e);
    if (!e.target) {
      return new u.Type();
    }
    let t = vm.runtime.targets;
    t = t.filter((A) => A !== e && !A.isStage);
    t = t.filter((A) => A.isTouchingTarget(e.targetId));
    return new u.Type(t.map((A) => new Q.Type(A.id)));
  }
  clones(A) {
    let e = A.TARGET;
    e = Q.Type.toTarget(e);
    if (e.target) {
      return new u.Type(
        e.target.sprite.clones
          .filter((A) => !A.isOriginal)
          .map((A) => new Q.Type(A.id)),
      );
    } else {
      return new u.Type();
    }
  }
  arrayHasTarget(A) {
    let e = A.ARRAY;
    let t = A.TARGET;
    e = u.Type.toArray(e);
    t = Q.Type.toTarget(t);
    return (
      !!t.target &&
      e.array.find((A) => {
        let e = Q.Type.toTarget(A);
        return !!e.target && e.target.sprite == t.target.sprite;
      }) !== undefined
    );
  }
};
