function t(A, e, t) {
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
class n {
  static get skipPermissionRequest() {
    return (
      !!vm &&
      !!vm.runtime &&
      vm.runtime.isProjectPermissionManagerDisabled === true
    );
  }
  static GenerateCode(A) {
    return Array.from(new Array(A).keys())
      .map(() => Math.round(Math.random() * 9))
      .join("");
  }
  static EditPromptForAcceptCheck(A) {
    return String(A).replace(/ /gim, "").toLowerCase();
  }
  static RequestPermission(A) {
    if (n.skipPermissionRequest === true) {
      return true;
    }
    if (n.disabledPermissions.includes(A)) {
      return false;
    }
    for (
      var e = arguments.length, t = new Array(e > 1 ? e - 1 : 0), i = 1;
      i < e;
      i++
    ) {
      t[i - 1] = arguments[i];
    }
    if (A == "limitedWebsite") {
      if (t.length < 1) {
        throw new Error(
          "No URL specified what are you trying to get permission for bro",
        );
      }
      if (!n.IsUrlSafe(t[0])) {
        return false;
      }
    }
    if (A == "limitedWebsite" && n.permissions.limitedWebsites[t[0]] == 1) {
      return true;
    }
    if (n.permissions[A]) {
      return true;
    }
    let r = `Allow this project to ${n.permissionMessages[A]}?`;
    for (let A = 0; A < t.length; A++) {
      const e = t[A];
      r = r.replace(`\$${A}`, n.IsDataUrl(e) ? "custom website" : String(e));
    }
    r += "\n\nThis will allow the project to:\n";
    n.permissionDrawbacks[A].forEach((A) => {
      r += `▪ ${A}
`;
    });
    let o = "ok";
    if (n.requiresCode.includes(A)) {
      o = n.GenerateCode(6);
    }
    r += `
Type "${o}" to allow, or type "stop" to never ask for this permission again.`;
    const s = n.EditPromptForAcceptCheck(prompt(r, ""));
    if (s == "stop") {
      n.disabledPermissions.push(A);
      return false;
    }
    const a = s === String(o);
    if (A == "limitedWebsite") {
      return !!a && ((n.permissions.limitedWebsites[t[0]] = true), true);
    } else {
      n.permissions[A] = a;
      return a;
    }
  }
  static RequestAllPermissions() {
    if (n.skipPermissionRequest === true) {
      return true;
    }
    if (n.disabledPermissions.includes("all")) {
      return false;
    }
    const A = [];
    Object.getOwnPropertyNames(n.permissions).forEach((e) => {
      if (typeof n.permissions[e] == "boolean") {
        A.push(e);
      }
    });
    let e = "Give all permissions to this project?";
    e += "\n\nThis will allow the project to:\n";
    A.forEach((A) => {
      n.permissionDrawbacks[A].forEach((A) => {
        e += `▪ ${A}
`;
      });
    });
    const t = n.GenerateCode(8);
    e += `
Type "${t}" to allow, or type "stop" to never ask for all permissions again.`;
    const i = n.EditPromptForAcceptCheck(prompt(e, ""));
    if (i == "stop") {
      n.disabledPermissions.push("all");
      return false;
    }
    return (
      i === String(t) &&
      (Object.getOwnPropertyNames(n.permissions).forEach((A) => {
        if (typeof n.permissions[A] == "boolean") {
          n.permissions[A] = true;
        }
      }),
      true)
    );
  }
  static CanCreateURLObject(A) {
    let e = true;
    try {
      new URL(A);
    } catch (A) {
      e = false;
    }
    return e;
  }
  static IsDataUrl(A) {
    if (!this.CanCreateURLObject(A)) {
      return false;
    }
    return new URL(A).protocol === "data:";
  }
  static IsUrlSafe(A) {
    if (!this.CanCreateURLObject(A)) {
      return false;
    }
    if (n.IsDataUrl(A)) {
      return true;
    }
    const e = new URL(A).origin.toLowerCase();
    let t = true;
    if (
      e.includes("xxx") ||
      e.includes("adult") ||
      e.includes("sex") ||
      e.includes("porn") ||
      e.includes("booru") ||
      e.includes("hentai")
    ) {
      t = false;
    }
    return t;
  }
}
t(n, "permissions", {
  javascript: true,
  camera: true,
  allWebsites: true,
  cameraPictures: false,
  scratchSignIn: true,
  limitedWebsites: {},
});
t(n, "permissionMessages", {
  javascript: "use custom code in JavaScript",
  camera: "turn on your camera",
  allWebsites: "display all websites",
  cameraPictures: "take screenshots while your camera is on",
  scratchSignIn: "sign in with Scratch",
  limitedWebsite: "display $0",
});
t(n, "permissionDrawbacks", {
  javascript: [],
  camera: [],
  allWebsites: [],
  cameraPictures: ["take a screenshot while your camera is visible"],
  scratchSignIn: [],
  limitedWebsite: [],
});
t(n, "requiresCode", []);
t(n, "disabledPermissions", []);
module.exports = n;
