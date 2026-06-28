const n = [
  "tagName",
  "proccode",
  "argumentids",
  "argumentnames",
  "argumentdefaults",
  "warp",
  "returns",
  "edited",
  "optype",
  "color",
];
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
function s(A, e) {
  if (A == null) {
    return {};
  }
  var t;
  var n;
  var i = (function (A, e) {
    if (A == null) {
      return {};
    }
    var t = {};
    for (var n in A) {
      if ({}.hasOwnProperty.call(A, n)) {
        if (e.indexOf(n) !== -1) {
          continue;
        }
        t[n] = A[n];
      }
    }
    return t;
  })(A, e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(A);
    for (n = 0; n < r.length; n++) {
      t = r[n];
      if (e.indexOf(t) === -1 && {}.propertyIsEnumerable.call(A, t)) {
        i[t] = A[t];
      }
    }
  }
  return i;
}
const a = require("./33.js");
const B = require("./519.js");
const c = require("./543.js");
let g = B.Root.fromJSON(c).lookupType("project.Project");
function E(A) {
  const e = g.decode(A);
  const t = g.toObject(e);
  const n = {
    targets: [],
    monitors: [],
    extensionData: {},
    extensions: t.extensions,
    extensionURLs: {},
    meta: {
      semver: t.metaSemver,
      vm: t.metaVm,
      agent: t.metaAgent || "",
    },
    customFonts: t.fonts,
  };
  for (const A of t.targets) {
    let e = {
      isStage: A.isStage || false,
      name: A.name,
      variables: {},
      lists: {},
      broadcasts: {},
      customVars: [],
      blocks: {},
      comments: {},
      currentCostume: A.currentCostume,
      costumes: [],
      sounds: [],
      id: A.id,
      volume: A.volume,
      layerOrder: A.layerOrder,
      tempo: A.tempo,
      videoTransparency: A.videoTransparency,
      videoState: A.videoState,
      textToSpeechLanguage: A.textToSpeechLanguage || null,
      visible: A.visible,
      x: A.x,
      y: A.y,
      size: A.size,
      direction: A.direction,
      draggable: A.draggable,
      rotationStyle: A.rotationStyle,
      extensionData: {},
    };
    for (const n in A.extensionData) {
      if (A.extensionData[n].parse) {
        e.extensionData[n] = JSON.parse(t.extensionData[n].data);
      } else {
        e.extensionData[n] = A.extensionData[n];
      }
    }
    if (e.isStage) {
      delete e.visible;
      delete e.size;
      delete e.direction;
      delete e.draggable;
      delete e.rotationStyle;
    }
    for (const t in A.variables) {
      const n = A.variables[t].isObject
        ? JSON.parse(A.variables[t].value)
        : A.variables[t].value;
      e.variables[t] = [A.variables[t].name, n, A.variables[t].cloud];
    }
    for (const t in A.lists) {
      const n = A.lists[t];
      let i = [];
      i = n.value
        ? n.value.map((A) => (A.isObject ? JSON.parse(A.value) : A.value))
        : n.old_value;
      e.lists[t] = [n.name, i || []];
    }
    for (const t in A.broadcasts) {
      e.broadcasts[t] = A.broadcasts[t];
    }
    for (const t in A.customVars) {
      e.customVars.push(A.customVars[t]);
    }
    for (const t in A.blocks) {
      if (A.blocks[t].is_variable_reporter) {
        e.blocks[t] = [
          A.blocks[t].varReporterBlock.first_num,
          A.blocks[t].varReporterBlock.name,
          A.blocks[t].varReporterBlock.id,
          A.blocks[t].varReporterBlock.second_num,
          A.blocks[t].varReporterBlock.third_num,
        ];
      } else {
        e.blocks[t] = {
          opcode: A.blocks[t].opcode,
          next: A.blocks[t].next || null,
          parent: A.blocks[t].parent || null,
          inputs: {},
          fields: {},
          shadow: A.blocks[t].shadow,
          topLevel: A.blocks[t].topLevel,
          x: A.blocks[t].x,
          y: A.blocks[t].y,
        };
        if (A.blocks[t].mutation) {
          let n;
          try {
            n = JSON.parse(A.blocks[t].mutation.extras);
          } catch (A) {
            n = {};
          }
          e.blocks[t].mutation = r(
            {
              tagName: A.blocks[t].mutation.tagName,
              proccode: A.blocks[t].mutation.proccode,
              argumentids: A.blocks[t].mutation.argumentids,
              argumentnames: A.blocks[t].mutation.argumentnames,
              argumentdefaults: A.blocks[t].mutation.argumentdefaults,
              warp: A.blocks[t].mutation.warp,
              returns: A.blocks[t].mutation._returns,
              edited: A.blocks[t].mutation.edited,
              optype: A.blocks[t].mutation.optype,
              color: A.blocks[t].mutation.color,
              hasnext: !!A.blocks[t].next,
              children: [],
            },
            n,
          );
        }
        for (const n in A.blocks[t].inputs) {
          e.blocks[t].inputs[n] = JSON.parse(A.blocks[t].inputs[n]);
        }
        for (const n in A.blocks[t].fields) {
          e.blocks[t].fields[n] = JSON.parse(A.blocks[t].fields[n]);
        }
      }
    }
    for (const t in A.comments) {
      e.comments[t] = A.comments[t];
    }
    for (const t in A.costumes) {
      e.costumes[t] = A.costumes[t];
    }
    for (const t in A.sounds) {
      e.sounds[t] = A.sounds[t];
    }
    n.targets.push(e);
  }
  for (const A in t.monitors) {
    let e = {
      id: t.monitors[A].id,
      mode: t.monitors[A].mode,
      opcode: t.monitors[A].opcode,
      params: t.monitors[A].params,
      spriteName: t.monitors[A].spriteName || null,
      value: t.monitors[A].value,
      width: t.monitors[A].width,
      height: t.monitors[A].height,
      x: t.monitors[A].x,
      y: t.monitors[A].y,
      visible: t.monitors[A].visible,
      sliderMin: t.monitors[A].sliderMin,
      sliderMax: t.monitors[A].sliderMax,
      isDiscrete: t.monitors[A].isDiscrete,
      variableId: t.monitors[A].variableId,
      variableType: t.monitors[A].variableType,
    };
    n.monitors.push(e);
  }
  for (const A in t.antiSigmaExtensionData) {
    n.extensionData[A] = t.antiSigmaExtensionData[A];
  }
  for (const A in t.extensionData) {
    if (t.extensionData[A].parse) {
      n.extensionData[A] = JSON.parse(t.extensionData[A].data);
    } else {
      n.extensionData[A] = t.extensionData[A].data;
    }
  }
  for (const A in t.extensionURLs) {
    n.extensionURLs[A] = t.extensionURLs[A];
  }
  return n;
}
async function Q(A, e) {
  let t = new a();
  t.file("project.json", JSON.stringify(A));
  for (const A of e) {
    t.file(A.id, A.buffer);
  }
  return await t.generateAsync({
    type: "arraybuffer",
  });
}
module.exports = {
  jsonToProtobuf: function (A) {
    function e(A) {
      if (typeof A != "object") {
        return String(A);
      } else {
        return JSON.stringify(A);
      }
    }
    let t = {
      targets: [],
      monitors: [],
      extensionData: {},
      extensions: A.extensions,
      extensionURLs: A.extensionURLs,
      metaSemver: A.meta.semver,
      metaVm: A.meta.vm,
      metaAgent: A.meta.agent,
      fonts: A.customFonts,
    };
    for (const i in A.targets) {
      let r = {
        id: A.targets[i].id,
        isStage: A.targets[i].isStage,
        name: A.targets[i].name,
        variables: {},
        lists: {},
        broadcasts: A.targets[i].broadcasts,
        customVars: A.targets[i].customVars,
        blocks: {},
        comments: {},
        currentCostume: A.targets[i].currentCostume,
        costumes: [],
        sounds: [],
        volume: Math.round(A.targets[i].volume || 0),
        layerOrder: A.targets[i].layerOrder,
        x: Math.round(A.targets[i].x || 0),
        y: Math.round(A.targets[i].y || 0),
        size: Math.round(A.targets[i].size || 0),
        direction: Math.round(A.targets[i].direction || 0),
        draggable: A.targets[i].draggable,
        rotationStyle: A.targets[i].rotationStyle,
        tempo: A.targets[i].tempo,
        videoTransparency: A.targets[i].videoTransparency,
        videoState: A.targets[i].videoState,
        textToSpeechLanguage: A.targets[i].textToSpeechLanguage,
        visible: A.targets[i].visible,
        extensionData: {},
      };
      for (const t in A.targets[i].extensionData) {
        r.extensionData[t] = {
          data: e(A.extensionData[t]),
          parse: typeof A.extensionData[t] != "string",
        };
      }
      for (const t in A.targets[i].variables) {
        const n = A.targets[i].variables[t];
        const o = typeof n[1] == "object";
        r.variables[t] = {
          name: n[0],
          value: e(n[1]),
          cloud: String(n[2]) === "true",
          isObject: o,
        };
      }
      for (const t in A.targets[i].lists) {
        r.lists[t] = {
          name: A.targets[i].lists[t][0],
          value: A.targets[i].lists[t][1].map((A) => ({
            value: e(A),
            isObject: typeof A == "object",
          })),
        };
      }
      const o = A.targets[i].blocks;
      for (const A in o) {
        if (Array.isArray(o[A])) {
          r.blocks[A] = {
            is_variable_reporter: true,
            varReporterBlock: {
              first_num: o[A][0],
              name: o[A][1],
              id: o[A][2],
              second_num: o[A][3],
              third_num: o[A][4],
            },
          };
        } else {
          r.blocks[A] = {
            opcode: o[A].opcode,
            next: o[A].next,
            parent: o[A].parent,
            inputs: {},
            fields: {},
            shadow: o[A].shadow,
            topLevel: o[A].topLevel,
            x: o[A].x,
            y: o[A].y,
          };
          if (o[A].mutation) {
            const e = o[A].mutation;
            const t = e.tagName;
            const i = e.proccode;
            const a = e.argumentids;
            const B = e.argumentnames;
            const c = e.argumentdefaults;
            const g = e.warp;
            const E = e.returns;
            const Q = e.edited;
            const u = e.optype;
            const l = e.color;
            const h = s(e, n);
            const w = {
              tagName: t,
              proccode: i,
              argumentids: a,
              argumentnames: B,
              argumentdefaults: c,
              warp: String(g) === "true",
              _returns: E,
              edited: Boolean(Q),
              optype: u,
              color: l,
              extras: JSON.stringify(h),
            };
            r.blocks[A].mutation = w;
          }
          for (const e in o[A].inputs) {
            r.blocks[A].inputs[e] = JSON.stringify(o[A].inputs[e]);
          }
          for (const e in o[A].fields) {
            r.blocks[A].fields[e] = JSON.stringify(o[A].fields[e]);
          }
        }
      }
      for (const e in A.targets[i].comments) {
        r.comments[e] = {
          blockId: A.targets[i].comments[e].blockId,
          x: Math.round(A.targets[i].comments[e].x || 0),
          y: Math.round(A.targets[i].comments[e].y || 0),
          width: Math.round(A.targets[i].comments[e].width || 0),
          height: Math.round(A.targets[i].comments[e].height || 0),
          minimized: A.targets[i].comments[e].minimized,
          text: A.targets[i].comments[e].text,
        };
      }
      for (const e in A.targets[i].costumes) {
        r.costumes[e] = {
          assetId: A.targets[i].costumes[e].assetId,
          name: A.targets[i].costumes[e].name,
          bitmapResolution: A.targets[i].costumes[e].bitmapResolution,
          rotationCenterX: A.targets[i].costumes[e].rotationCenterX,
          rotationCenterY: A.targets[i].costumes[e].rotationCenterY,
          md5ext: A.targets[i].costumes[e].md5ext,
          dataFormat: A.targets[i].costumes[e].dataFormat,
        };
      }
      for (const e in A.targets[i].sounds) {
        r.sounds[e] = {
          assetId: A.targets[i].sounds[e].assetId,
          name: A.targets[i].sounds[e].name,
          dataFormat: A.targets[i].sounds[e].dataFormat,
          rate: A.targets[i].sounds[e].rate,
          sampleCount: A.targets[i].sounds[e].sampleCount,
          md5ext: A.targets[i].sounds[e].md5ext,
        };
      }
      t.targets.push(r);
    }
    for (const e in A.monitors) {
      t.monitors.push({
        id: A.monitors[e].id,
        mode: A.monitors[e].mode,
        opcode: A.monitors[e].opcode,
        params: A.monitors[e].params,
        spriteName: A.monitors[e].spriteName || "",
        value: String(A.monitors[e].value),
        width: A.monitors[e].width,
        height: A.monitors[e].height,
        x: Math.round(A.monitors[e].x || 0),
        y: Math.round(A.monitors[e].y || 0),
        visible: A.monitors[e].visible,
        sliderMin: Math.round(A.monitors[e].sliderMin || 0),
        sliderMax: Math.round(A.monitors[e].sliderMax || 0),
        isDiscrete: A.monitors[e].isDiscrete,
        variableId: A.monitors[e].variableId,
        variableType: A.monitors[e].variableType,
      });
    }
    for (const n in A.extensionData) {
      t.extensionData[n] = {
        data: e(A.extensionData[n]),
        parse: typeof A.extensionData[n] != "string",
      };
    }
    const i = g.verify(t);
    if (i) {
      alert(i);
      throw new Error(i);
    }
    return g.encode(g.create(t)).finish();
  },
  protobufToJson: E,
  protobufToPMP: function (A, e) {
    return Q(E(A), e);
  },
  jsonToPMP: Q,
  partsToPMP: Q,
  PMPToParts: async function (A) {
    const e = await a.loadAsync(A);
    const t = JSON.parse(await e.files["project.json"].async("string"));
    const n = e.files;
    delete n["project.json"];
    const i = [];
    for (const A of Object.values(n)) {
      i.push([await A.async("blob"), A.name]);
    }
    return {
      json: t,
      assets: i,
    };
  },
};
