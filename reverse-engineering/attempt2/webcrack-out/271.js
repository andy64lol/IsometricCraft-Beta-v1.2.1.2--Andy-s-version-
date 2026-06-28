function n(A, e, t) {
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
const i = require("./2.js");
const r = require("./16.js").validateArray;
module.exports = class {
  constructor(A) {
    n(this, "_listFilterItem", [""]);
    n(this, "_listFilterIndex", [0]);
    this.runtime = A;
  }
  getPrimitives() {
    return {
      data_variable: this.getVariable,
      data_setvariableto: this.setVariableTo,
      data_changevariableby: this.changeVariableBy,
      data_hidevariable: this.hideVariable,
      data_showvariable: this.showVariable,
      data_listcontents: this.getListContents,
      data_addtolist: this.addToList,
      data_deleteoflist: this.deleteOfList,
      data_deletealloflist: this.deleteAllOfList,
      data_insertatlist: this.insertAtList,
      data_replaceitemoflist: this.replaceItemOfList,
      data_itemoflist: this.getItemOfList,
      data_itemnumoflist: this.getItemNumOfList,
      data_lengthoflist: this.lengthOfList,
      data_listcontainsitem: this.listContainsItem,
      data_hidelist: this.hideList,
      data_showlist: this.showList,
      data_reverselist: this.data_reverselist,
      data_itemexistslist: this.data_itemexistslist,
      data_listisempty: this.data_listisempty,
      data_listarray: this.data_listarray,
      data_arraylist: this.data_arraylist,
      data_listforeachnum: this.data_listforeachnum,
      data_listforeachitem: this.data_listforeachitem,
    };
  }
  getVariable(A, e) {
    return e.target.lookupOrCreateVariable(A.VARIABLE.id, A.VARIABLE.name)
      .value;
  }
  setVariableTo(A, e) {
    const t = e.target.lookupOrCreateVariable(A.VARIABLE.id, A.VARIABLE.name);
    t.value = A.VALUE;
    if (t.isCloud) {
      e.ioQuery("cloud", "requestUpdateVariable", [t.name, A.VALUE]);
    }
  }
  changeVariableBy(A, e) {
    const t = e.target.lookupOrCreateVariable(A.VARIABLE.id, A.VARIABLE.name);
    const n = i.toNumber(t.value) + i.toNumber(A.VALUE);
    t.value = n;
    if (t.isCloud) {
      e.ioQuery("cloud", "requestUpdateVariable", [t.name, n]);
    }
  }
  changeMonitorVisibility(A, e) {
    this.runtime.monitorBlocks.changeBlock(
      {
        id: A,
        element: "checkbox",
        value: e,
      },
      this.runtime,
    );
  }
  showVariable(A) {
    this.changeMonitorVisibility(A.VARIABLE.id, true);
  }
  hideVariable(A) {
    this.changeMonitorVisibility(A.VARIABLE.id, false);
  }
  showList(A) {
    this.changeMonitorVisibility(A.LIST.id, true);
  }
  hideList(A) {
    this.changeMonitorVisibility(A.LIST.id, false);
  }
  getListContents(A, e) {
    const t = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    if (e.thread.updateMonitor) {
      if (t._monitorUpToDate) {
        return t.value;
      } else {
        t._monitorUpToDate = true;
        return t.value.slice();
      }
    }
    let n = true;
    for (let A = 0; A < t.value.length; A++) {
      const e = t.value[A];
      if (typeof e != "string" || e.length !== 1) {
        n = false;
        break;
      }
    }
    if (n) {
      return t.value.join("");
    } else {
      return t.value.join(" ");
    }
  }
  addToList(A, e) {
    const t = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    t.value.push(A.ITEM);
    t._monitorUpToDate = false;
  }
  deleteOfList(A, e) {
    const t = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    const n = i.toListIndex(A.INDEX, t.value.length, true);
    if (n !== i.LIST_INVALID) {
      if (n !== i.LIST_ALL) {
        t.value.splice(n - 1, 1);
        t._monitorUpToDate = false;
      } else {
        t.value = [];
      }
    }
  }
  deleteAllOfList(A, e) {
    e.target.lookupOrCreateList(A.LIST.id, A.LIST.name).value = [];
  }
  insertAtList(A, e) {
    const t = A.ITEM;
    const n = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    const r = i.toListIndex(A.INDEX, n.value.length + 1, false);
    if (r !== i.LIST_INVALID) {
      n.value.splice(r - 1, 0, t);
      n._monitorUpToDate = false;
    }
  }
  replaceItemOfList(A, e) {
    const t = A.ITEM;
    const n = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    const r = i.toListIndex(A.INDEX, n.value.length, false);
    if (r !== i.LIST_INVALID) {
      n.value[r - 1] = t;
      n._monitorUpToDate = false;
    }
  }
  getItemOfList(A, e) {
    const t = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    const n = i.toListIndex(A.INDEX, t.value.length, false);
    if (n === i.LIST_INVALID) {
      return "";
    } else {
      return t.value[n - 1];
    }
  }
  getItemNumOfList(A, e) {
    const t = A.ITEM;
    const n = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    for (let A = 0; A < n.value.length; A++) {
      if (i.compare(n.value[A], t) === 0) {
        return A + 1;
      }
    }
    return 0;
  }
  lengthOfList(A, e) {
    return e.target.lookupOrCreateList(A.LIST.id, A.LIST.name).value.length;
  }
  listContainsItem(A, e) {
    const t = A.ITEM;
    const n = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    if (n.value.indexOf(t) >= 0) {
      return true;
    }
    for (let A = 0; A < n.value.length; A++) {
      if (i.compare(n.value[A], t) === 0) {
        return true;
      }
    }
    return false;
  }
  data_reverselist(A, e) {
    const t = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    t.value.reverse();
    t._monitorUpToDate = false;
  }
  data_itemexistslist(A, e) {
    const t = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    return i.toListIndex(A.INDEX, t.value.length, false) !== i.LIST_INVALID;
  }
  data_listisempty(A, e) {
    return e.target.lookupOrCreateList(A.LIST.id, A.LIST.name).value.length < 1;
  }
  data_listarray(A, e) {
    const t = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    return JSON.stringify(t.value);
  }
  data_arraylist(A, e) {
    const t = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    const n = A.VALUE;
    let i;
    if (typeof n == "object") {
      if (Array.isArray(n)) {
        t.value = n;
        return;
      }
      if (n.constructor?.name !== "Object") {
        if (
          typeof n.toJSON == "function" &&
          ((i = n.toJSON()), Array.isArray(i))
        ) {
          t.value = i;
          return;
        }
        i = n.toString();
      }
    }
    i = r(n).array.map((A) =>
      typeof A == "object" ? JSON.stringify(A) : String(A),
    );
    t.value = i;
  }
  data_listforeachnum(A, e) {
    const t = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    if (e.stackFrame.loopCounter === undefined) {
      e.stackFrame.loopCounter = t.value.length;
    }
    e.stackFrame.loopCounter--;
    if (e.stackFrame.loopCounter >= 0) {
      this.setVariableTo(
        {
          VARIABLE: A.INDEX,
          VALUE: e.stackFrame.loopCounter,
        },
        e,
      );
      e.startBranch(1, true);
    }
  }
  data_listforeachitem(A, e) {
    const t = e.target.lookupOrCreateList(A.LIST.id, A.LIST.name);
    if (e.stackFrame.loopCounter === undefined) {
      e.stackFrame.loopCounter = t.value.length;
    }
    e.stackFrame.loopCounter--;
    if (e.stackFrame.loopCounter >= 0) {
      this.setVariableTo(
        {
          VARIABLE: A.INDEX,
          VALUE: t.value[e.stackFrame.loopCounter],
        },
        e,
      );
      e.startBranch(1, true);
    }
  }
};
