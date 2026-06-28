module.exports = r;
var n = require("./30.js");
((r.prototype = Object.create(n.prototype)).constructor = r).className =
  "Method";
var i = require("./11.js");
function r(A, e, t, r, o, s, a, B, c) {
  if (i.isObject(o)) {
    a = o;
    o = s = undefined;
  } else if (i.isObject(s)) {
    a = s;
    s = undefined;
  }
  if (e !== undefined && !i.isString(e)) {
    throw TypeError("type must be a string");
  }
  if (!i.isString(t)) {
    throw TypeError("requestType must be a string");
  }
  if (!i.isString(r)) {
    throw TypeError("responseType must be a string");
  }
  n.call(this, A, a);
  this.type = e || "rpc";
  this.requestType = t;
  this.requestStream = !!o || undefined;
  this.responseType = r;
  this.responseStream = !!s || undefined;
  this.resolvedRequestType = null;
  this.resolvedResponseType = null;
  this.comment = B;
  this.parsedOptions = c;
}
r.fromJSON = function (A, e) {
  return new r(
    A,
    e.type,
    e.requestType,
    e.responseType,
    e.requestStream,
    e.responseStream,
    e.options,
    e.comment,
    e.parsedOptions,
  );
};
r.prototype.toJSON = function (A) {
  var e = !!A && Boolean(A.keepComments);
  return i.toObject([
    "type",
    (this.type !== "rpc" && this.type) || undefined,
    "requestType",
    this.requestType,
    "requestStream",
    this.requestStream,
    "responseType",
    this.responseType,
    "responseStream",
    this.responseStream,
    "options",
    this.options,
    "comment",
    e ? this.comment : undefined,
    "parsedOptions",
    this.parsedOptions,
  ]);
};
r.prototype.resolve = function () {
  if (this.resolved) {
    return this;
  } else {
    this.resolvedRequestType = this.parent.lookupType(this.requestType);
    this.resolvedResponseType = this.parent.lookupType(this.responseType);
    return n.prototype.resolve.call(this);
  }
};
