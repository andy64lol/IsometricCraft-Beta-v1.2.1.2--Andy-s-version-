const n = require("./4.js");
const i = require("./1.js");
const r = require("./3.js");
const o = require("./2.js");
const s = require("./16.js");
const a = s.validateJSON;
const B = s.validateArray;
const c = s.stringToEqivalint;
const g = s.valueToString;
s.validateRegex;
const E = {
  isNoop: true,
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "jgJSON",
      name: "JSON",
      color1: "#0FBD8C",
      color2: "#0EAF82",
      blocks: [
        {
          opcode: "json_validate",
          blockType: i.BOOLEAN,
          arguments: {
            json: {
              type: r.STRING,
              defaultValue: "{}",
            },
          },
          text: "is json [json] valid?",
          switches: [
            E,
            {
              opcode: "json_array_validate",
              remapArguments: {
                json: "array",
              },
            },
          ],
          switchText: "is json valid?",
        },
        "---",
        {
          opcode: "getValueFromJSON",
          text: n({
            id: "jgJSON.blocks.getValueFromJSON",
            default: "get [VALUE] from [JSON]",
            description: "Gets a value from a JSON object.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            VALUE: {
              type: r.STRING,
              defaultValue: n({
                id: "jgJSON.getValueFromJSON_value",
                default: "key",
                description:
                  "The name of the item you want to get from the JSON.",
              }),
            },
            JSON: {
              type: r.STRING,
              defaultValue: '{"key": "value"}',
            },
          },
          switches: [
            E,
            "getTreeValueFromJSON",
            {
              opcode: "setValueToKeyInJSON",
              remapArguments: {
                VALUE: "KEY",
              },
            },
            {
              opcode: "json_delete",
              remapArguments: {
                VALUE: "key",
                JSON: "json",
              },
            },
          ],
          switchText: "get key from json",
        },
        {
          opcode: "getTreeValueFromJSON",
          text: "get path [VALUE] from [JSON]",
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            VALUE: {
              type: r.STRING,
              defaultValue: "first/second",
            },
            JSON: {
              type: r.STRING,
              defaultValue: '{"first": {"second": 2, "third": 3}}',
            },
          },
          switches: [
            "getValueFromJSON",
            E,
            {
              opcode: "setValueToKeyInJSON",
              remapArguments: {
                VALUE: "KEY",
              },
            },
            {
              opcode: "json_delete",
              remapArguments: {
                VALUE: "key",
                JSON: "json",
              },
            },
          ],
          switchText: "get path from json",
        },
        {
          opcode: "setValueToKeyInJSON",
          text: n({
            id: "jgJSON.blocks.setValueToKeyInJSON",
            default: "set [KEY] to [VALUE] in [JSON]",
            description: "Returns the JSON with the key set to the value.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            VALUE: {
              type: r.STRING,
              defaultValue: n({
                id: "jgJSON.setValueToKeyInJSON_value",
                default: "value",
                description: "The value of the key you are setting.",
              }),
            },
            KEY: {
              type: r.STRING,
              defaultValue: n({
                id: "jgJSON.setValueToKeyInJSON_key",
                default: "key",
                description: "The key you are setting in the JSON.",
              }),
            },
            JSON: {
              type: r.STRING,
              defaultValue: "{}",
            },
          },
          switches: [
            {
              opcode: "getValueFromJSON",
              remapArguments: {
                KEY: "VALUE",
              },
            },
            {
              opcode: "getTreeValueFromJSON",
              remapArguments: {
                KEY: "VALUE",
              },
            },
            E,
            {
              opcode: "json_delete",
              remapArguments: {
                KEY: "key",
                JSON: "json",
              },
            },
          ],
          switchText: "set key to value in json",
        },
        {
          opcode: "json_delete",
          blockType: i.REPORTER,
          arguments: {
            json: {
              type: r.STRING,
              defaultValue: "{}",
            },
            key: {
              type: r.STRING,
              defaultValue: n({
                id: "jgJSON.setValueToKeyInJSON_key",
                default: "key",
                description: "The key you are setting in the JSON.",
              }),
            },
          },
          text: "in json [json] delete key [key]",
          switches: [
            {
              opcode: "getValueFromJSON",
              remapArguments: {
                key: "VALUE",
                json: "JSON",
              },
            },
            {
              opcode: "getTreeValueFromJSON",
              remapArguments: {
                key: "VALUE",
                json: "JSON",
              },
            },
            {
              opcode: "setValueToKeyInJSON",
              remapArguments: {
                key: "KEY",
                json: "JSON",
              },
            },
            E,
          ],
          switchText: "in json delete key",
        },
        {
          opcode: "json_values",
          blockType: i.REPORTER,
          arguments: {
            json: {
              type: r.STRING,
              defaultValue: "{}",
            },
          },
          text: "get all values from json [json]",
          switches: [E, "json_keys"],
          switchText: "get all values from json",
        },
        {
          opcode: "json_keys",
          blockType: i.REPORTER,
          arguments: {
            json: {
              type: r.STRING,
              defaultValue: "{}",
            },
          },
          text: "get all keys from json [json]",
          switches: ["json_values", E],
          switchText: "get all keys from json",
        },
        {
          opcode: "json_has",
          blockType: i.BOOLEAN,
          arguments: {
            json: {
              type: r.STRING,
              defaultValue: "{}",
            },
            key: {
              type: r.STRING,
              defaultValue: n({
                id: "jgJSON.setValueToKeyInJSON_key",
                default: "key",
                description: "The key you are setting in the JSON.",
              }),
            },
          },
          text: "json [json] has key [key]?",
        },
        {
          opcode: "json_combine",
          blockType: i.REPORTER,
          arguments: {
            one: {
              type: r.STRING,
              defaultValue: "{}",
            },
            two: {
              type: r.STRING,
              defaultValue: "{}",
            },
          },
          text: "combine json [one] and json [two]",
        },
        {
          blockType: i.LABEL,
          text: "Arrays",
        },
        {
          opcode: "json_array_validate",
          blockType: i.BOOLEAN,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: "[]",
            },
          },
          text: "is array [array] valid?",
          switches: [
            {
              opcode: "json_validate",
              remapArguments: {
                array: "json",
              },
            },
            E,
          ],
          switchText: "is array valid?",
        },
        {
          opcode: "json_array_split",
          blockType: i.REPORTER,
          arguments: {
            text: {
              type: r.STRING,
              defaultValue: "A, B, C",
            },
            delimeter: {
              type: r.STRING,
              defaultValue: ", ",
            },
          },
          text: "create an array from text [text] with delimeter [delimeter]",
          switches: [
            E,
            {
              opcode: "json_array_join",
              remapArguments: {
                text: "array",
              },
            },
          ],
          switchText: "create array from text",
        },
        {
          opcode: "json_array_join",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            delimeter: {
              type: r.STRING,
              defaultValue: ", ",
            },
          },
          text: "create text from array [array] with delimeter [delimeter]",
          switches: [
            {
              opcode: "json_array_split",
              remapArguments: {
                array: "text",
              },
            },
            E,
          ],
          switchText: "create text from array",
        },
        "---",
        {
          opcode: "json_array_push",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            item: {
              type: r.STRING,
              defaultValue: n({
                id: "jgJSON.setValueToKeyInJSON_value",
                default: "value",
                description: "The value of the key you are setting.",
              }),
            },
          },
          text: "in array [array] add [item]",
          switches: [
            E,
            "json_array_delete",
            "json_array_insert",
            "json_array_set",
          ],
          switchText: "in array add item",
        },
        "---",
        {
          opcode: "json_array_concatLayer1",
          blockType: i.REPORTER,
          arguments: {
            array1: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            array2: {
              type: r.STRING,
              defaultValue: '["D", "E", "F"]',
            },
          },
          text: "add items from array [array2] to array [array1]",
          switches: [E, "json_array_concatLayer2"],
          switchText: "add items from array to array",
        },
        {
          opcode: "json_array_concatLayer2",
          blockType: i.REPORTER,
          arguments: {
            array1: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            array2: {
              type: r.STRING,
              defaultValue: '["D", "E", "F"]',
            },
            array3: {
              type: r.STRING,
              defaultValue: '["G", "H", "I"]',
            },
          },
          text: "add items from array [array2] and array [array3] to array [array1]",
          switches: ["json_array_concatLayer1", E],
          switchText: "add items from array and array to array",
        },
        "---",
        {
          opcode: "json_array_delete",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            index: {
              type: r.NUMBER,
              defaultValue: 2,
            },
          },
          text: "in array [array] delete [index]",
          switches: [
            "json_array_push",
            E,
            "json_array_insert",
            "json_array_set",
          ],
          switchText: "in array delete index",
        },
        {
          opcode: "json_array_reverse",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
          },
          text: "reverse array [array]",
        },
        {
          opcode: "json_array_insert",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            index: {
              type: r.NUMBER,
              defaultValue: 2,
            },
            value: {
              type: r.STRING,
              defaultValue: n({
                id: "jgJSON.setValueToKeyInJSON_value",
                default: "value",
                description: "The value of the key you are setting.",
              }),
            },
          },
          text: "in array [array] insert [value] at [index]",
          switches: [
            "json_array_push",
            "json_array_delete",
            E,
            "json_array_set",
          ],
          switchText: "in array insert value at index",
        },
        {
          opcode: "json_array_set",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            index: {
              type: r.NUMBER,
              defaultValue: 2,
            },
            value: {
              type: r.STRING,
              defaultValue: n({
                id: "jgJSON.setValueToKeyInJSON_value",
                default: "value",
                description: "The value of the key you are setting.",
              }),
            },
          },
          text: "in array [array] set [index] to [value]",
          switches: [
            "json_array_push",
            "json_array_delete",
            "json_array_insert",
            E,
          ],
          switchText: "in array set index to value",
        },
        "---",
        {
          opcode: "json_array_get",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            index: {
              type: r.NUMBER,
              defaultValue: 2,
            },
          },
          text: "in array [array] get [index]",
          switches: [
            E,
            "json_array_indexofNostart",
            {
              opcode: "json_array_indexof",
              remapArguments: {
                index: "number",
              },
            },
            {
              opcode: "json_array_getrange",
              remapArguments: {
                index: "index1",
              },
            },
          ],
          switchText: "in array get index",
        },
        {
          opcode: "json_array_indexofNostart",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            value: {
              type: r.STRING,
              defaultValue: "value",
            },
          },
          text: "in array [array] get index of [value]",
          switches: [
            "json_array_get",
            E,
            "json_array_indexof",
            "json_array_getrange",
          ],
          switchText: "in arrray get index of value",
        },
        {
          opcode: "json_array_indexof",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            number: {
              type: r.NUMBER,
              defaultValue: 2,
            },
            value: {
              type: r.STRING,
              defaultValue: n({
                id: "jgJSON.setValueToKeyInJSON_value",
                default: "value",
                description: "The value of the key you are setting.",
              }),
            },
          },
          text: "in array [array] from [number] get index of [value]",
          switches: [
            {
              opcode: "json_array_get",
              remapArguments: {
                number: "index",
              },
            },
            "json_array_indexofNostart",
            E,
            {
              opcode: "json_array_getrange",
              remapArguments: {
                number: "index1",
              },
            },
          ],
          switchText: "in array from index get index of value",
        },
        {
          opcode: "json_array_length",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
          },
          text: "length of array [array]",
        },
        {
          opcode: "json_array_contains",
          blockType: i.BOOLEAN,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            value: {
              type: r.STRING,
              defaultValue: n({
                id: "jgJSON.setValueToKeyInJSON_value",
                default: "value",
                description: "The value of the key you are setting.",
              }),
            },
          },
          text: "array [array] contains [value]?",
        },
        "---",
        {
          opcode: "json_array_flat",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '[["A", "B"], ["C", "D"]]',
            },
            layer: {
              type: r.NUMBER,
              defaultValue: 1,
            },
          },
          text: "flatten nested array [array] by [layer] layers",
        },
        "---",
        {
          opcode: "json_array_getrange",
          blockType: i.REPORTER,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
            index1: {
              type: r.NUMBER,
              defaultValue: 2,
            },
            index2: {
              type: r.NUMBER,
              defaultValue: 2,
            },
          },
          text: "in array [array] get all items from [index1] to [index2]",
          switches: [
            {
              opcode: "json_array_get",
              remapArguments: {
                index1: "index",
              },
            },
            "json_array_indexofNostart",
            {
              opcode: "json_array_get",
              remapArguments: {
                index1: "number",
              },
            },
            E,
          ],
          switchText: "in array get items from index to index",
        },
        "---",
        {
          opcode: "json_array_isempty",
          blockType: i.BOOLEAN,
          arguments: {
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
          },
          text: "is array [array] empty?",
        },
        "---",
        {
          opcode: "json_array_listtoarray",
          blockType: i.REPORTER,
          arguments: {
            list: {
              type: r.STRING,
              defaultValue: "select a list",
              menu: "lists",
            },
          },
          hideFromPalette: true,
          text: "get contents of list [list] as array",
        },
        {
          opcode: "json_array_tolist",
          blockType: i.COMMAND,
          arguments: {
            list: {
              type: r.STRING,
              defaultValue: "select a list",
              menu: "lists",
            },
            array: {
              type: r.STRING,
              defaultValue: '["A", "B", "C"]',
            },
          },
          hideFromPalette: true,
          text: "set contents of list [list] to contents of array [array]",
        },
      ],
      menus: {
        lists: "getAllLists",
      },
    };
  }
  getAllLists() {
    const A = []
      .concat(
        Object.values(vm.runtime.getTargetForStage().variables),
        Object.values(vm.editingTarget.variables),
      )
      .filter((A) => A.type === "list");
    if (A.length === 0) {
      return [
        {
          text: "select a list",
          value: "select a list",
        },
      ];
    } else {
      return A.map((A) => ({
        text: A.name,
        value: JSON.stringify({
          id: A.id,
          name: A.name,
        }),
      }));
    }
  }
  getValueFromJSON(A) {
    const e = A.VALUE;
    const t = a(A.JSON).object;
    return g(t[e]);
  }
  getTreeValueFromJSON(A) {
    const e = o.toString(A.VALUE);
    let t;
    t = o.toString(A.JSON).startsWith("[") ? B(A.JSON).array : a(A.JSON).object;
    const n = t;
    if (!e.includes("/")) {
      if (Array.isArray(n)) {
        return this.json_array_get({
          array: o.toString(A.JSON),
          index: o.toNumber(A.VALUE),
        });
      } else {
        return this.getValueFromJSON(A);
      }
    }
    let i = "";
    let r = n;
    const s = e.split("/");
    for (const A of s) {
      i = "";
      if (Array.isArray(r)) {
        r = r[o.toNumber(A)];
        i = r;
      } else if (typeof r == "object") {
        r = r[A];
        i = r;
      } else {
        i = r;
      }
    }
    if (i === undefined) {
      return "";
    } else {
      return g(i);
    }
  }
  setValueToKeyInJSON(A) {
    const e = a(A.JSON).object;
    const t = A.KEY;
    const n = A.VALUE;
    e[t] = c(n);
    return JSON.stringify(e);
  }
  json_has(A) {
    const e = a(A.json).object;
    const t = A.key;
    return e.hasOwnProperty(t);
  }
  json_delete(A) {
    const e = a(A.json).object;
    const t = A.key;
    if (e.hasOwnProperty(t)) {
      delete e[t];
      return JSON.stringify(e);
    } else {
      return JSON.stringify(e);
    }
  }
  json_values(A) {
    const e = a(A.json).object;
    return JSON.stringify(Object.values(e));
  }
  json_keys(A) {
    const e = a(A.json).object;
    return JSON.stringify(Object.keys(e));
  }
  json_array_length(A) {
    return B(A.array).array.length;
  }
  json_array_isempty(A) {
    return !B(A.array).array.length;
  }
  json_array_contains(A) {
    const e = B(A.array).array;
    const t = A.value;
    return e.includes(c(t));
  }
  json_array_reverse(A) {
    const e = B(A.array).array;
    return JSON.stringify(e.reverse());
  }
  json_array_indexof(A) {
    const e = B(A.array).array;
    const t = A.number;
    const n = A.value;
    return e.indexOf(c(n), t);
  }
  json_array_indexofNostart(A) {
    const e = B(A.array).array;
    const t = A.value;
    return e.indexOf(c(t));
  }
  json_array_set(A) {
    const e = B(A.array).array;
    const t = A.index;
    const n = A.value;
    e[t] = c(n);
    return JSON.stringify(e);
  }
  json_array_insert(A) {
    const e = B(A.array).array;
    const t = A.index;
    const n = A.value;
    e.splice(t, 0, c(n));
    return JSON.stringify(e);
  }
  json_array_get(A) {
    const e = B(A.array).array;
    const t = A.index;
    return g(e[t]);
  }
  json_array_getrange(A) {
    const e = B(A.array).array;
    const t = A.index1;
    const n = A.index2;
    return JSON.stringify(e.slice(t, n));
  }
  json_array_push(A) {
    const e = B(A.array).array;
    const t = A.item;
    e.push(c(t));
    return JSON.stringify(e);
  }
  json_array_concatLayer1(A) {
    const e = B(A.array1).array;
    const t = B(A.array2).array;
    const n = e.concat(t);
    return JSON.stringify(n);
  }
  json_array_concatLayer2(A) {
    const e = B(A.array1).array;
    const t = B(A.array2).array;
    const n = B(A.array3).array;
    const i = e.concat(t, n);
    return JSON.stringify(i);
  }
  json_array_flat(A) {
    const e = B(A.array).array;
    const t = o.toNumber(A.layer);
    const n = e.flat(t);
    return JSON.stringify(n);
  }
  json_array_tolist(A, e) {
    let t;
    try {
      t = JSON.parse(A.list);
    } catch (A) {
      return;
    }
    const n = B(A.array).array;
    e.target.lookupOrCreateList(t.id, t.name).value = n.map((A) => g(A));
  }
  json_array_listtoarray(A, e) {
    let t;
    try {
      t = JSON.parse(A.list);
    } catch (A) {
      return;
    }
    const n = e.target.lookupOrCreateList(t.id, t.name).value;
    return JSON.stringify(n.map((A) => c(A)));
  }
  json_array_delete(A) {
    const e = B(A.array).array;
    const t = A.index;
    e.splice(t, 1);
    return JSON.stringify(e);
  }
  json_array_split(A) {
    return JSON.stringify(A.text.split(A.delimeter));
  }
  json_array_join(A) {
    return B(A.array).array.join(A.delimeter);
  }
  json_validate(A) {
    return a(A.json).isValid;
  }
  json_array_validate(A) {
    return B(A.array).isValid;
  }
  json_combine(A) {
    const e = a(A.one).object;
    const t = a(A.two).object;
    return JSON.stringify(Object.assign(e, t));
  }
};
