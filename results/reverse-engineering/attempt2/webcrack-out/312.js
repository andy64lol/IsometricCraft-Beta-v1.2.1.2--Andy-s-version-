const n = require("./4.js");
const i = require("./1.js");
const r = require("./3.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "jgClones",
      name: "Clone Communication",
      color1: "#FFAB19",
      color2: "#EC9C13",
      blocks: [
        {
          blockType: i.LABEL,
          text: "Main Sprite Communication",
        },
        {
          opcode: "getCloneWithVariableSetTo",
          text: n({
            id: "jgClones.blocks.getCloneWithVariableSetTo",
            default: "get [DATA] of clone with [VAR] set to [VALUE]",
            description:
              "Block that returns the value of the item picked within a clone with a variable set to a certain value.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            DATA: {
              type: r.STRING,
              menu: "spriteData",
            },
            VAR: {
              type: r.STRING,
              menu: "spriteVariables",
            },
            VALUE: {
              type: r.STRING,
              defaultValue: "0",
            },
          },
        },
        {
          opcode: "getCloneVariableWithVariableSetTo",
          text: n({
            id: "jgClones.blocks.getCloneVariableWithVariableSetTo",
            default: "get [VAR1] of clone with [VAR2] set to [VALUE]",
            description:
              "Block that returns the value of the variable picked within a clone with a variable set to a certain value.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            VAR1: {
              type: r.STRING,
              menu: "spriteVariables",
            },
            VAR2: {
              type: r.STRING,
              menu: "spriteVariables",
            },
            VALUE: {
              type: r.STRING,
              defaultValue: "0",
            },
          },
        },
        {
          opcode: "setVariableOnCloneWithVariableSetTo",
          text: n({
            id: "jgClones.blocks.setVariableOnCloneWithVariableSetTo",
            default:
              "set [VAR1] to [VALUE1] on clone with [VAR2] set to [VALUE2]",
            description:
              "Block that sets a variable within a clone with a variable set to a certain value.",
          }),
          blockType: i.COMMAND,
          arguments: {
            VAR1: {
              type: r.STRING,
              menu: "spriteVariables",
            },
            VALUE1: {
              type: r.STRING,
              defaultValue: "0",
            },
            VAR2: {
              type: r.STRING,
              menu: "spriteVariables",
            },
            VALUE2: {
              type: r.STRING,
              defaultValue: "0",
            },
          },
        },
        "---",
        "---",
        {
          blockType: i.LABEL,
          text: "Clone Communication",
        },
        {
          opcode: "getMainSpriteData",
          text: n({
            id: "jgClones.blocks.getMainSpriteData",
            default: "get [DATA] of main sprite",
            description:
              "Block that returns the value of the item picked on the main sprite.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            DATA: {
              type: r.STRING,
              menu: "spriteData",
            },
          },
        },
        {
          opcode: "getVariableOnMainSprite",
          text: n({
            id: "jgClones.blocks.getVariableOnMainSprite",
            default: "get [VAR] of main sprite",
            description:
              "Block that returns the value of the variable picked on the main sprite.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            VAR: {
              type: r.STRING,
              menu: "spriteVariables",
            },
          },
        },
        {
          opcode: "setVariableOnMainSprite",
          text: n({
            id: "jgClones.blocks.setVariableOnMainSprite",
            default: "set [VAR] to [VALUE] on main sprite",
            description: "Block that sets a variable within the main sprite.",
          }),
          blockType: i.COMMAND,
          arguments: {
            VAR: {
              type: r.STRING,
              menu: "spriteVariables",
            },
            VALUE: {
              type: r.STRING,
              defaultValue: "0",
            },
          },
        },
        "---",
        "---",
        {
          blockType: i.LABEL,
          text: "Other",
        },
        {
          opcode: "getIsClone",
          text: n({
            id: "jgClones.blocks.getIsClone",
            default: "is clone?",
            description:
              "Block that returns whether the current sprite is a clone or not.",
          }),
          disableMonitor: true,
          blockType: i.BOOLEAN,
        },
        {
          opcode: "clonesInSprite",
          text: n({
            id: "jgClones.blocks.clonesInSprite",
            default: "clone count of [SPRITE]",
            description:
              "Block that returns the amount of clones of this sprite that currently exist.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            SPRITE: {
              type: r.STRING,
              menu: "sprites",
            },
          },
        },
      ],
      menus: {
        sprites: "getSpriteMenu",
        spriteVariables: "getSpriteVariablesMenu",
        spriteData: {
          acceptReporters: true,
          items: [
            "x position",
            "y position",
            "direction",
            "rotation style",
            "visible",
            "costume number",
            "costume name",
            "size",
            "x stretch",
            "y stretch",
            "volume",
            "draggable",
            "color effect",
            "fisheye effect",
            "whirl effect",
            "pixelate effect",
            "mosaic effect",
            "brightness effect",
            "ghost effect",
            "saturation effect",
            "red effect",
            "green effect",
            "blue effect",
            "opaque effect",
          ].map((A) => ({
            text: A,
            value: A,
          })),
        },
      },
    };
  }
  getClones(A) {
    if (!A.clones) {
      return [];
    }
    return A.clones.filter((A) => A.isOriginal === false);
  }
  getTargetBySpriteName(A) {
    return this.runtime.targets
      .filter((A) => A.isOriginal)
      .filter((e) => e.sprite.name == A)[0];
  }
  getTargetClonesByVariableSetToValue(A, e, t) {
    return this.getClones(A.sprite).filter((A) => {
      const n = Object.getOwnPropertyNames(A.variables)
        .map((e) => A.variables[e])
        .filter((A) => A.name == e)[0];
      return !!n && String(n.value) == String(t);
    });
  }
  getTargetCloneByVariableSetToValue(A, e, t) {
    const n = this.getTargetClonesByVariableSetToValue(A, e, t);
    if (n) {
      return n[0];
    }
  }
  menuOptionToTargetProperty(A) {
    switch (A) {
      case "x position":
        return "x";
      case "y position":
        return "y";
      case "x stretch":
        return "xStretch";
      case "y stretch":
        return "yStretch";
      case "rotation style":
        return "rotationStyle";
      case "costume number":
        return "currentCostume";
      case "costume name":
        return "costumeName";
      default:
        return A;
    }
  }
  getMainSprite(A) {
    if (!A.sprite) {
      return;
    }
    return A.sprite.clones.filter((A) => A.isOriginal)[0];
  }
  getSpriteMenu() {
    const A = this.runtime.targets;
    const e = [
      {
        text: "",
        value: "",
      },
    ];
    if (!A) {
      return e;
    }
    const t = A.filter((A) => A.isOriginal && !A.isStage).map((A) => ({
      text: A.sprite.name,
      value: A.sprite.name,
    }));
    if (t.length > 0) {
      return t;
    } else {
      return e;
    }
  }
  getSpriteVariablesMenu() {
    const A = vm.editingTarget;
    const e = [
      {
        text: "",
        value: "",
      },
    ];
    if (!A) {
      return e;
    }
    if (!A.variables) {
      return e;
    }
    const t = Object.getOwnPropertyNames(A.variables).map((e) => {
      const t = A.variables[e];
      return {
        text: t.name,
        value: t.name,
      };
    });
    if (t.length > 0) {
      return t;
    } else {
      return e;
    }
  }
  getIsClone(A, e) {
    return !e.target.isOriginal;
  }
  clonesInSprite(A) {
    const e = this.getTargetBySpriteName(A.SPRITE);
    if (!e) {
      return 0;
    }
    return this.getClones(e.sprite).length;
  }
  getCloneWithVariableSetTo(A, e) {
    const t = e.target;
    const n = this.getTargetCloneByVariableSetToValue(
      t,
      A.VAR,
      String(A.VALUE),
    );
    if (!n) {
      return "";
    }
    const i = this.menuOptionToTargetProperty(A.DATA);
    switch (i) {
      case "currentCostume":
        return n.currentCostume + 1;
      case "costumeName":
        return n.sprite.costumes_[n.currentCostume].name;
      case "xStretch":
        return n.stretch[0];
      case "yStretch":
        return n.stretch[1];
      case "color effect":
        return n.effects.color;
      case "fisheye effect":
        return n.effects.fisheye;
      case "whirl effect":
        return n.effects.whirl;
      case "pixelate effect":
        return n.effects.pixelate;
      case "mosaic effect":
        return n.effects.mosaic;
      case "brightness effect":
        return n.effects.brightness;
      case "ghost effect":
        return n.effects.ghost;
      case "red effect":
        return n.effects.red;
      case "green effect":
        return n.effects.green;
      case "blue effect":
        return n.effects.blue;
      case "opaque effect":
        return n.effects.opaque;
      case "saturation effect":
        return n.effects.saturation;
      default:
        return n[i];
    }
  }
  getCloneVariableWithVariableSetTo(A, e) {
    const t = e.target;
    const n = this.getTargetCloneByVariableSetToValue(
      t,
      A.VAR2,
      String(A.VALUE),
    );
    if (!n) {
      return "";
    }
    const i = {};
    Object.getOwnPropertyNames(n.variables).forEach((A) => {
      i[n.variables[A].name] = n.variables[A].value;
    });
    return i[A.VAR1];
  }
  setVariableOnCloneWithVariableSetTo(A, e) {
    const t = e.target;
    this.getTargetClonesByVariableSetToValue(
      t,
      A.VAR2,
      String(A.VALUE2),
    ).forEach((e) => {
      Object.getOwnPropertyNames(e.variables).forEach((t) => {
        const n = e.variables[t];
        if (n.name !== A.VAR1) {
          return;
        }
        const i = isNaN(Number(A.VALUE1)) ? String(A.VALUE1) : Number(A.VALUE1);
        n.value = i;
      });
    });
  }
  getMainSpriteData(A, e) {
    const t = e.target;
    const n = this.getMainSprite(t);
    if (!n) {
      return "";
    }
    const i = this.menuOptionToTargetProperty(A.DATA);
    switch (i) {
      case "currentCostume":
        return n.currentCostume + 1;
      case "costumeName":
        return n.sprite.costumes_[n.currentCostume].name;
      case "xStretch":
        return n.stretch[0];
      case "yStretch":
        return n.stretch[1];
      case "color effect":
        return n.effects.color;
      case "fisheye effect":
        return n.effects.fisheye;
      case "whirl effect":
        return n.effects.whirl;
      case "pixelate effect":
        return n.effects.pixelate;
      case "mosaic effect":
        return n.effects.mosaic;
      case "brightness effect":
        return n.effects.brightness;
      case "ghost effect":
        return n.effects.ghost;
      case "red effect":
        return n.effects.red;
      case "green effect":
        return n.effects.green;
      case "blue effect":
        return n.effects.blue;
      case "opaque effect":
        return n.effects.opaque;
      case "saturation effect":
        return n.effects.saturation;
      default:
        return n[i];
    }
  }
  getVariableOnMainSprite(A, e) {
    const t = e.target;
    const n = this.getMainSprite(t);
    if (!n) {
      return "";
    }
    const i = {};
    Object.getOwnPropertyNames(n.variables).forEach((A) => {
      i[n.variables[A].name] = n.variables[A].value;
    });
    return i[A.VAR];
  }
  setVariableOnMainSprite(A, e) {
    const t = e.target;
    const n = this.getMainSprite(t);
    Object.getOwnPropertyNames(n.variables).forEach((e) => {
      const t = n.variables[e];
      if (t.name !== A.VAR) {
        return;
      }
      const i = isNaN(Number(A.VALUE)) ? String(A.VALUE) : Number(A.VALUE);
      t.value = i;
    });
  }
};
