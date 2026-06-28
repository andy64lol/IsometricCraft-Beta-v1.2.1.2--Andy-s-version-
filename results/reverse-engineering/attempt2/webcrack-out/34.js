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
const r = require("./9.js");
const o = "'none'";
const s = {
  accelerometer: o,
  "ambient-light-sensor": o,
  battery: o,
  camera: o,
  "display-capture": o,
  "document-domain": o,
  "encrypted-media": o,
  fullscreen: o,
  geolocation: o,
  gyroscope: o,
  magnetometer: o,
  microphone: o,
  midi: o,
  payment: o,
  "picture-in-picture": o,
  "publickey-credentials-get": o,
  "speaker-selection": o,
  usb: o,
  vibrate: o,
  vr: o,
  "screen-wake-lock": o,
  "web-share": o,
  "interest-cohort": o,
};
const a = () => {
  const A = document.createElement("iframe");
  const e = r() + r() + r() + r();
  A.dataset.id = e;
  A.style.display = "none";
  A.setAttribute("aria-hidden", "true");
  A.sandbox = "allow-scripts allow-modals";
  A.allow = Object.entries(s)
    .map((A) => {
      let e = n(A, 2);
      let t = e[0];
      let i = e[1];
      return `${t} ${i}`;
    })
    .join("; ");
  document.body.append(A);
  return A;
};
window.origin;
const B = (A, e) => {
  const t = [
    "<!DOCTYPE html>",
    "<html>",
    "<body>",
    "<script>",
    `(async () => {
    let result = null;
    let success = true;
    try {
        // techincally eval can also postMessage
        // and also modify success & result probably
        // but theres no real reason to prevent it
        // nor does the user have any reason to do it
        result = await eval(${((A) => JSON.stringify(A).replaceAll("</script>", "<\\/script>"))(A)});
    } catch (err) {
        success = false;
        result = err;
    }

    const parent = window.parent;
    const origin = '*';
    console.log(origin);

    try {
        parent.postMessage({
            payload: {
                success: success,
                value: result,
                id: ${JSON.stringify(e.dataset.id)}
            },
        }, origin);
    } catch (topLevelError) {
        // couldnt clone likely
        try {
            parent.postMessage({
                payload: {
                    success: success,
                    value: JSON.stringify(result),
                    id: ${JSON.stringify(e.dataset.id)}
                },
            }, origin);
        } catch (err) {
            // ok we cant stringify it just error
            parent.postMessage({
                payload: {
                    success: false,
                    value: [String(topLevelError), String(err)].join("; "),
                    id: ${JSON.stringify(e.dataset.id)}
                },
            }, origin);
        }
    }
})();`,
    "</script>",
    "</body>",
    "</html>",
  ].join("\n");
  const n = new Blob([t], {
    type: "text/html;charset=UTF-8",
  });
  return URL.createObjectURL(n);
};
module.exports = class {
  static execute(A) {
    return new Promise((e) => {
      const t = a();
      const n = (A) => {
        var i;
        var r;
        var o;
        ((i = A),
        (r = t),
        (o = n),
        new Promise((A) => {
          if (!i.data.payload) {
            return;
          }
          if (i.data.payload.id !== r.dataset.id) {
            return;
          }
          const e = i.data.payload;
          window.removeEventListener("message", o);
          try {
            const A = r.src;
            URL.revokeObjectURL(A);
          } catch (A) {
            console.warn("failed to revoke url of iframe sandboxed eval");
          }
          r.remove();
          A(e);
        })).then((A) => {
          e({
            success: A.success,
            value: A.value,
          });
        });
      };
      window.addEventListener("message", n);
      t.src = B(A, t);
    });
  }
};
