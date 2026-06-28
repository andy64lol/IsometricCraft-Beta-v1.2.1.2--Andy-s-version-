const n = require("./4.js");
const i = require("./1.js");
const r = require("./3.js");
module.exports = class {
  constructor(A) {
    console.log("Welcome to the OOP extension!");
    this.runtime = A;
    this.classes = {};
    this.objects = {};
  }
  getInfo() {
    console.log("Getting info for the OOP extension!");
    return {
      id: "jwStructs",
      name: "Structs",
      color1: "#7ddcff",
      color2: "#4a98ff",
      blocks: [
        {
          opcode: "createClass",
          blockType: i.COMMAND,
          text: n({
            id: "jwStructs.createClass",
            default: "Create class [NAME]",
            description: "Create a class",
          }),
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "MyClass",
            },
          },
        },
        {
          opcode: "createClassProperty",
          blockType: i.COMMAND,
          text: n({
            id: "jwStructs.createClassProperty",
            default:
              "Create class property [NAME] with value [VALUE] in class [CLASS]",
            description: "Create a class property",
          }),
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "myProperty",
            },
            VALUE: {
              type: r.STRING,
              defaultValue: "myValue",
            },
            CLASS: {
              type: r.STRING,
              defaultValue: "MyClass",
            },
          },
        },
        "---",
        {
          opcode: "newObject",
          blockType: i.COMMAND,
          text: n({
            id: "jwStructs.newObject",
            default: "Create object [NAME] from class [CLASS]",
            description: "Create a new object",
          }),
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "myObject",
            },
            CLASS: {
              type: r.STRING,
              defaultValue: "MyClass",
            },
          },
        },
        {
          opcode: "setObjectProperty",
          blockType: i.COMMAND,
          text: n({
            id: "jwStructs.setObjectProperty",
            default: "Set property [PROPERTY] of object [OBJECT] to [VALUE]",
            description: "Set a property of an object",
          }),
          arguments: {
            PROPERTY: {
              type: r.STRING,
              defaultValue: "myProperty",
            },
            OBJECT: {
              type: r.STRING,
              defaultValue: "myObject",
            },
            VALUE: {
              type: r.STRING,
              defaultValue: "myValue",
            },
          },
        },
        {
          opcode: "returnObjectProperty",
          blockType: i.REPORTER,
          text: n({
            id: "jwStructs.returnObjectProperty",
            default: "Property [PROPERTY] of object [OBJECT]",
            description: "Return a property of an object",
          }),
          arguments: {
            PROPERTY: {
              type: r.STRING,
              defaultValue: "myProperty",
            },
            OBJECT: {
              type: r.STRING,
              defaultValue: "myObject",
            },
          },
        },
        "---",
        {
          opcode: "createClassMethod",
          blockType: i.HAT,
          text: n({
            id: "jwStructs.createClassMethod",
            default: "When method [NAME] is called in class [CLASS]",
            description: "Create a class method",
          }),
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "myMethod",
            },
            CLASS: {
              type: r.STRING,
              defaultValue: "MyClass",
            },
          },
        },
        {
          opcode: "callObjectMethod",
          blockType: i.COMMAND,
          text: n({
            id: "jwStructs.callObjectMethod",
            default: "Call method [NAME] of object [OBJECT]",
            description: "Call a method of an object",
          }),
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "myMethod",
            },
            OBJECT: {
              type: r.STRING,
              defaultValue: "myObject",
            },
          },
        },
        "---",
        {
          opcode: "deleteClasses",
          blockType: i.COMMAND,
          text: n({
            id: "jwStructs.deleteClasses",
            default: "Delete all classes",
            description: "Delete all classes",
          }),
        },
        {
          opcode: "deleteObjects",
          blockType: i.COMMAND,
          text: n({
            id: "jwStructs.deleteObjects",
            default: "Delete all objects",
            description: "Delete all objects",
          }),
        },
        {
          opcode: "deleteClass",
          blockType: i.COMMAND,
          text: n({
            id: "jwStructs.deleteClass",
            default: "Delete class [CLASS]",
            description: "Delete a class",
          }),
          arguments: {
            CLASS: {
              type: r.STRING,
              defaultValue: "MyClass",
            },
          },
        },
        {
          opcode: "deleteObject",
          blockType: i.COMMAND,
          text: n({
            id: "jwStructs.deleteObject",
            default: "Delete object [OBJECT]",
            description: "Delete an object",
          }),
          arguments: {
            OBJECT: {
              type: r.STRING,
              defaultValue: "myObject",
            },
          },
        },
      ],
    };
  }
  createClass(A, e) {
    var t = A.NAME;
    if (!(t in this.classes)) {
      this.classes[t] = {
        properties: {},
        methods: {},
      };
    }
  }
  createClassProperty(A, e) {
    var t = A.NAME;
    var n = A.VALUE;
    var i = A.CLASS;
    if (i in this.classes) {
      this.classes[i].properties[t] = n;
    }
  }
  newObject(A, e) {
    var t = A.NAME;
    var n = A.CLASS;
    if (n in this.classes) {
      this.objects[t] = this.classes[n];
    }
  }
  setObjectProperty(A, e) {
    var t = A.PROPERTY;
    var n = A.OBJECT;
    var i = A.VALUE;
    if (n in this.objects) {
      this.objects[n].properties[t] = i;
    }
  }
  returnObjectProperty(A, e) {
    var t = A.PROPERTY;
    var n = A.OBJECT;
    if (n in this.objects) {
      return this.objects[n].properties[t];
    }
  }
  createClassMethod(A, e) {
    var t = A.NAME;
    var n = A.CLASS;
    if (n in this.classes) {
      this.classes[n].methods[t] = e.stackFrame;
    }
  }
  callObjectMethod(A, e) {
    var t = A.NAME;
    var n = A.OBJECT;
    if (n in this.objects) {
      var i = this.objects[n].methods[t];
      if (i) {
        e.startBranch(1, i);
      }
    }
  }
  deleteClasses(A, e) {
    this.classes = {};
  }
  deleteObjects(A, e) {
    this.objects = {};
  }
  deleteClass(A, e) {
    var t = A.CLASS;
    if (t in this.classes) {
      delete this.classes[t];
    }
  }
  deleteObject(A, e) {
    var t = A.OBJECT;
    if (t in this.objects) {
      delete this.objects[t];
    }
  }
};
