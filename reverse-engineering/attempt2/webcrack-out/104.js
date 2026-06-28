const n = require("./5.js");
const i = {};
const r = new DOMParser();
const o = (A) => {
  n.warn(A);
  return {
    msg: A,
    isNoop: true,
    isError: true,
  };
};
function s(A, e) {
  let t = {};
  for (let s of e) {
    var i = s.info.switches;
    if (!i) {
      continue;
    }
    t[s.info.opcode] = i.map((t) => {
      switch (typeof t) {
        case "object":
          break;
        case "string":
          t = {
            opcode: t,
          };
          break;
        default:
          return o(typeof t + " disallowed");
      }
      if (t.isNoop) {
        return {
          isNoop: true,
          msg: t.overwriteText ?? s.info.switchText ?? s.info.text,
        };
      }
      if (!t.opcode) {
        return o("No defined opcode");
      }
      let u = e.find((A) => A.info.opcode === t.opcode);
      if (!u) {
        return o(`Block ${t.opcode} doesn't exist`);
      }
      let l = {};
      let h = t.createArguments ?? {};
      r.parseFromString(u.xml, "text/xml")
        .querySelectorAll(`[type="${u.json.type}"] > value`)
        .forEach((e) => {
          let B = e.getAttribute("name");
          if (s.info.arguments[B] && !(t.remapArguments ?? {})[B]) {
            return;
          }
          if (Object.values(t.remapArguments ?? {}).includes(B)) {
            return;
          }
          let c = (h[B] ?? u.info.arguments[B].defaultValue ?? "").toString();
          let g = e.getElementsByTagName("shadow");
          if (!g.length) {
            n.log(`${"Got a null input, " + B + ", in "}${A}_${t.opcode}`);
            n.log(g);
            l[B] = {
              shadowType: null,
              value: c,
            };
            return;
          }
          g = g[0].getAttribute("type");
          l[B] = {
            shadowType: g,
            value: c,
          };
        });
      const w = Object.keys(s.info.arguments).filter((A) => {
        return (
          !!u.info.arguments[A] &&
          !!(t.remapArguments ?? {})[A] &&
          !Object.values(t.remapArguments ?? {}).includes(A)
        );
      });
      const C = {};
      r.parseFromString(s.xml, "text/xml")
        .querySelectorAll(`[type="${s.json.type}"] > value`)
        .forEach((A) => {
          let n = A.getAttribute("name");
          if ((t.remapArguments ?? {})[n]) {
            n = t.remapArguments[n];
          }
          if (!u.info.arguments[n]) {
            return;
          }
          let i = A.querySelector("shadow");
          if (i) {
            i = i.getAttribute("type");
            C[n] = i;
          }
        });
      r.parseFromString(u.xml, "text/xml")
        .querySelectorAll(`[type="${u.json.type}"] > value`)
        .forEach((A) => {
          let e = A.getAttribute("name");
          if (!C[e]) {
            return;
          }
          let t = A.querySelector("shadow");
          if (t) {
            t = t.getAttribute("type");
            if (C[e] != t) {
              C[e] = t;
            } else {
              delete C[e];
            }
          }
        });
      return {
        opcode: `${A}_${t.opcode}`,
        msg: t.overwriteText ?? u.info.switchText ?? u.info.text,
        mapFieldValues: t.remapMenus ?? {},
        remapInputName: t.remapArguments ?? {},
        createInputs: l,
        splitInputs: w,
        remapShadowType: C,
      };
    });
  }
  return t;
}
module.exports = function (A) {
  let e = A.runtime;
  for (let A of e._blockInfo) {
    if (!(A.id in i)) {
      i[A.id] = s(A.id, A.blocks);
    }
  }
  return i;
};
module.exports.get_extension_switches = s;
module.exports.noopSwitch = {
  isNoop: true,
};
