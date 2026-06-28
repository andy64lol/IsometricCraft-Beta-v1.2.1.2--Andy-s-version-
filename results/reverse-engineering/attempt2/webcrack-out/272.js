function n(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return i(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return i(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function i(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
require("./2.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getPrimitives() {
    return {
      procedures_definition: this.definition,
      procedures_call: this.call,
      procedures_set: this.set,
      argument_reporter_string_number: this.argumentReporterStringNumber,
      argument_reporter_boolean: this.argumentReporterBoolean,
      argument_reporter_command: this.argumentReporterCommand,
    };
  }
  definition() {}
  call(A, e) {
    if (!e.stackFrame.executed) {
      const t = A.mutation.proccode;
      const i = e.getProcedureParamNamesIdsAndDefaults(t);
      if (i === null) {
        return;
      }
      const r = n(i, 3);
      const o = r[0];
      const s = r[1];
      const a = r[2];
      e.initParams();
      for (let t = 0; t < s.length; t++) {
        if (A.hasOwnProperty(s[t])) {
          e.pushParam(o[t], A[s[t]]);
        } else {
          e.pushParam(o[t], a[t]);
        }
      }
      const B = e.runtime.getAddonBlock(t);
      if (B) {
        const A = B.callback(e.thread.getAllparams(), e);
        if (e.thread.status === 1) {
          e.stackFrame.executed = true;
        }
        return A;
      }
      e.stackFrame.executed = true;
      e.startProcedure(t);
    }
  }
  set(A, e) {
    const n = e.thread.blockContainer;
    const i = n.getBlock(
      e.thread.isCompiled
        ? e.thread.peekStack()
        : e.thread.peekStackFrame().op.id,
    );
    if (!i) {
      return;
    }
    const r = e.thread;
    const o = n.getBlock(i.inputs.PARAM?.block);
    if (o) {
      try {
        if (r.stackFrames[0].params !== null) {
          r.stackFrames[0].params[o.fields.VALUE.value] = A.VALUE;
        } else {
          r.stackFrames[0].params = {
            [o.fields.VALUE.value]: A.VALUE,
          };
        }
      } catch (A) {}
    }
  }
  argumentReporterStringNumber(A, e) {
    const t = e.getParam(A.VALUE);
    if (t === null) {
      return 0;
    } else {
      return t;
    }
  }
  argumentReporterBoolean(A, e) {
    const t = e.getParam(A.VALUE);
    if (t === null) {
      return 0;
    } else {
      return t;
    }
  }
  argumentReporterCommand(A, e) {
    const t = e.getParam(A.VALUE) || {};
    if (t.entry === null) {
      return;
    }
    const i = n(e.getBranchAndTarget(t.callerId, t.entry) || [], 2);
    const r = i[0];
    const o = i[1];
    if (r) {
      e.thread.pushStack(r, o);
    } else {
      e.thread.pushStack(null);
    }
  }
};
