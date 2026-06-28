const n = require("./1.js");
const i = require("./3.js");
const r = require("./338.js");
const o = require("./2.js");
const s = {
  Mouse: require("./339.js"),
  Button: require("./340.js"),
  Text: require("./341.js"),
  Textarea: require("./342.js"),
  Box: require("./343.js"),
  ScrollingBox: require("./344.js"),
  Checkbox: require("./345.js"),
  Dropdown: require("./346.js"),
  Multiselect: require("./347.js"),
  Slider: require("./348.js"),
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.UIClient = new r(A);
  }
  getInfo() {
    return {
      id: "jgInterfaces",
      name: "Interfaces",
      color1: "#ac96b5",
      color2: "#8e7a96",
      blocks: [
        {
          opcode: "createButton",
          text: "create button named: [NAME] with text: [TEXT]",
          blockIconURI: s.Button,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Button",
            },
            TEXT: {
              type: i.STRING,
              defaultValue: "Click me",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "createTextInput",
          text: "create text input named: [NAME] with placeholder: [PLACEHOLDER] and default: [DEFAULT]",
          blockIconURI: s.Text,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "TextInput",
            },
            PLACEHOLDER: {
              type: i.STRING,
              defaultValue: "Type here...",
            },
            DEFAULT: {
              type: i.STRING,
              defaultValue: " ",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "createTextBox",
          text: "create textbox named: [NAME] with placeholder: [PLACEHOLDER] and default: [DEFAULT] being resizable? [RESIZE]",
          blockIconURI: s.Textarea,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Textbox",
            },
            PLACEHOLDER: {
              type: i.STRING,
              defaultValue: "Type here...",
            },
            DEFAULT: {
              type: i.STRING,
              defaultValue: " ",
            },
            RESIZE: {
              type: i.BOOLEAN,
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "createDropdown",
          text: "create dropdown menu named: [NAME] with label: [LABEL]",
          blockIconURI: s.Dropdown,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Dropdown",
            },
            LABEL: {
              type: i.STRING,
              defaultValue: "Click me",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "createCheckbox",
          text: "create checkbox named: [NAME] with label: [LABEL]",
          blockIconURI: s.Checkbox,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Checkbox",
            },
            LABEL: {
              type: i.STRING,
              defaultValue: " ",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "createSlider",
          text: "create slider named: [NAME] minimum number: [MIN] maximum number: [MAX]",
          blockIconURI: s.Slider,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Slider",
            },
            MIN: {
              type: i.NUMBER,
              defaultValue: 0,
            },
            MAX: {
              type: i.NUMBER,
              defaultValue: 100,
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "createScrollingArea",
          text: "create scrolling box named: [NAME]",
          blockIconURI: s.ScrollingBox,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Scroll area",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "createMultiselect",
          text: "create multiselect box named: [NAME]",
          blockIconURI: s.Multiselect,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Multi-select",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "createGroup",
          text: "create group box named: [NAME]",
          blockIconURI: s.Box,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Box",
            },
          },
          blockType: n.COMMAND,
        },
      ],
    };
  }
  createElement(A, e) {
    new r.Button(this.UIClient, e);
  }
  createButton(A) {
    this.createElement("Button", {
      id: o.toString(A.NAME),
      label: o.toString(A.TEXT),
      shown: true,
    });
  }
  createTextInput(A) {}
  createTextBox(A) {}
  createDropdown(A) {}
  createCheckbox(A) {}
  createScrollingArea(A) {}
  createMultiselect(A) {}
  createGroup(A) {}
};
