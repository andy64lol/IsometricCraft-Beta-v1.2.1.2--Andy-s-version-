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
const s = require("./3.js");
const a = require("./2.js");
const B = require("./27.js");
const c = {
  isNoop: true,
};
const g = (A, e) => {
  if (A.charAt(e) !== '"') {
    return false;
  }
  let t = e - 1;
  let n = false;
  while (A.charAt(t) === "\\") {
    n = !n;
    t -= 1;
  }
  return n;
};
const E = {
  help: "List all commands and how to use them.\n\tSpecify a command after to only include that explanation.",
  exit: "Closes the debugger.",
  start: "Restarts the project like the flag was clicked.",
  stop: "Stops the project.",
  pause: "Pauses the project.",
  resume: "Resumes the project.",
  broadcast: "Starts a broadcast by name.",
  getvar:
    "Gets the value of a variable by name.\n\tAdd a sprite name to specify a variable in a sprite.",
  setvar:
    "Sets the value of a variable by name.\n\tAdd a sprite name to specify a variable in a sprite.",
  getlist:
    "Gets the value of a list by name.\n\tReturns an array.\n\tAdd a sprite name to specify a list in a sprite.",
  setlist:
    "Sets the value of a list by name.\n\tThe list will be set to the array specified.\n\tUse a sprite name as the first parameter instead to specify a list in a sprite.",
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.console = document.body.appendChild(document.createElement("div"));
    this.console.style =
      "display: none;position: absolute; left: 40px; top: 40px;resize: both; border-radius: 8px;box-shadow: 0px 0px 10px black; border: 1px solid rgba(0, 0, 0, 0.15);background: black; font-family: monospace;min-height: 3rem; min-width: 128px; width: 480px; height: 480px;overflow: hidden; z-index: 1000000;";
    this.consoleHeader = this.console.appendChild(
      document.createElement("div"),
    );
    this.consoleHeader.style =
      "width: 100%; height: 2rem;position: absolute; left: 0px; top: 0px;display: flex; flex-direction: column; align-items: center;justify-content: center; color: white; cursor: move;background: #333333; z-index: 1000001; user-select: none;";
    this.consoleHeader.innerHTML = "<p>Debugger</p>";
    this.consoleLogs = this.console.appendChild(document.createElement("div"));
    this.consoleLogs.style =
      "width: 100%; height: calc(100% - 3rem);position: absolute; left: 0px; top: 2rem;color: white; cursor: text; overflow: auto;background: transparent; outline: unset !important;border: 0; margin: 0; padding: 0; font-family: monospace;display: flex; flex-direction: column; align-items: flex-start;z-index: 1000005; user-select: text;";
    this.consoleBar = this.console.appendChild(document.createElement("div"));
    this.consoleBar.style =
      "width: 100%; height: 1rem;position: absolute; left: 0px; bottom: 0px;display: flex; flex-direction: row;color: white; cursor: text; background: black;z-index: 1000001; user-select: none;";
    this.consoleBarInput = this.consoleBar.appendChild(
      document.createElement("input"),
    );
    this.consoleBarInput.style =
      "width: calc(100% - 16px); height: 100%;position: absolute; left: 16px; top: 0px;border: 0; padding: 0; margin: 0; font-family: monospace;color: white; cursor: text; background: black;z-index: 1000003; user-select: none; outline: unset !important;";
    const e = this.consoleBar.appendChild(document.createElement("div"));
    e.style =
      "width: 16px; height: 100%;position: absolute; left: 0px; top: 0px;color: white; cursor: text;z-index: 1000002; user-select: none;";
    e.innerHTML = ">";
    e.onclick = () => {
      this.consoleBarInput.focus();
    };
    this.consoleBarInput.onkeydown = (A) => {
      if (A.ctrlKey || A.metaKey || A.shiftKey || A.altKey) {
        return;
      }
      if (A.key.toLowerCase() !== "enter") {
        return;
      }
      const e = this.consoleBarInput.value;
      this.consoleBarInput.value = "";
      this._addLog(`> ${e}`, "opacity: 0.7;");
      let t = {};
      try {
        t = this._parseCommand(e);
      } catch (A) {
        this._addLog(`${A}`, "color: red;");
        return;
      }
      console.log(t);
      this._runCommand(t);
    };
    let t = false;
    let n = 0;
    let i = 0;
    this.consoleHeader.onmousedown = (A) => {
      if (A.button !== 0) {
        return;
      }
      t = true;
      A.preventDefault();
      const e = this.console.getBoundingClientRect();
      n = A.clientX - e.left;
      i = A.clientY - e.top;
    };
    document.addEventListener("mousemove", (A) => {
      if (t) {
        A.preventDefault();
        this.console.style.left = `${A.clientX - n}px`;
        this.console.style.top = `${A.clientY - i}px`;
      }
    });
    document.addEventListener("mouseup", (A) => {
      t &&= false;
    });
    this._logs = [];
    this.commandSet = {};
    this.commandExplanations = {};
  }
  getInfo() {
    return {
      id: "jgDebugging",
      name: "Debugging",
      color1: "#878787",
      color2: "#757575",
      blocks: [
        {
          opcode: "openDebugger",
          text: "open debugger",
          blockType: o.COMMAND,
          switches: [c, "closeDebugger"],
        },
        {
          opcode: "closeDebugger",
          text: "close debugger",
          blockType: o.COMMAND,
          switches: ["openDebugger", c],
        },
        "---",
        {
          opcode: "log",
          text: "log [INFO]",
          blockType: o.COMMAND,
          arguments: {
            INFO: {
              type: s.STRING,
              defaultValue: "Hello!",
            },
          },
          switches: [c, "warn", "error"],
          switchText: "log",
        },
        {
          opcode: "warn",
          text: "warn [INFO]",
          blockType: o.COMMAND,
          arguments: {
            INFO: {
              type: s.STRING,
              defaultValue: "Warning",
            },
          },
          switches: ["log", c, "error"],
          switchText: "warn",
        },
        {
          opcode: "error",
          text: "error [INFO]",
          blockType: o.COMMAND,
          arguments: {
            INFO: {
              type: s.STRING,
              defaultValue: "Error",
            },
          },
          switches: ["log", "warn", c],
          switchText: "error",
        },
        "---",
        {
          opcode: "breakpoint",
          blockType: o.COMMAND,
        },
      ],
    };
  }
  _addLog(A, e) {
    const t = this.consoleLogs.appendChild(document.createElement("p"));
    this._logs.push(A);
    t.style = "white-space: break-spaces;";
    if (e) {
      t.style = `white-space: break-spaces; ${e}`;
    }
    t.innerHTML = B(A);
    this.consoleLogs.scrollBy(0, 1000000);
  }
  _parseCommand(A) {
    const e = a.toString(A);
    const t = {
      command: "",
      args: [],
    };
    let n = "";
    let i = true;
    let r = false;
    let o = -1;
    for (const A of e.split("")) {
      o++;
      if (i) {
        if (A === " " || A === "\t") {
          if (n.length <= 0) {
            throw new SyntaxError("No command before white-space");
          }
          t.command = n;
          n = "";
          i = false;
          continue;
        }
        n += A;
      } else if (r) {
        if (A !== '"' || g(e, o)) {
          n += A;
        } else {
          r = false;
          t.args.push(JSON.parse(`"${n}"`));
          n = "";
        }
      } else {
        if (A !== '"') {
          if (A === " " || A === "\t") {
            t.args.push(n);
            n = "";
            continue;
          }
          n += A;
          continue;
        }
        if (n.length > 0) {
          throw new SyntaxError("Cannot prefix string argument");
        }
        r = true;
      }
    }
    if (r) {
      throw new SyntaxError("String never terminates in command");
    }
    if (i && n.length > 0) {
      t.command = n;
      i = false;
    } else if (n.length > 0) {
      t.args.push(n);
    }
    return t;
  }
  _runCommand(A) {
    if (!A) {
      return;
    }
    if (!A.command) {
      return;
    }
    const e = A.command;
    const t = A.args;
    switch (e) {
      case "help": {
        if (t.length > 0) {
          const A = t[0];
          let e = "No description defined for this command.";
          if (A in this.commandExplanations) {
            e = this.commandExplanations[A];
          } else if (A in E) {
            e = E[A];
          }
          this._addLog(`- Command: ${A}
${e}`);
          break;
        }
        const A = i(i({}, this.commandExplanations), E);
        let e = "";
        for (const t in A) {
          e += `${t} - ${A[t]}
`;
        }
        this._addLog(e);
        break;
      }
      case "exit":
        this.closeDebugger();
        break;
      default:
        if (!(e in this.commandSet)) {
          this._addLog(
            `Command "${e}" not found. Check "help" for command list.`,
            "color: red;",
          );
          break;
        }
        try {
          this.commandSet[e](...t);
        } catch (A) {
          this._addLog(`Error: ${A}`, "color: red;");
        }
    }
  }
  _findBlockFromId(A, e) {
    if (!e) {
      return;
    }
    if (!e.blocks) {
      return;
    }
    if (!e.blocks._blocks) {
      return;
    }
    return e.blocks._blocks[A];
  }
  openDebugger() {
    this.console.style.display = "";
  }
  closeDebugger() {
    this.console.style.display = "none";
  }
  log(A) {
    const e = a.toString(A.INFO);
    console.log(e);
    this._addLog(e);
  }
  warn(A) {
    const e = a.toString(A.INFO);
    console.warn(e);
    this._addLog(e, "color: yellow;");
  }
  error(A, e) {
    const t = [];
    const n = e.target;
    const i = e.thread;
    if (i.stackClick) {
      t.push("clicked blocks");
    }
    const r = i.peekStack();
    const o = this._findBlockFromId(r, n);
    if (o) {
      t.push(`block ${o.opcode}`);
    } else {
      t.push(`block ${r}`);
    }
    const s = this._findBlockFromId(i.topBlock, n);
    if (s) {
      t.push(`event ${s.opcode}`);
    } else {
      t.push(`event ${i.topBlock}`);
    }
    t.push(`sprite ${n.sprite.name}`);
    const B = `Error: ${a.toString(A.INFO)}
${t.map((A) => `\tat ${A}`).join("\n")}`;
    console.error(B);
    this._addLog(B, "color: red;");
  }
  breakpoint() {
    this.runtime.pause();
  }
};
