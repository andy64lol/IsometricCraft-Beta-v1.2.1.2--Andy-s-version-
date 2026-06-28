/**
 * @file jszip.js
 * @tier utils
 * @origin webpack module 33.js (webcrack-extracted)
 *
 * JSZip 3.x. Reads and writes .zip archives in the browser. Used by Scaffolding to load project.json from zip packages.
 */
import _mod23_0 from "./node-buffer-polyfill.js";
import _mod156_1 from "../reverse-engineering/attempt2/webcrack-out/156.js";
import n from "../reverse-engineering/attempt2/webcrack-out/14.js";
import i from "../reverse-engineering/attempt2/webcrack-out/48.js";

var e = _mod23_0.Buffer;
var t = _mod156_1.setImmediate;

export default (function A(e, t, n) {
  function i(o, s) {
    if (!t[o]) {
      if (!e[o]) {
        if (r) {
          return r(o, true);
        }
        var a = new Error("Cannot find module '" + o + "'");
        a.code = "MODULE_NOT_FOUND";
        throw a;
      }
      var B = (t[o] = {
        exports: {},
      });
      e[o][0].call(
        B.exports,
        function (A) {
          return i(e[o][1][A] || A);
        },
        B,
        B.exports,
        A,
        e,
        t,
        n,
      );
    }
    return t[o].exports;
  }
  var r = false;
  for (var o = 0; o < n.length; o++) {
    i(n[o]);
  }
  return i;
})(
  {
    1: [
      function (A, e, t) {
        "use strict";

        var n = A("./utils");
        var i = A("./support");
        var r =
          "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        t.encode = function (A) {
          var e;
          var t;
          var i;
          var o;
          var s;
          var a;
          var B;
          var c = [];
          for (
            var g = 0, E = A.length, Q = E, u = n.getTypeOf(A) !== "string";
            g < A.length;
          ) {
            Q = E - g;
            i = u
              ? ((e = A[g++]), (t = g < E ? A[g++] : 0), g < E ? A[g++] : 0)
              : ((e = A.charCodeAt(g++)),
                (t = g < E ? A.charCodeAt(g++) : 0),
                g < E ? A.charCodeAt(g++) : 0);
            o = e >> 2;
            s = ((e & 3) << 4) | (t >> 4);
            a = Q > 1 ? ((t & 15) << 2) | (i >> 6) : 64;
            B = Q > 2 ? i & 63 : 64;
            c.push(r.charAt(o) + r.charAt(s) + r.charAt(a) + r.charAt(B));
          }
          return c.join("");
        };
        t.decode = function (A) {
          var e;
          var t;
          var n;
          var o;
          var s;
          var a;
          var B = 0;
          var c = 0;
          var g = "data:";
          if (A.substr(0, g.length) === g) {
            throw new Error("Invalid base64 input, it looks like a data url.");
          }
          var E;
          var Q = ((A = A.replace(/[^A-Za-z0-9+/=]/g, "")).length * 3) / 4;
          if (A.charAt(A.length - 1) === r.charAt(64)) {
            Q--;
          }
          if (A.charAt(A.length - 2) === r.charAt(64)) {
            Q--;
          }
          if (Q % 1 != 0) {
            throw new Error("Invalid base64 input, bad content length.");
          }
          for (
            E = i.uint8array ? new Uint8Array(Q | 0) : new Array(Q | 0);
            B < A.length;
          ) {
            e =
              (r.indexOf(A.charAt(B++)) << 2) |
              ((o = r.indexOf(A.charAt(B++))) >> 4);
            t = ((o & 15) << 4) | ((s = r.indexOf(A.charAt(B++))) >> 2);
            n = ((s & 3) << 6) | (a = r.indexOf(A.charAt(B++)));
            E[c++] = e;
            if (s !== 64) {
              E[c++] = t;
            }
            if (a !== 64) {
              E[c++] = n;
            }
          }
          return E;
        };
      },
      {
        "./support": 30,
        "./utils": 32,
      },
    ],
    2: [
      function (A, e, t) {
        "use strict";

        var n = A("./external");
        var i = A("./stream/DataWorker");
        var r = A("./stream/Crc32Probe");
        var o = A("./stream/DataLengthProbe");
        function s(A, e, t, n, i) {
          this.compressedSize = A;
          this.uncompressedSize = e;
          this.crc32 = t;
          this.compression = n;
          this.compressedContent = i;
        }
        s.prototype = {
          getContentWorker: function () {
            var A = new i(n.Promise.resolve(this.compressedContent))
              .pipe(this.compression.uncompressWorker())
              .pipe(new o("data_length"));
            var e = this;
            A.on("end", function () {
              if (this.streamInfo.data_length !== e.uncompressedSize) {
                throw new Error("Bug : uncompressed data size mismatch");
              }
            });
            return A;
          },
          getCompressedWorker: function () {
            return new i(n.Promise.resolve(this.compressedContent))
              .withStreamInfo("compressedSize", this.compressedSize)
              .withStreamInfo("uncompressedSize", this.uncompressedSize)
              .withStreamInfo("crc32", this.crc32)
              .withStreamInfo("compression", this.compression);
          },
        };
        s.createWorkerFrom = function (A, e, t) {
          return A.pipe(new r())
            .pipe(new o("uncompressedSize"))
            .pipe(e.compressWorker(t))
            .pipe(new o("compressedSize"))
            .withStreamInfo("compression", e);
        };
        e.exports = s;
      },
      {
        "./external": 6,
        "./stream/Crc32Probe": 25,
        "./stream/DataLengthProbe": 26,
        "./stream/DataWorker": 27,
      },
    ],
    3: [
      function (A, e, t) {
        "use strict";

        var n = A("./stream/GenericWorker");
        t.STORE = {
          magic: "\0\0",
          compressWorker: function () {
            return new n("STORE compression");
          },
          uncompressWorker: function () {
            return new n("STORE decompression");
          },
        };
        t.DEFLATE = A("./flate");
      },
      {
        "./flate": 7,
        "./stream/GenericWorker": 28,
      },
    ],
    4: [
      function (A, e, t) {
        "use strict";

        var n = A("./utils");
        var i = (function () {
          var A;
          var e = [];
          for (var t = 0; t < 256; t++) {
            A = t;
            for (var n = 0; n < 8; n++) {
              A = A & 1 ? (A >>> 1) ^ 3988292384 : A >>> 1;
            }
            e[t] = A;
          }
          return e;
        })();
        e.exports = function (A, e) {
          if (A !== undefined && A.length) {
            if (n.getTypeOf(A) !== "string") {
              return (function (A, e, t, n) {
                var r = i;
                var o = 0 + t;
                A ^= -1;
                for (var s = 0; s < o; s++) {
                  A = (A >>> 8) ^ r[(A ^ e[s]) & 255];
                }
                return A ^ -1;
              })(e | 0, A, A.length);
            } else {
              return (function (A, e, t, n) {
                var r = i;
                var o = 0 + t;
                A ^= -1;
                for (var s = 0; s < o; s++) {
                  A = (A >>> 8) ^ r[(A ^ e.charCodeAt(s)) & 255];
                }
                return A ^ -1;
              })(e | 0, A, A.length);
            }
          } else {
            return 0;
          }
        };
      },
      {
        "./utils": 32,
      },
    ],
    5: [
      function (A, e, t) {
        "use strict";

        t.base64 = false;
        t.binary = false;
        t.dir = false;
        t.createFolders = true;
        t.date = null;
        t.compression = null;
        t.compressionOptions = null;
        t.comment = null;
        t.unixPermissions = null;
        t.dosPermissions = null;
      },
      {},
    ],
    6: [
      function (A, e, t) {
        "use strict";

        var n;
        n = typeof Promise != "undefined" ? Promise : A("lie");
        e.exports = {
          Promise: n,
        };
      },
      {
        lie: 37,
      },
    ],
    7: [
      function (A, e, t) {
        "use strict";

        var n =
          typeof Uint8Array != "undefined" &&
          typeof Uint16Array != "undefined" &&
          typeof Uint32Array != "undefined";
        var i = A("pako");
        var r = A("./utils");
        var o = A("./stream/GenericWorker");
        var s = n ? "uint8array" : "array";
        function a(A, e) {
          o.call(this, "FlateWorker/" + A);
          this._pako = null;
          this._pakoAction = A;
          this._pakoOptions = e;
          this.meta = {};
        }
        t.magic = "\b\0";
        r.inherits(a, o);
        a.prototype.processChunk = function (A) {
          this.meta = A.meta;
          if (this._pako === null) {
            this._createPako();
          }
          this._pako.push(r.transformTo(s, A.data), false);
        };
        a.prototype.flush = function () {
          o.prototype.flush.call(this);
          if (this._pako === null) {
            this._createPako();
          }
          this._pako.push([], true);
        };
        a.prototype.cleanUp = function () {
          o.prototype.cleanUp.call(this);
          this._pako = null;
        };
        a.prototype._createPako = function () {
          this._pako = new i[this._pakoAction]({
            raw: true,
            level: this._pakoOptions.level || -1,
          });
          var A = this;
          this._pako.onData = function (e) {
            A.push({
              data: e,
              meta: A.meta,
            });
          };
        };
        t.compressWorker = function (A) {
          return new a("Deflate", A);
        };
        t.uncompressWorker = function () {
          return new a("Inflate", {});
        };
      },
      {
        "./stream/GenericWorker": 28,
        "./utils": 32,
        pako: 38,
      },
    ],
    8: [
      function (A, e, t) {
        "use strict";

        function n(A, e) {
          var t;
          var n = "";
          for (t = 0; t < e; t++) {
            n += String.fromCharCode(A & 255);
            A >>>= 8;
          }
          return n;
        }
        function i(A, e, t, i, o, c) {
          var g;
          var E;
          var Q = A.file;
          var u = A.compression;
          var l = c !== s.utf8encode;
          var h = r.transformTo("string", c(Q.name));
          var w = r.transformTo("string", s.utf8encode(Q.name));
          var C = Q.comment;
          var I = r.transformTo("string", c(C));
          var M = r.transformTo("string", s.utf8encode(C));
          var d = w.length !== Q.name.length;
          var p = M.length !== C.length;
          var m = "";
          var f = "";
          var F = "";
          var D = Q.dir;
          var Y = Q.date;
          var N = {
            crc32: 0,
            compressedSize: 0,
            uncompressedSize: 0,
          };
          if (!e || !!t) {
            N.crc32 = A.crc32;
            N.compressedSize = A.compressedSize;
            N.uncompressedSize = A.uncompressedSize;
          }
          var y = 0;
          if (e) {
            y |= 8;
          }
          if (!l && (!!d || !!p)) {
            y |= 2048;
          }
          var U = 0;
          var T = 0;
          if (D) {
            U |= 16;
          }
          if (o === "UNIX") {
            T = 798;
            U |= (function (A, e) {
              var t = A;
              if (!A) {
                t = e ? 16893 : 33204;
              }
              return (t & 65535) << 16;
            })(Q.unixPermissions, D);
          } else {
            T = 20;
            U |= (function (A) {
              return (A || 0) & 63;
            })(Q.dosPermissions);
          }
          g = Y.getUTCHours();
          g <<= 6;
          g |= Y.getUTCMinutes();
          g <<= 5;
          g |= Y.getUTCSeconds() / 2;
          E = Y.getUTCFullYear() - 1980;
          E <<= 4;
          E |= Y.getUTCMonth() + 1;
          E <<= 5;
          E |= Y.getUTCDate();
          if (d) {
            f = n(1, 1) + n(a(h), 4) + w;
            m += "up" + n(f.length, 2) + f;
          }
          if (p) {
            F = n(1, 1) + n(a(I), 4) + M;
            m += "uc" + n(F.length, 2) + F;
          }
          var x = "";
          x += "\n\0";
          x += n(y, 2);
          x += u.magic;
          x += n(g, 2);
          x += n(E, 2);
          x += n(N.crc32, 4);
          x += n(N.compressedSize, 4);
          x += n(N.uncompressedSize, 4);
          x += n(h.length, 2);
          x += n(m.length, 2);
          return {
            fileRecord: B.LOCAL_FILE_HEADER + x + h + m,
            dirRecord:
              B.CENTRAL_FILE_HEADER +
              n(T, 2) +
              x +
              n(I.length, 2) +
              "\0\0\0\0" +
              n(U, 4) +
              n(i, 4) +
              h +
              m +
              I,
          };
        }
        var r = A("../utils");
        var o = A("../stream/GenericWorker");
        var s = A("../utf8");
        var a = A("../crc32");
        var B = A("../signature");
        function c(A, e, t, n) {
          o.call(this, "ZipFileWorker");
          this.bytesWritten = 0;
          this.zipComment = e;
          this.zipPlatform = t;
          this.encodeFileName = n;
          this.streamFiles = A;
          this.accumulate = false;
          this.contentBuffer = [];
          this.dirRecords = [];
          this.currentSourceOffset = 0;
          this.entriesCount = 0;
          this.currentFile = null;
          this._sources = [];
        }
        r.inherits(c, o);
        c.prototype.push = function (A) {
          var e = A.meta.percent || 0;
          var t = this.entriesCount;
          var n = this._sources.length;
          if (this.accumulate) {
            this.contentBuffer.push(A);
          } else {
            this.bytesWritten += A.data.length;
            o.prototype.push.call(this, {
              data: A.data,
              meta: {
                currentFile: this.currentFile,
                percent: t ? (e + (t - n - 1) * 100) / t : 100,
              },
            });
          }
        };
        c.prototype.openedSource = function (A) {
          this.currentSourceOffset = this.bytesWritten;
          this.currentFile = A.file.name;
          var e = this.streamFiles && !A.file.dir;
          if (e) {
            var t = i(
              A,
              e,
              false,
              this.currentSourceOffset,
              this.zipPlatform,
              this.encodeFileName,
            );
            this.push({
              data: t.fileRecord,
              meta: {
                percent: 0,
              },
            });
          } else {
            this.accumulate = true;
          }
        };
        c.prototype.closedSource = function (A) {
          this.accumulate = false;
          var e = this.streamFiles && !A.file.dir;
          var t = i(
            A,
            e,
            true,
            this.currentSourceOffset,
            this.zipPlatform,
            this.encodeFileName,
          );
          this.dirRecords.push(t.dirRecord);
          if (e) {
            this.push({
              data: (function (A) {
                return (
                  B.DATA_DESCRIPTOR +
                  n(A.crc32, 4) +
                  n(A.compressedSize, 4) +
                  n(A.uncompressedSize, 4)
                );
              })(A),
              meta: {
                percent: 100,
              },
            });
          } else {
            for (
              this.push({
                data: t.fileRecord,
                meta: {
                  percent: 0,
                },
              });
              this.contentBuffer.length;
            ) {
              this.push(this.contentBuffer.shift());
            }
          }
          this.currentFile = null;
        };
        c.prototype.flush = function () {
          var A = this.bytesWritten;
          for (var e = 0; e < this.dirRecords.length; e++) {
            this.push({
              data: this.dirRecords[e],
              meta: {
                percent: 100,
              },
            });
          }
          var t = this.bytesWritten - A;
          var i = (function (A, e, t, i, o) {
            var s = r.transformTo("string", o(i));
            return (
              B.CENTRAL_DIRECTORY_END +
              "\0\0\0\0" +
              n(A, 2) +
              n(A, 2) +
              n(e, 4) +
              n(t, 4) +
              n(s.length, 2) +
              s
            );
          })(
            this.dirRecords.length,
            t,
            A,
            this.zipComment,
            this.encodeFileName,
          );
          this.push({
            data: i,
            meta: {
              percent: 100,
            },
          });
        };
        c.prototype.prepareNextSource = function () {
          this.previous = this._sources.shift();
          this.openedSource(this.previous.streamInfo);
          if (this.isPaused) {
            this.previous.pause();
          } else {
            this.previous.resume();
          }
        };
        c.prototype.registerPrevious = function (A) {
          this._sources.push(A);
          var e = this;
          A.on("data", function (A) {
            e.processChunk(A);
          });
          A.on("end", function () {
            e.closedSource(e.previous.streamInfo);
            if (e._sources.length) {
              e.prepareNextSource();
            } else {
              e.end();
            }
          });
          A.on("error", function (A) {
            e.error(A);
          });
          return this;
        };
        c.prototype.resume = function () {
          return (
            !!o.prototype.resume.call(this) &&
            (!this.previous && this._sources.length
              ? (this.prepareNextSource(), true)
              : this.previous || this._sources.length || this.generatedError
                ? undefined
                : (this.end(), true))
          );
        };
        c.prototype.error = function (A) {
          var e = this._sources;
          if (!o.prototype.error.call(this, A)) {
            return false;
          }
          for (var t = 0; t < e.length; t++) {
            try {
              e[t].error(A);
            } catch (A) {}
          }
          return true;
        };
        c.prototype.lock = function () {
          o.prototype.lock.call(this);
          for (var A = this._sources, e = 0; e < A.length; e++) {
            A[e].lock();
          }
        };
        e.exports = c;
      },
      {
        "../crc32": 4,
        "../signature": 23,
        "../stream/GenericWorker": 28,
        "../utf8": 31,
        "../utils": 32,
      },
    ],
    9: [
      function (A, e, t) {
        "use strict";

        var n = A("../compressions");
        var i = A("./ZipFileWorker");
        t.generateWorker = function (A, e, t) {
          var r = new i(e.streamFiles, t, e.platform, e.encodeFileName);
          var o = 0;
          try {
            A.forEach(function (A, t) {
              o++;
              var i = (function (A, e) {
                var t = A || e;
                var i = n[t];
                if (!i) {
                  throw new Error(t + " is not a valid compression method !");
                }
                return i;
              })(t.options.compression, e.compression);
              var s =
                t.options.compressionOptions || e.compressionOptions || {};
              var a = t.dir;
              var B = t.date;
              t._compressWorker(i, s)
                .withStreamInfo("file", {
                  name: A,
                  dir: a,
                  date: B,
                  comment: t.comment || "",
                  unixPermissions: t.unixPermissions,
                  dosPermissions: t.dosPermissions,
                })
                .pipe(r);
            });
            r.entriesCount = o;
          } catch (A) {
            r.error(A);
          }
          return r;
        };
      },
      {
        "../compressions": 3,
        "./ZipFileWorker": 8,
      },
    ],
    10: [
      function (A, e, t) {
        "use strict";

        function n() {
          if (!(this instanceof n)) {
            return new n();
          }
          if (arguments.length) {
            throw new Error(
              "The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.",
            );
          }
          this.files = Object.create(null);
          this.comment = null;
          this.root = "";
          this.clone = function () {
            var A = new n();
            for (var e in this) {
              if (typeof this[e] != "function") {
                A[e] = this[e];
              }
            }
            return A;
          };
        }
        (n.prototype = A("./object")).loadAsync = A("./load");
        n.support = A("./support");
        n.defaults = A("./defaults");
        n.version = "3.10.1";
        n.loadAsync = function (A, e) {
          return new n().loadAsync(A, e);
        };
        n.external = A("./external");
        e.exports = n;
      },
      {
        "./defaults": 5,
        "./external": 6,
        "./load": 11,
        "./object": 15,
        "./support": 30,
      },
    ],
    11: [
      function (A, e, t) {
        "use strict";

        var n = A("./utils");
        var i = A("./external");
        var r = A("./utf8");
        var o = A("./zipEntries");
        var s = A("./stream/Crc32Probe");
        var a = A("./nodejsUtils");
        function B(A) {
          return new i.Promise(function (e, t) {
            var n = A.decompressed.getContentWorker().pipe(new s());
            n.on("error", function (A) {
              t(A);
            })
              .on("end", function () {
                if (n.streamInfo.crc32 !== A.decompressed.crc32) {
                  t(new Error("Corrupted zip : CRC32 mismatch"));
                } else {
                  e();
                }
              })
              .resume();
          });
        }
        e.exports = function (A, e) {
          var t = this;
          e = n.extend(e || {}, {
            base64: false,
            checkCRC32: false,
            optimizedBinaryString: false,
            createFolders: false,
            decodeFileName: r.utf8decode,
          });
          if (a.isNode && a.isStream(A)) {
            return i.Promise.reject(
              new Error("JSZip can't accept a stream when loading a zip file."),
            );
          } else {
            return n
              .prepareContent(
                "the loaded zip file",
                A,
                true,
                e.optimizedBinaryString,
                e.base64,
              )
              .then(function (A) {
                var t = new o(e);
                t.load(A);
                return t;
              })
              .then(function (A) {
                var t = [i.Promise.resolve(A)];
                var n = A.files;
                if (e.checkCRC32) {
                  for (var r = 0; r < n.length; r++) {
                    t.push(B(n[r]));
                  }
                }
                return i.Promise.all(t);
              })
              .then(function (A) {
                var i = A.shift();
                for (var r = i.files, o = 0; o < r.length; o++) {
                  var s = r[o];
                  var a = s.fileNameStr;
                  var B = n.resolve(s.fileNameStr);
                  t.file(B, s.decompressed, {
                    binary: true,
                    optimizedBinaryString: true,
                    date: s.date,
                    dir: s.dir,
                    comment: s.fileCommentStr.length ? s.fileCommentStr : null,
                    unixPermissions: s.unixPermissions,
                    dosPermissions: s.dosPermissions,
                    createFolders: e.createFolders,
                  });
                  if (!s.dir) {
                    t.file(B).unsafeOriginalName = a;
                  }
                }
                if (i.zipComment.length) {
                  t.comment = i.zipComment;
                }
                return t;
              });
          }
        };
      },
      {
        "./external": 6,
        "./nodejsUtils": 14,
        "./stream/Crc32Probe": 25,
        "./utf8": 31,
        "./utils": 32,
        "./zipEntries": 33,
      },
    ],
    12: [
      function (A, e, t) {
        "use strict";

        var n = A("../utils");
        var i = A("../stream/GenericWorker");
        function r(A, e) {
          i.call(this, "Nodejs stream input adapter for " + A);
          this._upstreamEnded = false;
          this._bindStream(e);
        }
        n.inherits(r, i);
        r.prototype._bindStream = function (A) {
          var e = this;
          (this._stream = A).pause();
          A.on("data", function (A) {
            e.push({
              data: A,
              meta: {
                percent: 0,
              },
            });
          })
            .on("error", function (A) {
              if (e.isPaused) {
                this.generatedError = A;
              } else {
                e.error(A);
              }
            })
            .on("end", function () {
              if (e.isPaused) {
                e._upstreamEnded = true;
              } else {
                e.end();
              }
            });
        };
        r.prototype.pause = function () {
          return !!i.prototype.pause.call(this) && (this._stream.pause(), true);
        };
        r.prototype.resume = function () {
          return (
            !!i.prototype.resume.call(this) &&
            (this._upstreamEnded ? this.end() : this._stream.resume(), true)
          );
        };
        e.exports = r;
      },
      {
        "../stream/GenericWorker": 28,
        "../utils": 32,
      },
    ],
    13: [
      function (A, e, t) {
        "use strict";

        var n = A("readable-stream").Readable;
        function i(A, e, t) {
          n.call(this, e);
          this._helper = A;
          var i = this;
          A.on("data", function (A, e) {
            if (!i.push(A)) {
              i._helper.pause();
            }
            if (t) {
              t(e);
            }
          })
            .on("error", function (A) {
              i.emit("error", A);
            })
            .on("end", function () {
              i.push(null);
            });
        }
        A("../utils").inherits(i, n);
        i.prototype._read = function () {
          this._helper.resume();
        };
        e.exports = i;
      },
      {
        "../utils": 32,
        "readable-stream": 16,
      },
    ],
    14: [
      function (A, t, n) {
        "use strict";

        t.exports = {
          isNode: e !== undefined,
          newBufferFrom: function (A, t) {
            if (e.from && e.from !== Uint8Array.from) {
              return e.from(A, t);
            }
            if (typeof A == "number") {
              throw new Error('The "data" argument must not be a number');
            }
            return new e(A, t);
          },
          allocBuffer: function (A) {
            if (e.alloc) {
              return e.alloc(A);
            }
            var t = new e(A);
            t.fill(0);
            return t;
          },
          isBuffer: function (A) {
            return e.isBuffer(A);
          },
          isStream: function (A) {
            return (
              A &&
              typeof A.on == "function" &&
              typeof A.pause == "function" &&
              typeof A.resume == "function"
            );
          },
        };
      },
      {},
    ],
    15: [
      function (A, e, t) {
        "use strict";

        function n(A, e, t) {
          var n;
          var i = r.getTypeOf(e);
          var s = r.extend(t || {}, a);
          s.date = s.date || new Date();
          if (s.compression !== null) {
            s.compression = s.compression.toUpperCase();
          }
          if (typeof s.unixPermissions == "string") {
            s.unixPermissions = parseInt(s.unixPermissions, 8);
          }
          if (s.unixPermissions && s.unixPermissions & 16384) {
            s.dir = true;
          }
          if (s.dosPermissions && s.dosPermissions & 16) {
            s.dir = true;
          }
          if (s.dir) {
            A = l(A);
          }
          if (s.createFolders && (n = u(A))) {
            h.call(this, n, true);
          }
          var g;
          var w = i === "string" && s.binary === false && s.base64 === false;
          if (!t || t.binary === undefined) {
            s.binary = !w;
          }
          if (
            (e instanceof B && e.uncompressedSize === 0) ||
            s.dir ||
            !e ||
            e.length === 0
          ) {
            s.base64 = false;
            s.binary = true;
            e = "";
            s.compression = "STORE";
            i = "string";
          }
          g =
            e instanceof B || e instanceof o
              ? e
              : E.isNode && E.isStream(e)
                ? new Q(A, e)
                : r.prepareContent(
                    A,
                    e,
                    s.binary,
                    s.optimizedBinaryString,
                    s.base64,
                  );
          var C = new c(A, g, s);
          this.files[A] = C;
        }
        var i = A("./utf8");
        var r = A("./utils");
        var o = A("./stream/GenericWorker");
        var s = A("./stream/StreamHelper");
        var a = A("./defaults");
        var B = A("./compressedObject");
        var c = A("./zipObject");
        var g = A("./generate");
        var E = A("./nodejsUtils");
        var Q = A("./nodejs/NodejsStreamInputAdapter");
        function u(A) {
          if (A.slice(-1) === "/") {
            A = A.substring(0, A.length - 1);
          }
          var e = A.lastIndexOf("/");
          if (e > 0) {
            return A.substring(0, e);
          } else {
            return "";
          }
        }
        function l(A) {
          if (A.slice(-1) !== "/") {
            A += "/";
          }
          return A;
        }
        function h(A, e) {
          e = e !== undefined ? e : a.createFolders;
          A = l(A);
          if (!this.files[A]) {
            n.call(this, A, null, {
              dir: true,
              createFolders: e,
            });
          }
          return this.files[A];
        }
        function w(A) {
          return Object.prototype.toString.call(A) === "[object RegExp]";
        }
        var C = {
          load: function () {
            throw new Error(
              "This method has been removed in JSZip 3.0, please check the upgrade guide.",
            );
          },
          forEach: function (A) {
            var e;
            var t;
            var n;
            for (e in this.files) {
              n = this.files[e];
              if (
                (t = e.slice(this.root.length, e.length)) &&
                e.slice(0, this.root.length) === this.root
              ) {
                A(t, n);
              }
            }
          },
          filter: function (A) {
            var e = [];
            this.forEach(function (t, n) {
              if (A(t, n)) {
                e.push(n);
              }
            });
            return e;
          },
          file: function (A, e, t) {
            if (arguments.length !== 1) {
              A = this.root + A;
              n.call(this, A, e, t);
              return this;
            }
            if (w(A)) {
              var i = A;
              return this.filter(function (A, e) {
                return !e.dir && i.test(A);
              });
            }
            var r = this.files[this.root + A];
            if (r && !r.dir) {
              return r;
            } else {
              return null;
            }
          },
          folder: function (A) {
            if (!A) {
              return this;
            }
            if (w(A)) {
              return this.filter(function (e, t) {
                return t.dir && A.test(e);
              });
            }
            var e = this.root + A;
            var t = h.call(this, e);
            var n = this.clone();
            n.root = t.name;
            return n;
          },
          remove: function (A) {
            A = this.root + A;
            var e = this.files[A];
            if (!e) {
              if (A.slice(-1) !== "/") {
                A += "/";
              }
              e = this.files[A];
            }
            if (e && !e.dir) {
              delete this.files[A];
            } else {
              for (
                var t = this.filter(function (e, t) {
                    return t.name.slice(0, A.length) === A;
                  }),
                  n = 0;
                n < t.length;
                n++
              ) {
                delete this.files[t[n].name];
              }
            }
            return this;
          },
          generate: function () {
            throw new Error(
              "This method has been removed in JSZip 3.0, please check the upgrade guide.",
            );
          },
          generateInternalStream: function (A) {
            var e;
            var t = {};
            try {
              (t = r.extend(A || {}, {
                streamFiles: false,
                compression: "STORE",
                compressionOptions: null,
                type: "",
                platform: "DOS",
                comment: null,
                mimeType: "application/zip",
                encodeFileName: i.utf8encode,
              })).type = t.type.toLowerCase();
              t.compression = t.compression.toUpperCase();
              if (t.type === "binarystring") {
                t.type = "string";
              }
              if (!t.type) {
                throw new Error("No output type specified.");
              }
              r.checkSupport(t.type);
              if (
                t.platform === "darwin" ||
                t.platform === "freebsd" ||
                t.platform === "linux" ||
                t.platform === "sunos"
              ) {
                t.platform = "UNIX";
              }
              if (t.platform === "win32") {
                t.platform = "DOS";
              }
              var n = t.comment || this.comment || "";
              e = g.generateWorker(this, t, n);
            } catch (A) {
              (e = new o("error")).error(A);
            }
            return new s(e, t.type || "string", t.mimeType);
          },
          generateAsync: function (A, e) {
            return this.generateInternalStream(A).accumulate(e);
          },
          generateNodeStream: function (A, e) {
            if (!(A = A || {}).type) {
              A.type = "nodebuffer";
            }
            return this.generateInternalStream(A).toNodejsStream(e);
          },
        };
        e.exports = C;
      },
      {
        "./compressedObject": 2,
        "./defaults": 5,
        "./generate": 9,
        "./nodejs/NodejsStreamInputAdapter": 12,
        "./nodejsUtils": 14,
        "./stream/GenericWorker": 28,
        "./stream/StreamHelper": 29,
        "./utf8": 31,
        "./utils": 32,
        "./zipObject": 35,
      },
    ],
    16: [
      function (A, e, t) {
        "use strict";

        e.exports = A("stream");
      },
      {
        stream: undefined,
      },
    ],
    17: [
      function (A, e, t) {
        "use strict";

        var n = A("./DataReader");
        function i(A) {
          n.call(this, A);
          for (var e = 0; e < this.data.length; e++) {
            A[e] = A[e] & 255;
          }
        }
        A("../utils").inherits(i, n);
        i.prototype.byteAt = function (A) {
          return this.data[this.zero + A];
        };
        i.prototype.lastIndexOfSignature = function (A) {
          var e = A.charCodeAt(0);
          var t = A.charCodeAt(1);
          var n = A.charCodeAt(2);
          var i = A.charCodeAt(3);
          for (var r = this.length - 4; r >= 0; --r) {
            if (
              this.data[r] === e &&
              this.data[r + 1] === t &&
              this.data[r + 2] === n &&
              this.data[r + 3] === i
            ) {
              return r - this.zero;
            }
          }
          return -1;
        };
        i.prototype.readAndCheckSignature = function (A) {
          var e = A.charCodeAt(0);
          var t = A.charCodeAt(1);
          var n = A.charCodeAt(2);
          var i = A.charCodeAt(3);
          var r = this.readData(4);
          return e === r[0] && t === r[1] && n === r[2] && i === r[3];
        };
        i.prototype.readData = function (A) {
          this.checkOffset(A);
          if (A === 0) {
            return [];
          }
          var e = this.data.slice(
            this.zero + this.index,
            this.zero + this.index + A,
          );
          this.index += A;
          return e;
        };
        e.exports = i;
      },
      {
        "../utils": 32,
        "./DataReader": 18,
      },
    ],
    18: [
      function (A, e, t) {
        "use strict";

        var n = A("../utils");
        function i(A) {
          this.data = A;
          this.length = A.length;
          this.index = 0;
          this.zero = 0;
        }
        i.prototype = {
          checkOffset: function (A) {
            this.checkIndex(this.index + A);
          },
          checkIndex: function (A) {
            if (this.length < this.zero + A || A < 0) {
              throw new Error(
                "End of data reached (data length = " +
                  this.length +
                  ", asked index = " +
                  A +
                  "). Corrupted zip ?",
              );
            }
          },
          setIndex: function (A) {
            this.checkIndex(A);
            this.index = A;
          },
          skip: function (A) {
            this.setIndex(this.index + A);
          },
          byteAt: function () {},
          readInt: function (A) {
            var e;
            var t = 0;
            this.checkOffset(A);
            e = this.index + A - 1;
            for (; e >= this.index; e--) {
              t = (t << 8) + this.byteAt(e);
            }
            this.index += A;
            return t;
          },
          readString: function (A) {
            return n.transformTo("string", this.readData(A));
          },
          readData: function () {},
          lastIndexOfSignature: function () {},
          readAndCheckSignature: function () {},
          readDate: function () {
            var A = this.readInt(4);
            return new Date(
              Date.UTC(
                1980 + ((A >> 25) & 127),
                ((A >> 21) & 15) - 1,
                (A >> 16) & 31,
                (A >> 11) & 31,
                (A >> 5) & 63,
                (A & 31) << 1,
              ),
            );
          },
        };
        e.exports = i;
      },
      {
        "../utils": 32,
      },
    ],
    19: [
      function (A, e, t) {
        "use strict";

        var n = A("./Uint8ArrayReader");
        function i(A) {
          n.call(this, A);
        }
        A("../utils").inherits(i, n);
        i.prototype.readData = function (A) {
          this.checkOffset(A);
          var e = this.data.slice(
            this.zero + this.index,
            this.zero + this.index + A,
          );
          this.index += A;
          return e;
        };
        e.exports = i;
      },
      {
        "../utils": 32,
        "./Uint8ArrayReader": 21,
      },
    ],
    20: [
      function (A, e, t) {
        "use strict";

        var n = A("./DataReader");
        function i(A) {
          n.call(this, A);
        }
        A("../utils").inherits(i, n);
        i.prototype.byteAt = function (A) {
          return this.data.charCodeAt(this.zero + A);
        };
        i.prototype.lastIndexOfSignature = function (A) {
          return this.data.lastIndexOf(A) - this.zero;
        };
        i.prototype.readAndCheckSignature = function (A) {
          return A === this.readData(4);
        };
        i.prototype.readData = function (A) {
          this.checkOffset(A);
          var e = this.data.slice(
            this.zero + this.index,
            this.zero + this.index + A,
          );
          this.index += A;
          return e;
        };
        e.exports = i;
      },
      {
        "../utils": 32,
        "./DataReader": 18,
      },
    ],
    21: [
      function (A, e, t) {
        "use strict";

        var n = A("./ArrayReader");
        function i(A) {
          n.call(this, A);
        }
        A("../utils").inherits(i, n);
        i.prototype.readData = function (A) {
          this.checkOffset(A);
          if (A === 0) {
            return new Uint8Array(0);
          }
          var e = this.data.subarray(
            this.zero + this.index,
            this.zero + this.index + A,
          );
          this.index += A;
          return e;
        };
        e.exports = i;
      },
      {
        "../utils": 32,
        "./ArrayReader": 17,
      },
    ],
    22: [
      function (A, e, t) {
        "use strict";

        var n = A("../utils");
        var i = A("../support");
        var r = A("./ArrayReader");
        var o = A("./StringReader");
        var s = A("./NodeBufferReader");
        var a = A("./Uint8ArrayReader");
        e.exports = function (A) {
          var e = n.getTypeOf(A);
          n.checkSupport(e);
          if (e !== "string" || i.uint8array) {
            if (e === "nodebuffer") {
              return new s(A);
            } else if (i.uint8array) {
              return new a(n.transformTo("uint8array", A));
            } else {
              return new r(n.transformTo("array", A));
            }
          } else {
            return new o(A);
          }
        };
      },
      {
        "../support": 30,
        "../utils": 32,
        "./ArrayReader": 17,
        "./NodeBufferReader": 19,
        "./StringReader": 20,
        "./Uint8ArrayReader": 21,
      },
    ],
    23: [
      function (A, e, t) {
        "use strict";

        t.LOCAL_FILE_HEADER = "PK";
        t.CENTRAL_FILE_HEADER = "PK";
        t.CENTRAL_DIRECTORY_END = "PK";
        t.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK";
        t.ZIP64_CENTRAL_DIRECTORY_END = "PK";
        t.DATA_DESCRIPTOR = "PK\b";
      },
      {},
    ],
    24: [
      function (A, e, t) {
        "use strict";

        var n = A("./GenericWorker");
        var i = A("../utils");
        function r(A) {
          n.call(this, "ConvertWorker to " + A);
          this.destType = A;
        }
        i.inherits(r, n);
        r.prototype.processChunk = function (A) {
          this.push({
            data: i.transformTo(this.destType, A.data),
            meta: A.meta,
          });
        };
        e.exports = r;
      },
      {
        "../utils": 32,
        "./GenericWorker": 28,
      },
    ],
    25: [
      function (A, e, t) {
        "use strict";

        var n = A("./GenericWorker");
        var i = A("../crc32");
        function r() {
          n.call(this, "Crc32Probe");
          this.withStreamInfo("crc32", 0);
        }
        A("../utils").inherits(r, n);
        r.prototype.processChunk = function (A) {
          this.streamInfo.crc32 = i(A.data, this.streamInfo.crc32 || 0);
          this.push(A);
        };
        e.exports = r;
      },
      {
        "../crc32": 4,
        "../utils": 32,
        "./GenericWorker": 28,
      },
    ],
    26: [
      function (A, e, t) {
        "use strict";

        var n = A("../utils");
        var i = A("./GenericWorker");
        function r(A) {
          i.call(this, "DataLengthProbe for " + A);
          this.propName = A;
          this.withStreamInfo(A, 0);
        }
        n.inherits(r, i);
        r.prototype.processChunk = function (A) {
          if (A) {
            var e = this.streamInfo[this.propName] || 0;
            this.streamInfo[this.propName] = e + A.data.length;
          }
          i.prototype.processChunk.call(this, A);
        };
        e.exports = r;
      },
      {
        "../utils": 32,
        "./GenericWorker": 28,
      },
    ],
    27: [
      function (A, e, t) {
        "use strict";

        var n = A("../utils");
        var i = A("./GenericWorker");
        function r(A) {
          i.call(this, "DataWorker");
          var e = this;
          this.dataIsReady = false;
          this.index = 0;
          this.max = 0;
          this.data = null;
          this.type = "";
          this._tickScheduled = false;
          A.then(
            function (A) {
              e.dataIsReady = true;
              e.data = A;
              e.max = (A && A.length) || 0;
              e.type = n.getTypeOf(A);
              if (!e.isPaused) {
                e._tickAndRepeat();
              }
            },
            function (A) {
              e.error(A);
            },
          );
        }
        n.inherits(r, i);
        r.prototype.cleanUp = function () {
          i.prototype.cleanUp.call(this);
          this.data = null;
        };
        r.prototype.resume = function () {
          return (
            !!i.prototype.resume.call(this) &&
            (!this._tickScheduled &&
              this.dataIsReady &&
              ((this._tickScheduled = true),
              n.delay(this._tickAndRepeat, [], this)),
            true)
          );
        };
        r.prototype._tickAndRepeat = function () {
          this._tickScheduled = false;
          if (!this.isPaused && !this.isFinished) {
            this._tick();
            if (!this.isFinished) {
              n.delay(this._tickAndRepeat, [], this);
              this._tickScheduled = true;
            }
          }
        };
        r.prototype._tick = function () {
          if (this.isPaused || this.isFinished) {
            return false;
          }
          var A = null;
          var e = Math.min(this.max, this.index + 16384);
          if (this.index >= this.max) {
            return this.end();
          }
          switch (this.type) {
            case "string":
              A = this.data.substring(this.index, e);
              break;
            case "uint8array":
              A = this.data.subarray(this.index, e);
              break;
            case "array":
            case "nodebuffer":
              A = this.data.slice(this.index, e);
          }
          this.index = e;
          return this.push({
            data: A,
            meta: {
              percent: this.max ? (this.index / this.max) * 100 : 0,
            },
          });
        };
        e.exports = r;
      },
      {
        "../utils": 32,
        "./GenericWorker": 28,
      },
    ],
    28: [
      function (A, e, t) {
        "use strict";

        function n(A) {
          this.name = A || "default";
          this.streamInfo = {};
          this.generatedError = null;
          this.extraStreamInfo = {};
          this.isPaused = true;
          this.isFinished = false;
          this.isLocked = false;
          this._listeners = {
            data: [],
            end: [],
            error: [],
          };
          this.previous = null;
        }
        n.prototype = {
          push: function (A) {
            this.emit("data", A);
          },
          end: function () {
            if (this.isFinished) {
              return false;
            }
            this.flush();
            try {
              this.emit("end");
              this.cleanUp();
              this.isFinished = true;
            } catch (A) {
              this.emit("error", A);
            }
            return true;
          },
          error: function (A) {
            return (
              !this.isFinished &&
              (this.isPaused
                ? (this.generatedError = A)
                : ((this.isFinished = true),
                  this.emit("error", A),
                  this.previous && this.previous.error(A),
                  this.cleanUp()),
              true)
            );
          },
          on: function (A, e) {
            this._listeners[A].push(e);
            return this;
          },
          cleanUp: function () {
            this.streamInfo = this.generatedError = this.extraStreamInfo = null;
            this._listeners = [];
          },
          emit: function (A, e) {
            if (this._listeners[A]) {
              for (var t = 0; t < this._listeners[A].length; t++) {
                this._listeners[A][t].call(this, e);
              }
            }
          },
          pipe: function (A) {
            return A.registerPrevious(this);
          },
          registerPrevious: function (A) {
            if (this.isLocked) {
              throw new Error(
                "The stream '" + this + "' has already been used.",
              );
            }
            this.streamInfo = A.streamInfo;
            this.mergeStreamInfo();
            this.previous = A;
            var e = this;
            A.on("data", function (A) {
              e.processChunk(A);
            });
            A.on("end", function () {
              e.end();
            });
            A.on("error", function (A) {
              e.error(A);
            });
            return this;
          },
          pause: function () {
            return (
              !this.isPaused &&
              !this.isFinished &&
              ((this.isPaused = true),
              this.previous && this.previous.pause(),
              true)
            );
          },
          resume: function () {
            if (!this.isPaused || this.isFinished) {
              return false;
            }
            var A = (this.isPaused = false);
            if (this.generatedError) {
              this.error(this.generatedError);
              A = true;
            }
            if (this.previous) {
              this.previous.resume();
            }
            return !A;
          },
          flush: function () {},
          processChunk: function (A) {
            this.push(A);
          },
          withStreamInfo: function (A, e) {
            this.extraStreamInfo[A] = e;
            this.mergeStreamInfo();
            return this;
          },
          mergeStreamInfo: function () {
            for (var A in this.extraStreamInfo) {
              if (
                Object.prototype.hasOwnProperty.call(this.extraStreamInfo, A)
              ) {
                this.streamInfo[A] = this.extraStreamInfo[A];
              }
            }
          },
          lock: function () {
            if (this.isLocked) {
              throw new Error(
                "The stream '" + this + "' has already been used.",
              );
            }
            this.isLocked = true;
            if (this.previous) {
              this.previous.lock();
            }
          },
          toString: function () {
            var A = "Worker " + this.name;
            if (this.previous) {
              return this.previous + " -> " + A;
            } else {
              return A;
            }
          },
        };
        e.exports = n;
      },
      {},
    ],
    29: [
      function (A, t, n) {
        "use strict";

        var i = A("../utils");
        var r = A("./ConvertWorker");
        var o = A("./GenericWorker");
        var s = A("../base64");
        var a = A("../support");
        var B = A("../external");
        var c = null;
        if (a.nodestream) {
          try {
            c = A("../nodejs/NodejsStreamOutputAdapter");
          } catch (A) {}
        }
        function g(A, e, t) {
          var n = e;
          switch (e) {
            case "blob":
            case "arraybuffer":
              n = "uint8array";
              break;
            case "base64":
              n = "string";
          }
          try {
            this._internalType = n;
            this._outputType = e;
            this._mimeType = t;
            i.checkSupport(n);
            this._worker = A.pipe(new r(n));
            A.lock();
          } catch (A) {
            this._worker = new o("error");
            this._worker.error(A);
          }
        }
        g.prototype = {
          accumulate: function (A) {
            return (function (A, t) {
              return new B.Promise(function (n, r) {
                var o = [];
                var a = A._internalType;
                var B = A._outputType;
                var c = A._mimeType;
                A.on("data", function (A, e) {
                  o.push(A);
                  if (t) {
                    t(e);
                  }
                })
                  .on("error", function (A) {
                    o = [];
                    r(A);
                  })
                  .on("end", function () {
                    try {
                      var A = (function (A, e, t) {
                        switch (A) {
                          case "blob":
                            return i.newBlob(
                              i.transformTo("arraybuffer", e),
                              t,
                            );
                          case "base64":
                            return s.encode(e);
                          default:
                            return i.transformTo(A, e);
                        }
                      })(
                        B,
                        (function (A, t) {
                          var n;
                          var i = 0;
                          var r = null;
                          var o = 0;
                          for (n = 0; n < t.length; n++) {
                            o += t[n].length;
                          }
                          switch (A) {
                            case "string":
                              return t.join("");
                            case "array":
                              return Array.prototype.concat.apply([], t);
                            case "uint8array":
                              r = new Uint8Array(o);
                              n = 0;
                              for (; n < t.length; n++) {
                                r.set(t[n], i);
                                i += t[n].length;
                              }
                              return r;
                            case "nodebuffer":
                              return e.concat(t);
                            default:
                              throw new Error(
                                "concat : unsupported type '" + A + "'",
                              );
                          }
                        })(a, o),
                        c,
                      );
                      n(A);
                    } catch (A) {
                      r(A);
                    }
                    o = [];
                  })
                  .resume();
              });
            })(this, A);
          },
          on: function (A, e) {
            var t = this;
            if (A === "data") {
              this._worker.on(A, function (A) {
                e.call(t, A.data, A.meta);
              });
            } else {
              this._worker.on(A, function () {
                i.delay(e, arguments, t);
              });
            }
            return this;
          },
          resume: function () {
            i.delay(this._worker.resume, [], this._worker);
            return this;
          },
          pause: function () {
            this._worker.pause();
            return this;
          },
          toNodejsStream: function (A) {
            i.checkSupport("nodestream");
            if (this._outputType !== "nodebuffer") {
              throw new Error(
                this._outputType + " is not supported by this method",
              );
            }
            return new c(
              this,
              {
                objectMode: this._outputType !== "nodebuffer",
              },
              A,
            );
          },
        };
        t.exports = g;
      },
      {
        "../base64": 1,
        "../external": 6,
        "../nodejs/NodejsStreamOutputAdapter": 13,
        "../support": 30,
        "../utils": 32,
        "./ConvertWorker": 24,
        "./GenericWorker": 28,
      },
    ],
    30: [
      function (A, t, n) {
        "use strict";

        n.base64 = true;
        n.array = true;
        n.string = true;
        n.arraybuffer =
          typeof ArrayBuffer != "undefined" && typeof Uint8Array != "undefined";
        n.nodebuffer = e !== undefined;
        n.uint8array = typeof Uint8Array != "undefined";
        if (typeof ArrayBuffer == "undefined") {
          n.blob = false;
        } else {
          var i = new ArrayBuffer(0);
          try {
            n.blob =
              new Blob([i], {
                type: "application/zip",
              }).size === 0;
          } catch (A) {
            try {
              var r = new (
                self.BlobBuilder ||
                self.WebKitBlobBuilder ||
                self.MozBlobBuilder ||
                self.MSBlobBuilder
              )();
              r.append(i);
              n.blob = r.getBlob("application/zip").size === 0;
            } catch (A) {
              n.blob = false;
            }
          }
        }
        try {
          n.nodestream = !!A("readable-stream").Readable;
        } catch (A) {
          n.nodestream = false;
        }
      },
      {
        "readable-stream": 16,
      },
    ],
    31: [
      function (A, e, t) {
        "use strict";

        var n = A("./utils");
        var i = A("./support");
        var r = A("./nodejsUtils");
        var o = A("./stream/GenericWorker");
        var s = new Array(256);
        for (var a = 0; a < 256; a++) {
          s[a] =
            a >= 252
              ? 6
              : a >= 248
                ? 5
                : a >= 240
                  ? 4
                  : a >= 224
                    ? 3
                    : a >= 192
                      ? 2
                      : 1;
        }
        function B() {
          o.call(this, "utf-8 decode");
          this.leftOver = null;
        }
        function c() {
          o.call(this, "utf-8 encode");
        }
        s[254] = s[254] = 1;
        t.utf8encode = function (A) {
          if (i.nodebuffer) {
            return r.newBufferFrom(A, "utf-8");
          } else {
            return (function (A) {
              var e;
              var t;
              var n;
              var r;
              var o;
              var s = A.length;
              var a = 0;
              for (r = 0; r < s; r++) {
                if (
                  ((t = A.charCodeAt(r)) & 64512) == 55296 &&
                  r + 1 < s &&
                  ((n = A.charCodeAt(r + 1)) & 64512) == 56320
                ) {
                  t = 65536 + ((t - 55296) << 10) + (n - 56320);
                  r++;
                }
                a += t < 128 ? 1 : t < 2048 ? 2 : t < 65536 ? 3 : 4;
              }
              e = i.uint8array ? new Uint8Array(a) : new Array(a);
              r = o = 0;
              for (; o < a; r++) {
                if (
                  ((t = A.charCodeAt(r)) & 64512) == 55296 &&
                  r + 1 < s &&
                  ((n = A.charCodeAt(r + 1)) & 64512) == 56320
                ) {
                  t = 65536 + ((t - 55296) << 10) + (n - 56320);
                  r++;
                }
                if (t < 128) {
                  e[o++] = t;
                } else {
                  if (t < 2048) {
                    e[o++] = (t >>> 6) | 192;
                  } else {
                    if (t < 65536) {
                      e[o++] = (t >>> 12) | 224;
                    } else {
                      e[o++] = (t >>> 18) | 240;
                      e[o++] = ((t >>> 12) & 63) | 128;
                    }
                    e[o++] = ((t >>> 6) & 63) | 128;
                  }
                  e[o++] = (t & 63) | 128;
                }
              }
              return e;
            })(A);
          }
        };
        t.utf8decode = function (A) {
          if (i.nodebuffer) {
            return n.transformTo("nodebuffer", A).toString("utf-8");
          } else {
            return (function (A) {
              var e;
              var t;
              var i;
              var r;
              var o = A.length;
              var a = new Array(o * 2);
              for (e = t = 0; e < o;) {
                if ((i = A[e++]) < 128) {
                  a[t++] = i;
                } else if ((r = s[i]) > 4) {
                  a[t++] = 65533;
                  e += r - 1;
                } else {
                  for (i &= r === 2 ? 31 : r === 3 ? 15 : 7; r > 1 && e < o;) {
                    i = (i << 6) | (A[e++] & 63);
                    r--;
                  }
                  if (r > 1) {
                    a[t++] = 65533;
                  } else if (i < 65536) {
                    a[t++] = i;
                  } else {
                    i -= 65536;
                    a[t++] = ((i >> 10) & 1023) | 55296;
                    a[t++] = (i & 1023) | 56320;
                  }
                }
              }
              if (a.length !== t) {
                if (a.subarray) {
                  a = a.subarray(0, t);
                } else {
                  a.length = t;
                }
              }
              return n.applyFromCharCode(a);
            })((A = n.transformTo(i.uint8array ? "uint8array" : "array", A)));
          }
        };
        n.inherits(B, o);
        B.prototype.processChunk = function (A) {
          var e = n.transformTo(i.uint8array ? "uint8array" : "array", A.data);
          if (this.leftOver && this.leftOver.length) {
            if (i.uint8array) {
              var r = e;
              (e = new Uint8Array(r.length + this.leftOver.length)).set(
                this.leftOver,
                0,
              );
              e.set(r, this.leftOver.length);
            } else {
              e = this.leftOver.concat(e);
            }
            this.leftOver = null;
          }
          var o = (function (A, e) {
            var t;
            if ((e = e || A.length) > A.length) {
              e = A.length;
            }
            t = e - 1;
            while (t >= 0 && (A[t] & 192) == 128) {
              t--;
            }
            if (t < 0 || t === 0) {
              return e;
            } else if (t + s[A[t]] > e) {
              return t;
            } else {
              return e;
            }
          })(e);
          var a = e;
          if (o !== e.length) {
            if (i.uint8array) {
              a = e.subarray(0, o);
              this.leftOver = e.subarray(o, e.length);
            } else {
              a = e.slice(0, o);
              this.leftOver = e.slice(o, e.length);
            }
          }
          this.push({
            data: t.utf8decode(a),
            meta: A.meta,
          });
        };
        B.prototype.flush = function () {
          if (this.leftOver && this.leftOver.length) {
            this.push({
              data: t.utf8decode(this.leftOver),
              meta: {},
            });
            this.leftOver = null;
          }
        };
        t.Utf8DecodeWorker = B;
        n.inherits(c, o);
        c.prototype.processChunk = function (A) {
          this.push({
            data: t.utf8encode(A.data),
            meta: A.meta,
          });
        };
        t.Utf8EncodeWorker = c;
      },
      {
        "./nodejsUtils": 14,
        "./stream/GenericWorker": 28,
        "./support": 30,
        "./utils": 32,
      },
    ],
    32: [
      function (A, e, n) {
        "use strict";

        var i = A("./support");
        var r = A("./base64");
        var o = A("./nodejsUtils");
        var s = A("./external");
        function a(A) {
          return A;
        }
        function B(A, e) {
          for (var t = 0; t < A.length; ++t) {
            e[t] = A.charCodeAt(t) & 255;
          }
          return e;
        }
        A("setimmediate");
        n.newBlob = function (A, e) {
          n.checkSupport("blob");
          try {
            return new Blob([A], {
              type: e,
            });
          } catch (n) {
            try {
              var t = new (
                self.BlobBuilder ||
                self.WebKitBlobBuilder ||
                self.MozBlobBuilder ||
                self.MSBlobBuilder
              )();
              t.append(A);
              return t.getBlob(e);
            } catch (A) {
              throw new Error("Bug : can't construct the Blob.");
            }
          }
        };
        var c = {
          stringifyByChunk: function (A, e, t) {
            var n = [];
            var i = 0;
            var r = A.length;
            if (r <= t) {
              return String.fromCharCode.apply(null, A);
            }
            while (i < r) {
              if (e === "array" || e === "nodebuffer") {
                n.push(
                  String.fromCharCode.apply(
                    null,
                    A.slice(i, Math.min(i + t, r)),
                  ),
                );
              } else {
                n.push(
                  String.fromCharCode.apply(
                    null,
                    A.subarray(i, Math.min(i + t, r)),
                  ),
                );
              }
              i += t;
            }
            return n.join("");
          },
          stringifyByChar: function (A) {
            var e = "";
            for (var t = 0; t < A.length; t++) {
              e += String.fromCharCode(A[t]);
            }
            return e;
          },
          applyCanBeUsed: {
            uint8array: (function () {
              try {
                return (
                  i.uint8array &&
                  String.fromCharCode.apply(null, new Uint8Array(1)).length ===
                    1
                );
              } catch (A) {
                return false;
              }
            })(),
            nodebuffer: (function () {
              try {
                return (
                  i.nodebuffer &&
                  String.fromCharCode.apply(null, o.allocBuffer(1)).length === 1
                );
              } catch (A) {
                return false;
              }
            })(),
          },
        };
        function g(A) {
          var e = 65536;
          var t = n.getTypeOf(A);
          var i = true;
          if (t === "uint8array") {
            i = c.applyCanBeUsed.uint8array;
          } else if (t === "nodebuffer") {
            i = c.applyCanBeUsed.nodebuffer;
          }
          if (i) {
            while (e > 1) {
              try {
                return c.stringifyByChunk(A, t, e);
              } catch (A) {
                e = Math.floor(e / 2);
              }
            }
          }
          return c.stringifyByChar(A);
        }
        function E(A, e) {
          for (var t = 0; t < A.length; t++) {
            e[t] = A[t];
          }
          return e;
        }
        n.applyFromCharCode = g;
        var Q = {};
        Q.string = {
          string: a,
          array: function (A) {
            return B(A, new Array(A.length));
          },
          arraybuffer: function (A) {
            return Q.string.uint8array(A).buffer;
          },
          uint8array: function (A) {
            return B(A, new Uint8Array(A.length));
          },
          nodebuffer: function (A) {
            return B(A, o.allocBuffer(A.length));
          },
        };
        Q.array = {
          string: g,
          array: a,
          arraybuffer: function (A) {
            return new Uint8Array(A).buffer;
          },
          uint8array: function (A) {
            return new Uint8Array(A);
          },
          nodebuffer: function (A) {
            return o.newBufferFrom(A);
          },
        };
        Q.arraybuffer = {
          string: function (A) {
            return g(new Uint8Array(A));
          },
          array: function (A) {
            return E(new Uint8Array(A), new Array(A.byteLength));
          },
          arraybuffer: a,
          uint8array: function (A) {
            return new Uint8Array(A);
          },
          nodebuffer: function (A) {
            return o.newBufferFrom(new Uint8Array(A));
          },
        };
        Q.uint8array = {
          string: g,
          array: function (A) {
            return E(A, new Array(A.length));
          },
          arraybuffer: function (A) {
            return A.buffer;
          },
          uint8array: a,
          nodebuffer: function (A) {
            return o.newBufferFrom(A);
          },
        };
        Q.nodebuffer = {
          string: g,
          array: function (A) {
            return E(A, new Array(A.length));
          },
          arraybuffer: function (A) {
            return Q.nodebuffer.uint8array(A).buffer;
          },
          uint8array: function (A) {
            return E(A, new Uint8Array(A.length));
          },
          nodebuffer: a,
        };
        n.transformTo = function (A, e) {
          e = e || "";
          if (!A) {
            return e;
          }
          n.checkSupport(A);
          var t = n.getTypeOf(e);
          return Q[t][A](e);
        };
        n.resolve = function (A) {
          for (var e = A.split("/"), t = [], n = 0; n < e.length; n++) {
            var i = e[n];
            if (i !== "." && (i !== "" || n === 0 || n === e.length - 1)) {
              if (i === "..") {
                t.pop();
              } else {
                t.push(i);
              }
            }
          }
          return t.join("/");
        };
        n.getTypeOf = function (A) {
          if (typeof A == "string") {
            return "string";
          } else if (Object.prototype.toString.call(A) === "[object Array]") {
            return "array";
          } else if (i.nodebuffer && o.isBuffer(A)) {
            return "nodebuffer";
          } else if (i.uint8array && A instanceof Uint8Array) {
            return "uint8array";
          } else if (i.arraybuffer && A instanceof ArrayBuffer) {
            return "arraybuffer";
          } else {
            return undefined;
          }
        };
        n.checkSupport = function (A) {
          if (!i[A.toLowerCase()]) {
            throw new Error(A + " is not supported by this platform");
          }
        };
        n.MAX_VALUE_16BITS = 65535;
        n.MAX_VALUE_32BITS = -1;
        n.pretty = function (A) {
          var e;
          var t;
          var n = "";
          for (t = 0; t < (A || "").length; t++) {
            n +=
              "\\x" +
              ((e = A.charCodeAt(t)) < 16 ? "0" : "") +
              e.toString(16).toUpperCase();
          }
          return n;
        };
        n.delay = function (A, e, n) {
          t(function () {
            A.apply(n || null, e || []);
          });
        };
        n.inherits = function (A, e) {
          function t() {}
          t.prototype = e.prototype;
          A.prototype = new t();
        };
        n.extend = function () {
          var A;
          var e;
          var t = {};
          for (A = 0; A < arguments.length; A++) {
            for (e in arguments[A]) {
              if (
                Object.prototype.hasOwnProperty.call(arguments[A], e) &&
                t[e] === undefined
              ) {
                t[e] = arguments[A][e];
              }
            }
          }
          return t;
        };
        n.prepareContent = function (A, e, t, o, a) {
          return s.Promise.resolve(e)
            .then(function (A) {
              if (
                i.blob &&
                (A instanceof Blob ||
                  ["[object File]", "[object Blob]"].indexOf(
                    Object.prototype.toString.call(A),
                  ) !== -1) &&
                typeof FileReader != "undefined"
              ) {
                return new s.Promise(function (e, t) {
                  var n = new FileReader();
                  n.onload = function (A) {
                    e(A.target.result);
                  };
                  n.onerror = function (A) {
                    t(A.target.error);
                  };
                  n.readAsArrayBuffer(A);
                });
              } else {
                return A;
              }
            })
            .then(function (e) {
              var c = n.getTypeOf(e);
              if (c) {
                if (c === "arraybuffer") {
                  e = n.transformTo("uint8array", e);
                } else if (c === "string") {
                  if (a) {
                    e = r.decode(e);
                  } else if (t && o !== true) {
                    e = (function (A) {
                      return B(
                        A,
                        i.uint8array
                          ? new Uint8Array(A.length)
                          : new Array(A.length),
                      );
                    })(e);
                  }
                }
                return e;
              } else {
                return s.Promise.reject(
                  new Error(
                    "Can't read the data of '" +
                      A +
                      "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?",
                  ),
                );
              }
            });
        };
      },
      {
        "./base64": 1,
        "./external": 6,
        "./nodejsUtils": 14,
        "./support": 30,
        setimmediate: 54,
      },
    ],
    33: [
      function (A, e, t) {
        "use strict";

        var n = A("./reader/readerFor");
        var i = A("./utils");
        var r = A("./signature");
        var o = A("./zipEntry");
        var s = A("./support");
        function a(A) {
          this.files = [];
          this.loadOptions = A;
        }
        a.prototype = {
          checkSignature: function (A) {
            if (!this.reader.readAndCheckSignature(A)) {
              this.reader.index -= 4;
              var e = this.reader.readString(4);
              throw new Error(
                "Corrupted zip or bug: unexpected signature (" +
                  i.pretty(e) +
                  ", expected " +
                  i.pretty(A) +
                  ")",
              );
            }
          },
          isSignature: function (A, e) {
            var t = this.reader.index;
            this.reader.setIndex(A);
            var n = this.reader.readString(4) === e;
            this.reader.setIndex(t);
            return n;
          },
          readBlockEndOfCentral: function () {
            this.diskNumber = this.reader.readInt(2);
            this.diskWithCentralDirStart = this.reader.readInt(2);
            this.centralDirRecordsOnThisDisk = this.reader.readInt(2);
            this.centralDirRecords = this.reader.readInt(2);
            this.centralDirSize = this.reader.readInt(4);
            this.centralDirOffset = this.reader.readInt(4);
            this.zipCommentLength = this.reader.readInt(2);
            var A = this.reader.readData(this.zipCommentLength);
            var e = s.uint8array ? "uint8array" : "array";
            var t = i.transformTo(e, A);
            this.zipComment = this.loadOptions.decodeFileName(t);
          },
          readBlockZip64EndOfCentral: function () {
            this.zip64EndOfCentralSize = this.reader.readInt(8);
            this.reader.skip(4);
            this.diskNumber = this.reader.readInt(4);
            this.diskWithCentralDirStart = this.reader.readInt(4);
            this.centralDirRecordsOnThisDisk = this.reader.readInt(8);
            this.centralDirRecords = this.reader.readInt(8);
            this.centralDirSize = this.reader.readInt(8);
            this.centralDirOffset = this.reader.readInt(8);
            this.zip64ExtensibleData = {};
            var A;
            var e;
            var t;
            for (var n = this.zip64EndOfCentralSize - 44; n > 0;) {
              A = this.reader.readInt(2);
              e = this.reader.readInt(4);
              t = this.reader.readData(e);
              this.zip64ExtensibleData[A] = {
                id: A,
                length: e,
                value: t,
              };
            }
          },
          readBlockZip64EndOfCentralLocator: function () {
            this.diskWithZip64CentralDirStart = this.reader.readInt(4);
            this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8);
            this.disksCount = this.reader.readInt(4);
            if (this.disksCount > 1) {
              throw new Error("Multi-volumes zip are not supported");
            }
          },
          readLocalFiles: function () {
            var A;
            var e;
            for (A = 0; A < this.files.length; A++) {
              e = this.files[A];
              this.reader.setIndex(e.localHeaderOffset);
              this.checkSignature(r.LOCAL_FILE_HEADER);
              e.readLocalPart(this.reader);
              e.handleUTF8();
              e.processAttributes();
            }
          },
          readCentralDir: function () {
            var A;
            for (
              this.reader.setIndex(this.centralDirOffset);
              this.reader.readAndCheckSignature(r.CENTRAL_FILE_HEADER);
            ) {
              (A = new o(
                {
                  zip64: this.zip64,
                },
                this.loadOptions,
              )).readCentralPart(this.reader);
              this.files.push(A);
            }
            if (
              this.centralDirRecords !== this.files.length &&
              this.centralDirRecords !== 0 &&
              this.files.length === 0
            ) {
              throw new Error(
                "Corrupted zip or bug: expected " +
                  this.centralDirRecords +
                  " records in central dir, got " +
                  this.files.length,
              );
            }
          },
          readEndOfCentral: function () {
            var A = this.reader.lastIndexOfSignature(r.CENTRAL_DIRECTORY_END);
            if (A < 0) {
              throw this.isSignature(0, r.LOCAL_FILE_HEADER)
                ? new Error(
                    "Corrupted zip: can't find end of central directory",
                  )
                : new Error(
                    "Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html",
                  );
            }
            this.reader.setIndex(A);
            var e = A;
            this.checkSignature(r.CENTRAL_DIRECTORY_END);
            this.readBlockEndOfCentral();
            if (
              this.diskNumber === i.MAX_VALUE_16BITS ||
              this.diskWithCentralDirStart === i.MAX_VALUE_16BITS ||
              this.centralDirRecordsOnThisDisk === i.MAX_VALUE_16BITS ||
              this.centralDirRecords === i.MAX_VALUE_16BITS ||
              this.centralDirSize === i.MAX_VALUE_32BITS ||
              this.centralDirOffset === i.MAX_VALUE_32BITS
            ) {
              this.zip64 = true;
              if (
                (A = this.reader.lastIndexOfSignature(
                  r.ZIP64_CENTRAL_DIRECTORY_LOCATOR,
                )) < 0
              ) {
                throw new Error(
                  "Corrupted zip: can't find the ZIP64 end of central directory locator",
                );
              }
              this.reader.setIndex(A);
              this.checkSignature(r.ZIP64_CENTRAL_DIRECTORY_LOCATOR);
              this.readBlockZip64EndOfCentralLocator();
              if (
                !this.isSignature(
                  this.relativeOffsetEndOfZip64CentralDir,
                  r.ZIP64_CENTRAL_DIRECTORY_END,
                ) &&
                ((this.relativeOffsetEndOfZip64CentralDir =
                  this.reader.lastIndexOfSignature(
                    r.ZIP64_CENTRAL_DIRECTORY_END,
                  )),
                this.relativeOffsetEndOfZip64CentralDir < 0)
              ) {
                throw new Error(
                  "Corrupted zip: can't find the ZIP64 end of central directory",
                );
              }
              this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir);
              this.checkSignature(r.ZIP64_CENTRAL_DIRECTORY_END);
              this.readBlockZip64EndOfCentral();
            }
            var t = this.centralDirOffset + this.centralDirSize;
            if (this.zip64) {
              t += 20;
              t += 12 + this.zip64EndOfCentralSize;
            }
            var n = e - t;
            if (n > 0) {
              if (!this.isSignature(e, r.CENTRAL_FILE_HEADER)) {
                this.reader.zero = n;
              }
            } else if (n < 0) {
              throw new Error(
                "Corrupted zip: missing " + Math.abs(n) + " bytes.",
              );
            }
          },
          prepareReader: function (A) {
            this.reader = n(A);
          },
          load: function (A) {
            this.prepareReader(A);
            this.readEndOfCentral();
            this.readCentralDir();
            this.readLocalFiles();
          },
        };
        e.exports = a;
      },
      {
        "./reader/readerFor": 22,
        "./signature": 23,
        "./support": 30,
        "./utils": 32,
        "./zipEntry": 34,
      },
    ],
    34: [
      function (A, e, t) {
        "use strict";

        var n = A("./reader/readerFor");
        var i = A("./utils");
        var r = A("./compressedObject");
        var o = A("./crc32");
        var s = A("./utf8");
        var a = A("./compressions");
        var B = A("./support");
        function c(A, e) {
          this.options = A;
          this.loadOptions = e;
        }
        c.prototype = {
          isEncrypted: function () {
            return (this.bitFlag & 1) == 1;
          },
          useUTF8: function () {
            return (this.bitFlag & 2048) == 2048;
          },
          readLocalPart: function (A) {
            var e;
            var t;
            A.skip(22);
            this.fileNameLength = A.readInt(2);
            t = A.readInt(2);
            this.fileName = A.readData(this.fileNameLength);
            A.skip(t);
            if (this.compressedSize === -1 || this.uncompressedSize === -1) {
              throw new Error(
                "Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)",
              );
            }
            if (
              (e = (function (A) {
                for (var e in a) {
                  if (
                    Object.prototype.hasOwnProperty.call(a, e) &&
                    a[e].magic === A
                  ) {
                    return a[e];
                  }
                }
                return null;
              })(this.compressionMethod)) === null
            ) {
              throw new Error(
                "Corrupted zip : compression " +
                  i.pretty(this.compressionMethod) +
                  " unknown (inner file : " +
                  i.transformTo("string", this.fileName) +
                  ")",
              );
            }
            this.decompressed = new r(
              this.compressedSize,
              this.uncompressedSize,
              this.crc32,
              e,
              A.readData(this.compressedSize),
            );
          },
          readCentralPart: function (A) {
            this.versionMadeBy = A.readInt(2);
            A.skip(2);
            this.bitFlag = A.readInt(2);
            this.compressionMethod = A.readString(2);
            this.date = A.readDate();
            this.crc32 = A.readInt(4);
            this.compressedSize = A.readInt(4);
            this.uncompressedSize = A.readInt(4);
            var e = A.readInt(2);
            this.extraFieldsLength = A.readInt(2);
            this.fileCommentLength = A.readInt(2);
            this.diskNumberStart = A.readInt(2);
            this.internalFileAttributes = A.readInt(2);
            this.externalFileAttributes = A.readInt(4);
            this.localHeaderOffset = A.readInt(4);
            if (this.isEncrypted()) {
              throw new Error("Encrypted zip are not supported");
            }
            A.skip(e);
            this.readExtraFields(A);
            this.parseZIP64ExtraField(A);
            this.fileComment = A.readData(this.fileCommentLength);
          },
          processAttributes: function () {
            this.unixPermissions = null;
            this.dosPermissions = null;
            var A = this.versionMadeBy >> 8;
            this.dir = !!(this.externalFileAttributes & 16);
            if (A == 0) {
              this.dosPermissions = this.externalFileAttributes & 63;
            }
            if (A == 3) {
              this.unixPermissions =
                (this.externalFileAttributes >> 16) & 65535;
            }
            if (!this.dir && this.fileNameStr.slice(-1) === "/") {
              this.dir = true;
            }
          },
          parseZIP64ExtraField: function () {
            if (this.extraFields[1]) {
              var A = n(this.extraFields[1].value);
              if (this.uncompressedSize === i.MAX_VALUE_32BITS) {
                this.uncompressedSize = A.readInt(8);
              }
              if (this.compressedSize === i.MAX_VALUE_32BITS) {
                this.compressedSize = A.readInt(8);
              }
              if (this.localHeaderOffset === i.MAX_VALUE_32BITS) {
                this.localHeaderOffset = A.readInt(8);
              }
              if (this.diskNumberStart === i.MAX_VALUE_32BITS) {
                this.diskNumberStart = A.readInt(4);
              }
            }
          },
          readExtraFields: function (A) {
            var e;
            var t;
            var n;
            var i = A.index + this.extraFieldsLength;
            for (this.extraFields ||= {}; A.index + 4 < i;) {
              e = A.readInt(2);
              t = A.readInt(2);
              n = A.readData(t);
              this.extraFields[e] = {
                id: e,
                length: t,
                value: n,
              };
            }
            A.setIndex(i);
          },
          handleUTF8: function () {
            var A = B.uint8array ? "uint8array" : "array";
            if (this.useUTF8()) {
              this.fileNameStr = s.utf8decode(this.fileName);
              this.fileCommentStr = s.utf8decode(this.fileComment);
            } else {
              var e = this.findExtraFieldUnicodePath();
              if (e !== null) {
                this.fileNameStr = e;
              } else {
                var t = i.transformTo(A, this.fileName);
                this.fileNameStr = this.loadOptions.decodeFileName(t);
              }
              var n = this.findExtraFieldUnicodeComment();
              if (n !== null) {
                this.fileCommentStr = n;
              } else {
                var r = i.transformTo(A, this.fileComment);
                this.fileCommentStr = this.loadOptions.decodeFileName(r);
              }
            }
          },
          findExtraFieldUnicodePath: function () {
            var A = this.extraFields[28789];
            if (A) {
              var e = n(A.value);
              if (e.readInt(1) !== 1 || o(this.fileName) !== e.readInt(4)) {
                return null;
              } else {
                return s.utf8decode(e.readData(A.length - 5));
              }
            }
            return null;
          },
          findExtraFieldUnicodeComment: function () {
            var A = this.extraFields[25461];
            if (A) {
              var e = n(A.value);
              if (e.readInt(1) !== 1 || o(this.fileComment) !== e.readInt(4)) {
                return null;
              } else {
                return s.utf8decode(e.readData(A.length - 5));
              }
            }
            return null;
          },
        };
        e.exports = c;
      },
      {
        "./compressedObject": 2,
        "./compressions": 3,
        "./crc32": 4,
        "./reader/readerFor": 22,
        "./support": 30,
        "./utf8": 31,
        "./utils": 32,
      },
    ],
    35: [
      function (A, e, t) {
        "use strict";

        function n(A, e, t) {
          this.name = A;
          this.dir = t.dir;
          this.date = t.date;
          this.comment = t.comment;
          this.unixPermissions = t.unixPermissions;
          this.dosPermissions = t.dosPermissions;
          this._data = e;
          this._dataBinary = t.binary;
          this.options = {
            compression: t.compression,
            compressionOptions: t.compressionOptions,
          };
        }
        var i = A("./stream/StreamHelper");
        var r = A("./stream/DataWorker");
        var o = A("./utf8");
        var s = A("./compressedObject");
        var a = A("./stream/GenericWorker");
        n.prototype = {
          internalStream: function (A) {
            var e = null;
            var t = "string";
            try {
              if (!A) {
                throw new Error("No output type specified.");
              }
              var n = (t = A.toLowerCase()) === "string" || t === "text";
              if (t === "binarystring" || t === "text") {
                t = "string";
              }
              e = this._decompressWorker();
              var r = !this._dataBinary;
              if (r && !n) {
                e = e.pipe(new o.Utf8EncodeWorker());
              }
              if (!r && n) {
                e = e.pipe(new o.Utf8DecodeWorker());
              }
            } catch (A) {
              (e = new a("error")).error(A);
            }
            return new i(e, t, "");
          },
          async: function (A, e) {
            return this.internalStream(A).accumulate(e);
          },
          nodeStream: function (A, e) {
            return this.internalStream(A || "nodebuffer").toNodejsStream(e);
          },
          _compressWorker: function (A, e) {
            if (
              this._data instanceof s &&
              this._data.compression.magic === A.magic
            ) {
              return this._data.getCompressedWorker();
            }
            var t = this._decompressWorker();
            if (!this._dataBinary) {
              t = t.pipe(new o.Utf8EncodeWorker());
            }
            return s.createWorkerFrom(t, A, e);
          },
          _decompressWorker: function () {
            if (this._data instanceof s) {
              return this._data.getContentWorker();
            } else if (this._data instanceof a) {
              return this._data;
            } else {
              return new r(this._data);
            }
          },
        };
        for (
          var B = [
              "asText",
              "asBinary",
              "asNodeBuffer",
              "asUint8Array",
              "asArrayBuffer",
            ],
            c = function () {
              throw new Error(
                "This method has been removed in JSZip 3.0, please check the upgrade guide.",
              );
            },
            g = 0;
          g < B.length;
          g++
        ) {
          n.prototype[B[g]] = c;
        }
        e.exports = n;
      },
      {
        "./compressedObject": 2,
        "./stream/DataWorker": 27,
        "./stream/GenericWorker": 28,
        "./stream/StreamHelper": 29,
        "./utf8": 31,
      },
    ],
    36: [
      function (A, e, t) {
        (function (A) {
          "use strict";

          var t;
          var n;
          var i = A.MutationObserver || A.WebKitMutationObserver;
          if (i) {
            var r = 0;
            var o = new i(c);
            var s = A.document.createTextNode("");
            o.observe(s, {
              characterData: true,
            });
            t = function () {
              s.data = r = ++r % 2;
            };
          } else if (A.setImmediate || A.MessageChannel === undefined) {
            t =
              "document" in A &&
              "onreadystatechange" in A.document.createElement("script")
                ? function () {
                    var e = A.document.createElement("script");
                    e.onreadystatechange = function () {
                      c();
                      e.onreadystatechange = null;
                      e.parentNode.removeChild(e);
                      e = null;
                    };
                    A.document.documentElement.appendChild(e);
                  }
                : function () {
                    setTimeout(c, 0);
                  };
          } else {
            var a = new A.MessageChannel();
            a.port1.onmessage = c;
            t = function () {
              a.port2.postMessage(0);
            };
          }
          var B = [];
          function c() {
            var A;
            var e;
            n = true;
            for (var t = B.length; t;) {
              e = B;
              B = [];
              A = -1;
              while (++A < t) {
                e[A]();
              }
              t = B.length;
            }
            n = false;
          }
          e.exports = function (A) {
            if (B.push(A) === 1 && !n) {
              t();
            }
          };
        }).call(
          this,
          n !== undefined
            ? n
            : typeof self != "undefined"
              ? self
              : typeof window != "undefined"
                ? window
                : {},
        );
      },
      {},
    ],
    37: [
      function (A, e, t) {
        "use strict";

        var n = A("immediate");
        function i() {}
        var r = {};
        var o = ["REJECTED"];
        var s = ["FULFILLED"];
        var a = ["PENDING"];
        function B(A) {
          if (typeof A != "function") {
            throw new TypeError("resolver must be a function");
          }
          this.state = a;
          this.queue = [];
          this.outcome = undefined;
          if (A !== i) {
            Q(this, A);
          }
        }
        function c(A, e, t) {
          this.promise = A;
          if (typeof e == "function") {
            this.onFulfilled = e;
            this.callFulfilled = this.otherCallFulfilled;
          }
          if (typeof t == "function") {
            this.onRejected = t;
            this.callRejected = this.otherCallRejected;
          }
        }
        function g(A, e, t) {
          n(function () {
            var n;
            try {
              n = e(t);
            } catch (n) {
              return r.reject(A, n);
            }
            if (n === A) {
              r.reject(A, new TypeError("Cannot resolve promise with itself"));
            } else {
              r.resolve(A, n);
            }
          });
        }
        function E(A) {
          var e = A && A.then;
          if (
            A &&
            (typeof A == "object" || typeof A == "function") &&
            typeof e == "function"
          ) {
            return function () {
              e.apply(A, arguments);
            };
          }
        }
        function Q(A, e) {
          var t = false;
          function n(e) {
            if (!t) {
              t = true;
              r.reject(A, e);
            }
          }
          function i(e) {
            if (!t) {
              t = true;
              r.resolve(A, e);
            }
          }
          var o = u(function () {
            e(i, n);
          });
          if (o.status === "error") {
            n(o.value);
          }
        }
        function u(A, e) {
          var t = {};
          try {
            t.value = A(e);
            t.status = "success";
          } catch (A) {
            t.status = "error";
            t.value = A;
          }
          return t;
        }
        (e.exports = B).prototype.finally = function (A) {
          if (typeof A != "function") {
            return this;
          }
          var e = this.constructor;
          return this.then(
            function (t) {
              return e.resolve(A()).then(function () {
                return t;
              });
            },
            function (t) {
              return e.resolve(A()).then(function () {
                throw t;
              });
            },
          );
        };
        B.prototype.catch = function (A) {
          return this.then(null, A);
        };
        B.prototype.then = function (A, e) {
          if (
            (typeof A != "function" && this.state === s) ||
            (typeof e != "function" && this.state === o)
          ) {
            return this;
          }
          var t = new this.constructor(i);
          if (this.state !== a) {
            g(t, this.state === s ? A : e, this.outcome);
          } else {
            this.queue.push(new c(t, A, e));
          }
          return t;
        };
        c.prototype.callFulfilled = function (A) {
          r.resolve(this.promise, A);
        };
        c.prototype.otherCallFulfilled = function (A) {
          g(this.promise, this.onFulfilled, A);
        };
        c.prototype.callRejected = function (A) {
          r.reject(this.promise, A);
        };
        c.prototype.otherCallRejected = function (A) {
          g(this.promise, this.onRejected, A);
        };
        r.resolve = function (A, e) {
          var t = u(E, e);
          if (t.status === "error") {
            return r.reject(A, t.value);
          }
          var n = t.value;
          if (n) {
            Q(A, n);
          } else {
            A.state = s;
            A.outcome = e;
            for (var i = -1, o = A.queue.length; ++i < o;) {
              A.queue[i].callFulfilled(e);
            }
          }
          return A;
        };
        r.reject = function (A, e) {
          A.state = o;
          A.outcome = e;
          for (var t = -1, n = A.queue.length; ++t < n;) {
            A.queue[t].callRejected(e);
          }
          return A;
        };
        B.resolve = function (A) {
          if (A instanceof this) {
            return A;
          } else {
            return r.resolve(new this(i), A);
          }
        };
        B.reject = function (A) {
          var e = new this(i);
          return r.reject(e, A);
        };
        B.all = function (A) {
          var e = this;
          if (Object.prototype.toString.call(A) !== "[object Array]") {
            return this.reject(new TypeError("must be an array"));
          }
          var t = A.length;
          var n = false;
          if (!t) {
            return this.resolve([]);
          }
          var o = new Array(t);
          var s = 0;
          for (var a = -1, B = new this(i); ++a < t;) {
            c(A[a], a);
          }
          return B;
          function c(A, i) {
            e.resolve(A).then(
              function (A) {
                o[i] = A;
                if (++s === t && !n) {
                  n = true;
                  r.resolve(B, o);
                }
              },
              function (A) {
                if (!n) {
                  n = true;
                  r.reject(B, A);
                }
              },
            );
          }
        };
        B.race = function (A) {
          if (Object.prototype.toString.call(A) !== "[object Array]") {
            return this.reject(new TypeError("must be an array"));
          }
          var e = A.length;
          var t = false;
          if (!e) {
            return this.resolve([]);
          }
          var n;
          for (var o = -1, s = new this(i); ++o < e;) {
            n = A[o];
            this.resolve(n).then(
              function (A) {
                if (!t) {
                  t = true;
                  r.resolve(s, A);
                }
              },
              function (A) {
                if (!t) {
                  t = true;
                  r.reject(s, A);
                }
              },
            );
          }
          return s;
        };
      },
      {
        immediate: 36,
      },
    ],
    38: [
      function (A, e, t) {
        "use strict";

        var n = {};
        (0, A("./lib/utils/common").assign)(
          n,
          A("./lib/deflate"),
          A("./lib/inflate"),
          A("./lib/zlib/constants"),
        );
        e.exports = n;
      },
      {
        "./lib/deflate": 39,
        "./lib/inflate": 40,
        "./lib/utils/common": 41,
        "./lib/zlib/constants": 44,
      },
    ],
    39: [
      function (A, e, t) {
        "use strict";

        var n = A("./zlib/deflate");
        var i = A("./utils/common");
        var r = A("./utils/strings");
        var o = A("./zlib/messages");
        var s = A("./zlib/zstream");
        var a = Object.prototype.toString;
        function B(A) {
          if (!(this instanceof B)) {
            return new B(A);
          }
          this.options = i.assign(
            {
              level: -1,
              method: 8,
              chunkSize: 16384,
              windowBits: 15,
              memLevel: 8,
              strategy: 0,
              to: "",
            },
            A || {},
          );
          var e = this.options;
          if (e.raw && e.windowBits > 0) {
            e.windowBits = -e.windowBits;
          } else if (e.gzip && e.windowBits > 0 && e.windowBits < 16) {
            e.windowBits += 16;
          }
          this.err = 0;
          this.msg = "";
          this.ended = false;
          this.chunks = [];
          this.strm = new s();
          this.strm.avail_out = 0;
          var t = n.deflateInit2(
            this.strm,
            e.level,
            e.method,
            e.windowBits,
            e.memLevel,
            e.strategy,
          );
          if (t !== 0) {
            throw new Error(o[t]);
          }
          if (e.header) {
            n.deflateSetHeader(this.strm, e.header);
          }
          if (e.dictionary) {
            var c;
            c =
              typeof e.dictionary == "string"
                ? r.string2buf(e.dictionary)
                : a.call(e.dictionary) === "[object ArrayBuffer]"
                  ? new Uint8Array(e.dictionary)
                  : e.dictionary;
            if ((t = n.deflateSetDictionary(this.strm, c)) !== 0) {
              throw new Error(o[t]);
            }
            this._dict_set = true;
          }
        }
        function c(A, e) {
          var t = new B(e);
          t.push(A, true);
          if (t.err) {
            throw t.msg || o[t.err];
          }
          return t.result;
        }
        B.prototype.push = function (A, e) {
          var t;
          var o;
          var s = this.strm;
          var B = this.options.chunkSize;
          if (this.ended) {
            return false;
          }
          o = e === ~~e ? e : e === true ? 4 : 0;
          if (typeof A == "string") {
            s.input = r.string2buf(A);
          } else if (a.call(A) === "[object ArrayBuffer]") {
            s.input = new Uint8Array(A);
          } else {
            s.input = A;
          }
          s.next_in = 0;
          s.avail_in = s.input.length;
          do {
            if (s.avail_out === 0) {
              s.output = new i.Buf8(B);
              s.next_out = 0;
              s.avail_out = B;
            }
            if ((t = n.deflate(s, o)) !== 1 && t !== 0) {
              this.onEnd(t);
              return !(this.ended = true);
            }
            if (
              s.avail_out === 0 ||
              (s.avail_in === 0 && (o === 4 || o === 2))
            ) {
              if (this.options.to === "string") {
                this.onData(r.buf2binstring(i.shrinkBuf(s.output, s.next_out)));
              } else {
                this.onData(i.shrinkBuf(s.output, s.next_out));
              }
            }
          } while ((s.avail_in > 0 || s.avail_out === 0) && t !== 1);
          if (o === 4) {
            t = n.deflateEnd(this.strm);
            this.onEnd(t);
            this.ended = true;
            return t === 0;
          } else {
            return o !== 2 || (this.onEnd(0), !(s.avail_out = 0));
          }
        };
        B.prototype.onData = function (A) {
          this.chunks.push(A);
        };
        B.prototype.onEnd = function (A) {
          if (A === 0) {
            if (this.options.to === "string") {
              this.result = this.chunks.join("");
            } else {
              this.result = i.flattenChunks(this.chunks);
            }
          }
          this.chunks = [];
          this.err = A;
          this.msg = this.strm.msg;
        };
        t.Deflate = B;
        t.deflate = c;
        t.deflateRaw = function (A, e) {
          (e = e || {}).raw = true;
          return c(A, e);
        };
        t.gzip = function (A, e) {
          (e = e || {}).gzip = true;
          return c(A, e);
        };
      },
      {
        "./utils/common": 41,
        "./utils/strings": 42,
        "./zlib/deflate": 46,
        "./zlib/messages": 51,
        "./zlib/zstream": 53,
      },
    ],
    40: [
      function (A, e, t) {
        "use strict";

        var n = A("./zlib/inflate");
        var i = A("./utils/common");
        var r = A("./utils/strings");
        var o = A("./zlib/constants");
        var s = A("./zlib/messages");
        var a = A("./zlib/zstream");
        var B = A("./zlib/gzheader");
        var c = Object.prototype.toString;
        function g(A) {
          if (!(this instanceof g)) {
            return new g(A);
          }
          this.options = i.assign(
            {
              chunkSize: 16384,
              windowBits: 0,
              to: "",
            },
            A || {},
          );
          var e = this.options;
          if (e.raw && e.windowBits >= 0 && e.windowBits < 16) {
            e.windowBits = -e.windowBits;
            if (e.windowBits === 0) {
              e.windowBits = -15;
            }
          }
          if (
            !!(e.windowBits >= 0) &&
            !!(e.windowBits < 16) &&
            (!A || !A.windowBits)
          ) {
            e.windowBits += 32;
          }
          if (
            e.windowBits > 15 &&
            e.windowBits < 48 &&
            (e.windowBits & 15) == 0
          ) {
            e.windowBits |= 15;
          }
          this.err = 0;
          this.msg = "";
          this.ended = false;
          this.chunks = [];
          this.strm = new a();
          this.strm.avail_out = 0;
          var t = n.inflateInit2(this.strm, e.windowBits);
          if (t !== o.Z_OK) {
            throw new Error(s[t]);
          }
          this.header = new B();
          n.inflateGetHeader(this.strm, this.header);
        }
        function E(A, e) {
          var t = new g(e);
          t.push(A, true);
          if (t.err) {
            throw t.msg || s[t.err];
          }
          return t.result;
        }
        g.prototype.push = function (A, e) {
          var t;
          var s;
          var a;
          var B;
          var g;
          var E;
          var Q = this.strm;
          var u = this.options.chunkSize;
          var l = this.options.dictionary;
          var h = false;
          if (this.ended) {
            return false;
          }
          s = e === ~~e ? e : e === true ? o.Z_FINISH : o.Z_NO_FLUSH;
          if (typeof A == "string") {
            Q.input = r.binstring2buf(A);
          } else if (c.call(A) === "[object ArrayBuffer]") {
            Q.input = new Uint8Array(A);
          } else {
            Q.input = A;
          }
          Q.next_in = 0;
          Q.avail_in = Q.input.length;
          do {
            if (Q.avail_out === 0) {
              Q.output = new i.Buf8(u);
              Q.next_out = 0;
              Q.avail_out = u;
            }
            if ((t = n.inflate(Q, o.Z_NO_FLUSH)) === o.Z_NEED_DICT && l) {
              E =
                typeof l == "string"
                  ? r.string2buf(l)
                  : c.call(l) === "[object ArrayBuffer]"
                    ? new Uint8Array(l)
                    : l;
              t = n.inflateSetDictionary(this.strm, E);
            }
            if (t === o.Z_BUF_ERROR && h === true) {
              t = o.Z_OK;
              h = false;
            }
            if (t !== o.Z_STREAM_END && t !== o.Z_OK) {
              this.onEnd(t);
              return !(this.ended = true);
            }
            if (Q.next_out) {
              if (
                Q.avail_out === 0 ||
                t === o.Z_STREAM_END ||
                (Q.avail_in === 0 && (s === o.Z_FINISH || s === o.Z_SYNC_FLUSH))
              ) {
                if (this.options.to === "string") {
                  a = r.utf8border(Q.output, Q.next_out);
                  B = Q.next_out - a;
                  g = r.buf2string(Q.output, a);
                  Q.next_out = B;
                  Q.avail_out = u - B;
                  if (B) {
                    i.arraySet(Q.output, Q.output, a, B, 0);
                  }
                  this.onData(g);
                } else {
                  this.onData(i.shrinkBuf(Q.output, Q.next_out));
                }
              }
            }
            if (Q.avail_in === 0 && Q.avail_out === 0) {
              h = true;
            }
          } while (
            (Q.avail_in > 0 || Q.avail_out === 0) &&
            t !== o.Z_STREAM_END
          );
          if (t === o.Z_STREAM_END) {
            s = o.Z_FINISH;
          }
          if (s === o.Z_FINISH) {
            t = n.inflateEnd(this.strm);
            this.onEnd(t);
            this.ended = true;
            return t === o.Z_OK;
          } else {
            return (
              s !== o.Z_SYNC_FLUSH || (this.onEnd(o.Z_OK), !(Q.avail_out = 0))
            );
          }
        };
        g.prototype.onData = function (A) {
          this.chunks.push(A);
        };
        g.prototype.onEnd = function (A) {
          if (A === o.Z_OK) {
            if (this.options.to === "string") {
              this.result = this.chunks.join("");
            } else {
              this.result = i.flattenChunks(this.chunks);
            }
          }
          this.chunks = [];
          this.err = A;
          this.msg = this.strm.msg;
        };
        t.Inflate = g;
        t.inflate = E;
        t.inflateRaw = function (A, e) {
          (e = e || {}).raw = true;
          return E(A, e);
        };
        t.ungzip = E;
      },
      {
        "./utils/common": 41,
        "./utils/strings": 42,
        "./zlib/constants": 44,
        "./zlib/gzheader": 47,
        "./zlib/inflate": 49,
        "./zlib/messages": 51,
        "./zlib/zstream": 53,
      },
    ],
    41: [
      function (A, e, t) {
        "use strict";

        var n =
          typeof Uint8Array != "undefined" &&
          typeof Uint16Array != "undefined" &&
          typeof Int32Array != "undefined";
        t.assign = function (A) {
          for (var e = Array.prototype.slice.call(arguments, 1); e.length;) {
            var t = e.shift();
            if (t) {
              if (typeof t != "object") {
                throw new TypeError(t + "must be non-object");
              }
              for (var n in t) {
                if (t.hasOwnProperty(n)) {
                  A[n] = t[n];
                }
              }
            }
          }
          return A;
        };
        t.shrinkBuf = function (A, e) {
          if (A.length === e) {
            return A;
          } else if (A.subarray) {
            return A.subarray(0, e);
          } else {
            A.length = e;
            return A;
          }
        };
        var i = {
          arraySet: function (A, e, t, n, i) {
            if (e.subarray && A.subarray) {
              A.set(e.subarray(t, t + n), i);
            } else {
              for (var r = 0; r < n; r++) {
                A[i + r] = e[t + r];
              }
            }
          },
          flattenChunks: function (A) {
            var e;
            var t;
            var n;
            var i;
            var r;
            var o;
            e = n = 0;
            t = A.length;
            for (; e < t; e++) {
              n += A[e].length;
            }
            o = new Uint8Array(n);
            e = i = 0;
            t = A.length;
            for (; e < t; e++) {
              r = A[e];
              o.set(r, i);
              i += r.length;
            }
            return o;
          },
        };
        var r = {
          arraySet: function (A, e, t, n, i) {
            for (var r = 0; r < n; r++) {
              A[i + r] = e[t + r];
            }
          },
          flattenChunks: function (A) {
            return [].concat.apply([], A);
          },
        };
        t.setTyped = function (A) {
          if (A) {
            t.Buf8 = Uint8Array;
            t.Buf16 = Uint16Array;
            t.Buf32 = Int32Array;
            t.assign(t, i);
          } else {
            t.Buf8 = Array;
            t.Buf16 = Array;
            t.Buf32 = Array;
            t.assign(t, r);
          }
        };
        t.setTyped(n);
      },
      {},
    ],
    42: [
      function (A, e, t) {
        "use strict";

        var n = A("./common");
        var i = true;
        var r = true;
        try {
          String.fromCharCode.apply(null, [0]);
        } catch (A) {
          i = false;
        }
        try {
          String.fromCharCode.apply(null, new Uint8Array(1));
        } catch (A) {
          r = false;
        }
        var o = new n.Buf8(256);
        for (var s = 0; s < 256; s++) {
          o[s] =
            s >= 252
              ? 6
              : s >= 248
                ? 5
                : s >= 240
                  ? 4
                  : s >= 224
                    ? 3
                    : s >= 192
                      ? 2
                      : 1;
        }
        function a(A, e) {
          if (e < 65537 && ((A.subarray && r) || (!A.subarray && i))) {
            return String.fromCharCode.apply(null, n.shrinkBuf(A, e));
          }
          var t = "";
          for (var o = 0; o < e; o++) {
            t += String.fromCharCode(A[o]);
          }
          return t;
        }
        o[254] = o[254] = 1;
        t.string2buf = function (A) {
          var e;
          var t;
          var i;
          var r;
          var o;
          var s = A.length;
          var a = 0;
          for (r = 0; r < s; r++) {
            if (
              ((t = A.charCodeAt(r)) & 64512) == 55296 &&
              r + 1 < s &&
              ((i = A.charCodeAt(r + 1)) & 64512) == 56320
            ) {
              t = 65536 + ((t - 55296) << 10) + (i - 56320);
              r++;
            }
            a += t < 128 ? 1 : t < 2048 ? 2 : t < 65536 ? 3 : 4;
          }
          e = new n.Buf8(a);
          r = o = 0;
          for (; o < a; r++) {
            if (
              ((t = A.charCodeAt(r)) & 64512) == 55296 &&
              r + 1 < s &&
              ((i = A.charCodeAt(r + 1)) & 64512) == 56320
            ) {
              t = 65536 + ((t - 55296) << 10) + (i - 56320);
              r++;
            }
            if (t < 128) {
              e[o++] = t;
            } else {
              if (t < 2048) {
                e[o++] = (t >>> 6) | 192;
              } else {
                if (t < 65536) {
                  e[o++] = (t >>> 12) | 224;
                } else {
                  e[o++] = (t >>> 18) | 240;
                  e[o++] = ((t >>> 12) & 63) | 128;
                }
                e[o++] = ((t >>> 6) & 63) | 128;
              }
              e[o++] = (t & 63) | 128;
            }
          }
          return e;
        };
        t.buf2binstring = function (A) {
          return a(A, A.length);
        };
        t.binstring2buf = function (A) {
          var e = new n.Buf8(A.length);
          for (var t = 0, i = e.length; t < i; t++) {
            e[t] = A.charCodeAt(t);
          }
          return e;
        };
        t.buf2string = function (A, e) {
          var t;
          var n;
          var i;
          var r;
          var s = e || A.length;
          var B = new Array(s * 2);
          for (t = n = 0; t < s;) {
            if ((i = A[t++]) < 128) {
              B[n++] = i;
            } else if ((r = o[i]) > 4) {
              B[n++] = 65533;
              t += r - 1;
            } else {
              for (i &= r === 2 ? 31 : r === 3 ? 15 : 7; r > 1 && t < s;) {
                i = (i << 6) | (A[t++] & 63);
                r--;
              }
              if (r > 1) {
                B[n++] = 65533;
              } else if (i < 65536) {
                B[n++] = i;
              } else {
                i -= 65536;
                B[n++] = ((i >> 10) & 1023) | 55296;
                B[n++] = (i & 1023) | 56320;
              }
            }
          }
          return a(B, n);
        };
        t.utf8border = function (A, e) {
          var t;
          if ((e = e || A.length) > A.length) {
            e = A.length;
          }
          t = e - 1;
          while (t >= 0 && (A[t] & 192) == 128) {
            t--;
          }
          if (t < 0 || t === 0) {
            return e;
          } else if (t + o[A[t]] > e) {
            return t;
          } else {
            return e;
          }
        };
      },
      {
        "./common": 41,
      },
    ],
    43: [
      function (A, e, t) {
        "use strict";

        e.exports = function (A, e, t, n) {
          var i = (A & 65535) | 0;
          var r = ((A >>> 16) & 65535) | 0;
          var o = 0;
          while (t !== 0) {
            for (
              t -= o = t > 2000 ? 2000 : t;
              (r = (r + (i = (i + e[n++]) | 0)) | 0), --o;
            );
            i %= 65521;
            r %= 65521;
          }
          return i | (r << 16) | 0;
        };
      },
      {},
    ],
    44: [
      function (A, e, t) {
        "use strict";

        e.exports = {
          Z_NO_FLUSH: 0,
          Z_PARTIAL_FLUSH: 1,
          Z_SYNC_FLUSH: 2,
          Z_FULL_FLUSH: 3,
          Z_FINISH: 4,
          Z_BLOCK: 5,
          Z_TREES: 6,
          Z_OK: 0,
          Z_STREAM_END: 1,
          Z_NEED_DICT: 2,
          Z_ERRNO: -1,
          Z_STREAM_ERROR: -2,
          Z_DATA_ERROR: -3,
          Z_BUF_ERROR: -5,
          Z_NO_COMPRESSION: 0,
          Z_BEST_SPEED: 1,
          Z_BEST_COMPRESSION: 9,
          Z_DEFAULT_COMPRESSION: -1,
          Z_FILTERED: 1,
          Z_HUFFMAN_ONLY: 2,
          Z_RLE: 3,
          Z_FIXED: 4,
          Z_DEFAULT_STRATEGY: 0,
          Z_BINARY: 0,
          Z_TEXT: 1,
          Z_UNKNOWN: 2,
          Z_DEFLATED: 8,
        };
      },
      {},
    ],
    45: [
      function (A, e, t) {
        "use strict";

        var n = (function () {
          var A;
          var e = [];
          for (var t = 0; t < 256; t++) {
            A = t;
            for (var n = 0; n < 8; n++) {
              A = A & 1 ? (A >>> 1) ^ 3988292384 : A >>> 1;
            }
            e[t] = A;
          }
          return e;
        })();
        e.exports = function (A, e, t, i) {
          var r = n;
          var o = i + t;
          A ^= -1;
          for (var s = i; s < o; s++) {
            A = (A >>> 8) ^ r[(A ^ e[s]) & 255];
          }
          return A ^ -1;
        };
      },
      {},
    ],
    46: [
      function (A, e, t) {
        "use strict";

        var n;
        var i = A("../utils/common");
        var r = A("./trees");
        var o = A("./adler32");
        var s = A("./crc32");
        var a = A("./messages");
        var B = -2;
        var c = 258;
        var g = 262;
        var E = 113;
        function Q(A, e) {
          A.msg = a[e];
          return e;
        }
        function u(A) {
          return (A << 1) - (A > 4 ? 9 : 0);
        }
        function l(A) {
          for (var e = A.length; --e >= 0;) {
            A[e] = 0;
          }
        }
        function h(A) {
          var e = A.state;
          var t = e.pending;
          if (t > A.avail_out) {
            t = A.avail_out;
          }
          if (t !== 0) {
            i.arraySet(A.output, e.pending_buf, e.pending_out, t, A.next_out);
            A.next_out += t;
            e.pending_out += t;
            A.total_out += t;
            A.avail_out -= t;
            e.pending -= t;
            if (e.pending === 0) {
              e.pending_out = 0;
            }
          }
        }
        function w(A, e) {
          r._tr_flush_block(
            A,
            A.block_start >= 0 ? A.block_start : -1,
            A.strstart - A.block_start,
            e,
          );
          A.block_start = A.strstart;
          h(A.strm);
        }
        function C(A, e) {
          A.pending_buf[A.pending++] = e;
        }
        function I(A, e) {
          A.pending_buf[A.pending++] = (e >>> 8) & 255;
          A.pending_buf[A.pending++] = e & 255;
        }
        function M(A, e) {
          var t;
          var n;
          var i = A.max_chain_length;
          var r = A.strstart;
          var o = A.prev_length;
          var s = A.nice_match;
          var a = A.strstart > A.w_size - g ? A.strstart - (A.w_size - g) : 0;
          var B = A.window;
          var E = A.w_mask;
          var Q = A.prev;
          var u = A.strstart + c;
          var l = B[r + o - 1];
          var h = B[r + o];
          if (A.prev_length >= A.good_match) {
            i >>= 2;
          }
          if (s > A.lookahead) {
            s = A.lookahead;
          }
          do {
            if (
              B[(t = e) + o] === h &&
              B[t + o - 1] === l &&
              B[t] === B[r] &&
              B[++t] === B[r + 1]
            ) {
              r += 2;
              t++;
              do {} while (
                B[++r] === B[++t] &&
                B[++r] === B[++t] &&
                B[++r] === B[++t] &&
                B[++r] === B[++t] &&
                B[++r] === B[++t] &&
                B[++r] === B[++t] &&
                B[++r] === B[++t] &&
                B[++r] === B[++t] &&
                r < u
              );
              n = c - (u - r);
              r = u - c;
              if (o < n) {
                A.match_start = e;
                if (s <= (o = n)) {
                  break;
                }
                l = B[r + o - 1];
                h = B[r + o];
              }
            }
          } while ((e = Q[e & E]) > a && --i != 0);
          if (o <= A.lookahead) {
            return o;
          } else {
            return A.lookahead;
          }
        }
        function d(A) {
          var e;
          var t;
          var n;
          var r;
          var a;
          var B;
          var c;
          var E;
          var Q;
          var u;
          var l = A.w_size;
          do {
            r = A.window_size - A.lookahead - A.strstart;
            if (A.strstart >= l + (l - g)) {
              i.arraySet(A.window, A.window, l, l, 0);
              A.match_start -= l;
              A.strstart -= l;
              A.block_start -= l;
              e = t = A.hash_size;
              while (
                ((n = A.head[--e]), (A.head[e] = l <= n ? n - l : 0), --t)
              );
              for (
                e = t = l;
                (n = A.prev[--e]), (A.prev[e] = l <= n ? n - l : 0), --t;
              );
              r += l;
            }
            if (A.strm.avail_in === 0) {
              break;
            }
            B = A.strm;
            c = A.window;
            E = A.strstart + A.lookahead;
            u = undefined;
            if ((Q = r) < (u = B.avail_in)) {
              u = Q;
            }
            t =
              u === 0
                ? 0
                : ((B.avail_in -= u),
                  i.arraySet(c, B.input, B.next_in, u, E),
                  B.state.wrap === 1
                    ? (B.adler = o(B.adler, c, u, E))
                    : B.state.wrap === 2 && (B.adler = s(B.adler, c, u, E)),
                  (B.next_in += u),
                  (B.total_in += u),
                  u);
            A.lookahead += t;
            if (A.lookahead + A.insert >= 3) {
              a = A.strstart - A.insert;
              A.ins_h = A.window[a];
              A.ins_h =
                ((A.ins_h << A.hash_shift) ^ A.window[a + 1]) & A.hash_mask;
              while (
                A.insert &&
                ((A.ins_h =
                  ((A.ins_h << A.hash_shift) ^ A.window[a + 3 - 1]) &
                  A.hash_mask),
                (A.prev[a & A.w_mask] = A.head[A.ins_h]),
                (A.head[A.ins_h] = a),
                a++,
                A.insert--,
                !(A.lookahead + A.insert < 3))
              );
            }
          } while (A.lookahead < g && A.strm.avail_in !== 0);
        }
        function p(A, e) {
          var t;
          var n;
          while (true) {
            if (A.lookahead < g) {
              d(A);
              if (A.lookahead < g && e === 0) {
                return 1;
              }
              if (A.lookahead === 0) {
                break;
              }
            }
            t = 0;
            if (A.lookahead >= 3) {
              A.ins_h =
                ((A.ins_h << A.hash_shift) ^ A.window[A.strstart + 3 - 1]) &
                A.hash_mask;
              t = A.prev[A.strstart & A.w_mask] = A.head[A.ins_h];
              A.head[A.ins_h] = A.strstart;
            }
            if (t !== 0 && A.strstart - t <= A.w_size - g) {
              A.match_length = M(A, t);
            }
            if (A.match_length >= 3) {
              n = r._tr_tally(
                A,
                A.strstart - A.match_start,
                A.match_length - 3,
              );
              A.lookahead -= A.match_length;
              if (A.match_length <= A.max_lazy_match && A.lookahead >= 3) {
                for (
                  A.match_length--;
                  A.strstart++,
                    (A.ins_h =
                      ((A.ins_h << A.hash_shift) ^
                        A.window[A.strstart + 3 - 1]) &
                      A.hash_mask),
                    (t = A.prev[A.strstart & A.w_mask] = A.head[A.ins_h]),
                    (A.head[A.ins_h] = A.strstart),
                    --A.match_length != 0;
                );
                A.strstart++;
              } else {
                A.strstart += A.match_length;
                A.match_length = 0;
                A.ins_h = A.window[A.strstart];
                A.ins_h =
                  ((A.ins_h << A.hash_shift) ^ A.window[A.strstart + 1]) &
                  A.hash_mask;
              }
            } else {
              n = r._tr_tally(A, 0, A.window[A.strstart]);
              A.lookahead--;
              A.strstart++;
            }
            if (n && (w(A, false), A.strm.avail_out === 0)) {
              return 1;
            }
          }
          A.insert = A.strstart < 2 ? A.strstart : 2;
          if (e === 4) {
            w(A, true);
            if (A.strm.avail_out === 0) {
              return 3;
            } else {
              return 4;
            }
          } else if (A.last_lit && (w(A, false), A.strm.avail_out === 0)) {
            return 1;
          } else {
            return 2;
          }
        }
        function m(A, e) {
          var t;
          var n;
          var i;
          while (true) {
            if (A.lookahead < g) {
              d(A);
              if (A.lookahead < g && e === 0) {
                return 1;
              }
              if (A.lookahead === 0) {
                break;
              }
            }
            t = 0;
            if (A.lookahead >= 3) {
              A.ins_h =
                ((A.ins_h << A.hash_shift) ^ A.window[A.strstart + 3 - 1]) &
                A.hash_mask;
              t = A.prev[A.strstart & A.w_mask] = A.head[A.ins_h];
              A.head[A.ins_h] = A.strstart;
            }
            A.prev_length = A.match_length;
            A.prev_match = A.match_start;
            A.match_length = 2;
            if (
              t !== 0 &&
              A.prev_length < A.max_lazy_match &&
              A.strstart - t <= A.w_size - g
            ) {
              A.match_length = M(A, t);
              if (
                A.match_length <= 5 &&
                (A.strategy === 1 ||
                  (A.match_length === 3 && A.strstart - A.match_start > 4096))
              ) {
                A.match_length = 2;
              }
            }
            if (A.prev_length >= 3 && A.match_length <= A.prev_length) {
              i = A.strstart + A.lookahead - 3;
              n = r._tr_tally(
                A,
                A.strstart - 1 - A.prev_match,
                A.prev_length - 3,
              );
              A.lookahead -= A.prev_length - 1;
              A.prev_length -= 2;
              while (
                (++A.strstart <= i &&
                  ((A.ins_h =
                    ((A.ins_h << A.hash_shift) ^ A.window[A.strstart + 3 - 1]) &
                    A.hash_mask),
                  (t = A.prev[A.strstart & A.w_mask] = A.head[A.ins_h]),
                  (A.head[A.ins_h] = A.strstart)),
                --A.prev_length != 0)
              );
              A.match_available = 0;
              A.match_length = 2;
              A.strstart++;
              if (n && (w(A, false), A.strm.avail_out === 0)) {
                return 1;
              }
            } else if (A.match_available) {
              if ((n = r._tr_tally(A, 0, A.window[A.strstart - 1]))) {
                w(A, false);
              }
              A.strstart++;
              A.lookahead--;
              if (A.strm.avail_out === 0) {
                return 1;
              }
            } else {
              A.match_available = 1;
              A.strstart++;
              A.lookahead--;
            }
          }
          if (A.match_available) {
            n = r._tr_tally(A, 0, A.window[A.strstart - 1]);
            A.match_available = 0;
          }
          A.insert = A.strstart < 2 ? A.strstart : 2;
          if (e === 4) {
            w(A, true);
            if (A.strm.avail_out === 0) {
              return 3;
            } else {
              return 4;
            }
          } else if (A.last_lit && (w(A, false), A.strm.avail_out === 0)) {
            return 1;
          } else {
            return 2;
          }
        }
        function f(A, e, t, n, i) {
          this.good_length = A;
          this.max_lazy = e;
          this.nice_length = t;
          this.max_chain = n;
          this.func = i;
        }
        function F() {
          this.strm = null;
          this.status = 0;
          this.pending_buf = null;
          this.pending_buf_size = 0;
          this.pending_out = 0;
          this.pending = 0;
          this.wrap = 0;
          this.gzhead = null;
          this.gzindex = 0;
          this.method = 8;
          this.last_flush = -1;
          this.w_size = 0;
          this.w_bits = 0;
          this.w_mask = 0;
          this.window = null;
          this.window_size = 0;
          this.prev = null;
          this.head = null;
          this.ins_h = 0;
          this.hash_size = 0;
          this.hash_bits = 0;
          this.hash_mask = 0;
          this.hash_shift = 0;
          this.block_start = 0;
          this.match_length = 0;
          this.prev_match = 0;
          this.match_available = 0;
          this.strstart = 0;
          this.match_start = 0;
          this.lookahead = 0;
          this.prev_length = 0;
          this.max_chain_length = 0;
          this.max_lazy_match = 0;
          this.level = 0;
          this.strategy = 0;
          this.good_match = 0;
          this.nice_match = 0;
          this.dyn_ltree = new i.Buf16(1146);
          this.dyn_dtree = new i.Buf16(122);
          this.bl_tree = new i.Buf16(78);
          l(this.dyn_ltree);
          l(this.dyn_dtree);
          l(this.bl_tree);
          this.l_desc = null;
          this.d_desc = null;
          this.bl_desc = null;
          this.bl_count = new i.Buf16(16);
          this.heap = new i.Buf16(573);
          l(this.heap);
          this.heap_len = 0;
          this.heap_max = 0;
          this.depth = new i.Buf16(573);
          l(this.depth);
          this.l_buf = 0;
          this.lit_bufsize = 0;
          this.last_lit = 0;
          this.d_buf = 0;
          this.opt_len = 0;
          this.static_len = 0;
          this.matches = 0;
          this.insert = 0;
          this.bi_buf = 0;
          this.bi_valid = 0;
        }
        function D(A) {
          var e;
          if (A && A.state) {
            A.total_in = A.total_out = 0;
            A.data_type = 2;
            (e = A.state).pending = 0;
            e.pending_out = 0;
            if (e.wrap < 0) {
              e.wrap = -e.wrap;
            }
            e.status = e.wrap ? 42 : E;
            A.adler = e.wrap === 2 ? 0 : 1;
            e.last_flush = 0;
            r._tr_init(e);
            return 0;
          } else {
            return Q(A, B);
          }
        }
        function Y(A) {
          var e = D(A);
          if (e === 0) {
            (function (A) {
              A.window_size = A.w_size * 2;
              l(A.head);
              A.max_lazy_match = n[A.level].max_lazy;
              A.good_match = n[A.level].good_length;
              A.nice_match = n[A.level].nice_length;
              A.max_chain_length = n[A.level].max_chain;
              A.strstart = 0;
              A.block_start = 0;
              A.lookahead = 0;
              A.insert = 0;
              A.match_length = A.prev_length = 2;
              A.match_available = 0;
              A.ins_h = 0;
            })(A.state);
          }
          return e;
        }
        function N(A, e, t, n, r, o) {
          if (!A) {
            return B;
          }
          var s = 1;
          if (e === -1) {
            e = 6;
          }
          if (n < 0) {
            s = 0;
            n = -n;
          } else if (n > 15) {
            s = 2;
            n -= 16;
          }
          if (
            r < 1 ||
            r > 9 ||
            t !== 8 ||
            n < 8 ||
            n > 15 ||
            e < 0 ||
            e > 9 ||
            o < 0 ||
            o > 4
          ) {
            return Q(A, B);
          }
          if (n === 8) {
            n = 9;
          }
          var a = new F();
          (A.state = a).strm = A;
          a.wrap = s;
          a.gzhead = null;
          a.w_bits = n;
          a.w_size = 1 << a.w_bits;
          a.w_mask = a.w_size - 1;
          a.hash_bits = r + 7;
          a.hash_size = 1 << a.hash_bits;
          a.hash_mask = a.hash_size - 1;
          a.hash_shift = ~~((a.hash_bits + 3 - 1) / 3);
          a.window = new i.Buf8(a.w_size * 2);
          a.head = new i.Buf16(a.hash_size);
          a.prev = new i.Buf16(a.w_size);
          a.lit_bufsize = 1 << (r + 6);
          a.pending_buf_size = a.lit_bufsize * 4;
          a.pending_buf = new i.Buf8(a.pending_buf_size);
          a.d_buf = a.lit_bufsize * 1;
          a.l_buf = a.lit_bufsize * 3;
          a.level = e;
          a.strategy = o;
          a.method = t;
          return Y(A);
        }
        n = [
          new f(0, 0, 0, 0, function (A, e) {
            var t = 65535;
            for (
              t > A.pending_buf_size - 5 && (t = A.pending_buf_size - 5);
              ;
            ) {
              if (A.lookahead <= 1) {
                d(A);
                if (A.lookahead === 0 && e === 0) {
                  return 1;
                }
                if (A.lookahead === 0) {
                  break;
                }
              }
              A.strstart += A.lookahead;
              A.lookahead = 0;
              var n = A.block_start + t;
              if (
                (A.strstart === 0 || A.strstart >= n) &&
                ((A.lookahead = A.strstart - n),
                (A.strstart = n),
                w(A, false),
                A.strm.avail_out === 0)
              ) {
                return 1;
              }
              if (
                A.strstart - A.block_start >= A.w_size - g &&
                (w(A, false), A.strm.avail_out === 0)
              ) {
                return 1;
              }
            }
            A.insert = 0;
            if (e === 4) {
              w(A, true);
              if (A.strm.avail_out === 0) {
                return 3;
              } else {
                return 4;
              }
            } else {
              if (A.strstart > A.block_start) {
                w(A, false);
                A.strm.avail_out;
              }
              return 1;
            }
          }),
          new f(4, 4, 8, 4, p),
          new f(4, 5, 16, 8, p),
          new f(4, 6, 32, 32, p),
          new f(4, 4, 16, 16, m),
          new f(8, 16, 32, 32, m),
          new f(8, 16, 128, 128, m),
          new f(8, 32, 128, 256, m),
          new f(32, 128, 258, 1024, m),
          new f(32, 258, 258, 4096, m),
        ];
        t.deflateInit = function (A, e) {
          return N(A, e, 8, 15, 8, 0);
        };
        t.deflateInit2 = N;
        t.deflateReset = Y;
        t.deflateResetKeep = D;
        t.deflateSetHeader = function (A, e) {
          if (A && A.state) {
            if (A.state.wrap !== 2) {
              return B;
            } else {
              A.state.gzhead = e;
              return 0;
            }
          } else {
            return B;
          }
        };
        t.deflate = function (A, e) {
          var t;
          var i;
          var o;
          var a;
          if (!A || !A.state || e > 5 || e < 0) {
            if (A) {
              return Q(A, B);
            } else {
              return B;
            }
          }
          i = A.state;
          if (
            !A.output ||
            (!A.input && A.avail_in !== 0) ||
            (i.status === 666 && e !== 4)
          ) {
            return Q(A, A.avail_out === 0 ? -5 : B);
          }
          i.strm = A;
          t = i.last_flush;
          i.last_flush = e;
          if (i.status === 42) {
            if (i.wrap === 2) {
              A.adler = 0;
              C(i, 31);
              C(i, 139);
              C(i, 8);
              if (i.gzhead) {
                C(
                  i,
                  (i.gzhead.text ? 1 : 0) +
                    (i.gzhead.hcrc ? 2 : 0) +
                    (i.gzhead.extra ? 4 : 0) +
                    (i.gzhead.name ? 8 : 0) +
                    (i.gzhead.comment ? 16 : 0),
                );
                C(i, i.gzhead.time & 255);
                C(i, (i.gzhead.time >> 8) & 255);
                C(i, (i.gzhead.time >> 16) & 255);
                C(i, (i.gzhead.time >> 24) & 255);
                C(
                  i,
                  i.level === 9 ? 2 : i.strategy >= 2 || i.level < 2 ? 4 : 0,
                );
                C(i, i.gzhead.os & 255);
                if (i.gzhead.extra && i.gzhead.extra.length) {
                  C(i, i.gzhead.extra.length & 255);
                  C(i, (i.gzhead.extra.length >> 8) & 255);
                }
                if (i.gzhead.hcrc) {
                  A.adler = s(A.adler, i.pending_buf, i.pending, 0);
                }
                i.gzindex = 0;
                i.status = 69;
              } else {
                C(i, 0);
                C(i, 0);
                C(i, 0);
                C(i, 0);
                C(i, 0);
                C(
                  i,
                  i.level === 9 ? 2 : i.strategy >= 2 || i.level < 2 ? 4 : 0,
                );
                C(i, 3);
                i.status = E;
              }
            } else {
              var g = (8 + ((i.w_bits - 8) << 4)) << 8;
              g |=
                (i.strategy >= 2 || i.level < 2
                  ? 0
                  : i.level < 6
                    ? 1
                    : i.level === 6
                      ? 2
                      : 3) << 6;
              if (i.strstart !== 0) {
                g |= 32;
              }
              g += 31 - (g % 31);
              i.status = E;
              I(i, g);
              if (i.strstart !== 0) {
                I(i, A.adler >>> 16);
                I(i, A.adler & 65535);
              }
              A.adler = 1;
            }
          }
          if (i.status === 69) {
            if (i.gzhead.extra) {
              for (
                o = i.pending;
                i.gzindex < (i.gzhead.extra.length & 65535) &&
                (i.pending !== i.pending_buf_size ||
                  (i.gzhead.hcrc &&
                    i.pending > o &&
                    (A.adler = s(A.adler, i.pending_buf, i.pending - o, o)),
                  h(A),
                  (o = i.pending),
                  i.pending !== i.pending_buf_size));
              ) {
                C(i, i.gzhead.extra[i.gzindex] & 255);
                i.gzindex++;
              }
              if (i.gzhead.hcrc && i.pending > o) {
                A.adler = s(A.adler, i.pending_buf, i.pending - o, o);
              }
              if (i.gzindex === i.gzhead.extra.length) {
                i.gzindex = 0;
                i.status = 73;
              }
            } else {
              i.status = 73;
            }
          }
          if (i.status === 73) {
            if (i.gzhead.name) {
              o = i.pending;
              do {
                if (
                  i.pending === i.pending_buf_size &&
                  (i.gzhead.hcrc &&
                    i.pending > o &&
                    (A.adler = s(A.adler, i.pending_buf, i.pending - o, o)),
                  h(A),
                  (o = i.pending),
                  i.pending === i.pending_buf_size)
                ) {
                  a = 1;
                  break;
                }
                a =
                  i.gzindex < i.gzhead.name.length
                    ? i.gzhead.name.charCodeAt(i.gzindex++) & 255
                    : 0;
                C(i, a);
              } while (a !== 0);
              if (i.gzhead.hcrc && i.pending > o) {
                A.adler = s(A.adler, i.pending_buf, i.pending - o, o);
              }
              if (a === 0) {
                i.gzindex = 0;
                i.status = 91;
              }
            } else {
              i.status = 91;
            }
          }
          if (i.status === 91) {
            if (i.gzhead.comment) {
              o = i.pending;
              do {
                if (
                  i.pending === i.pending_buf_size &&
                  (i.gzhead.hcrc &&
                    i.pending > o &&
                    (A.adler = s(A.adler, i.pending_buf, i.pending - o, o)),
                  h(A),
                  (o = i.pending),
                  i.pending === i.pending_buf_size)
                ) {
                  a = 1;
                  break;
                }
                a =
                  i.gzindex < i.gzhead.comment.length
                    ? i.gzhead.comment.charCodeAt(i.gzindex++) & 255
                    : 0;
                C(i, a);
              } while (a !== 0);
              if (i.gzhead.hcrc && i.pending > o) {
                A.adler = s(A.adler, i.pending_buf, i.pending - o, o);
              }
              if (a === 0) {
                i.status = 103;
              }
            } else {
              i.status = 103;
            }
          }
          if (i.status === 103) {
            if (i.gzhead.hcrc) {
              if (i.pending + 2 > i.pending_buf_size) {
                h(A);
              }
              if (i.pending + 2 <= i.pending_buf_size) {
                C(i, A.adler & 255);
                C(i, (A.adler >> 8) & 255);
                A.adler = 0;
                i.status = E;
              }
            } else {
              i.status = E;
            }
          }
          if (i.pending !== 0) {
            h(A);
            if (A.avail_out === 0) {
              i.last_flush = -1;
              return 0;
            }
          } else if (A.avail_in === 0 && u(e) <= u(t) && e !== 4) {
            return Q(A, -5);
          }
          if (i.status === 666 && A.avail_in !== 0) {
            return Q(A, -5);
          }
          if (
            A.avail_in !== 0 ||
            i.lookahead !== 0 ||
            (e !== 0 && i.status !== 666)
          ) {
            var M =
              i.strategy === 2
                ? (function (A, e) {
                    var t;
                    while (true) {
                      if (A.lookahead === 0 && (d(A), A.lookahead === 0)) {
                        if (e === 0) {
                          return 1;
                        }
                        break;
                      }
                      A.match_length = 0;
                      t = r._tr_tally(A, 0, A.window[A.strstart]);
                      A.lookahead--;
                      A.strstart++;
                      if (t && (w(A, false), A.strm.avail_out === 0)) {
                        return 1;
                      }
                    }
                    A.insert = 0;
                    if (e === 4) {
                      w(A, true);
                      if (A.strm.avail_out === 0) {
                        return 3;
                      } else {
                        return 4;
                      }
                    } else if (
                      A.last_lit &&
                      (w(A, false), A.strm.avail_out === 0)
                    ) {
                      return 1;
                    } else {
                      return 2;
                    }
                  })(i, e)
                : i.strategy === 3
                  ? (function (A, e) {
                      var t;
                      var n;
                      var i;
                      var o;
                      var s = A.window;
                      while (true) {
                        if (A.lookahead <= c) {
                          d(A);
                          if (A.lookahead <= c && e === 0) {
                            return 1;
                          }
                          if (A.lookahead === 0) {
                            break;
                          }
                        }
                        A.match_length = 0;
                        if (
                          A.lookahead >= 3 &&
                          A.strstart > 0 &&
                          (n = s[(i = A.strstart - 1)]) === s[++i] &&
                          n === s[++i] &&
                          n === s[++i]
                        ) {
                          o = A.strstart + c;
                          do {} while (
                            n === s[++i] &&
                            n === s[++i] &&
                            n === s[++i] &&
                            n === s[++i] &&
                            n === s[++i] &&
                            n === s[++i] &&
                            n === s[++i] &&
                            n === s[++i] &&
                            i < o
                          );
                          A.match_length = c - (o - i);
                          if (A.match_length > A.lookahead) {
                            A.match_length = A.lookahead;
                          }
                        }
                        if (A.match_length >= 3) {
                          t = r._tr_tally(A, 1, A.match_length - 3);
                          A.lookahead -= A.match_length;
                          A.strstart += A.match_length;
                          A.match_length = 0;
                        } else {
                          t = r._tr_tally(A, 0, A.window[A.strstart]);
                          A.lookahead--;
                          A.strstart++;
                        }
                        if (t && (w(A, false), A.strm.avail_out === 0)) {
                          return 1;
                        }
                      }
                      A.insert = 0;
                      if (e === 4) {
                        w(A, true);
                        if (A.strm.avail_out === 0) {
                          return 3;
                        } else {
                          return 4;
                        }
                      } else if (
                        A.last_lit &&
                        (w(A, false), A.strm.avail_out === 0)
                      ) {
                        return 1;
                      } else {
                        return 2;
                      }
                    })(i, e)
                  : n[i.level].func(i, e);
            if (M === 3 || M === 4) {
              i.status = 666;
            }
            if (M === 1 || M === 3) {
              if (A.avail_out === 0) {
                i.last_flush = -1;
              }
              return 0;
            }
            if (
              M === 2 &&
              (e === 1
                ? r._tr_align(i)
                : e !== 5 &&
                  (r._tr_stored_block(i, 0, 0, false),
                  e === 3 &&
                    (l(i.head),
                    i.lookahead === 0 &&
                      ((i.strstart = 0), (i.block_start = 0), (i.insert = 0)))),
              h(A),
              A.avail_out === 0)
            ) {
              i.last_flush = -1;
              return 0;
            }
          }
          if (e !== 4) {
            return 0;
          } else if (i.wrap <= 0) {
            return 1;
          } else {
            if (i.wrap === 2) {
              C(i, A.adler & 255);
              C(i, (A.adler >> 8) & 255);
              C(i, (A.adler >> 16) & 255);
              C(i, (A.adler >> 24) & 255);
              C(i, A.total_in & 255);
              C(i, (A.total_in >> 8) & 255);
              C(i, (A.total_in >> 16) & 255);
              C(i, (A.total_in >> 24) & 255);
            } else {
              I(i, A.adler >>> 16);
              I(i, A.adler & 65535);
            }
            h(A);
            if (i.wrap > 0) {
              i.wrap = -i.wrap;
            }
            if (i.pending !== 0) {
              return 0;
            } else {
              return 1;
            }
          }
        };
        t.deflateEnd = function (A) {
          var e;
          if (A && A.state) {
            if (
              (e = A.state.status) !== 42 &&
              e !== 69 &&
              e !== 73 &&
              e !== 91 &&
              e !== 103 &&
              e !== E &&
              e !== 666
            ) {
              return Q(A, B);
            } else {
              A.state = null;
              if (e === E) {
                return Q(A, -3);
              } else {
                return 0;
              }
            }
          } else {
            return B;
          }
        };
        t.deflateSetDictionary = function (A, e) {
          var t;
          var n;
          var r;
          var s;
          var a;
          var c;
          var g;
          var E;
          var Q = e.length;
          if (!A || !A.state) {
            return B;
          }
          if (
            (s = (t = A.state).wrap) === 2 ||
            (s === 1 && t.status !== 42) ||
            t.lookahead
          ) {
            return B;
          }
          if (s === 1) {
            A.adler = o(A.adler, e, Q, 0);
          }
          t.wrap = 0;
          if (Q >= t.w_size) {
            if (s === 0) {
              l(t.head);
              t.strstart = 0;
              t.block_start = 0;
              t.insert = 0;
            }
            E = new i.Buf8(t.w_size);
            i.arraySet(E, e, Q - t.w_size, t.w_size, 0);
            e = E;
            Q = t.w_size;
          }
          a = A.avail_in;
          c = A.next_in;
          g = A.input;
          A.avail_in = Q;
          A.next_in = 0;
          A.input = e;
          d(t);
          while (t.lookahead >= 3) {
            n = t.strstart;
            r = t.lookahead - 2;
            while (
              ((t.ins_h =
                ((t.ins_h << t.hash_shift) ^ t.window[n + 3 - 1]) &
                t.hash_mask),
              (t.prev[n & t.w_mask] = t.head[t.ins_h]),
              (t.head[t.ins_h] = n),
              n++,
              --r)
            );
            t.strstart = n;
            t.lookahead = 2;
            d(t);
          }
          t.strstart += t.lookahead;
          t.block_start = t.strstart;
          t.insert = t.lookahead;
          t.lookahead = 0;
          t.match_length = t.prev_length = 2;
          t.match_available = 0;
          A.next_in = c;
          A.input = g;
          A.avail_in = a;
          t.wrap = s;
          return 0;
        };
        t.deflateInfo = "pako deflate (from Nodeca project)";
      },
      {
        "../utils/common": 41,
        "./adler32": 43,
        "./crc32": 45,
        "./messages": 51,
        "./trees": 52,
      },
    ],
    47: [
      function (A, e, t) {
        "use strict";

        e.exports = function () {
          this.text = 0;
          this.time = 0;
          this.xflags = 0;
          this.os = 0;
          this.extra = null;
          this.extra_len = 0;
          this.name = "";
          this.comment = "";
          this.hcrc = 0;
          this.done = false;
        };
      },
      {},
    ],
    48: [
      function (A, e, t) {
        "use strict";

        e.exports = function (A, e) {
          var t;
          var n;
          var i;
          var r;
          var o;
          var s;
          var a;
          var B;
          var c;
          var g;
          var E;
          var Q;
          var u;
          var l;
          var h;
          var w;
          var C;
          var I;
          var M;
          var d;
          var p;
          var m;
          var f;
          var F;
          var D;
          t = A.state;
          n = A.next_in;
          F = A.input;
          i = n + (A.avail_in - 5);
          r = A.next_out;
          D = A.output;
          o = r - (e - A.avail_out);
          s = r + (A.avail_out - 257);
          a = t.dmax;
          B = t.wsize;
          c = t.whave;
          g = t.wnext;
          E = t.window;
          Q = t.hold;
          u = t.bits;
          l = t.lencode;
          h = t.distcode;
          w = (1 << t.lenbits) - 1;
          C = (1 << t.distbits) - 1;
          A: do {
            if (u < 15) {
              Q += F[n++] << u;
              u += 8;
              Q += F[n++] << u;
              u += 8;
            }
            I = l[Q & w];
            e: while (true) {
              Q >>>= M = I >>> 24;
              u -= M;
              if ((M = (I >>> 16) & 255) == 0) {
                D[r++] = I & 65535;
              } else {
                if (!(M & 16)) {
                  if ((M & 64) == 0) {
                    I = l[(I & 65535) + (Q & ((1 << M) - 1))];
                    continue e;
                  }
                  if (M & 32) {
                    t.mode = 12;
                    break A;
                  }
                  A.msg = "invalid literal/length code";
                  t.mode = 30;
                  break A;
                }
                d = I & 65535;
                if ((M &= 15)) {
                  if (u < M) {
                    Q += F[n++] << u;
                    u += 8;
                  }
                  d += Q & ((1 << M) - 1);
                  Q >>>= M;
                  u -= M;
                }
                if (u < 15) {
                  Q += F[n++] << u;
                  u += 8;
                  Q += F[n++] << u;
                  u += 8;
                }
                I = h[Q & C];
                t: while (true) {
                  Q >>>= M = I >>> 24;
                  u -= M;
                  if (!((M = (I >>> 16) & 255) & 16)) {
                    if ((M & 64) == 0) {
                      I = h[(I & 65535) + (Q & ((1 << M) - 1))];
                      continue t;
                    }
                    A.msg = "invalid distance code";
                    t.mode = 30;
                    break A;
                  }
                  p = I & 65535;
                  if (u < (M &= 15)) {
                    Q += F[n++] << u;
                    if ((u += 8) < M) {
                      Q += F[n++] << u;
                      u += 8;
                    }
                  }
                  if (a < (p += Q & ((1 << M) - 1))) {
                    A.msg = "invalid distance too far back";
                    t.mode = 30;
                    break A;
                  }
                  Q >>>= M;
                  u -= M;
                  if ((M = r - o) < p) {
                    if (c < (M = p - M) && t.sane) {
                      A.msg = "invalid distance too far back";
                      t.mode = 30;
                      break A;
                    }
                    f = E;
                    if ((m = 0) === g) {
                      m += B - M;
                      if (M < d) {
                        for (d -= M; (D[r++] = E[m++]), --M;);
                        m = r - p;
                        f = D;
                      }
                    } else if (g < M) {
                      m += B + g - M;
                      if ((M -= g) < d) {
                        for (d -= M; (D[r++] = E[m++]), --M;);
                        m = 0;
                        if (g < d) {
                          for (d -= M = g; (D[r++] = E[m++]), --M;);
                          m = r - p;
                          f = D;
                        }
                      }
                    } else {
                      m += g - M;
                      if (M < d) {
                        for (d -= M; (D[r++] = E[m++]), --M;);
                        m = r - p;
                        f = D;
                      }
                    }
                    while (d > 2) {
                      D[r++] = f[m++];
                      D[r++] = f[m++];
                      D[r++] = f[m++];
                      d -= 3;
                    }
                    if (d) {
                      D[r++] = f[m++];
                      if (d > 1) {
                        D[r++] = f[m++];
                      }
                    }
                  } else {
                    for (
                      m = r - p;
                      (D[r++] = D[m++]),
                        (D[r++] = D[m++]),
                        (D[r++] = D[m++]),
                        (d -= 3) > 2;
                    );
                    if (d) {
                      D[r++] = D[m++];
                      if (d > 1) {
                        D[r++] = D[m++];
                      }
                    }
                  }
                  break;
                }
              }
              break;
            }
          } while (n < i && r < s);
          n -= d = u >> 3;
          Q &= (1 << (u -= d << 3)) - 1;
          A.next_in = n;
          A.next_out = r;
          A.avail_in = n < i ? i - n + 5 : 5 - (n - i);
          A.avail_out = r < s ? s - r + 257 : 257 - (r - s);
          t.hold = Q;
          t.bits = u;
        };
      },
      {},
    ],
    49: [
      function (A, e, t) {
        "use strict";

        var n = A("../utils/common");
        var i = A("./adler32");
        var r = A("./crc32");
        var o = A("./inffast");
        var s = A("./inftrees");
        var a = -2;
        function B(A) {
          return (
            ((A >>> 24) & 255) +
            ((A >>> 8) & 65280) +
            ((A & 65280) << 8) +
            ((A & 255) << 24)
          );
        }
        function c() {
          this.mode = 0;
          this.last = false;
          this.wrap = 0;
          this.havedict = false;
          this.flags = 0;
          this.dmax = 0;
          this.check = 0;
          this.total = 0;
          this.head = null;
          this.wbits = 0;
          this.wsize = 0;
          this.whave = 0;
          this.wnext = 0;
          this.window = null;
          this.hold = 0;
          this.bits = 0;
          this.length = 0;
          this.offset = 0;
          this.extra = 0;
          this.lencode = null;
          this.distcode = null;
          this.lenbits = 0;
          this.distbits = 0;
          this.ncode = 0;
          this.nlen = 0;
          this.ndist = 0;
          this.have = 0;
          this.next = null;
          this.lens = new n.Buf16(320);
          this.work = new n.Buf16(288);
          this.lendyn = null;
          this.distdyn = null;
          this.sane = 0;
          this.back = 0;
          this.was = 0;
        }
        function g(A) {
          var e;
          if (A && A.state) {
            e = A.state;
            A.total_in = A.total_out = e.total = 0;
            A.msg = "";
            if (e.wrap) {
              A.adler = e.wrap & 1;
            }
            e.mode = 1;
            e.last = 0;
            e.havedict = 0;
            e.dmax = 32768;
            e.head = null;
            e.hold = 0;
            e.bits = 0;
            e.lencode = e.lendyn = new n.Buf32(852);
            e.distcode = e.distdyn = new n.Buf32(592);
            e.sane = 1;
            e.back = -1;
            return 0;
          } else {
            return a;
          }
        }
        function E(A) {
          var e;
          if (A && A.state) {
            (e = A.state).wsize = 0;
            e.whave = 0;
            e.wnext = 0;
            return g(A);
          } else {
            return a;
          }
        }
        function Q(A, e) {
          var t;
          var n;
          if (A && A.state) {
            n = A.state;
            if (e < 0) {
              t = 0;
              e = -e;
            } else {
              t = 1 + (e >> 4);
              if (e < 48) {
                e &= 15;
              }
            }
            if (e && (e < 8 || e > 15)) {
              return a;
            } else {
              if (n.window !== null && n.wbits !== e) {
                n.window = null;
              }
              n.wrap = t;
              n.wbits = e;
              return E(A);
            }
          } else {
            return a;
          }
        }
        function u(A, e) {
          var t;
          var n;
          if (A) {
            n = new c();
            (A.state = n).window = null;
            if ((t = Q(A, e)) !== 0) {
              A.state = null;
            }
            return t;
          } else {
            return a;
          }
        }
        var l;
        var h;
        var w = true;
        function C(A) {
          if (w) {
            var e;
            l = new n.Buf32(512);
            h = new n.Buf32(32);
            e = 0;
            while (e < 144) {
              A.lens[e++] = 8;
            }
            while (e < 256) {
              A.lens[e++] = 9;
            }
            while (e < 280) {
              A.lens[e++] = 7;
            }
            while (e < 288) {
              A.lens[e++] = 8;
            }
            s(1, A.lens, 0, 288, l, 0, A.work, {
              bits: 9,
            });
            e = 0;
            while (e < 32) {
              A.lens[e++] = 5;
            }
            s(2, A.lens, 0, 32, h, 0, A.work, {
              bits: 5,
            });
            w = false;
          }
          A.lencode = l;
          A.lenbits = 9;
          A.distcode = h;
          A.distbits = 5;
        }
        function I(A, e, t, i) {
          var r;
          var o = A.state;
          if (o.window === null) {
            o.wsize = 1 << o.wbits;
            o.wnext = 0;
            o.whave = 0;
            o.window = new n.Buf8(o.wsize);
          }
          if (i >= o.wsize) {
            n.arraySet(o.window, e, t - o.wsize, o.wsize, 0);
            o.wnext = 0;
            o.whave = o.wsize;
          } else {
            if (i < (r = o.wsize - o.wnext)) {
              r = i;
            }
            n.arraySet(o.window, e, t - i, r, o.wnext);
            if ((i -= r)) {
              n.arraySet(o.window, e, t - i, i, 0);
              o.wnext = i;
              o.whave = o.wsize;
            } else {
              o.wnext += r;
              if (o.wnext === o.wsize) {
                o.wnext = 0;
              }
              if (o.whave < o.wsize) {
                o.whave += r;
              }
            }
          }
          return 0;
        }
        t.inflateReset = E;
        t.inflateReset2 = Q;
        t.inflateResetKeep = g;
        t.inflateInit = function (A) {
          return u(A, 15);
        };
        t.inflateInit2 = u;
        t.inflate = function (A, e) {
          var t;
          var c;
          var g;
          var E;
          var Q;
          var u;
          var l;
          var h;
          var w;
          var M;
          var d;
          var p;
          var m;
          var f;
          var F;
          var D;
          var Y;
          var N;
          var y;
          var U;
          var T;
          var x;
          var R;
          var G;
          var b = 0;
          var S = new n.Buf8(4);
          var H = [
            16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
          ];
          if (!A || !A.state || !A.output || (!A.input && A.avail_in !== 0)) {
            return a;
          }
          if ((t = A.state).mode === 12) {
            t.mode = 13;
          }
          Q = A.next_out;
          g = A.output;
          l = A.avail_out;
          E = A.next_in;
          c = A.input;
          u = A.avail_in;
          h = t.hold;
          w = t.bits;
          M = u;
          d = l;
          x = 0;
          A: while (true) {
            switch (t.mode) {
              case 1:
                if (t.wrap === 0) {
                  t.mode = 13;
                  break;
                }
                while (w < 16) {
                  if (u === 0) {
                    break A;
                  }
                  u--;
                  h += c[E++] << w;
                  w += 8;
                }
                if (t.wrap & 2 && h === 35615) {
                  S[(t.check = 0)] = h & 255;
                  S[1] = (h >>> 8) & 255;
                  t.check = r(t.check, S, 2, 0);
                  w = h = 0;
                  t.mode = 2;
                  break;
                }
                t.flags = 0;
                if (t.head) {
                  t.head.done = false;
                }
                if (!(t.wrap & 1) || (((h & 255) << 8) + (h >> 8)) % 31) {
                  A.msg = "incorrect header check";
                  t.mode = 30;
                  break;
                }
                if ((h & 15) != 8) {
                  A.msg = "unknown compression method";
                  t.mode = 30;
                  break;
                }
                w -= 4;
                T = 8 + ((h >>>= 4) & 15);
                if (t.wbits === 0) {
                  t.wbits = T;
                } else if (T > t.wbits) {
                  A.msg = "invalid window size";
                  t.mode = 30;
                  break;
                }
                t.dmax = 1 << T;
                A.adler = t.check = 1;
                t.mode = h & 512 ? 10 : 12;
                w = h = 0;
                break;
              case 2:
                while (w < 16) {
                  if (u === 0) {
                    break A;
                  }
                  u--;
                  h += c[E++] << w;
                  w += 8;
                }
                t.flags = h;
                if ((t.flags & 255) != 8) {
                  A.msg = "unknown compression method";
                  t.mode = 30;
                  break;
                }
                if (t.flags & 57344) {
                  A.msg = "unknown header flags set";
                  t.mode = 30;
                  break;
                }
                if (t.head) {
                  t.head.text = (h >> 8) & 1;
                }
                if (t.flags & 512) {
                  S[0] = h & 255;
                  S[1] = (h >>> 8) & 255;
                  t.check = r(t.check, S, 2, 0);
                }
                w = h = 0;
                t.mode = 3;
              case 3:
                while (w < 32) {
                  if (u === 0) {
                    break A;
                  }
                  u--;
                  h += c[E++] << w;
                  w += 8;
                }
                if (t.head) {
                  t.head.time = h;
                }
                if (t.flags & 512) {
                  S[0] = h & 255;
                  S[1] = (h >>> 8) & 255;
                  S[2] = (h >>> 16) & 255;
                  S[3] = (h >>> 24) & 255;
                  t.check = r(t.check, S, 4, 0);
                }
                w = h = 0;
                t.mode = 4;
              case 4:
                while (w < 16) {
                  if (u === 0) {
                    break A;
                  }
                  u--;
                  h += c[E++] << w;
                  w += 8;
                }
                if (t.head) {
                  t.head.xflags = h & 255;
                  t.head.os = h >> 8;
                }
                if (t.flags & 512) {
                  S[0] = h & 255;
                  S[1] = (h >>> 8) & 255;
                  t.check = r(t.check, S, 2, 0);
                }
                w = h = 0;
                t.mode = 5;
              case 5:
                if (t.flags & 1024) {
                  while (w < 16) {
                    if (u === 0) {
                      break A;
                    }
                    u--;
                    h += c[E++] << w;
                    w += 8;
                  }
                  t.length = h;
                  if (t.head) {
                    t.head.extra_len = h;
                  }
                  if (t.flags & 512) {
                    S[0] = h & 255;
                    S[1] = (h >>> 8) & 255;
                    t.check = r(t.check, S, 2, 0);
                  }
                  w = h = 0;
                } else if (t.head) {
                  t.head.extra = null;
                }
                t.mode = 6;
              case 6:
                if (
                  t.flags & 1024 &&
                  (u < (p = t.length) && (p = u),
                  p &&
                    (t.head &&
                      ((T = t.head.extra_len - t.length),
                      (t.head.extra ||= new Array(t.head.extra_len)),
                      n.arraySet(t.head.extra, c, E, p, T)),
                    t.flags & 512 && (t.check = r(t.check, c, p, E)),
                    (u -= p),
                    (E += p),
                    (t.length -= p)),
                  t.length)
                ) {
                  break A;
                }
                t.length = 0;
                t.mode = 7;
              case 7:
                if (t.flags & 2048) {
                  if (u === 0) {
                    break A;
                  }
                  for (
                    p = 0;
                    (T = c[E + p++]),
                      t.head &&
                        T &&
                        t.length < 65536 &&
                        (t.head.name += String.fromCharCode(T)),
                      T && p < u;
                  );
                  if (t.flags & 512) {
                    t.check = r(t.check, c, p, E);
                  }
                  u -= p;
                  E += p;
                  if (T) {
                    break A;
                  }
                } else if (t.head) {
                  t.head.name = null;
                }
                t.length = 0;
                t.mode = 8;
              case 8:
                if (t.flags & 4096) {
                  if (u === 0) {
                    break A;
                  }
                  for (
                    p = 0;
                    (T = c[E + p++]),
                      t.head &&
                        T &&
                        t.length < 65536 &&
                        (t.head.comment += String.fromCharCode(T)),
                      T && p < u;
                  );
                  if (t.flags & 512) {
                    t.check = r(t.check, c, p, E);
                  }
                  u -= p;
                  E += p;
                  if (T) {
                    break A;
                  }
                } else if (t.head) {
                  t.head.comment = null;
                }
                t.mode = 9;
              case 9:
                if (t.flags & 512) {
                  while (w < 16) {
                    if (u === 0) {
                      break A;
                    }
                    u--;
                    h += c[E++] << w;
                    w += 8;
                  }
                  if (h !== (t.check & 65535)) {
                    A.msg = "header crc mismatch";
                    t.mode = 30;
                    break;
                  }
                  w = h = 0;
                }
                if (t.head) {
                  t.head.hcrc = (t.flags >> 9) & 1;
                  t.head.done = true;
                }
                A.adler = t.check = 0;
                t.mode = 12;
                break;
              case 10:
                while (w < 32) {
                  if (u === 0) {
                    break A;
                  }
                  u--;
                  h += c[E++] << w;
                  w += 8;
                }
                A.adler = t.check = B(h);
                w = h = 0;
                t.mode = 11;
              case 11:
                if (t.havedict === 0) {
                  A.next_out = Q;
                  A.avail_out = l;
                  A.next_in = E;
                  A.avail_in = u;
                  t.hold = h;
                  t.bits = w;
                  return 2;
                }
                A.adler = t.check = 1;
                t.mode = 12;
              case 12:
                if (e === 5 || e === 6) {
                  break A;
                }
              case 13:
                if (t.last) {
                  h >>>= w & 7;
                  w -= w & 7;
                  t.mode = 27;
                  break;
                }
                while (w < 3) {
                  if (u === 0) {
                    break A;
                  }
                  u--;
                  h += c[E++] << w;
                  w += 8;
                }
                t.last = h & 1;
                w -= 1;
                switch ((h >>>= 1) & 3) {
                  case 0:
                    t.mode = 14;
                    break;
                  case 1:
                    C(t);
                    t.mode = 20;
                    if (e !== 6) {
                      break;
                    }
                    h >>>= 2;
                    w -= 2;
                    break A;
                  case 2:
                    t.mode = 17;
                    break;
                  case 3:
                    A.msg = "invalid block type";
                    t.mode = 30;
                }
                h >>>= 2;
                w -= 2;
                break;
              case 14:
                h >>>= w & 7;
                w -= w & 7;
                while (w < 32) {
                  if (u === 0) {
                    break A;
                  }
                  u--;
                  h += c[E++] << w;
                  w += 8;
                }
                if ((h & 65535) != ((h >>> 16) ^ 65535)) {
                  A.msg = "invalid stored block lengths";
                  t.mode = 30;
                  break;
                }
                t.length = h & 65535;
                w = h = 0;
                t.mode = 15;
                if (e === 6) {
                  break A;
                }
              case 15:
                t.mode = 16;
              case 16:
                if ((p = t.length)) {
                  if (u < p) {
                    p = u;
                  }
                  if (l < p) {
                    p = l;
                  }
                  if (p === 0) {
                    break A;
                  }
                  n.arraySet(g, c, E, p, Q);
                  u -= p;
                  E += p;
                  l -= p;
                  Q += p;
                  t.length -= p;
                  break;
                }
                t.mode = 12;
                break;
              case 17:
                while (w < 14) {
                  if (u === 0) {
                    break A;
                  }
                  u--;
                  h += c[E++] << w;
                  w += 8;
                }
                t.nlen = 257 + (h & 31);
                h >>>= 5;
                w -= 5;
                t.ndist = 1 + (h & 31);
                h >>>= 5;
                w -= 5;
                t.ncode = 4 + (h & 15);
                h >>>= 4;
                w -= 4;
                if (t.nlen > 286 || t.ndist > 30) {
                  A.msg = "too many length or distance symbols";
                  t.mode = 30;
                  break;
                }
                t.have = 0;
                t.mode = 18;
              case 18:
                while (t.have < t.ncode) {
                  while (w < 3) {
                    if (u === 0) {
                      break A;
                    }
                    u--;
                    h += c[E++] << w;
                    w += 8;
                  }
                  t.lens[H[t.have++]] = h & 7;
                  h >>>= 3;
                  w -= 3;
                }
                while (t.have < 19) {
                  t.lens[H[t.have++]] = 0;
                }
                t.lencode = t.lendyn;
                t.lenbits = 7;
                R = {
                  bits: t.lenbits,
                };
                x = s(0, t.lens, 0, 19, t.lencode, 0, t.work, R);
                t.lenbits = R.bits;
                if (x) {
                  A.msg = "invalid code lengths set";
                  t.mode = 30;
                  break;
                }
                t.have = 0;
                t.mode = 19;
              case 19:
                while (t.have < t.nlen + t.ndist) {
                  while (
                    ((D =
                      ((b = t.lencode[h & ((1 << t.lenbits) - 1)]) >>> 16) &
                      255),
                    (Y = b & 65535),
                    !((F = b >>> 24) <= w))
                  ) {
                    if (u === 0) {
                      break A;
                    }
                    u--;
                    h += c[E++] << w;
                    w += 8;
                  }
                  if (Y < 16) {
                    h >>>= F;
                    w -= F;
                    t.lens[t.have++] = Y;
                  } else {
                    if (Y === 16) {
                      for (G = F + 2; w < G;) {
                        if (u === 0) {
                          break A;
                        }
                        u--;
                        h += c[E++] << w;
                        w += 8;
                      }
                      h >>>= F;
                      w -= F;
                      if (t.have === 0) {
                        A.msg = "invalid bit length repeat";
                        t.mode = 30;
                        break;
                      }
                      T = t.lens[t.have - 1];
                      p = 3 + (h & 3);
                      h >>>= 2;
                      w -= 2;
                    } else if (Y === 17) {
                      for (G = F + 3; w < G;) {
                        if (u === 0) {
                          break A;
                        }
                        u--;
                        h += c[E++] << w;
                        w += 8;
                      }
                      w -= F;
                      T = 0;
                      p = 3 + ((h >>>= F) & 7);
                      h >>>= 3;
                      w -= 3;
                    } else {
                      for (G = F + 7; w < G;) {
                        if (u === 0) {
                          break A;
                        }
                        u--;
                        h += c[E++] << w;
                        w += 8;
                      }
                      w -= F;
                      T = 0;
                      p = 11 + ((h >>>= F) & 127);
                      h >>>= 7;
                      w -= 7;
                    }
                    if (t.have + p > t.nlen + t.ndist) {
                      A.msg = "invalid bit length repeat";
                      t.mode = 30;
                      break;
                    }
                    while (p--) {
                      t.lens[t.have++] = T;
                    }
                  }
                }
                if (t.mode === 30) {
                  break;
                }
                if (t.lens[256] === 0) {
                  A.msg = "invalid code -- missing end-of-block";
                  t.mode = 30;
                  break;
                }
                t.lenbits = 9;
                R = {
                  bits: t.lenbits,
                };
                x = s(1, t.lens, 0, t.nlen, t.lencode, 0, t.work, R);
                t.lenbits = R.bits;
                if (x) {
                  A.msg = "invalid literal/lengths set";
                  t.mode = 30;
                  break;
                }
                t.distbits = 6;
                t.distcode = t.distdyn;
                R = {
                  bits: t.distbits,
                };
                x = s(2, t.lens, t.nlen, t.ndist, t.distcode, 0, t.work, R);
                t.distbits = R.bits;
                if (x) {
                  A.msg = "invalid distances set";
                  t.mode = 30;
                  break;
                }
                t.mode = 20;
                if (e === 6) {
                  break A;
                }
              case 20:
                t.mode = 21;
              case 21:
                if (u >= 6 && l >= 258) {
                  A.next_out = Q;
                  A.avail_out = l;
                  A.next_in = E;
                  A.avail_in = u;
                  t.hold = h;
                  t.bits = w;
                  o(A, d);
                  Q = A.next_out;
                  g = A.output;
                  l = A.avail_out;
                  E = A.next_in;
                  c = A.input;
                  u = A.avail_in;
                  h = t.hold;
                  w = t.bits;
                  if (t.mode === 12) {
                    t.back = -1;
                  }
                  break;
                }
                for (
                  t.back = 0;
                  (D =
                    ((b = t.lencode[h & ((1 << t.lenbits) - 1)]) >>> 16) & 255),
                    (Y = b & 65535),
                    !((F = b >>> 24) <= w);
                ) {
                  if (u === 0) {
                    break A;
                  }
                  u--;
                  h += c[E++] << w;
                  w += 8;
                }
                if (D && (D & 240) == 0) {
                  N = F;
                  y = D;
                  U = Y;
                  while (
                    ((D =
                      ((b =
                        t.lencode[U + ((h & ((1 << (N + y)) - 1)) >> N)]) >>>
                        16) &
                      255),
                    (Y = b & 65535),
                    !(N + (F = b >>> 24) <= w))
                  ) {
                    if (u === 0) {
                      break A;
                    }
                    u--;
                    h += c[E++] << w;
                    w += 8;
                  }
                  h >>>= N;
                  w -= N;
                  t.back += N;
                }
                h >>>= F;
                w -= F;
                t.back += F;
                t.length = Y;
                if (D === 0) {
                  t.mode = 26;
                  break;
                }
                if (D & 32) {
                  t.back = -1;
                  t.mode = 12;
                  break;
                }
                if (D & 64) {
                  A.msg = "invalid literal/length code";
                  t.mode = 30;
                  break;
                }
                t.extra = D & 15;
                t.mode = 22;
              case 22:
                if (t.extra) {
                  for (G = t.extra; w < G;) {
                    if (u === 0) {
                      break A;
                    }
                    u--;
                    h += c[E++] << w;
                    w += 8;
                  }
                  t.length += h & ((1 << t.extra) - 1);
                  h >>>= t.extra;
                  w -= t.extra;
                  t.back += t.extra;
                }
                t.was = t.length;
                t.mode = 23;
              case 23:
                while (
                  ((D =
                    ((b = t.distcode[h & ((1 << t.distbits) - 1)]) >>> 16) &
                    255),
                  (Y = b & 65535),
                  !((F = b >>> 24) <= w))
                ) {
                  if (u === 0) {
                    break A;
                  }
                  u--;
                  h += c[E++] << w;
                  w += 8;
                }
                if ((D & 240) == 0) {
                  N = F;
                  y = D;
                  U = Y;
                  while (
                    ((D =
                      ((b =
                        t.distcode[U + ((h & ((1 << (N + y)) - 1)) >> N)]) >>>
                        16) &
                      255),
                    (Y = b & 65535),
                    !(N + (F = b >>> 24) <= w))
                  ) {
                    if (u === 0) {
                      break A;
                    }
                    u--;
                    h += c[E++] << w;
                    w += 8;
                  }
                  h >>>= N;
                  w -= N;
                  t.back += N;
                }
                h >>>= F;
                w -= F;
                t.back += F;
                if (D & 64) {
                  A.msg = "invalid distance code";
                  t.mode = 30;
                  break;
                }
                t.offset = Y;
                t.extra = D & 15;
                t.mode = 24;
              case 24:
                if (t.extra) {
                  for (G = t.extra; w < G;) {
                    if (u === 0) {
                      break A;
                    }
                    u--;
                    h += c[E++] << w;
                    w += 8;
                  }
                  t.offset += h & ((1 << t.extra) - 1);
                  h >>>= t.extra;
                  w -= t.extra;
                  t.back += t.extra;
                }
                if (t.offset > t.dmax) {
                  A.msg = "invalid distance too far back";
                  t.mode = 30;
                  break;
                }
                t.mode = 25;
              case 25:
                if (l === 0) {
                  break A;
                }
                p = d - l;
                if (t.offset > p) {
                  if ((p = t.offset - p) > t.whave && t.sane) {
                    A.msg = "invalid distance too far back";
                    t.mode = 30;
                    break;
                  }
                  m = p > t.wnext ? ((p -= t.wnext), t.wsize - p) : t.wnext - p;
                  if (p > t.length) {
                    p = t.length;
                  }
                  f = t.window;
                } else {
                  f = g;
                  m = Q - t.offset;
                  p = t.length;
                }
                if (l < p) {
                  p = l;
                }
                l -= p;
                t.length -= p;
                while (((g[Q++] = f[m++]), --p));
                if (t.length === 0) {
                  t.mode = 21;
                }
                break;
              case 26:
                if (l === 0) {
                  break A;
                }
                g[Q++] = t.length;
                l--;
                t.mode = 21;
                break;
              case 27:
                if (t.wrap) {
                  while (w < 32) {
                    if (u === 0) {
                      break A;
                    }
                    u--;
                    h |= c[E++] << w;
                    w += 8;
                  }
                  d -= l;
                  A.total_out += d;
                  t.total += d;
                  if (d) {
                    A.adler = t.check = t.flags
                      ? r(t.check, g, d, Q - d)
                      : i(t.check, g, d, Q - d);
                  }
                  d = l;
                  if ((t.flags ? h : B(h)) !== t.check) {
                    A.msg = "incorrect data check";
                    t.mode = 30;
                    break;
                  }
                  w = h = 0;
                }
                t.mode = 28;
              case 28:
                if (t.wrap && t.flags) {
                  while (w < 32) {
                    if (u === 0) {
                      break A;
                    }
                    u--;
                    h += c[E++] << w;
                    w += 8;
                  }
                  if (h !== (t.total & 4294967295)) {
                    A.msg = "incorrect length check";
                    t.mode = 30;
                    break;
                  }
                  w = h = 0;
                }
                t.mode = 29;
              case 29:
                x = 1;
                break A;
              case 30:
                x = -3;
                break A;
              case 31:
                return -4;
              case 32:
              default:
                return a;
            }
          }
          A.next_out = Q;
          A.avail_out = l;
          A.next_in = E;
          A.avail_in = u;
          t.hold = h;
          t.bits = w;
          if (
            (t.wsize ||
              (d !== A.avail_out && t.mode < 30 && (t.mode < 27 || e !== 4))) &&
            I(A, A.output, A.next_out, d - A.avail_out)
          ) {
            t.mode = 31;
            return -4;
          } else {
            M -= A.avail_in;
            d -= A.avail_out;
            A.total_in += M;
            A.total_out += d;
            t.total += d;
            if (t.wrap && d) {
              A.adler = t.check = t.flags
                ? r(t.check, g, d, A.next_out - d)
                : i(t.check, g, d, A.next_out - d);
            }
            A.data_type =
              t.bits +
              (t.last ? 64 : 0) +
              (t.mode === 12 ? 128 : 0) +
              (t.mode === 20 || t.mode === 15 ? 256 : 0);
            if (((M == 0 && d === 0) || e === 4) && x === 0) {
              x = -5;
            }
            return x;
          }
        };
        t.inflateEnd = function (A) {
          if (!A || !A.state) {
            return a;
          }
          var e = A.state;
          e.window &&= null;
          A.state = null;
          return 0;
        };
        t.inflateGetHeader = function (A, e) {
          var t;
          if (A && A.state) {
            if (((t = A.state).wrap & 2) == 0) {
              return a;
            } else {
              (t.head = e).done = false;
              return 0;
            }
          } else {
            return a;
          }
        };
        t.inflateSetDictionary = function (A, e) {
          var t;
          var n = e.length;
          if (A && A.state) {
            if ((t = A.state).wrap !== 0 && t.mode !== 11) {
              return a;
            } else if (t.mode === 11 && i(1, e, n, 0) !== t.check) {
              return -3;
            } else if (I(A, e, n, n)) {
              t.mode = 31;
              return -4;
            } else {
              t.havedict = 1;
              return 0;
            }
          } else {
            return a;
          }
        };
        t.inflateInfo = "pako inflate (from Nodeca project)";
      },
      {
        "../utils/common": 41,
        "./adler32": 43,
        "./crc32": 45,
        "./inffast": 48,
        "./inftrees": 50,
      },
    ],
    50: [
      function (A, e, t) {
        "use strict";

        var n = A("../utils/common");
        var i = [
          3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51,
          59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0,
        ];
        var r = [
          16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19,
          19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78,
        ];
        var o = [
          1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385,
          513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385,
          24577, 0, 0,
        ];
        var s = [
          16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23,
          23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64,
        ];
        e.exports = function (A, e, t, a, B, c, g, E) {
          var Q;
          var u;
          var l;
          var h;
          var w;
          var C;
          var I;
          var M;
          var d;
          var p = E.bits;
          var m = 0;
          var f = 0;
          var F = 0;
          var D = 0;
          var Y = 0;
          var N = 0;
          var y = 0;
          var U = 0;
          var T = 0;
          var x = 0;
          var R = null;
          var G = 0;
          var b = new n.Buf16(16);
          var S = new n.Buf16(16);
          var H = null;
          var v = 0;
          for (m = 0; m <= 15; m++) {
            b[m] = 0;
          }
          for (f = 0; f < a; f++) {
            b[e[t + f]]++;
          }
          Y = p;
          D = 15;
          for (; D >= 1 && b[D] === 0; D--);
          if (D < Y) {
            Y = D;
          }
          if (D === 0) {
            B[c++] = 20971520;
            B[c++] = 20971520;
            E.bits = 1;
            return 0;
          }
          for (F = 1; F < D && b[F] === 0; F++);
          if (Y < F) {
            Y = F;
          }
          m = U = 1;
          for (; m <= 15; m++) {
            U <<= 1;
            if ((U -= b[m]) < 0) {
              return -1;
            }
          }
          if (U > 0 && (A === 0 || D !== 1)) {
            return -1;
          }
          S[1] = 0;
          m = 1;
          for (; m < 15; m++) {
            S[m + 1] = S[m] + b[m];
          }
          for (f = 0; f < a; f++) {
            if (e[t + f] !== 0) {
              g[S[e[t + f]]++] = f;
            }
          }
          C =
            A === 0
              ? ((R = H = g), 19)
              : A === 1
                ? ((R = i), (G -= 257), (H = r), (v -= 257), 256)
                : ((R = o), (H = s), -1);
          m = F;
          w = c;
          y = f = x = 0;
          l = -1;
          h = (T = 1 << (N = Y)) - 1;
          if ((A === 1 && T > 852) || (A === 2 && T > 592)) {
            return 1;
          }
          while (true) {
            I = m - y;
            d =
              g[f] < C
                ? ((M = 0), g[f])
                : g[f] > C
                  ? ((M = H[v + g[f]]), R[G + g[f]])
                  : ((M = 96), 0);
            Q = 1 << (m - y);
            F = u = 1 << N;
            while (
              ((B[w + (x >> y) + (u -= Q)] = (I << 24) | (M << 16) | d | 0),
              u !== 0)
            );
            for (Q = 1 << (m - 1); x & Q;) {
              Q >>= 1;
            }
            if (Q !== 0) {
              x &= Q - 1;
              x += Q;
            } else {
              x = 0;
            }
            f++;
            if (--b[m] == 0) {
              if (m === D) {
                break;
              }
              m = e[t + g[f]];
            }
            if (Y < m && (x & h) !== l) {
              if (y === 0) {
                y = Y;
              }
              w += F;
              U = 1 << (N = m - y);
              while (N + y < D && !((U -= b[N + y]) <= 0)) {
                N++;
                U <<= 1;
              }
              T += 1 << N;
              if ((A === 1 && T > 852) || (A === 2 && T > 592)) {
                return 1;
              }
              B[(l = x & h)] = (Y << 24) | (N << 16) | (w - c) | 0;
            }
          }
          if (x !== 0) {
            B[w + x] = ((m - y) << 24) | 4194304 | 0;
          }
          E.bits = Y;
          return 0;
        };
      },
      {
        "../utils/common": 41,
      },
    ],
    51: [
      function (A, e, t) {
        "use strict";

        e.exports = {
          2: "need dictionary",
          1: "stream end",
          0: "",
          "-1": "file error",
          "-2": "stream error",
          "-3": "data error",
          "-4": "insufficient memory",
          "-5": "buffer error",
          "-6": "incompatible version",
        };
      },
      {},
    ],
    52: [
      function (A, e, t) {
        "use strict";

        var n = A("../utils/common");
        function i(A) {
          for (var e = A.length; --e >= 0;) {
            A[e] = 0;
          }
        }
        var r = 256;
        var o = 286;
        var s = 30;
        var a = 15;
        var B = [
          0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4,
          4, 5, 5, 5, 5, 0,
        ];
        var c = [
          0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10,
          10, 11, 11, 12, 12, 13, 13,
        ];
        var g = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7];
        var E = [
          16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
        ];
        var Q = new Array(576);
        i(Q);
        var u = new Array(60);
        i(u);
        var l = new Array(512);
        i(l);
        var h = new Array(256);
        i(h);
        var w = new Array(29);
        i(w);
        var C;
        var I;
        var M;
        var d = new Array(s);
        function p(A, e, t, n, i) {
          this.static_tree = A;
          this.extra_bits = e;
          this.extra_base = t;
          this.elems = n;
          this.max_length = i;
          this.has_stree = A && A.length;
        }
        function m(A, e) {
          this.dyn_tree = A;
          this.max_code = 0;
          this.stat_desc = e;
        }
        function f(A) {
          if (A < 256) {
            return l[A];
          } else {
            return l[256 + (A >>> 7)];
          }
        }
        function F(A, e) {
          A.pending_buf[A.pending++] = e & 255;
          A.pending_buf[A.pending++] = (e >>> 8) & 255;
        }
        function D(A, e, t) {
          if (A.bi_valid > 16 - t) {
            A.bi_buf |= (e << A.bi_valid) & 65535;
            F(A, A.bi_buf);
            A.bi_buf = e >> (16 - A.bi_valid);
            A.bi_valid += t - 16;
          } else {
            A.bi_buf |= (e << A.bi_valid) & 65535;
            A.bi_valid += t;
          }
        }
        function Y(A, e, t) {
          D(A, t[e * 2], t[e * 2 + 1]);
        }
        function N(A, e) {
          for (var t = 0; (t |= A & 1), (A >>>= 1), (t <<= 1), --e > 0;);
          return t >>> 1;
        }
        function y(A, e, t) {
          var n;
          var i;
          var r = new Array(16);
          var o = 0;
          for (n = 1; n <= a; n++) {
            r[n] = o = (o + t[n - 1]) << 1;
          }
          for (i = 0; i <= e; i++) {
            var s = A[i * 2 + 1];
            if (s !== 0) {
              A[i * 2] = N(r[s]++, s);
            }
          }
        }
        function U(A) {
          var e;
          for (e = 0; e < o; e++) {
            A.dyn_ltree[e * 2] = 0;
          }
          for (e = 0; e < s; e++) {
            A.dyn_dtree[e * 2] = 0;
          }
          for (e = 0; e < 19; e++) {
            A.bl_tree[e * 2] = 0;
          }
          A.dyn_ltree[512] = 1;
          A.opt_len = A.static_len = 0;
          A.last_lit = A.matches = 0;
        }
        function T(A) {
          if (A.bi_valid > 8) {
            F(A, A.bi_buf);
          } else if (A.bi_valid > 0) {
            A.pending_buf[A.pending++] = A.bi_buf;
          }
          A.bi_buf = 0;
          A.bi_valid = 0;
        }
        function x(A, e, t, n) {
          var i = e * 2;
          var r = t * 2;
          return A[i] < A[r] || (A[i] === A[r] && n[e] <= n[t]);
        }
        function R(A, e, t) {
          for (
            var n = A.heap[t], i = t << 1;
            i <= A.heap_len &&
            (i < A.heap_len && x(e, A.heap[i + 1], A.heap[i], A.depth) && i++,
            !x(e, n, A.heap[i], A.depth));
          ) {
            A.heap[t] = A.heap[i];
            t = i;
            i <<= 1;
          }
          A.heap[t] = n;
        }
        function G(A, e, t) {
          var n;
          var i;
          var o;
          var s;
          var a = 0;
          if (A.last_lit !== 0) {
            while (
              ((n =
                (A.pending_buf[A.d_buf + a * 2] << 8) |
                A.pending_buf[A.d_buf + a * 2 + 1]),
              (i = A.pending_buf[A.l_buf + a]),
              a++,
              n === 0
                ? Y(A, i, e)
                : (Y(A, (o = h[i]) + r + 1, e),
                  (s = B[o]) !== 0 && D(A, (i -= w[o]), s),
                  Y(A, (o = f(--n)), t),
                  (s = c[o]) !== 0 && D(A, (n -= d[o]), s)),
              a < A.last_lit)
            );
          }
          Y(A, 256, e);
        }
        function b(A, e) {
          var t;
          var n;
          var i;
          var r = e.dyn_tree;
          var o = e.stat_desc.static_tree;
          var s = e.stat_desc.has_stree;
          var B = e.stat_desc.elems;
          var c = -1;
          A.heap_len = 0;
          A.heap_max = 573;
          t = 0;
          for (; t < B; t++) {
            if (r[t * 2] !== 0) {
              A.heap[++A.heap_len] = c = t;
              A.depth[t] = 0;
            } else {
              r[t * 2 + 1] = 0;
            }
          }
          while (A.heap_len < 2) {
            r[(i = A.heap[++A.heap_len] = c < 2 ? ++c : 0) * 2] = 1;
            A.depth[i] = 0;
            A.opt_len--;
            if (s) {
              A.static_len -= o[i * 2 + 1];
            }
          }
          e.max_code = c;
          t = A.heap_len >> 1;
          for (; t >= 1; t--) {
            R(A, r, t);
          }
          for (
            i = B;
            (t = A.heap[1]),
              (A.heap[1] = A.heap[A.heap_len--]),
              R(A, r, 1),
              (n = A.heap[1]),
              (A.heap[--A.heap_max] = t),
              (A.heap[--A.heap_max] = n),
              (r[i * 2] = r[t * 2] + r[n * 2]),
              (A.depth[i] =
                (A.depth[t] >= A.depth[n] ? A.depth[t] : A.depth[n]) + 1),
              (r[t * 2 + 1] = r[n * 2 + 1] = i),
              (A.heap[1] = i++),
              R(A, r, 1),
              A.heap_len >= 2;
          );
          A.heap[--A.heap_max] = A.heap[1];
          (function (A, e) {
            var t;
            var n;
            var i;
            var r;
            var o;
            var s;
            var B = e.dyn_tree;
            var c = e.max_code;
            var g = e.stat_desc.static_tree;
            var E = e.stat_desc.has_stree;
            var Q = e.stat_desc.extra_bits;
            var u = e.stat_desc.extra_base;
            var l = e.stat_desc.max_length;
            var h = 0;
            for (r = 0; r <= a; r++) {
              A.bl_count[r] = 0;
            }
            B[A.heap[A.heap_max] * 2 + 1] = 0;
            t = A.heap_max + 1;
            for (; t < 573; t++) {
              if (l < (r = B[B[(n = A.heap[t]) * 2 + 1] * 2 + 1] + 1)) {
                r = l;
                h++;
              }
              B[n * 2 + 1] = r;
              if (!(c < n)) {
                A.bl_count[r]++;
                o = 0;
                if (u <= n) {
                  o = Q[n - u];
                }
                s = B[n * 2];
                A.opt_len += s * (r + o);
                if (E) {
                  A.static_len += s * (g[n * 2 + 1] + o);
                }
              }
            }
            if (h !== 0) {
              do {
                for (r = l - 1; A.bl_count[r] === 0;) {
                  r--;
                }
                A.bl_count[r]--;
                A.bl_count[r + 1] += 2;
                A.bl_count[l]--;
                h -= 2;
              } while (h > 0);
              for (r = l; r !== 0; r--) {
                for (n = A.bl_count[r]; n !== 0;) {
                  if (!(c < (i = A.heap[--t]))) {
                    if (B[i * 2 + 1] !== r) {
                      A.opt_len += (r - B[i * 2 + 1]) * B[i * 2];
                      B[i * 2 + 1] = r;
                    }
                    n--;
                  }
                }
              }
            }
          })(A, e);
          y(r, c, A.bl_count);
        }
        function S(A, e, t) {
          var n;
          var i;
          var r = -1;
          var o = e[1];
          var s = 0;
          var a = 7;
          var B = 4;
          if (o === 0) {
            a = 138;
            B = 3;
          }
          e[(t + 1) * 2 + 1] = 65535;
          n = 0;
          for (; n <= t; n++) {
            i = o;
            o = e[(n + 1) * 2 + 1];
            if (!(++s < a) || i !== o) {
              if (s < B) {
                A.bl_tree[i * 2] += s;
              } else if (i !== 0) {
                if (i !== r) {
                  A.bl_tree[i * 2]++;
                }
                A.bl_tree[32]++;
              } else if (s <= 10) {
                A.bl_tree[34]++;
              } else {
                A.bl_tree[36]++;
              }
              r = i;
              B =
                (s = 0) === o
                  ? ((a = 138), 3)
                  : i === o
                    ? ((a = 6), 3)
                    : ((a = 7), 4);
            }
          }
        }
        function H(A, e, t) {
          var n;
          var i;
          var r = -1;
          var o = e[1];
          var s = 0;
          var a = 7;
          var B = 4;
          if (o === 0) {
            a = 138;
            B = 3;
          }
          n = 0;
          for (; n <= t; n++) {
            i = o;
            o = e[(n + 1) * 2 + 1];
            if (!(++s < a) || i !== o) {
              if (s < B) {
                while ((Y(A, i, A.bl_tree), --s != 0));
              } else if (i !== 0) {
                if (i !== r) {
                  Y(A, i, A.bl_tree);
                  s--;
                }
                Y(A, 16, A.bl_tree);
                D(A, s - 3, 2);
              } else if (s <= 10) {
                Y(A, 17, A.bl_tree);
                D(A, s - 3, 3);
              } else {
                Y(A, 18, A.bl_tree);
                D(A, s - 11, 7);
              }
              r = i;
              B =
                (s = 0) === o
                  ? ((a = 138), 3)
                  : i === o
                    ? ((a = 6), 3)
                    : ((a = 7), 4);
            }
          }
        }
        i(d);
        var v = false;
        function k(A, e, t, i) {
          D(A, 0 + (i ? 1 : 0), 3);
          (function (A, e, t, i) {
            T(A);
            F(A, t);
            F(A, ~t);
            n.arraySet(A.pending_buf, A.window, e, t, A.pending);
            A.pending += t;
          })(A, e, t);
        }
        t._tr_init = function (A) {
          if (!v) {
            (function () {
              var A;
              var e;
              var t;
              var n;
              var i;
              var r = new Array(16);
              for (n = t = 0; n < 28; n++) {
                w[n] = t;
                A = 0;
                for (; A < 1 << B[n]; A++) {
                  h[t++] = n;
                }
              }
              h[t - 1] = n;
              n = i = 0;
              for (; n < 16; n++) {
                d[n] = i;
                A = 0;
                for (; A < 1 << c[n]; A++) {
                  l[i++] = n;
                }
              }
              for (i >>= 7; n < s; n++) {
                d[n] = i << 7;
                A = 0;
                for (; A < 1 << (c[n] - 7); A++) {
                  l[256 + i++] = n;
                }
              }
              for (e = 0; e <= a; e++) {
                r[e] = 0;
              }
              for (A = 0; A <= 143;) {
                Q[A * 2 + 1] = 8;
                A++;
                r[8]++;
              }
              while (A <= 255) {
                Q[A * 2 + 1] = 9;
                A++;
                r[9]++;
              }
              while (A <= 279) {
                Q[A * 2 + 1] = 7;
                A++;
                r[7]++;
              }
              while (A <= 287) {
                Q[A * 2 + 1] = 8;
                A++;
                r[8]++;
              }
              y(Q, 287, r);
              A = 0;
              for (; A < s; A++) {
                u[A * 2 + 1] = 5;
                u[A * 2] = N(A, 5);
              }
              C = new p(Q, B, 257, o, a);
              I = new p(u, c, 0, s, a);
              M = new p(new Array(0), g, 0, 19, 7);
            })();
            v = true;
          }
          A.l_desc = new m(A.dyn_ltree, C);
          A.d_desc = new m(A.dyn_dtree, I);
          A.bl_desc = new m(A.bl_tree, M);
          A.bi_buf = 0;
          A.bi_valid = 0;
          U(A);
        };
        t._tr_stored_block = k;
        t._tr_flush_block = function (A, e, t, n) {
          var i;
          var o;
          var s = 0;
          if (A.level > 0) {
            if (A.strm.data_type === 2) {
              A.strm.data_type = (function (A) {
                var e;
                var t = 4093624447;
                for (e = 0; e <= 31; e++, t >>>= 1) {
                  if (t & 1 && A.dyn_ltree[e * 2] !== 0) {
                    return 0;
                  }
                }
                if (
                  A.dyn_ltree[18] !== 0 ||
                  A.dyn_ltree[20] !== 0 ||
                  A.dyn_ltree[26] !== 0
                ) {
                  return 1;
                }
                for (e = 32; e < r; e++) {
                  if (A.dyn_ltree[e * 2] !== 0) {
                    return 1;
                  }
                }
                return 0;
              })(A);
            }
            b(A, A.l_desc);
            b(A, A.d_desc);
            s = (function (A) {
              var e;
              S(A, A.dyn_ltree, A.l_desc.max_code);
              S(A, A.dyn_dtree, A.d_desc.max_code);
              b(A, A.bl_desc);
              e = 18;
              for (; e >= 3 && A.bl_tree[E[e] * 2 + 1] === 0; e--);
              A.opt_len += (e + 1) * 3 + 5 + 5 + 4;
              return e;
            })(A);
            i = (A.opt_len + 3 + 7) >>> 3;
            if ((o = (A.static_len + 3 + 7) >>> 3) <= i) {
              i = o;
            }
          } else {
            i = o = t + 5;
          }
          if (t + 4 <= i && e !== -1) {
            k(A, e, t, n);
          } else if (A.strategy === 4 || o === i) {
            D(A, 2 + (n ? 1 : 0), 3);
            G(A, Q, u);
          } else {
            D(A, 4 + (n ? 1 : 0), 3);
            (function (A, e, t, n) {
              var i;
              D(A, e - 257, 5);
              D(A, t - 1, 5);
              D(A, n - 4, 4);
              i = 0;
              for (; i < n; i++) {
                D(A, A.bl_tree[E[i] * 2 + 1], 3);
              }
              H(A, A.dyn_ltree, e - 1);
              H(A, A.dyn_dtree, t - 1);
            })(A, A.l_desc.max_code + 1, A.d_desc.max_code + 1, s + 1);
            G(A, A.dyn_ltree, A.dyn_dtree);
          }
          U(A);
          if (n) {
            T(A);
          }
        };
        t._tr_tally = function (A, e, t) {
          A.pending_buf[A.d_buf + A.last_lit * 2] = (e >>> 8) & 255;
          A.pending_buf[A.d_buf + A.last_lit * 2 + 1] = e & 255;
          A.pending_buf[A.l_buf + A.last_lit] = t & 255;
          A.last_lit++;
          if (e === 0) {
            A.dyn_ltree[t * 2]++;
          } else {
            A.matches++;
            e--;
            A.dyn_ltree[(h[t] + r + 1) * 2]++;
            A.dyn_dtree[f(e) * 2]++;
          }
          return A.last_lit === A.lit_bufsize - 1;
        };
        t._tr_align = function (A) {
          D(A, 2, 3);
          Y(A, 256, Q);
          (function (A) {
            if (A.bi_valid === 16) {
              F(A, A.bi_buf);
              A.bi_buf = 0;
              A.bi_valid = 0;
            } else if (A.bi_valid >= 8) {
              A.pending_buf[A.pending++] = A.bi_buf & 255;
              A.bi_buf >>= 8;
              A.bi_valid -= 8;
            }
          })(A);
        };
      },
      {
        "../utils/common": 41,
      },
    ],
    53: [
      function (A, e, t) {
        "use strict";

        e.exports = function () {
          this.input = null;
          this.next_in = 0;
          this.avail_in = 0;
          this.total_in = 0;
          this.output = null;
          this.next_out = 0;
          this.avail_out = 0;
          this.total_out = 0;
          this.msg = "";
          this.state = null;
          this.data_type = 2;
          this.adler = 0;
        };
      },
      {},
    ],
    54: [
      function (A, e, t) {
        (function (A) {
          (function (A, e) {
            "use strict";

            if (!A.setImmediate) {
              var t;
              var n;
              var r;
              var o;
              var s = 1;
              var a = {};
              var B = false;
              var c = A.document;
              var g = Object.getPrototypeOf && Object.getPrototypeOf(A);
              g = g && g.setTimeout ? g : A;
              t =
                {}.toString.call(A.process) === "[object process]"
                  ? function (A) {
                      i.nextTick(function () {
                        Q(A);
                      });
                    }
                  : (function () {
                        if (A.postMessage && !A.importScripts) {
                          var e = true;
                          var t = A.onmessage;
                          A.onmessage = function () {
                            e = false;
                          };
                          A.postMessage("", "*");
                          A.onmessage = t;
                          return e;
                        }
                      })()
                    ? ((o = "setImmediate$" + Math.random() + "$"),
                      A.addEventListener
                        ? A.addEventListener("message", u, false)
                        : A.attachEvent("onmessage", u),
                      function (e) {
                        A.postMessage(o + e, "*");
                      })
                    : A.MessageChannel
                      ? (((r = new MessageChannel()).port1.onmessage =
                          function (A) {
                            Q(A.data);
                          }),
                        function (A) {
                          r.port2.postMessage(A);
                        })
                      : c && "onreadystatechange" in c.createElement("script")
                        ? ((n = c.documentElement),
                          function (A) {
                            var e = c.createElement("script");
                            e.onreadystatechange = function () {
                              Q(A);
                              e.onreadystatechange = null;
                              n.removeChild(e);
                              e = null;
                            };
                            n.appendChild(e);
                          })
                        : function (A) {
                            setTimeout(Q, 0, A);
                          };
              g.setImmediate = function (A) {
                if (typeof A != "function") {
                  A = new Function("" + A);
                }
                for (
                  var e = new Array(arguments.length - 1), n = 0;
                  n < e.length;
                  n++
                ) {
                  e[n] = arguments[n + 1];
                }
                var i = {
                  callback: A,
                  args: e,
                };
                a[s] = i;
                t(s);
                return s++;
              };
              g.clearImmediate = E;
            }
            function E(A) {
              delete a[A];
            }
            function Q(A) {
              if (B) {
                setTimeout(Q, 0, A);
              } else {
                var e = a[A];
                if (e) {
                  B = true;
                  try {
                    (function (A) {
                      var e = A.callback;
                      var t = A.args;
                      switch (t.length) {
                        case 0:
                          e();
                          break;
                        case 1:
                          e(t[0]);
                          break;
                        case 2:
                          e(t[0], t[1]);
                          break;
                        case 3:
                          e(t[0], t[1], t[2]);
                          break;
                        default:
                          e.apply(undefined, t);
                      }
                    })(e);
                  } finally {
                    E(A);
                    B = false;
                  }
                }
              }
            }
            function u(e) {
              if (
                e.source === A &&
                typeof e.data == "string" &&
                e.data.indexOf(o) === 0
              ) {
                Q(+e.data.slice(o.length));
              }
            }
          })(typeof self == "undefined" ? (A === undefined ? this : A) : self);
        }).call(
          this,
          n !== undefined
            ? n
            : typeof self != "undefined"
              ? self
              : typeof window != "undefined"
                ? window
                : {},
        );
      },
      {},
    ],
  },
  {},
  [10],
)(10);
