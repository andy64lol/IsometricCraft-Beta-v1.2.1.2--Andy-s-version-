/**
 * @file scratch-audio-engine.js
 * @tier engine
 * @origin webpack module 544.js (webcrack-extracted)
 *
 * scratch-audioengine. Wraps the Web Audio API context, manages sound effects and music playback for the project.
 */
import r from "../reverse-engineering/attempt2/webcrack-out/545.js";
import o from "../reverse-engineering/attempt2/webcrack-out/59.js";
import s from "../reverse-engineering/attempt2/webcrack-out/547.js";
import a from "../reverse-engineering/attempt2/webcrack-out/548.js";
import B from "../reverse-engineering/attempt2/webcrack-out/550.js";
import c from "../reverse-engineering/attempt2/webcrack-out/551.js";
import g from "../reverse-engineering/attempt2/webcrack-out/552.js";
import E from "../reverse-engineering/attempt2/webcrack-out/553.js";
import Q from "../reverse-engineering/attempt2/webcrack-out/554.js";
import u from "../reverse-engineering/attempt2/webcrack-out/145.js";
import l from "../reverse-engineering/attempt2/webcrack-out/555.js";

function n(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return i(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return i(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function i(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
export default class {
  constructor(
    A = (() => {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) {
        throw new Error("Browser does not support AudioContext");
      }
      return new A();
    })(),
  ) {
    this.audioContext = A;
    this.inputNode = this.audioContext.createGain();
    this.inputNode.connect(this.audioContext.destination);
    this.audioBuffers = {};
    this.loudness = null;
    this.effects = [E, Q, u];
    r(this.audioContext);
  }
  get currentTime() {
    return this.audioContext.currentTime;
  }
  get EFFECT_NAMES() {
    return {
      pitch: "pitch",
      pan: "pan",
    };
  }
  get DECAY_DURATION() {
    return 0.025;
  }
  get DECAY_WAIT() {
    return 0.05;
  }
  getInputNode() {
    return this.inputNode;
  }
  _decodeSound(A) {
    const e = A.data.buffer.slice(0);
    const t = s();
    var n;
    var i;
    return ((n = this.audioContext),
    (i = e),
    n.decodeAudioData.length === 1
      ? n.decodeAudioData(i)
      : new Promise((A, e) => {
          n.decodeAudioData(
            i,
            (e) => A(e),
            (A) => e(A),
          );
        }))
      .catch(() => {
        if (A.data.length === 0) {
          return this._emptySound();
        }
        const e = A.data.buffer.slice(0);
        return new a(this.audioContext)
          .decode(e)
          .catch(() => this._emptySound());
      })
      .then(
        (A) => [t, A],
        (A) => {
          o.warn("audio data could not be decoded", A);
        },
      );
  }
  _emptySound() {
    return this.audioContext.createBuffer(1, 1, this.audioContext.sampleRate);
  }
  decodeSound(A) {
    return this._decodeSound(A).then((A) => {
      let e = n(A, 2);
      let t = e[0];
      let i = e[1];
      this.audioBuffers[t] = i;
      return t;
    });
  }
  decodeSoundPlayer(A) {
    return this._decodeSound(A).then((A) => {
      let e = n(A, 2);
      let t = e[0];
      let i = e[1];
      return new c(this, {
        id: t,
        buffer: i,
      });
    });
  }
  getLoudness() {
    this.loudness ||= new B(this.audioContext);
    return this.loudness.getLoudness();
  }
  createEffectChain() {
    const A = new g(this, this.effects);
    A.connect(this);
    return A;
  }
  createBank() {
    return new l(this, this.createEffectChain());
  }
};
