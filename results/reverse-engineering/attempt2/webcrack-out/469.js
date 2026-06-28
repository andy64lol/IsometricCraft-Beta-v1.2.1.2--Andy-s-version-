/*! @source http://purl.eligrey.com/github/canvas-toBlob.js/blob/master/canvas-toBlob.js */
(function (A) {
  "use strict";

  var e;
  var t = A.Uint8Array;
  var n = A.HTMLCanvasElement;
  var i = n && n.prototype;
  var r = /\s*;\s*base64\s*(?:;|$)/i;
  var o = "toDataURL";
  function s(A) {
    var n;
    for (
      var i,
        r = A.length,
        o = new t(((r / 4) * 3) | 0),
        s = 0,
        a = 0,
        B = [0, 0],
        c = 0,
        g = 0;
      r--;
    ) {
      i = A.charCodeAt(s++);
      if ((n = e[i - 43]) !== 255 && n !== undefined) {
        B[1] = B[0];
        B[0] = i;
        g = (g << 6) | n;
        if (++c === 4) {
          o[a++] = g >>> 16;
          if (B[1] !== 61) {
            o[a++] = g >>> 8;
          }
          if (B[0] !== 61) {
            o[a++] = g;
          }
          c = 0;
        }
      }
    }
    return o;
  }
  if (t) {
    e = new t([
      62, -1, -1, -1, 63, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, -1, -1, -1, 0,
      -1, -1, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
      18, 19, 20, 21, 22, 23, 24, 25, -1, -1, -1, -1, -1, -1, 26, 27, 28, 29,
      30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
      48, 49, 50, 51,
    ]);
  }
  if (!!n && (!i.toBlob || !i.toBlobHD)) {
    i.toBlob ||= function (A, e) {
      e ||= "image/png";
      if (this.mozGetAsFile) {
        A(this.mozGetAsFile("canvas", e));
      } else if (this.msToBlob && /^\s*image\/png\s*(?:$|;)/i.test(e)) {
        A(this.msToBlob());
      } else {
        var n;
        var i = Array.prototype.slice.call(arguments, 1);
        var a = this[o].apply(this, i);
        var B = a.indexOf(",");
        var c = a.substring(B + 1);
        var g = r.test(a.substring(0, B));
        if (Blob.fake) {
          (n = new Blob()).encoding = g ? "base64" : "URI";
          n.data = c;
          n.size = c.length;
        } else if (t) {
          n = g
            ? new Blob([s(c)], {
                type: e,
              })
            : new Blob([decodeURIComponent(c)], {
                type: e,
              });
        }
        A(n);
      }
    };
    if (!i.toBlobHD && i.toDataURLHD) {
      i.toBlobHD = function () {
        o = "toDataURLHD";
        var A = this.toBlob();
        o = "toDataURL";
        return A;
      };
    } else {
      i.toBlobHD = i.toBlob;
    }
  }
})(
  (typeof self != "undefined" && self) ||
    (typeof window != "undefined" && window) ||
    this.content ||
    this,
);
