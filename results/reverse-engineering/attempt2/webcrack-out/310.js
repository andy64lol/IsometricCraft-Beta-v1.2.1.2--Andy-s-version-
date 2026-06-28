const n = require("./1.js");
const i = require("./3.js");
const r = require("./311.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "JgPermissionBlocks",
      name: "Permissions",
      color1: "#00C4FF",
      color2: "#0093FF",
      blocks: [
        {
          blockType: n.LABEL,
          text: "This extension is deprecated.",
        },
        {
          hideFromPalette: true,
          opcode: "requestPermission",
          text: "request [PERMISSION] permission",
          disableMonitor: false,
          blockType: n.BOOLEAN,
          arguments: {
            PERMISSION: {
              type: i.STRING,
              menu: "permissions",
              defaultValue: "javascript",
            },
          },
        },
        {
          hideFromPalette: true,
          opcode: "requestPermission2",
          text: "request [PERMISSION] permission",
          disableMonitor: false,
          blockType: n.BOOLEAN,
          arguments: {
            PERMISSION: {
              type: i.STRING,
              menu: "permissions2",
            },
          },
        },
        {
          hideFromPalette: true,
          opcode: "requestAllPermission",
          text: "request all permissions",
          disableMonitor: false,
          blockType: n.BOOLEAN,
        },
        {
          hideFromPalette: true,
          opcode: "requestSitePermission",
          text: "request permission to show [URL]",
          disableMonitor: false,
          blockType: n.BOOLEAN,
          arguments: {
            URL: {
              type: i.STRING,
              defaultValue: "https://www.example.com",
            },
          },
        },
      ],
      menus: {
        permissions: "fetchPermissionsList",
        permissions2: "fetchPermissionsList2",
      },
    };
  }
  fetchPermissionsList() {
    return Object.getOwnPropertyNames(r.permissions)
      .filter((A) => typeof r.permissions[A] == "boolean")
      .map((A) => ({
        text: A,
        value: A,
      }));
  }
  fetchPermissionsList2() {
    return Object.getOwnPropertyNames(r.permissions)
      .filter((A) => typeof r.permissions[A] == "boolean")
      .filter((A) => A !== "javascript")
      .map((A) => ({
        text: A,
        value: A,
      }));
  }
  requestPermission(A) {
    const e = A.PERMISSION;
    return r.permissions[e] == 1 || r.RequestPermission(e);
  }
  requestPermission2(A) {
    const e = A.PERMISSION;
    return r.permissions[e] == 1 || r.RequestPermission(e);
  }
  requestAllPermission() {
    return r.RequestAllPermissions();
  }
  requestSitePermission(A) {
    const e = A.URL;
    return (
      r.permissions.limitedWebsites[e] == 1 ||
      r.RequestPermission("limitedWebsite", e)
    );
  }
};
