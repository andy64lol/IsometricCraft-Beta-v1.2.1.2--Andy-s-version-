const n = require("./67.js");
const i = require("./110.js");
const r = require("./5.js");
const o = require("./43.js");
const s = require("./41.js").Map;
const a = require("./2.js");
const B = new n();
let c = -1;
const g = function (A, e, t, n, i) {
  const r = n.id;
  const a = n.opcode;
  const B = n._isHat;
  t.pushReportedValue(A);
  if (B) {
    if (t.stackClick) {
      t.status = o.STATUS_RUNNING;
    } else if (e.runtime.getIsEdgeActivatedHat(a)) {
      const n = t.target.hasEdgeActivatedValue(r);
      const i = t.target.updateEdgeActivatedValue(r, A);
      if (n ? !i && A : A) {
        t.status = o.STATUS_RUNNING;
      } else {
        e.retireThread(t);
      }
    } else if (A) {
      t.status = o.STATUS_RUNNING;
    } else {
      e.retireThread(t);
    }
  } else {
    if (
      i &&
      A !== undefined &&
      t.atStackTop() &&
      (t.stackClick && e.runtime.visualReport(r, A), t.updateMonitor)
    ) {
      const t = e.runtime.monitorBlocks.getBlock(r).targetId;
      if (t && !e.runtime.getTargetById(t)) {
        return;
      }
      e.runtime.requestUpdateMonitor(
        s({
          id: r,
          spriteName: t ? e.runtime.getTargetById(t).getName() : null,
          value: A,
        }),
      );
    }
    t.status = o.STATUS_RUNNING;
  }
};
const E = (A, e, t, n, i) => {
  if (t.status === o.STATUS_RUNNING) {
    t.status = o.STATUS_PROMISE_WAIT;
  }
  A.then(
    (A) => {
      g(A, e, t, n, i);
      if (i && (!n._isHat || t.stackClick)) {
        let A;
        let e;
        do {
          const n = t.popStack();
          if (n === null) {
            return;
          }
          e = t.target.blocks.getNextBlock(n);
          if (e !== null) {
            break;
          }
          A = t.peekStackFrame();
        } while (A !== null && !A.isLoop);
        t.pushStack(e);
      }
    },
    (A) => {
      r.warn("Primitive rejected promise: ", A);
      t.status = o.STATUS_RUNNING;
      t.popStack();
    },
  );
};
class Q {
  constructor(A, e) {
    this.id = e.id;
    this.opcode = e.opcode;
    this.fields = e.fields;
    this.inputs = e.inputs;
    this.mutation = e.mutation;
    this._profiler = null;
    this._profilerFrame = null;
    this._isHat = false;
    this._blockFunction = null;
    this._definedBlockFunction = false;
    this._isShadowBlock = false;
    this._shadowValue = null;
    this._fields = Object.assign({}, this.fields);
    this._inputs = Object.assign({}, this.inputs);
    this._argValues = {
      mutation: this.mutation,
    };
    this._parentKey = null;
    this._parentValues = null;
    this._ops = [];
    const t = B.sequencer.runtime;
    const n = this.opcode;
    const r = this.fields;
    const o = this.inputs;
    this._isHat = t.getIsHat(n);
    this._blockFunction = t.getOpcodeFunction(n);
    this._definedBlockFunction = this._blockFunction !== undefined;
    const s = Object.keys(r);
    this._isShadowBlock =
      !this._definedBlockFunction &&
      s.length === 1 &&
      Object.keys(o).length === 0;
    this._shadowValue = this._isShadowBlock && r[s[0]].value;
    for (const A in r) {
      const e = r[A];
      if (typeof e.variableType == "string") {
        this._argValues[A] = {
          id: e.id,
          name: e.value,
        };
      } else {
        this._argValues[A] = e.value;
      }
    }
    delete this._inputs.custom_block;
    if ("BROADCAST_INPUT" in this._inputs) {
      this._argValues.BROADCAST_OPTION = {
        id: null,
        name: null,
      };
      const e = this._inputs.BROADCAST_INPUT;
      if (e.block === e.shadow) {
        const t = A.getBlock(e.shadow).fields.BROADCAST_OPTION;
        this._argValues.BROADCAST_OPTION.id = t.id;
        this._argValues.BROADCAST_OPTION.name = t.value;
        delete this._inputs.BROADCAST_INPUT;
      }
    }
    for (const e in this._inputs) {
      const t = this._inputs[e];
      if (t.block) {
        const n = i.getCached(A, t.block, Q);
        if (n._isHat) {
          continue;
        }
        this._ops.push(...n._ops);
        n._parentKey = e;
        n._parentValues = this._argValues;
        if (n._isShadowBlock) {
          this._argValues[e] = n._shadowValue;
        }
      }
    }
    if (this._definedBlockFunction) {
      this._ops.push(this);
    }
  }
}
module.exports = function (A, e) {
  const t = A.runtime;
  B.sequencer = A;
  B.thread = e;
  const n = e.peekStack();
  const r = e.peekStackFrame();
  let s = e.blockContainer;
  let u = i.getCached(s, n, Q);
  if (
    u === null &&
    ((s = t.flyoutBlocks), (u = i.getCached(s, n, Q)), u === null)
  ) {
    A.retireThread(e);
    return;
  }
  const l = u._ops;
  const h = l.length;
  let w = 0;
  if (r.reported !== null) {
    const A = r.reported;
    for (; w < A.length; w++) {
      const e = A[w];
      const t = e.opCached;
      const n = e.inputValue;
      const i = l.find((A) => A.id === t);
      if (i) {
        const A = i._parentKey;
        const e = i._parentValues;
        if (A === "BROADCAST_INPUT") {
          e.BROADCAST_OPTION.id = null;
          e.BROADCAST_OPTION.name = a.toString(n);
        } else {
          e[A] = n;
        }
      }
    }
    if (A.length > 0) {
      const e = A.reverse().find((A) => l.find((e) => e.id === A.opCached));
      w = e ? l.findIndex((A) => A.id === e.opCached) + 1 : 0;
    }
    if (e.justReported !== null && l[w] && l[w].id === r.reporting) {
      const A = l[w];
      const t = e.justReported;
      e.justReported = null;
      const n = A._parentKey;
      const i = A._parentValues;
      if (n === "BROADCAST_INPUT") {
        i.BROADCAST_OPTION.id = null;
        i.BROADCAST_OPTION.name = a.toString(t);
      } else {
        i[n] = t;
      }
      w += 1;
    }
    r.reporting = null;
    r.reported = null;
  }
  const C = w;
  for (; w < h; w++) {
    const t = w === h - 1;
    const n = l[w];
    const i = n._blockFunction;
    const c = n._argValues;
    if (!s.forceNoGlow) {
      e.requestScriptGlowInFrame = true;
    }
    const Q = i(c, B);
    if (
      (I = Q) !== null &&
      typeof I == "object" &&
      typeof I.then == "function"
    ) {
      E(Q, A, e, n, t);
      e.justReported = null;
      r.reporting = l[w].id;
      r.reported = l.slice(0, w).map((A) => {
        const e = A._parentKey;
        const t = A._parentValues;
        if (e === "BROADCAST_INPUT") {
          return {
            opCached: A.id,
            inputValue: t[e].BROADCAST_OPTION.name,
          };
        } else {
          return {
            opCached: A.id,
            inputValue: t[e],
          };
        }
      });
      break;
    }
    if (e.status === o.STATUS_RUNNING) {
      if (t) {
        g(Q, A, e, n, t);
      } else {
        const A = n._parentKey;
        const e = n._parentValues;
        if (A === "BROADCAST_INPUT") {
          e.BROADCAST_OPTION.id = null;
          e.BROADCAST_OPTION.name = a.toString(Q);
        } else {
          e[A] = Q;
        }
      }
    } else if (e.status === o.STATUS_DONE) {
      break;
    }
  }
  var I;
  if (t.profiler !== null) {
    if (u._profiler !== t.profiler) {
      (function (A, e) {
        e._profiler = A;
        if (c === -1) {
          c = A.idByName("blockFunction");
        }
        const t = e._ops;
        for (let e = 0; e < t.length; e++) {
          t[e]._profilerFrame = A.frame(c, t[e].opcode);
        }
      })(t.profiler, u);
    }
    const A = Math.min(w + 1, h);
    for (let e = C; e < A; e++) {
      l[e]._profilerFrame.count += 1;
    }
  }
};
