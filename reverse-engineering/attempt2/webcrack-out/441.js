const n = require("./32.js");
const i = require("./25.js");
const r = require("./22.js");
const o = require("./55.js");
const s = require("./9.js");
const a = require("./41.js").Map;
const B = require("./5.js");
const c = require("./12.js");
const g = require("./118.js");
const E = require("./70.js");
module.exports = class extends n {
  constructor(A, e) {
    super();
    e ||= new i(A);
    this.runtime = A;
    this.id = s();
    this.blocks = e;
    this.variables = {};
    this.comments = {};
    this._customState = {};
    this._edgeActivatedHatValues = {};
    this.extensionStorage = E();
  }
  onGreenFlag() {}
  getName() {
    return this.id;
  }
  updateEdgeActivatedValue(A, e) {
    const t = this._edgeActivatedHatValues[A];
    this._edgeActivatedHatValues[A] = e;
    return t;
  }
  hasEdgeActivatedValue(A) {
    return this._edgeActivatedHatValues.hasOwnProperty(A);
  }
  clearEdgeActivatedValues() {
    this._edgeActivatedHatValues = {};
  }
  lookupOrCreateVariable(A, e) {
    let t = this.lookupVariableById(A);
    if (t) {
      return t;
    }
    t = this.lookupVariableByNameAndType(e, r.SCALAR_TYPE);
    if (t) {
      return t;
    }
    const n = new r(A, e, r.SCALAR_TYPE, false);
    this.variables[A] = n;
    return n;
  }
  lookupBroadcastMsg(A, e) {
    let t;
    if (A) {
      t = this.lookupVariableById(A);
    } else if (e) {
      t = this.lookupBroadcastByInputValue(e);
    } else {
      B.error(
        "Cannot find broadcast message if neither id nor name are provided.",
      );
    }
    if (t) {
      if (e && t.name.toLowerCase() !== e.toLowerCase()) {
        B.error(
          `Found broadcast message with id: ${A}, butits name, ${t.name} did not match expected name ${e}.`,
        );
      }
      if (t.type !== r.BROADCAST_MESSAGE_TYPE) {
        B.error(
          `Found variable with id: ${A}, but its type ${t.type}did not match expected type ${r.BROADCAST_MESSAGE_TYPE}`,
        );
      }
      return t;
    }
  }
  lookupBroadcastByInputValue(A) {
    return Object.values(this.variables).find(
      (e) =>
        e.type === r.BROADCAST_MESSAGE_TYPE &&
        e.name.toLowerCase() === A.toLowerCase(),
    );
  }
  lookupVariableById(A) {
    if (this.variables.hasOwnProperty(A)) {
      return this.variables[A];
    }
    if (this.runtime && !this.isStage) {
      const e = this.runtime.getTargetForStage();
      if (e && e.variables.hasOwnProperty(A)) {
        return e.variables[A];
      }
    }
  }
  lookupVariableByNameAndType(A, e, t) {
    if (typeof A != "string") {
      return;
    }
    if (typeof e != "string") {
      e = r.SCALAR_TYPE;
    }
    t = t || false;
    const n = Object.values(this.variables).find(
      (t) => t.name === A && t.type === e,
    );
    if (n) {
      return n;
    }
    if (!t && this.runtime && !this.isStage) {
      const t = this.runtime.getTargetForStage();
      if (t) {
        const n = Object.values(t.variables).find(
          (t) => t.name === A && t.type === e,
        );
        if (n) {
          return n;
        }
      }
    }
    return null;
  }
  lookupOrCreateList(A, e) {
    let t = this.lookupVariableById(A);
    if (t) {
      return t;
    }
    t = this.lookupVariableByNameAndType(e, r.LIST_TYPE);
    if (t) {
      return t;
    }
    const n = new r(A, e, r.LIST_TYPE, false);
    this.variables[A] = n;
    return n;
  }
  createVariable(A, e, t, n) {
    if (!this.variables.hasOwnProperty(A)) {
      const i = this.runtime.newVariableInstance(t, A, e, false);
      if (n && this.isStage && this.runtime.canAddCloudVariable()) {
        i.isCloud = true;
        this.runtime.addCloudVariable();
        this.runtime.ioDevices.cloud.requestCreateVariable(i);
      }
      this.variables[A] = i;
    }
  }
  createComment(A, e, t, n, i, r, s, a) {
    if (!this.comments.hasOwnProperty(A)) {
      const c = new o(A, t, n, i, r, s, a);
      if (e) {
        c.blockId = e;
        const t = this.blocks.getBlock(e);
        if (t) {
          t.comment = A;
        } else {
          B.warn(
            `Could not find block with id ${e} associated with commentId: ${A}`,
          );
        }
      }
      this.comments[A] = c;
    }
  }
  renameVariable(A, e) {
    if (this.variables.hasOwnProperty(A)) {
      const t = this.variables[A];
      if (t.id === A) {
        const n = t.name;
        t.name = e;
        if (this.runtime) {
          if (t.isCloud && this.isStage) {
            this.runtime.ioDevices.cloud.requestRenameVariable(n, e);
          }
          if (t.type === r.SCALAR_TYPE) {
            let A = false;
            this.runtime.targets.forEach((t) => {
              A =
                t.blocks.updateSensingOfReference(
                  n,
                  e,
                  this.isStage ? "_stage_" : this.getName(),
                ) || A;
            });
            if (A) {
              this.runtime.requestBlocksUpdate();
            }
          }
          const i = this.runtime.monitorBlocks;
          i.changeBlock(
            {
              id: A,
              element: "field",
              name: t.type === r.LIST_TYPE ? "LIST" : "VARIABLE",
              value: A,
            },
            this.runtime,
          );
          const o = i.getBlock(t.id);
          if (o) {
            this.runtime.requestUpdateMonitor(
              a({
                id: A,
                params: i._getBlockParams(o),
              }),
            );
          }
        }
      }
    }
  }
  deleteVariable(A) {
    if (this.variables.hasOwnProperty(A)) {
      const e = this.variables[A].name;
      const t = this.variables[A].isCloud;
      delete this.variables[A];
      if (this.runtime) {
        if (t && this.isStage) {
          this.runtime.ioDevices.cloud.requestDeleteVariable(e);
          this.runtime.removeCloudVariable();
        }
        this.runtime.monitorBlocks.deleteBlock(A);
        this.runtime.requestRemoveMonitor(A);
      }
    }
  }
  deleteMonitors() {
    let A;
    this.runtime.requestRemoveMonitorByTargetId(this.id);
    A = this.isStage
      ? Object.keys(this.variables)
      : Object.keys(this.runtime.monitorBlocks._blocks).filter(
          (A) => this.runtime.monitorBlocks._blocks[A].targetId === this.id,
        );
    for (const e of A) {
      this.runtime.monitorBlocks.deleteBlock(e);
    }
  }
  duplicateVariable(A, e) {
    if (this.variables.hasOwnProperty(A)) {
      const t = this.variables[A];
      const n = this.runtime.newVariableInstance(
        t.type,
        e ? A : null,
        t.name,
        t.isCloud,
      );
      if (n.type === r.LIST_TYPE) {
        n.value = t.value.slice(0);
      } else {
        n.value = t.value;
      }
      return n;
    }
    return null;
  }
  duplicateVariables(A) {
    let e;
    if (A) {
      e = A.getAllVariableAndListReferences();
    }
    return Object.keys(this.variables).reduce((t, n) => {
      const i = this.duplicateVariable(n, !A);
      t[i.id] = i;
      if (A && e) {
        const A = e[n];
        if (A) {
          this.mergeVariables(n, i.id, A);
        }
      }
      return t;
    }, {});
  }
  postSpriteInfo() {}
  getCustomState(A) {
    return this._customState[A];
  }
  setCustomState(A, e) {
    this._customState[A] = e;
  }
  dispose() {
    this._customState = {};
    if (this.runtime) {
      this.runtime.removeExecutable(this);
    }
  }
  getAllVariableNamesInScopeByType(A, e) {
    if (typeof A != "string") {
      A = r.SCALAR_TYPE;
    }
    e = e || false;
    const t = Object.values(this.variables)
      .filter((e) => e.type === A)
      .map((A) => A.name);
    if (e || this.isStage || !this.runtime) {
      return t;
    }
    const n = this.runtime
      .getTargetForStage()
      .getAllVariableNamesInScopeByType(A);
    return t.concat(n);
  }
  mergeVariables(A, e, t, n) {
    const i = t || this.blocks.getAllVariableAndListReferences()[A];
    g.updateVariableIdentifiers(i, e, n);
  }
  shareLocalVariableToStage(A, e) {
    if (!this.runtime) {
      return;
    }
    const t = this.variables[A];
    if (!t) {
      B.warn("Cannot share a local variable to the stage if it's not local.");
      return;
    }
    const n = this.runtime.getTargetForStage();
    const i = `StageVarFromLocal_${A}`;
    let r = n.lookupVariableById(i);
    if (!r) {
      const A = t.name;
      const e = t.type;
      const n = `Stage: ${A}`;
      r = this.runtime.createNewGlobalVariable(n, i, e);
    }
    this.mergeVariables(A, r.id, e, r.name);
  }
  shareLocalVariableToSprite(A, e, t) {
    if (!this.runtime) {
      return;
    }
    if (this.isStage) {
      return;
    }
    const n = this.variables[A];
    if (!n) {
      B.warn(
        "Tried to call 'shareLocalVariableToSprite' with a non-local variable.",
      );
      return;
    }
    const i = n.name;
    const r = n.type;
    const o = e.lookupVariableByNameAndType(i, r);
    let s;
    if (o) {
      s = o.id;
    } else {
      const A = this.runtime.newVariableInstance(r, null, i);
      s = A.id;
      e.variables[s] = A;
    }
    this.mergeVariables(A, s, t);
  }
  resolveVariableSharingConflictsWithTarget(A, e) {
    if (this.isStage) {
      return;
    }
    const t = this.blocks.getAllVariableAndListReferences(A);
    for (const A in t) {
      if (!this.variables[A]) {
        continue;
      }
      const n = t[A];
      if (e.isStage) {
        this.shareLocalVariableToStage(A, n);
      } else {
        this.shareLocalVariableToSprite(A, e, n);
      }
    }
  }
  fixUpVariableReferences() {
    if (!this.runtime) {
      return;
    }
    if (this.isStage) {
      return;
    }
    const A = this.runtime.getTargetForStage();
    if (!A || !A.variables) {
      return;
    }
    const e = (e, t, n) => {
      if (A.lookupVariableByNameAndType(t, n)) {
        const A = c.unusedName(
          `${this.getName()}: ${t}`,
          this.getAllVariableNamesInScopeByType(n),
        );
        this.renameVariable(e, A);
        return A;
      }
      return null;
    };
    const t = this.blocks.getAllVariableAndListReferences();
    const n = [];
    if (Object.keys(this.variables).length > 0) {
      for (const A in this.variables) {
        if (this.variables.hasOwnProperty(A)) {
          if (!t[A]) {
            n.push(A);
          }
        }
      }
    }
    const i = Object.create(null);
    const r = Object.create(null);
    const o = {};
    const s = (A) => {
      const e = o[A];
      return e || ((o[A] = this.runtime.getAllVarNamesOfType(A)), o[A]);
    };
    for (const n in t) {
      const o = t[n][0];
      const a = o.referencingField.value;
      const B = o.type;
      if (this.lookupVariableById(n)) {
        if (this.variables.hasOwnProperty(n)) {
          const A = e(n, a, B);
          if (A) {
            t[n].map((e) => {
              e.referencingField.value = A;
              return e;
            });
          }
        }
      } else {
        const e = A.lookupVariableByNameAndType(a, B);
        if (e) {
          i[n] ||= e.id;
        } else {
          const e = s(B);
          const t = c.unusedName(a, e);
          A.createVariable(n, t, B);
          r[n] ||= t;
        }
      }
    }
    for (const A in n) {
      const t = n[A];
      e(t, this.variables[t].name, this.variables[t].type);
    }
    for (const A in i) {
      const e = i[A];
      const n = t[A];
      this.mergeVariables(A, e, n);
    }
    for (const A in r) {
      const e = r[A];
      t[A].map((A) => {
        A.referencingField.value = e;
        return A;
      });
    }
  }
};
