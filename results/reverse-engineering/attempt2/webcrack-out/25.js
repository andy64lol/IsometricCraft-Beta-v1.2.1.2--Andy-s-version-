function n(A, e, t) {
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
const i = require("./244.js");
const r = require("./109.js");
const o = require("./27.js");
const s = require("./65.js");
const a = require("./7.js");
const B = require("./41.js").Map;
const c = require("./110.js");
const g = require("./111.js");
const E = require("./5.js");
const Q = require("./22.js");
const u = require("./42.js");
const l = require("./12.js");
class h {
  constructor(A, e) {
    n(this, "XMLToBlock", i);
    n(this, "XMLToMutation", r);
    this.runtime = A;
    this._blocks = {};
    this._scripts = [];
    Object.defineProperty(this, "_cache", {
      writable: true,
      enumerable: false,
    });
    this._cache = {
      inputs: {},
      procedureParamNames: {},
      procedureDefinitions: {},
      _executeCached: {},
      _monitored: null,
      scripts: {},
      compiledScripts: {},
      compiledProcedures: {},
      proceduresPopulated: false,
    };
    this.forceNoGlow = e || false;
  }
  getCachedCompileResult(A) {
    if (this._cache.compiledScripts.hasOwnProperty(A)) {
      return this._cache.compiledScripts[A];
    } else {
      return null;
    }
  }
  cacheCompileResult(A, e) {
    this._cache.compiledScripts[A] = {
      success: true,
      value: e,
    };
  }
  cacheCompileError(A, e) {
    this._cache.compiledScripts[A] = {
      success: false,
      value: e,
    };
  }
  static get BRANCH_INPUT_PREFIX() {
    return "SUBSTACK";
  }
  getBlock(A) {
    return this._blocks[A];
  }
  getScripts() {
    return this._scripts;
  }
  getNextBlock(A) {
    const e = this._blocks[A];
    if (e === undefined) {
      return null;
    } else {
      return e.next;
    }
  }
  getBranch(A, e) {
    const t = this._blocks[A];
    if (t === undefined) {
      return null;
    }
    e ||= 1;
    let n = h.BRANCH_INPUT_PREFIX;
    if (e > 1) {
      n += e;
    }
    const i = t.inputs[n];
    if (i === undefined) {
      return null;
    } else {
      return i.block;
    }
  }
  getOpcode(A) {
    if (A === undefined) {
      return null;
    } else {
      return A.opcode;
    }
  }
  getFields(A) {
    if (A === undefined) {
      return null;
    } else {
      return A.fields;
    }
  }
  getInputs(A) {
    if (A === undefined) {
      return null;
    }
    let e = this._cache.inputs[A.id];
    if (e !== undefined) {
      return e;
    }
    e = {};
    for (const t in A.inputs) {
      if (
        t.substring(0, h.BRANCH_INPUT_PREFIX.length) !== h.BRANCH_INPUT_PREFIX
      ) {
        e[t] = A.inputs[t];
      }
    }
    this._cache.inputs[A.id] = e;
    return e;
  }
  getMutation(A) {
    if (A === undefined) {
      return null;
    } else {
      return A.mutation;
    }
  }
  getTopLevelScript(A) {
    let e = this._blocks[A];
    if (e === undefined) {
      return null;
    }
    while (e.parent !== null) {
      e = this._blocks[e.parent];
    }
    return e.id;
  }
  getProcedureDefinition(A) {
    const e = this._cache.procedureDefinitions[A];
    if (e !== undefined) {
      return e;
    }
    for (const e in this._blocks) {
      if (!this._blocks.hasOwnProperty(e)) {
        continue;
      }
      const t = this._blocks[e];
      if (
        t.opcode === "procedures_definition" ||
        t.opcode === "procedures_definition_return"
      ) {
        const n = this._getCustomBlockInternal(t);
        if (n && n.mutation.proccode === A) {
          this._cache.procedureDefinitions[A] = e;
          return e;
        }
      }
    }
    this._cache.procedureDefinitions[A] = null;
    return null;
  }
  getProcedureParamNamesAndIds(A) {
    return this.getProcedureParamNamesIdsAndDefaults(A).slice(0, 2);
  }
  getProcedureParamNamesIdsAndDefaults(A) {
    const e = this._cache.procedureParamNames[A];
    if (e !== undefined) {
      return e;
    }
    for (const e in this._blocks) {
      if (!this._blocks.hasOwnProperty(e)) {
        continue;
      }
      const t = this._blocks[e];
      if (t.opcode === "procedures_prototype" && t.mutation.proccode === A) {
        const e = JSON.parse(t.mutation.argumentnames);
        const n = JSON.parse(t.mutation.argumentids);
        const i = JSON.parse(t.mutation.argumentdefaults);
        this._cache.procedureParamNames[A] = [e, n, i];
        return this._cache.procedureParamNames[A];
      }
    }
    const t = this.runtime.getAddonBlock(A);
    if (t) {
      this._cache.procedureParamNames[A] = t.namesIdsDefaults;
      return t.namesIdsDefaults;
    } else {
      this._cache.procedureParamNames[A] = null;
      return null;
    }
  }
  populateProcedureCache() {
    if (!this._cache.proceduresPopulated) {
      for (const A in this._blocks) {
        if (!this._blocks.hasOwnProperty(A)) {
          continue;
        }
        const e = this._blocks[A];
        if (e.opcode !== "procedures_prototype") {
          if (
            e.opcode === "procedures_definition" ||
            e.opcode === "procedures_definition_return"
          ) {
            const t = this._getCustomBlockInternal(e);
            if (t) {
              const e = t.mutation.proccode;
              this._cache.procedureDefinitions[e] ||= A;
              continue;
            }
          }
        } else {
          const A = e.mutation.proccode;
          if (!this._cache.procedureParamNames[A]) {
            const t = JSON.parse(e.mutation.argumentnames);
            const n = JSON.parse(e.mutation.argumentids);
            const i = JSON.parse(e.mutation.argumentdefaults);
            this._cache.procedureParamNames[A] = [t, n, i];
          }
        }
      }
      this._cache.proceduresPopulated = true;
    }
  }
  duplicate() {
    const A = new h(this.runtime, this.forceNoGlow);
    A._blocks = a.simple(this._blocks);
    A._scripts = a.simple(this._scripts);
    return A;
  }
  blocklyListen(A) {
    if (typeof A != "object") {
      return;
    }
    if (
      typeof A.blockId != "string" &&
      typeof A.varId != "string" &&
      typeof A.commentId != "string"
    ) {
      return;
    }
    const e = this.runtime.getTargetForStage();
    const t = this.runtime.getEditingTarget();
    if (A.element !== "stackclick") {
      switch (A.type) {
        case "create": {
          const e = i(A);
          for (let A = 0; A < e.length; A++) {
            this.createBlock(e[A]);
          }
          break;
        }
        case "change":
          this.changeBlock({
            id: A.blockId,
            element: A.element,
            name: A.name,
            value: A.newValue,
          });
          break;
        case "move":
          this.moveBlock({
            id: A.blockId,
            oldParent: A.oldParentId,
            oldInput: A.oldInputName,
            newParent: A.newParentId,
            newInput: A.newInputName,
            newCoordinate: A.newCoordinate,
            fromExpandable: A.isFromExpandable,
          });
          break;
        case "dragOutside":
          this.runtime.emitBlockDragUpdate(A.isOutside);
          break;
        case "endDrag":
          this.runtime.emitBlockDragUpdate(false);
          if (A.isOutside) {
            const e = i(A);
            this.runtime.emitBlockEndDrag(e, A.blockId);
          }
          break;
        case "delete":
          if (!this._blocks.hasOwnProperty(A.blockId)) {
            return;
          }
          const n = this._blocks[A.blockId];
          if (
            !A.isFromExpandable &&
            n.shadow &&
            !n.opcode.startsWith("argument_reporter_")
          ) {
            return;
          }
          if (n.topLevel) {
            this.runtime.quietGlow(A.blockId);
            if (this.runtime.compilerOptions.enabled) {
              setTimeout(() => {
                if (!this._blocks[A.blockId]) {
                  const e = this.runtime.threads.find(
                    (e) => e.getId() === `${t.id}&${A.blockId}`,
                  );
                  if (e) {
                    this.runtime._stopThread(e);
                  }
                }
              }, 100);
            }
          }
          this.deleteBlock(A.blockId, false);
          break;
        case "var_create":
          this.resetCache();
          if (A.isLocal && t && !t.isStage && !A.isCloud) {
            if (!t.lookupVariableById(A.varId)) {
              t.createVariable(A.varId, A.varName, A.varType);
              this.runtime.emit(
                "variableCreate",
                A.varType,
                A.varId,
                A.varName,
                A.isCloud,
              );
              this.emitProjectChanged();
            }
          } else {
            if (e.lookupVariableById(A.varId)) {
              return;
            }
            const t = this.runtime.targets.filter((A) => A.isOriginal);
            for (const e of t) {
              if (e.lookupVariableByNameAndType(A.varName, A.varType, true)) {
                return;
              }
            }
            e.createVariable(A.varId, A.varName, A.varType, A.isCloud);
            this.runtime.emit(
              "variableCreate",
              A.varType,
              A.varId,
              A.varName,
              A.isCloud,
            );
            this.emitProjectChanged();
          }
          break;
        case "var_rename":
          if (t && t.variables.hasOwnProperty(A.varId)) {
            t.renameVariable(A.varId, A.newName);
            t.blocks.updateBlocksAfterVarRename(A.varId, A.newName);
          } else {
            e.renameVariable(A.varId, A.newName);
            const t = this.runtime.targets;
            for (let e = 0; e < t.length; e++) {
              t[e].blocks.updateBlocksAfterVarRename(A.varId, A.newName);
            }
          }
          this.runtime.emit(
            "variableChange",
            A.varType,
            A.varId,
            A.newName,
            A.oldName,
          );
          this.emitProjectChanged();
          break;
        case "var_delete": {
          this.resetCache();
          const n = t && t.variables.hasOwnProperty(A.varId) ? t : e;
          this.runtime.emit("variableDelete", A.varType, A.varId);
          n.deleteVariable(A.varId);
          this.emitProjectChanged();
          break;
        }
        case "comment_create":
          this.resetCache();
          if (this.runtime.getEditingTarget()) {
            const e = this.runtime.getEditingTarget();
            e.createComment(
              A.commentId,
              A.blockId,
              A.text,
              A.xy.x,
              A.xy.y,
              A.width,
              A.height,
              A.minimized,
            );
            if (
              e.comments[A.commentId].x === null &&
              e.comments[A.commentId].y === null
            ) {
              e.comments[A.commentId].x = A.xy.x;
              e.comments[A.commentId].y = A.xy.y;
            }
          }
          this.emitProjectChanged();
          break;
        case "comment_change":
          this.resetCache();
          if (this.runtime.getEditingTarget()) {
            const e = this.runtime.getEditingTarget();
            if (!e.comments.hasOwnProperty(A.commentId)) {
              E.warn(
                `Cannot change comment with id ${A.commentId} because it does not exist.`,
              );
              return;
            }
            const t = e.comments[A.commentId];
            const n = A.newContents_;
            if (n.hasOwnProperty("minimized")) {
              t.minimized = n.minimized;
            }
            if (n.hasOwnProperty("width") && n.hasOwnProperty("height")) {
              t.width = n.width;
              t.height = n.height;
            }
            if (n.hasOwnProperty("text")) {
              t.text = n.text;
            }
            this.emitProjectChanged();
          }
          break;
        case "comment_move":
          if (this.runtime.getEditingTarget()) {
            const e = this.runtime.getEditingTarget();
            if (e && !e.comments.hasOwnProperty(A.commentId)) {
              E.warn(
                `Cannot change comment with id ${A.commentId} because it does not exist.`,
              );
              return;
            }
            const t = e.comments[A.commentId];
            const n = A.newCoordinate_;
            t.x = n.x;
            t.y = n.y;
            this.emitProjectChanged();
          }
          break;
        case "comment_delete":
          this.resetCache();
          if (this.runtime.getEditingTarget()) {
            const e = this.runtime.getEditingTarget();
            if (!e.comments.hasOwnProperty(A.commentId)) {
              return;
            }
            delete e.comments[A.commentId];
            if (A.blockId) {
              const t = e.blocks.getBlock(A.blockId);
              if (!t) {
                E.warn(
                  `Could not find block referenced by comment with id: ${A.commentId}`,
                );
                return;
              }
              delete t.comment;
            }
            this.emitProjectChanged();
          }
      }
    } else {
      this.runtime.toggleScript(A.blockId, {
        stackClick: true,
      });
    }
  }
  resetCache() {
    this._cache.inputs = {};
    this._cache.procedureParamNames = {};
    this._cache.procedureDefinitions = {};
    this._cache._executeCached = {};
    this._cache._monitored = null;
    this._cache.scripts = {};
    this._cache.compiledScripts = {};
    this._cache.compiledProcedures = {};
    this._cache.proceduresPopulated = false;
  }
  emitProjectChanged() {
    if (!this.forceNoGlow) {
      this.runtime.emitProjectChanged();
    }
  }
  createBlock(A) {
    if (!this._blocks.hasOwnProperty(A.id)) {
      this._blocks[A.id] = A;
      if (A.topLevel) {
        this._addScript(A.id);
      }
      this.resetCache();
      this.emitProjectChanged();
    }
  }
  changeBlock(A) {
    if (["field", "mutation", "checkbox"].indexOf(A.element) === -1) {
      return;
    }
    let e = this._blocks[A.id];
    if (e !== undefined) {
      switch (A.element) {
        case "field":
          if (!e.fields[A.name]) {
            return;
          }
          if (typeof e.fields[A.name].variableType == "string") {
            const t = this.runtime
              .getEditingTarget()
              .lookupVariableById(A.value);
            if (t) {
              e.fields[A.name].value = t.name;
              e.fields[A.name].id = A.value;
            }
          } else {
            e.fields[A.name].value = A.value;
            if (e.opcode === "sensing_of_object_menu") {
              if (e.fields.OBJECT.value === "_stage_") {
                this._blocks[e.parent].fields.PROPERTY.value = "backdrop #";
              } else {
                this._blocks[e.parent].fields.PROPERTY.value = "x position";
              }
              this.runtime.requestBlocksUpdate();
            }
            const t = e.shadow && e.parent ? this._blocks[e.parent] : e;
            if (t.isMonitored) {
              this.runtime.requestUpdateMonitor(
                B({
                  id: t.id,
                  params: this._getBlockParams(t),
                }),
              );
            }
          }
          break;
        case "mutation":
          e.mutation = r(A.value);
          break;
        case "checkbox": {
          if (
            e.fields &&
            Object.keys(e.fields).length > 0 &&
            e.opcode !== "data_variable" &&
            e.opcode !== "data_listcontents"
          ) {
            const A = u(e.id, e.fields);
            let t = this.runtime.monitorBlocks.getBlock(A);
            if (!t) {
              t = JSON.parse(JSON.stringify(e));
              t.id = A;
              this.runtime.monitorBlocks.createBlock(t);
            }
            e = t;
          }
          const r = e.isMonitored;
          e.isMonitored = A.value;
          let a = false;
          const B = this.runtime.getTargetForStage();
          if (B) {
            a =
              e.opcode === "data_variable"
                ? !B.variables[e.fields.VARIABLE.id]
                : e.opcode === "data_listcontents"
                  ? !B.variables[e.fields.LIST.id]
                  : Object.values(e.fields).some(
                      (A) =>
                        A.variableType !== undefined &&
                        "id" in A &&
                        !B.variables[A.id],
                    );
          }
          var n = ((A, t, n) => {
            if (A == null) {
              return false;
            }
            const i = A.blocks.find(
              (A) => A.info.opcode === l.splitFirst(e.opcode, "_")[1],
            );
            return (
              (t =
                i == null || (n = i.info) === null || n === undefined
                  ? undefined
                  : n.isSpriteSpecific) !== null &&
              t !== undefined &&
              t
            );
          })(
            vm.runtime._blockInfo.find(
              (A) => A.id === l.splitFirst(e.opcode, "_")[0],
            ),
          );
          const c =
            a ||
            (this.runtime.monitorBlockInfo.hasOwnProperty(e.opcode) &&
              this.runtime.monitorBlockInfo[e.opcode]?.isSpriteSpecific) ||
            n;
          e.targetId = c
            ? e.targetId || this.runtime.getEditingTarget().id
            : null;
          if (r && !e.isMonitored) {
            this.runtime.requestHideMonitor(e.id);
          } else if (!r && e.isMonitored) {
            if (!this.runtime.requestShowMonitor(e.id)) {
              this.runtime.requestAddMonitor(
                s({
                  id: e.id,
                  targetId: e.targetId,
                  spriteName: e.targetId
                    ? this.runtime.getTargetById(e.targetId).getName()
                    : null,
                  opcode: e.opcode,
                  params: this._getBlockParams(e),
                  value: "",
                  mode: e.opcode === "data_listcontents" ? "list" : "default",
                  variableType: Object.values(e.fields)[0]?.variableType,
                  variableId: Object.values(e.fields)[0]?.id,
                }),
              );
            }
          }
          break;
        }
      }
      this.emitProjectChanged();
      this.resetCache();
    }
  }
  moveBlock(A) {
    if (!this._blocks.hasOwnProperty(A.id)) {
      return;
    }
    const e = this._blocks[A.id];
    let t = false;
    const n = A.fromExpandable || e.opcode.startsWith("argument_reporter_");
    if (A.newCoordinate) {
      t = e.x !== A.newCoordinate.x || e.y !== A.newCoordinate.y;
      e.x = A.newCoordinate.x;
      e.y = A.newCoordinate.y;
    }
    if (A.oldParent !== undefined) {
      const e = this._blocks[A.oldParent];
      if (A.oldInput !== undefined && e.inputs[A.oldInput].block === A.id) {
        if (n) {
          delete e.inputs[A.oldInput];
        } else {
          e.inputs[A.oldInput].block = null;
        }
      } else if (e.next === A.id) {
        e.next = null;
      }
      this._blocks[A.id].parent = null;
      t = true;
    }
    if (A.newParent === undefined) {
      this._addScript(A.id);
    } else {
      this._deleteScript(A.id);
      if (A.newInput === undefined) {
        this._blocks[A.newParent].next = A.id;
      } else {
        let e = null;
        if (this._blocks[A.newParent].inputs.hasOwnProperty(A.newInput)) {
          e = this._blocks[A.newParent].inputs[A.newInput].shadow;
        }
        if (this._blocks[A.id].shadow) {
          e = A.id;
        }
        this._blocks[A.newParent].inputs[A.newInput] = {
          name: A.newInput,
          block: A.id,
          shadow: e,
        };
      }
      this._blocks[A.id].parent = A.newParent;
      t = true;
    }
    this.resetCache();
    if (t) {
      this.emitProjectChanged();
    }
  }
  runAllMonitored(A) {
    if (this._cache._monitored === null) {
      this._cache._monitored = Object.keys(this._blocks)
        .filter((A) => this.getBlock(A).isMonitored)
        .map((e) => {
          const t = this.getBlock(e).targetId;
          return {
            blockId: e,
            target: t ? A.getTargetById(t) : null,
          };
        });
    }
    const e = this._cache._monitored;
    for (let t = 0; t < e.length; t++) {
      const n = e[t];
      const i = n.blockId;
      const r = n.target;
      A.addMonitorScript(i, r);
    }
  }
  deleteBlock(A, e) {
    const t = this._blocks[A];
    if (!t) {
      return;
    }
    if (t.next !== null && !e) {
      this.deleteBlock(t.next);
    }
    if (e) {
      const e = this._blocks[t.parent];
      const i = this._blocks[t.next];
      const r =
        e != null && e.inputs
          ? [...Object.entries(e.inputs)].find((e) => e[1].block === A)?.[1]
          : null;
      if (e && !r) {
        e.next = t.next;
      }
      if (i) {
        i.parent = t.parent;
      }
      if (i && r) {
        r.block = t.next;
      }
    }
    for (const A in t.inputs) {
      if (t.inputs[A].block !== null) {
        this.deleteBlock(t.inputs[A].block);
      }
      if (
        t.inputs[A].shadow !== null &&
        t.inputs[A].shadow !== t.inputs[A].block
      ) {
        this.deleteBlock(t.inputs[A].shadow);
      }
    }
    if (!e) {
      this._deleteScript(A);
    }
    const i = this._scripts.indexOf(A);
    if (e && i > -1) {
      const A = this._blocks[t.next];
      if (A) {
        this._scripts.push(A.id);
        A.topLevel = true;
        A.x = t.x;
        A.y = t.y;
      }
      this._scripts.splice(i, 1);
    }
    delete this._blocks[A];
    this.resetCache();
    this.emitProjectChanged();
  }
  getAllVariableAndListReferences(A, e) {
    const t = A || this._blocks;
    const n = Object.create(null);
    for (const A in t) {
      let i = null;
      let r = null;
      if (t[A].fields.VARIABLE) {
        i = t[A].fields.VARIABLE;
        r = Q.SCALAR_TYPE;
      } else if (t[A].fields.LIST) {
        i = t[A].fields.LIST;
        r = Q.LIST_TYPE;
      } else if (e && t[A].fields.BROADCAST_OPTION) {
        i = t[A].fields.BROADCAST_OPTION;
        r = Q.BROADCAST_MESSAGE_TYPE;
      }
      if (i) {
        const A = i.id;
        if (n[A]) {
          n[A].push({
            referencingField: i,
            type: r,
          });
        } else {
          n[A] = [
            {
              referencingField: i,
              type: r,
            },
          ];
        }
      }
    }
    return n;
  }
  updateBlocksAfterVarRename(A, e) {
    const t = this._blocks;
    for (const n in t) {
      let i = null;
      if (t[n].fields.VARIABLE) {
        i = t[n].fields.VARIABLE;
      } else if (t[n].fields.LIST) {
        i = t[n].fields.LIST;
      }
      if (i) {
        if (A === i.id) {
          i.value = e;
        }
      }
    }
  }
  updateTargetSpecificBlocks(A) {
    const e = this._blocks;
    for (const t in e) {
      if (A && e[t].opcode === "event_whenthisspriteclicked") {
        e[t].opcode = "event_whenstageclicked";
      } else if (!A && e[t].opcode === "event_whenstageclicked") {
        e[t].opcode = "event_whenthisspriteclicked";
      }
    }
  }
  updateAssetName(A, e, t) {
    let n;
    let i;
    let r = this.runtime.getEditingTarget();
    switch (t) {
      case "costume":
        i = "COSTUME_RENAMED";
        n = this._getCostumeField.bind(this);
        break;
      case "backdrop":
        r = this.runtime.getTargetForStage();
        i = "COSTUME_RENAMED";
        n = this._getBackdropField.bind(this);
        break;
      case "sound":
        i = "SOUND_RENAMED";
        n = this._getSoundField.bind(this);
        break;
      case "sprite":
        i = "SPRITE_RENAMED";
        n = this._getSpriteField.bind(this);
        break;
      default:
        return;
    }
    const o = this._blocks;
    for (const t in o) {
      const i = n(t);
      if (i && i.value === A) {
        i.value = e;
      }
    }
    this.resetCache();
    this.runtime.emit(
      i,
      {
        old: A,
        new: e,
      },
      r,
    );
  }
  updateSensingOfReference(A, e, t) {
    const n = this._blocks;
    let i = false;
    for (const r in n) {
      const o = n[r];
      if (
        o.opcode === "sensing_of" &&
        o.fields.PROPERTY.value === A &&
        o.inputs.OBJECT.block === o.inputs.OBJECT.shadow
      ) {
        if (this.getBlock(o.inputs.OBJECT.block).fields.OBJECT.value === t) {
          o.fields.PROPERTY.value = e;
          i = true;
        }
      }
    }
    if (i) {
      this.resetCache();
    }
    return i;
  }
  _getCostumeField(A) {
    const e = this.getBlock(A);
    if (e && e.fields.hasOwnProperty("COSTUME")) {
      return e.fields.COSTUME;
    } else {
      return null;
    }
  }
  _getSoundField(A) {
    const e = this.getBlock(A);
    if (e && e.fields.hasOwnProperty("SOUND_MENU")) {
      return e.fields.SOUND_MENU;
    } else {
      return null;
    }
  }
  _getBackdropField(A) {
    const e = this.getBlock(A);
    if (e && e.fields.hasOwnProperty("BACKDROP")) {
      return e.fields.BACKDROP;
    } else {
      return null;
    }
  }
  _getSpriteField(A) {
    const e = this.getBlock(A);
    if (!e) {
      return null;
    }
    const t = [
      "TOWARDS",
      "TO",
      "OBJECT",
      "VIDEOONMENU2",
      "DISTANCETOMENU",
      "TOUCHINGOBJECTMENU",
      "CLONE_OPTION",
    ];
    for (let A = 0; A < t.length; A++) {
      const n = t[A];
      if (e.fields.hasOwnProperty(n)) {
        return e.fields[n];
      }
    }
    return null;
  }
  toXML(A) {
    return this._scripts.map((e) => this.blockToXML(e, A)).join();
  }
  blockToXML(A, e) {
    const t = this._blocks[A];
    if (!t) {
      return;
    }
    const n = t.shadow ? "shadow" : "block";
    let i = `<${n}
                id="${o(t.id)}"
                type="${o(t.opcode)}"
                ${t.topLevel ? `x="${t.x}" y="${t.y}"` : ""}
            >`;
    const r = t.comment;
    if (r) {
      if (e) {
        if (e.hasOwnProperty(r)) {
          i += e[r].toXML();
        } else {
          E.warn(
            `Could not find comment with id: ${r} in provided comment descriptions.`,
          );
        }
      } else {
        E.warn(
          `Cannot serialize comment with id: ${r}; no comment descriptions provided.`,
        );
      }
    }
    if (t.mutation) {
      i += this.mutationToXML(t.mutation);
    }
    for (const A in t.inputs) {
      if (!t.inputs.hasOwnProperty(A)) {
        continue;
      }
      const n = t.inputs[A];
      if (n.block || n.shadow) {
        i += `<value name="${o(n.name)}">`;
        if (n.block) {
          i += this.blockToXML(n.block, e);
        }
        if (n.shadow && n.shadow !== n.block) {
          i += this.blockToXML(n.shadow, e);
        }
        i += "</value>";
      }
    }
    for (const A in t.fields) {
      if (!t.fields.hasOwnProperty(A)) {
        continue;
      }
      const e = t.fields[A];
      i += `<field name="${o(e.name)}"`;
      const n = e.id;
      if (n) {
        i += ` id="${o(n)}"`;
      }
      const r = e.variableType;
      if (typeof r == "string") {
        i += ` variabletype="${o(r)}"`;
      }
      let s = e.value;
      if (typeof s == "string") {
        s = o(e.value);
      }
      i += `>${s}</field>`;
    }
    if (t.next) {
      i += `<next>${this.blockToXML(t.next, e)}</next>`;
    }
    i += `</${n}>`;
    return i;
  }
  mutationToXML(A) {
    if (typeof A == "string") {
      return o(A);
    }
    let e = `<${A.tagName}`;
    for (const t in A) {
      if (t === "children" || t === "tagName") {
        continue;
      }
      let n = typeof A[t] == "string" ? o(A[t]) : A[t];
      if (t === "blockInfo") {
        n = o(JSON.stringify(A[t]));
      }
      e += ` ${t}="${n}"`;
    }
    e += ">";
    for (let t = 0; t < A.children.length; t++) {
      e += this.mutationToXML(A.children[t]);
    }
    e += `</${A.tagName}>`;
    return e;
  }
  _getBlockParams(A) {
    const e = {};
    for (const t in A.fields) {
      e[t] = A.fields[t].value;
    }
    for (const t in A.inputs) {
      const n = this._blocks[A.inputs[t].block];
      for (const A in n.fields) {
        e[A] = n.fields[A].value;
      }
    }
    return e;
  }
  _getCustomBlockInternal(A) {
    if (A.inputs && A.inputs.custom_block) {
      return this._blocks[A.inputs.custom_block.block];
    }
  }
  _addScript(A) {
    if (!(this._scripts.indexOf(A) > -1)) {
      this._scripts.push(A);
      this._blocks[A].topLevel = true;
    }
  }
  _deleteScript(A) {
    const e = this._scripts.indexOf(A);
    if (e > -1) {
      this._scripts.splice(e, 1);
    }
    if (this._blocks[A]) {
      this._blocks[A].topLevel = false;
    }
  }
}
c.getCached = function (A, e, t) {
  let n = A._cache._executeCached[e];
  if (n !== undefined) {
    return n;
  }
  const i = A.getBlock(e);
  if (i === undefined) {
    return null;
  } else {
    n =
      t === undefined
        ? {
            id: e,
            opcode: A.getOpcode(i),
            fields: A.getFields(i),
            inputs: A.getInputs(i),
            mutation: A.getMutation(i),
          }
        : new t(A, {
            id: e,
            opcode: A.getOpcode(i),
            fields: A.getFields(i),
            inputs: A.getInputs(i),
            mutation: A.getMutation(i),
          });
    A._cache._executeCached[e] = n;
    return n;
  }
};
const w = g._RuntimeScriptCache;
g.getScripts = function (A, e) {
  let t = A._cache.scripts[e];
  if (!t) {
    t = A._cache.scripts[e] = [];
    const n = A._scripts;
    for (let i = 0; i < n.length; i++) {
      const r = n[i];
      if (A.getBlock(r).opcode === e) {
        t.push(new w(A, r));
      }
    }
  }
  return t;
};
module.exports = h;
