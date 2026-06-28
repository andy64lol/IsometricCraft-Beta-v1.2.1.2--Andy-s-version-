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
const r = require("./25.js");
const o = require("./76.js");
const s = require("./79.js");
const a = require("./8.js");
const B = require("./5.js");
const c = require("./9.js");
const g = require("./12.js");
const E = require("./6.js");
const Q = require("./475.js");
const u = require("./55.js");
const l = require("./22.js");
const h = require("./65.js");
const w = require("./17.js");
const C = require("./116.js");
const I = require("./57.js").loadCostume;
const M = require("./56.js").loadSound;
const d = require("./126.js");
const p = d.deserializeCostume;
const m = d.deserializeSound;
const f = [
  "argument",
  "control",
  "data",
  "event",
  "looks",
  "math",
  "motion",
  "operator",
  "procedures",
  "sensing",
  "sound",
];
const F = /\u001f|\./;
const D = (A) => {
  const e = n(A.split(F), 2);
  const t = e[0];
  const i = e[1];
  const r = C.generateExtensionId(t);
  return `${r}_${i}`;
};
const Y = function (A) {
  const e = [{}];
  let t = 0;
  const n = A.split(/(?=[^\\]%[nbs])/);
  for (let A = 0; A < n.length; A++) {
    const i = n[A].trim();
    if (i.substring(0, 1) === "%") {
      const A = i.substring(1, 2);
      const n = {
        type: "input",
        inputName: "input" + t++,
      };
      if (A === "n") {
        n.inputOp = "math_number";
      } else if (A === "s") {
        n.inputOp = "text";
      } else if (A === "b") {
        n.inputOp = "boolean";
      }
      e.push(n);
    }
  }
  return e;
};
const N = function (A) {
  return Y(A)
    .map((A) => A.inputName)
    .filter((A) => A);
};
const y = function (A) {
  let e = [];
  for (let t = 0; t < A.length; t++) {
    const n = A[t];
    e.push(n);
    if (n.children) {
      e = e.concat(y(n.children));
    }
    delete n.children;
  }
  return e;
};
const U = function (A, e, t, n, i, r, o) {
  const s = [];
  let a = null;
  for (let B = 0; B < A.length; B++) {
    const c = A[B];
    const g = v(c, e, t, n, i, r, o);
    const E = g[0];
    o = g[1];
    if (E) {
      if (a) {
        E.parent = a.id;
        a.next = E.id;
      }
      a = E;
      s.push(E);
    }
  }
  return [s, o];
};
const T = (function () {
  let A = {};
  const e = (A, e, t) => `${A}-${g.replaceUnsafeChars(e)}-${t}`;
  return function (t, n) {
    if (n) {
      A = {};
    }
    return function (i, r) {
      if (n) {
        A[`${i}-${r}`] = e(t, i, r);
        return A[`${i}-${r}`];
      } else if (A[`${i}-${r}`]) {
        return A[`${i}-${r}`];
      } else {
        return e(t, i, r);
      }
    };
  };
})();
const x = (function () {
  let A = {};
  const e = [];
  const t = c();
  return function (n) {
    if (n) {
      A = {};
    }
    return {
      broadcastMsgMapUpdater: function (n, i) {
        if ((n = n.toLowerCase()) === "") {
          n = t;
        }
        A[n] = `broadcastMsgId-${g.replaceUnsafeChars(n)}`;
        e.push(i);
        return A[n];
      },
      globalBroadcastMsgs: A,
      allBroadcastFields: e,
      emptyMsgName: t,
    };
  };
})();
const R = (A, e, t, i) => {
  if (!Q[A.cmd]) {
    B.warn(`Could not find monitor block with opcode: ${A.cmd}`);
    return;
  }
  const r = Q[A.cmd].opcode;
  const o = r.indexOf("_");
  const s = r.substring(0, o);
  if (s === "videoSensing") {
    return;
  }
  if (f.indexOf(s) === -1 && s !== "" && !i.extensionIDs.has(s) && !A.visible) {
    return;
  }
  let a = null;
  if (!A.hasOwnProperty("target")) {
    for (let e = 0; e < t.length; e++) {
      const n = t[e];
      if (
        Object.keys(n.variables).filter((e) => {
          const t = n.variables[e];
          return t.type === l.LIST_TYPE && t.name === A.listName;
        }).length > 0
      ) {
        a = n;
        A.target = n.getName();
      }
    }
  }
  a = a || t.filter((e) => e.getName() === A.target)[0];
  if (!a) {
    throw new Error(
      "Cannot create monitor for target that cannot be found by name",
    );
  }
  const c = T(a.id, false);
  const g = n(v([A.cmd, A.param], null, c, i, {}, null, null), 2);
  const E = g[0];
  g[1];
  if (A.cmd === "getVar:") {
    E.id = c(A.param, l.SCALAR_TYPE);
  } else if (A.cmd === "contentsOfList:") {
    E.id = c(A.param, l.LIST_TYPE);
  } else if (e.monitorBlockInfo.hasOwnProperty(E.opcode)) {
    E.id = e.monitorBlockInfo[E.opcode].getId(a.id, E.fields);
  } else {
    E.id = E.opcode;
  }
  E.targetId = a.isStage ? null : a.id;
  E.isMonitored = A.visible;
  const u = e.monitorBlocks._blocks[E.id];
  if (u) {
    u.isMonitored = A.visible;
    u.targetId = E.targetId;
  } else {
    const A = y([E]);
    for (let t = 0; t < A.length; t++) {
      e.monitorBlocks.createBlock(A[t]);
    }
  }
  switch (A.mode) {
    case 1:
      A.mode = "default";
      break;
    case 2:
      A.mode = "large";
      break;
    case 3:
      A.mode = "slider";
  }
  e.requestAddMonitor(
    h({
      id: E.id,
      targetId: E.targetId,
      spriteName: E.targetId ? A.target : null,
      opcode: E.opcode,
      params: e.monitorBlocks._getBlockParams(E),
      value: "",
      mode: A.mode,
      sliderMin: A.sliderMin,
      sliderMax: A.sliderMax,
      isDiscrete: A.isDiscrete,
      x: A.x,
      y: A.y,
      width: A.width,
      height: A.height,
      visible: A.visible,
    }),
  );
};
const G = function (A, e, t, n) {
  if (!A.hasOwnProperty("objName")) {
    return null;
  }
  const i = {
    costumePromises: [],
    soundPromises: [],
    soundBank: e.audioEngine && e.audioEngine.createBank(),
    children: [],
  };
  const r = i.costumePromises;
  if (A.hasOwnProperty("costumes")) {
    for (let i = 0; i < A.costumes.length; i++) {
      const o = A.costumes[i];
      const s = o.bitmapResolution || 1;
      const a = {
        name: o.costumeName,
        bitmapResolution: s,
        rotationCenterX: t ? s * 240 : o.rotationCenterX,
        rotationCenterY: t ? s * 180 : o.rotationCenterY,
        md5: o.baseLayerMD5,
        skinId: null,
      };
      const B = o.baseLayerMD5;
      const c = g.splitFirst(B, ".");
      const E = c[0];
      let Q;
      if (c.length === 2 && c[1]) {
        Q = c[1];
      } else {
        Q = "png";
        a.md5 = `${a.md5}.${Q}`;
      }
      a.dataFormat = Q;
      a.assetId = E;
      if (o.textLayerMD5) {
        a.textLayerMD5 = g.splitFirst(o.textLayerMD5, ".")[0];
      }
      const u = `${o.baseLayerID}.${Q}`;
      const l = o.textLayerID ? `${o.textLayerID}.png` : null;
      r.push(p(a, e, n, u, l).then(() => I(a.md5, a, e, 2)));
    }
  }
  const o = i.soundBank;
  const s = i.soundPromises;
  if (A.hasOwnProperty("sounds")) {
    for (let t = 0; t < A.sounds.length; t++) {
      const i = A.sounds[t];
      const r = {
        name: i.soundName,
        format: i.format,
        rate: i.rate,
        sampleCount: i.sampleCount,
        md5: i.md5,
        data: null,
      };
      const a = i.md5;
      const B = g.splitFirst(a, ".");
      const c = B[0];
      const E = B[1].toLowerCase();
      r.dataFormat = E;
      r.assetId = c;
      const Q = `${i.soundID}.${E}`;
      s.push(m(r, e, n, Q).then(() => M(r, e, o)));
    }
  }
  const a = i.children;
  if (A.children) {
    for (let t = 0; t < A.children.length; t++) {
      a.push(G(A.children[t], e, false, n));
    }
  }
  return i;
};
const b = function (A, e, t, i, a, B) {
  if (!A.hasOwnProperty("objName")) {
    if (A.hasOwnProperty("listName")) {
      A.cmd = "contentsOfList:";
      A.param = A.listName;
      A.mode = "list";
    }
    A.deferredMonitor = true;
    return Promise.resolve(A);
  }
  const c = new r(e);
  const g = new s(c, e);
  if (A.hasOwnProperty("objName")) {
    if (i && A.objName !== "Stage") {
      for (const e of A.children) {
        if (!e.hasOwnProperty("objName") && e.target === A.objName) {
          e.target = "Stage";
        }
      }
      A.objName = "Stage";
    }
    g.name = A.objName;
  }
  const Q = B.costumePromises;
  const h = B.soundBank;
  const I = B.soundPromises;
  const M = g.createClone(i ? w.BACKGROUND_LAYER : w.SPRITE_LAYER);
  const d = T(M.id, i);
  const p = x(i);
  const m = p.broadcastMsgMapUpdater;
  if (A.hasOwnProperty("variables")) {
    for (let t = 0; t < A.variables.length; t++) {
      const n = A.variables[t];
      const r = n.isPersistent && i && e.canAddCloudVariable();
      const o = new l(d(n.name, l.SCALAR_TYPE), n.name, l.SCALAR_TYPE, r);
      if (r) {
        e.addCloudVariable();
      }
      o.value = n.value;
      M.variables[o.id] = o;
    }
  }
  const f = {};
  if (A.hasOwnProperty("scriptComments")) {
    A.scriptComments
      .map((A) => {
        const e = n(A, 7);
        const t = e[0];
        const i = e[1];
        const r = e[2];
        const o = e[3];
        const s = e[4];
        const a = e[5];
        const B = e[6];
        const c = A[5] >= 0;
        const g = new u(
          null,
          B,
          c ? null : t * 1.5,
          c ? null : i * 2.2,
          r * 1.5,
          o * 2.2,
          !s,
        );
        if (c) {
          g.blockId = a;
          if (f.hasOwnProperty(a)) {
            f[a].push(g);
          } else {
            f[a] = [g];
          }
        }
        return g;
      })
      .forEach((A) => {
        M.comments[A.id] = A;
      });
  }
  if (A.hasOwnProperty("scripts")) {
    (function (A, e, t, i, r, o) {
      let s = 0;
      for (let a = 0; a < A.length; a++) {
        const B = A[a];
        const c = B[0];
        const g = B[1];
        const E = B[2];
        const Q = n(U(E, t, i, r, {}, o, s), 2);
        const u = Q[0];
        s = Q[1];
        if (u[0]) {
          u[0].x = c * 1.5;
          u[0].y = g * 2.2;
          u[0].topLevel = true;
          u[0].parent = null;
        }
        const l = y(u);
        for (let A = 0; A < l.length; A++) {
          e.createBlock(l[A]);
        }
      }
    })(A.scripts, c, m, d, t, f);
  }
  for (const A in f) {
    f[A].forEach((A) => {
      if (typeof A.blockId == "number") {
        A.blockId = null;
      }
    });
  }
  c.updateTargetSpecificBlocks(i);
  if (A.hasOwnProperty("lists")) {
    for (let e = 0; e < A.lists.length; e++) {
      const t = A.lists[e];
      const n = new l(
        d(t.listName, l.LIST_TYPE),
        t.listName,
        l.LIST_TYPE,
        false,
      );
      n.value = t.contents;
      M.variables[n.id] = n;
    }
  }
  if (A.hasOwnProperty("scratchX")) {
    M.x = A.scratchX;
  }
  if (A.hasOwnProperty("scratchY")) {
    M.y = A.scratchY;
  }
  if (A.hasOwnProperty("direction")) {
    M.direction = A.direction;
  }
  if (A.hasOwnProperty("isDraggable")) {
    M.draggable = A.isDraggable;
  }
  if (A.hasOwnProperty("scale")) {
    M.size = A.scale * 100;
  }
  if (A.hasOwnProperty("visible")) {
    M.visible = A.visible;
  }
  if (A.hasOwnProperty("currentCostumeIndex")) {
    M.currentCostume = E.clamp(
      Math.floor(A.currentCostumeIndex),
      0,
      A.costumes.length - 1,
    );
  }
  if (A.hasOwnProperty("rotationStyle")) {
    if (A.rotationStyle === "none") {
      M.rotationStyle = o.ROTATION_STYLE_NONE;
    } else if (A.rotationStyle === "leftRight") {
      M.rotationStyle = o.ROTATION_STYLE_LEFT_RIGHT;
    } else if (A.rotationStyle === "upDown") {
      M.rotationStyle = o.ROTATION_STYLE_UP_DOWN;
    } else if (A.rotationStyle === "lookAt") {
      M.rotationStyle = o.ROTATION_STYLE_LOOK_AT;
    } else if (A.rotationStyle === "normal") {
      M.rotationStyle = o.ROTATION_STYLE_ALL_AROUND;
    }
  }
  if (A.hasOwnProperty("tempoBPM")) {
    M.tempo = A.tempoBPM;
  }
  if (A.hasOwnProperty("videoAlpha")) {
    M.videoTransparency = 100 - A.videoAlpha * 100;
  }
  if (A.hasOwnProperty("info") && A.info.hasOwnProperty("videoOn")) {
    if (A.info.videoOn) {
      M.videoState = o.VIDEO_STATE.ON;
    } else {
      M.videoState = o.VIDEO_STATE.OFF;
    }
  }
  if (A.hasOwnProperty("indexInLibrary")) {
    M.targetPaneOrder = A.indexInLibrary;
  }
  M.isStage = i;
  Promise.all(Q).then((A) => {
    g.costumes = A;
  });
  Promise.all(I).then((A) => {
    g.sounds = A;
    g.soundBank = h || null;
  });
  const F = [];
  if (A.children) {
    for (let n = 0; n < A.children.length; n++) {
      F.push(b(A.children[n], e, t, false, a, B.children[n]));
    }
  }
  if (i) {
    const e = A.info && A.info.savedExtensions;
    if (Array.isArray(e)) {
      for (const A of e) {
        const e = C.generateExtensionId(A.extensionName);
        const n = A.javascriptURL;
        t.extensionURLs.set(e, n);
      }
    }
  }
  return Promise.all(Q.concat(I)).then(() =>
    Promise.all(F).then((A) => {
      if (M.isStage) {
        const A = p.globalBroadcastMsgs;
        const e = p.allBroadcastFields;
        const t = p.emptyMsgName;
        if (A[t]) {
          let n = 1;
          while (A[`message${n}`]) {
            n += 1;
          }
          const i = `message${n}`;
          A[i] = A[t];
          delete A[t];
          for (let A = 0; A < e.length; A++) {
            if (e[A].value === "") {
              e[A].value = i;
            }
          }
        }
        for (const e in A) {
          const t = A[e];
          const n = new l(t, e, l.BROADCAST_MESSAGE_TYPE, false);
          M.variables[n.id] = n;
        }
      }
      let n = [M];
      const i = [];
      for (let e = 0; e < A.length; e++) {
        if (A[e]) {
          if (A[e].deferredMonitor) {
            i.push(A[e]);
          } else {
            n = n.concat(A[e]);
          }
        }
      }
      for (let A = 0; A < i.length; A++) {
        R(i[A], e, n, t);
      }
      return n;
    }),
  );
};
const S = function (A) {
  const e = A.map((A, e) => {
    A.layerOrder = e;
    return A;
  }).sort((A, e) => A.targetPaneOrder - e.targetPaneOrder);
  e.forEach((A) => {
    delete A.targetPaneOrder;
  });
  return e;
};
const H = function (A) {
  const e = A[0];
  const t = e && Q[e];
  if (t) {
    if (typeof t == "function") {
      return t(A);
    } else {
      return t;
    }
  } else if (e && ((A) => F.test(A))(e)) {
    return ((A) => {
      const e = A[0];
      const t = A.length - 1;
      const n = [];
      for (let A = 0; A < t; A++) {
        n.push({
          type: "input",
          inputOp: "text",
          inputName: C.argumentIndexToId(A),
        });
      }
      return {
        opcode: D(e),
        argMap: n,
      };
    })(A);
  } else {
    B.warn(`Couldn't find SB2 block: ${e}`);
    return null;
  }
};
const v = function (A, e, t, i, r, o, s) {
  const g = o && typeof s == "number" && !isNaN(s) ? o[s] : null;
  const E = H(A);
  if (!E) {
    if (g) {
      g.forEach((A) => {
        A.blockId = null;
        A.x = A.y = 0;
      });
    }
    return [null, s + 1];
  }
  const Q = A[0];
  const u = E.opcode.indexOf("_");
  const h = E.opcode.substring(0, u);
  if (f.indexOf(h) === -1 && h !== "") {
    i.extensionIDs.add(h);
  }
  const w = {
    id: c(),
    opcode: E.opcode,
    inputs: {},
    fields: {},
    next: null,
    shadow: false,
    children: [],
  };
  if (g) {
    w.comment = g[g.length - 1].id;
    g.forEach((A) => {
      if (A.id === w.comment) {
        A.blockId = w.id;
      } else {
        A.blockId = null;
        A.x = A.y = 0;
      }
    });
  }
  s++;
  const C = r.expectedArg;
  if (Q === "call") {
    E.argMap = Y(A[1]);
  }
  for (let g = 0; g < E.argMap.length; g++) {
    const Q = E.argMap[g];
    const u = A[g + 1];
    let h = false;
    if (Q.type === "input") {
      const A = c();
      w.inputs[Q.inputName] = {
        name: Q.inputName,
        block: null,
        shadow: null,
      };
      if (typeof u == "object" && u) {
        let A;
        r.expectedArg = Q;
        if (typeof u[0] == "object" && u[0]) {
          var I = n(U(u, e, t, i, r, o, s), 2);
          A = I[0];
          s = I[1];
        } else {
          const n = v(u, e, t, i, r, o, s);
          A = n[0] ? [n[0]] : [];
          s = n[1];
        }
        r.expectedArg = C;
        if (A.length > 0) {
          let e = null;
          for (let t = 0; t < A.length; t++) {
            A[t].parent = t === 0 ? w.id : e;
            e = A[t].id;
          }
          w.inputs[Q.inputName].block = A[0].id;
          w.children = w.children.concat(A);
        }
        h = true;
      }
      if (!Q.inputOp) {
        B.warn(
          `Unknown input operation for input ${Q.inputName} of opcode ${w.opcode}.`,
        );
        continue;
      }
      if (Q.inputOp === "boolean" || Q.inputOp === "substack") {
        continue;
      }
      let g = u;
      let E = Q.inputName;
      if (
        Q.inputOp === "math_number" ||
        Q.inputOp === "math_whole_number" ||
        Q.inputOp === "math_positive_number" ||
        Q.inputOp === "math_integer" ||
        Q.inputOp === "math_angle"
      ) {
        E = "NUM";
        if (h) {
          g = 10;
        }
      } else if (Q.inputOp === "text") {
        E = "TEXT";
        if (h) {
          g = "";
        }
      } else if (Q.inputOp === "colour_picker") {
        g = a.decimalToHex(u);
        E = "COLOUR";
        if (h) {
          g = "#990000";
        }
      } else if (Q.inputOp === "event_broadcast_menu") {
        E = "BROADCAST_OPTION";
        if (h) {
          g = "";
        }
      } else if (Q.inputOp === "sensing_of_object_menu") {
        if (h || g === "Stage") {
          g = "_stage_";
        }
      } else if (Q.inputOp === "note") {
        if (h) {
          g = 60;
        }
      } else if (
        Q.inputOp === "music.menu.DRUM" ||
        Q.inputOp === "music.menu.INSTRUMENT"
      ) {
        if (h) {
          g = 1;
        }
      } else if (Q.inputOp === "videoSensing.menu.ATTRIBUTE") {
        if (h) {
          g = "motion";
        }
      } else if (Q.inputOp === "videoSensing.menu.SUBJECT") {
        if (h) {
          g = "this sprite";
        }
      } else if (Q.inputOp === "videoSensing.menu.VIDEO_STATE") {
        if (h) {
          g = "on";
        }
      } else if (h) {
        g = "";
      }
      const l = {
        [E]: {
          name: E,
          value: g,
        },
      };
      if (Q.inputOp === "event_broadcast_menu") {
        const A = e(g, l[E]);
        l[E].id = A;
        l[E].variableType = Q.variableType;
      }
      w.children.push({
        id: A,
        opcode: Q.inputOp,
        inputs: {},
        fields: l,
        next: null,
        topLevel: false,
        parent: w.id,
        shadow: true,
      });
      w.inputs[Q.inputName].shadow = A;
      w.inputs[Q.inputName].block ||= A;
    } else if (Q.type === "field") {
      w.fields[Q.fieldName] = {
        name: Q.fieldName,
        value: u,
      };
      if (Q.fieldName === "CURRENTMENU") {
        w.fields[Q.fieldName].value = u.toUpperCase();
        if (u === "day of week") {
          w.fields[Q.fieldName].value = "DAYOFWEEK";
        }
      }
      if (Q.fieldName === "VARIABLE") {
        w.fields[Q.fieldName].id = t(u, l.SCALAR_TYPE);
      } else if (Q.fieldName === "LIST") {
        w.fields[Q.fieldName].id = t(u, l.LIST_TYPE);
      } else if (Q.fieldName === "BROADCAST_OPTION") {
        const A = e(u, w.fields[Q.fieldName]);
        w.fields[Q.fieldName].id = A;
      }
      const A = Q.variableType;
      if (typeof A == "string") {
        w.fields[Q.fieldName].variableType = A;
      }
    }
  }
  switch (Q) {
    case "comeToFront":
      w.fields.FRONT_BACK = {
        name: "FRONT_BACK",
        value: "front",
      };
      break;
    case "goBackByLayers:":
      w.fields.FORWARD_BACKWARD = {
        name: "FORWARD_BACKWARD",
        value: "backward",
      };
      break;
    case "backgroundIndex":
      w.fields.NUMBER_NAME = {
        name: "NUMBER_NAME",
        value: "number",
      };
      break;
    case "sceneName":
      w.fields.NUMBER_NAME = {
        name: "NUMBER_NAME",
        value: "name",
      };
      break;
    case "costumeIndex":
      w.fields.NUMBER_NAME = {
        name: "NUMBER_NAME",
        value: "number",
      };
      break;
    case "costumeName":
      w.fields.NUMBER_NAME = {
        name: "NUMBER_NAME",
        value: "name",
      };
  }
  if (Q === "stopScripts") {
    if (
      A[1] === "other scripts in sprite" ||
      A[1] === "other scripts in stage"
    ) {
      w.mutation = {
        tagName: "mutation",
        hasnext: "true",
        children: [],
      };
    }
  } else if (Q === "procDef") {
    const e = A.slice(1);
    const t = c();
    const n = "custom_block";
    w.inputs[n] = {
      name: n,
      block: t,
      shadow: t,
    };
    w.children = [
      {
        id: t,
        opcode: "procedures_prototype",
        inputs: {},
        fields: {},
        next: null,
        shadow: true,
        children: [],
        mutation: {
          tagName: "mutation",
          proccode: e[0],
          argumentnames: JSON.stringify(e[1]),
          argumentids: JSON.stringify(N(e[0])),
          argumentdefaults: JSON.stringify(e[2]),
          warp: e[3],
          children: [],
        },
      },
    ];
  } else if (Q === "call") {
    w.mutation = {
      tagName: "mutation",
      children: [],
      proccode: A[1],
      argumentids: JSON.stringify(N(A[1])),
    };
  } else if (Q === "getParam") {
    let e = A[2];
    if (C && C.inputOp === "boolean" && e !== "b") {
      e = "b";
    }
    switch (e) {
      case "r":
        w.opcode = "argument_reporter_string_number";
        break;
      case "b":
        w.opcode = "argument_reporter_boolean";
    }
  }
  return [w, s];
};
module.exports = {
  deserialize: function (A, e, t, n) {
    const i = {
      extensionIDs: new Set(),
      extensionURLs: new Map(),
    };
    return Promise.resolve(G(A, e, !t, n))
      .then((A) => Promise.resolve(A))
      .then((r) => b(A, e, i, !t, n, r))
      .then(S)
      .then((A) => ({
        targets: A,
        extensions: i,
      }));
  },
};
