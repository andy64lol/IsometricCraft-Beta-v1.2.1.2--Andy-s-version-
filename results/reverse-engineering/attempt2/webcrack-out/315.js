const n = require("./1.js");
require("./3.js");
require("./2.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "jgEasySave",
      name: "Easy Save",
      color1: "#48a3d4",
      color2: "#3d89b3",
      blocks: [
        {
          blockType: n.LABEL,
          text: "Saving",
        },
        {
          opcode: "addVarToSave",
          text: "add value of variable [VAR] to save",
          blockType: n.COMMAND,
          arguments: {
            VAR: {
              menu: "variable",
            },
          },
        },
        {
          opcode: "addListToSave",
          text: "add value of list [LIST] to save",
          blockType: n.COMMAND,
          arguments: {
            LIST: {
              menu: "list",
            },
          },
        },
        {
          blockType: n.LABEL,
          text: "Loading",
        },
      ],
      menus: {
        variable: {
          acceptReporters: false,
          items: "getVariables",
        },
        list: {
          acceptReporters: false,
          items: "getLists",
        },
      },
    };
  }
  getVariables() {
    const A =
      typeof Blockly == "undefined"
        ? []
        : Blockly.getMainWorkspace()
            .getVariableMap()
            .getVariablesOfType("")
            .map((A) => ({
              text: A.name,
              value: A.getId(),
            }));
    if (A.length > 0) {
      return A;
    } else {
      return [
        {
          text: "",
          value: "",
        },
      ];
    }
  }
  getLists() {
    const A = Object.values(this.runtime.getTargetForStage().variables).filter(
      (A) => A.type == "list",
    );
    const e = Object.values(this.runtime.vm.editingTarget.variables).filter(
      (A) => A.type == "list",
    );
    const t = [...new Set([...A, ...e])];
    if (t.length === 0) {
      return [
        {
          text: "",
          value: "",
        },
      ];
    } else {
      return t.map((A) => ({
        text: A.name,
        value: A.id,
      }));
    }
  }
  addVarToSave(A, e) {
    const t = e.target.lookupVariableById(A.VAR);
    console.log(t);
  }
  addListToSave(A, e) {
    console.log(A.LIST);
    const t = e.target.lookupVariableById(A.LIST);
    console.log(t);
  }
};
