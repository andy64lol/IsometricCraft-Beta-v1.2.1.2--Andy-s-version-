const n = require("./1.js");
const i = require("./3.js");
const r = require("./4.js");
const o = require("./2.js");
const s = require("./7.js");
const a = require("./351.js");
const B = require("./367.js");
const c = require("./368.js");
const g = require("./369.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.map = new g();
    this.pather = {
      x: 0,
      y: 0,
      width: 1,
      height: 1,
    };
    this.pathNodes = new B();
  }
  getInfo() {
    return {
      id: "jgPathfinding",
      name: "Pathfinding",
      color1: "#5386E2",
      color2: "#4169B1",
      blocks: [
        {
          opcode: "createBlockadeAt",
          text: r({
            id: "jgPathfinding.blocks.createBlockadeAt",
            default: "create blockade at x1: [X1] y1: [Y1] x2: [X2] y2: [Y2]",
            description:
              "Block that creates a blockade in the pathfinding area.",
          }),
          arguments: {
            X1: {
              type: i.NUMBER,
              defaultValue: -70,
            },
            Y1: {
              type: i.NUMBER,
              defaultValue: 20,
            },
            X2: {
              type: i.NUMBER,
              defaultValue: 70,
            },
            Y2: {
              type: i.NUMBER,
              defaultValue: -20,
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "clearBlockades",
          text: r({
            id: "jgPathfinding.blocks.clearBlockades",
            default: "clear blockades",
            description:
              "Block that removes all blockades in the pathfinding area.",
          }),
          blockType: n.COMMAND,
        },
        {
          opcode: "setPatherXY",
          text: r({
            id: "jgPathfinding.blocks.setPatherXY",
            default: "set pather starting x: [X] y: [Y]",
            description:
              "Block that sets the starting position for the pather.",
          }),
          arguments: {
            X: {
              type: i.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: i.NUMBER,
              defaultValue: 120,
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "setWidthHeight",
          text: r({
            id: "jgPathfinding.blocks.setWidthHeight",
            default: "set pather width: [WIDTH] height: [HEIGHT]",
            description:
              "Block that sets the width and height of the path follower. This allows sprites to avoid clipping inside walls on the way to the destination.",
          }),
          arguments: {
            WIDTH: {
              type: i.NUMBER,
              defaultValue: 55,
            },
            HEIGHT: {
              type: i.NUMBER,
              defaultValue: 95,
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "pathToSpot",
          text: r({
            id: "jgPathfinding.blocks.pathToSpot",
            default: "find path to x: [X] y: [Y] around blockades",
            description:
              "Block that finds a path around blockades in the pathfinding area to get to a location.",
          }),
          arguments: {
            X: {
              type: i.NUMBER,
              defaultValue: 60,
            },
            Y: {
              type: i.NUMBER,
              defaultValue: -60,
            },
          },
          blockType: n.COMMAND,
        },
        "---",
        {
          opcode: "setListToPath",
          text: r({
            id: "jgPathfinding.blocks.setListToPath",
            default: "set [LIST] to current path",
            description: "Block that sets a list to the current path.",
          }),
          arguments: {
            LIST: {
              type: i.LIST,
            },
          },
          hideFromPalette: true,
          blockType: n.COMMAND,
        },
        {
          opcode: "getPathAs",
          text: r({
            id: "jgPathfinding.blocks.getPathAs",
            default: "current path as [TYPE]",
            description:
              "Block that returns the current path in a certain way.",
          }),
          arguments: {
            TYPE: {
              type: i.STRING,
              menu: "pathReturnType",
            },
          },
          disableMonitor: true,
          blockType: n.REPORTER,
        },
      ],
      menus: {
        pathReturnType: {
          acceptReporters: true,
          items: [
            "json arrays",
            "json array with objects",
            "json object",
            "comma seperated list",
          ].map((A) => ({
            text: A,
            value: A,
          })),
        },
      },
    };
  }
  createBlockadeAt(A) {
    const e = o.toNumber(A.X1);
    const t = o.toNumber(A.Y1);
    const n = o.toNumber(A.X2);
    const i = o.toNumber(A.Y2);
    this.map.add(e, t, n, i);
  }
  clearBlockades() {
    this.map.clear();
  }
  setPatherXY(A) {
    const e = o.toNumber(A.X);
    const t = o.toNumber(A.Y);
    this.pather.x = e;
    this.pather.y = t;
  }
  setWidthHeight(A) {
    const e = o.toNumber(A.WIDTH);
    const t = o.toNumber(A.HEIGHT);
    this.pather.width = e;
    this.pather.height = t;
  }
  pathToSpot(A) {
    const e = o.toNumber(A.X);
    const t = o.toNumber(A.Y);
    const n = this.map.toGrid();
    const i = this.runtime.stageWidth;
    const r = this.runtime.stageHeight;
    const g =
      (r > i ? r : i) +
      (this.pather.height > this.pather.width
        ? this.pather.height
        : this.pather.width) +
      24;
    const E = c.marginGrid(n.grid, g);
    const Q = c.padGrid(E, this.pather.width, this.pather.height);
    const u = n.offset;
    u.left -= g;
    u.top += g;
    const l = new a.Grid(Q);
    const h = new a.AStarFinder({
      allowDiagonal: true,
      dontCrossCorners: true,
    });
    const w = s.simple({
      start: {
        x: this.pather.x - u.left,
        y: Math.abs(this.pather.y - u.top),
      },
      end: {
        x: e - u.left,
        y: Math.abs(t - u.top),
      },
    });
    const C = a.Util.compressPath(
      h.findPath(w.start.x, w.start.y, w.end.x, w.end.y, l),
    );
    const I = new B();
    for (const A of C) {
      const e = A[0] + u.left;
      const t = 0 - (A[1] - u.top);
      I.push([e, t]);
    }
    this.pathNodes = I;
  }
  setListToPath(A, e) {
    console.log(A);
    e.target.lookupOrCreateList(A.LIST.id, A.LIST.name).value = push(A.ITEM);
  }
  getPathAs(A) {
    switch (o.toString(A.TYPE).toLowerCase()) {
      case "json array with objects":
        return JSON.stringify(this.pathNodes.getObjects());
      case "json object":
        return JSON.stringify(this.pathNodes.getAsObject());
      case "comma seperated list":
        return this.pathNodes.getCommaSeperated();
      default:
        return JSON.stringify(this.pathNodes.getRaw());
    }
  }
};
