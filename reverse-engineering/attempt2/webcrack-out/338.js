class t {
  constructor(A) {
    this.runtime = A;
    this._div = document.createElement("div");
    this.Realign();
    this.buttons = {};
  }
  Realign() {
    this._div.style =
      "position: absolute;left: 0px;width: 100%;height: 100%;top: 0px;z-index: 1000;";
    if (this.runtime.renderer) {
      this.runtime.renderer.canvas.parentElement.prepend(this._div);
    }
  }
  AddToCanvas(A) {
    this._div.append(A);
    this.Realign();
  }
  DisposeAll() {
    const A = Object.values(this.buttons);
    [].concat(A).forEach((A) => {
      A.dispose();
    });
    this.Realign();
  }
}
var n;
var i;
var r;
n = t;
i = "Button";
r = class {
  constructor(A, e) {
    let t = e.id;
    let n = e.label;
    let i = e.shown;
    this.id = t;
    this.label = n;
    this._element = document.createElement("button");
    this._element.style = "position:absolute;left:0%;top:0%";
    if (i === false) {
      this._element.style.display = "none";
    }
    this._element.innerText = n || "Button";
    A.AddToCanvas(this._element);
    if (A.buttons[t]) {
      A.buttons[t].dispose();
      delete A.buttons[t];
    }
    A.buttons[t] = this;
  }
  show() {
    this._element.style.display = "";
  }
  hide() {
    this._element.style.display = "none";
  }
  dispose() {
    this._element.remove();
  }
};
if (
  (i = (function (A) {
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
  })(i)) in n
) {
  Object.defineProperty(n, i, {
    value: r,
    enumerable: true,
    configurable: true,
    writable: true,
  });
} else {
  n[i] = r;
}
module.exports = t;
