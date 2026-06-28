function n(A, e) {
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
function i(A) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] ?? {};
    if (e % 2) {
      n(Object(t), true).forEach(function (e) {
        r(A, e, t[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(t));
    } else {
      n(Object(t)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(t, e));
      });
    }
  }
  return A;
}
function r(A, e, t) {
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
const o = require("./1.js");
require("./10.js");
const s = require("./3.js");
require("./15.js");
const a = require("./2.js");
let B = {
  Type: class {},
  Block: {},
  Argument: {},
};
module.exports = class {
  constructor() {
    if (!vm.jwArray) {
      vm.extensionManager.loadExtensionIdSync("jwArray");
    }
    B = vm.jwArray;
  }
  getInfo() {
    return {
      id: "jwStorage",
      name: "Assets",
      color1: "#6f6df0",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGNpcmNsZSBzdHlsZT0ic3Ryb2tlLXdpZHRoOiAyOyBwYWludC1vcmRlcjogc3Ryb2tlOyBzdHJva2U6IHJnYig4OCwgODcsIDE5Mik7IGZpbGw6IHJnYigxMTEsIDEwOSwgMjQwKTsiIGN4PSIxMCIgY3k9IjEwIiByPSI5Ij48L2NpcmNsZT4KICA8cGF0aCBkPSJNIDYuOTA2IDMuODEzIEMgNi4wNTMgMy44MTMgNS4zNiA0LjUwNiA1LjM2IDUuMzYgTCA1LjM2IDE0LjY0IEMgNS4zNiAxNS40OTQgNi4wNTMgMTYuMTg3IDYuOTA2IDE2LjE4NyBMIDEzLjA5NCAxNi4xODcgQyAxMy45NDcgMTYuMTg3IDE0LjY0IDE1LjQ5NCAxNC42NCAxNC42NCBMIDE0LjY0IDkuMjI3IEMgMTQuNjQgOC43MTIgMTQuMzgyIDguMTk1IDEzLjg2NyA3LjY4IEwgMTAuNzczIDQuNTg2IEMgMTAuMjU4IDQuMDcxIDkuNzQyIDMuODEzIDkuMjI3IDMuODEzIEwgNi45MDYgMy44MTMgWiBNIDguNDUzIDYuMTMzIEMgOC40NTMgNS4xMDEgOC45NjggNS4xMDEgMTAgNi4xMzMgTCAxMi4zMiA4LjQ1MyBDIDEzLjM1MiA5LjQ4NSAxMy4zNTIgMTAgMTIuMzIgMTAgTCAxMCAxMCBDIDkuMTQ2IDEwIDguNDUzIDkuMzA3IDguNDUzIDguNDUzIEwgOC40NTMgNi4xMzMgWiIgZmlsbD0iI2ZmZiIgc3R5bGU9InN0cm9rZS13aWR0aDogMTsiPjwvcGF0aD4KPC9zdmc+",
      blocks: [
        {
          opcode: "getFile",
          text: "get file [NAME] as [TYPE]",
          blockType: o.REPORTER,
          arguments: {
            NAME: {
              type: s.STRING,
              defaultValue: "file.txt",
            },
            TYPE: {
              menu: "fileExportType",
              defaultValue: "text",
            },
          },
        },
        {
          opcode: "fileExists",
          text: "file/directory [NAME] exists?",
          blockType: o.BOOLEAN,
          arguments: {
            NAME: {
              type: s.STRING,
              defaultValue: "file.txt",
            },
          },
        },
        "---",
        i(
          {
            opcode: "getAllFiles",
            text: "get all files",
          },
          B.Block,
        ),
        i(
          {
            opcode: "getAllDirectories",
            text: "get all directories",
          },
          B.Block,
        ),
        i(
          {
            opcode: "getFilesInFolder",
            text: "get files in directory [NAME]",
            arguments: {
              NAME: {
                type: s.STRING,
                defaultValue: "folder",
              },
            },
          },
          B.Block,
        ),
        i(
          {
            opcode: "getSubdirs",
            text: "get folders in directory [NAME]",
            arguments: {
              NAME: {
                type: s.STRING,
                defaultValue: "folder",
              },
            },
          },
          B.Block,
        ),
      ],
      menus: {
        fileExportType: ["text", "base64"],
      },
    };
  }
  async getFile(A) {
    let e = A.NAME;
    let t = A.TYPE;
    if (!vm._projectZip.files["extraAssets/"]) {
      return "";
    }
    e = a.toString(e);
    t = a.toString(t);
    let n = vm._projectZip.folder("extraAssets").file(e);
    if (!n) {
      return "";
    }
    switch (t) {
      case "text":
        return await n.async("text");
      case "base64":
        return await n.async("base64");
      default:
        return "";
    }
  }
  fileExists(A) {
    let e = A.NAME;
    if (vm._projectZip.files["extraAssets/"]) {
      e = a.toString(e);
      if (e.endsWith("/")) {
        e = e.substring(0, e.length - 1);
      }
      return (
        !!vm._projectZip.files[`extraAssets/${e}/`] ||
        !!vm._projectZip.folder("extraAssets").file(e)
      );
    } else {
      return "";
    }
  }
  getAllFiles() {
    if (vm._projectZip.files["extraAssets/"]) {
      return new B.Type(
        Object.values(vm._projectZip.files)
          .filter((A) => A.name.startsWith("extraAssets/") && !A.dir)
          .map((A) => A.name.substring(12)),
      );
    } else {
      return new B.Type();
    }
  }
  getAllDirectories() {
    if (vm._projectZip.files["extraAssets/"]) {
      return new B.Type(
        Object.values(vm._projectZip.files)
          .filter(
            (A) =>
              A.name.startsWith("extraAssets/") &&
              A.dir &&
              A.name !== "extraAssets/",
          )
          .map((A) => A.name.substring(12)),
      );
    } else {
      return new B.Type();
    }
  }
  getFilesInFolder(A) {
    let e = A.NAME;
    if (!vm._projectZip.files["extraAssets/"]) {
      return new B.Type();
    }
    e = a.toString(e);
    if (!e.endsWith("/")) {
      e += "/";
    }
    let t = e == "/" ? "extraAssets/" : `extraAssets/${e}`;
    let n = t.split("/").length;
    return new B.Type(
      Object.values(vm._projectZip.files)
        .filter(
          (A) =>
            A.name.startsWith(t) && A.name.split("/").length == n && !A.dir,
        )
        .map((A) => A.name.substring(12)),
    );
  }
  getSubdirs(A) {
    let e = A.NAME;
    if (!vm._projectZip.files["extraAssets/"]) {
      return new B.Type();
    }
    e = a.toString(e);
    if (!e.endsWith("/")) {
      e += "/";
    }
    let t = e == "/" ? "extraAssets/" : `extraAssets/${e}`;
    let n = t.split("/").length;
    return new B.Type(
      Object.values(vm._projectZip.files)
        .filter(
          (A) =>
            A.name.startsWith(t) && A.name.split("/").length == n + 1 && A.dir,
        )
        .map((A) => A.name.substring(12)),
    );
  }
};
