require("./2.js");
const n = require("./306.js");
function i(A, e, t) {
  return Math.min(Math.max(A, e), t);
}
class r {
  constructor(A, e, t, i, r, o) {
    var g;
    if (t == null) {
      t = "";
    }
    if (i == null) {
      i = {};
    }
    this.runtime = o;
    this.src = t;
    this.duration = t.duration;
    this.originAudioName = "";
    this.volume = i.volume ?? 1;
    this.speed = i.speed ?? 1;
    this.pitch = i.pitch ?? 0;
    this.pan = i.pan ?? 0;
    this.looping = (g = i.looping) !== null && g !== undefined && g;
    this.startPosition = i.startPosition ?? 0;
    this.endPosition = i.endPosition ?? Infinity;
    this.loopStartPosition = i.loopStartPosition ?? 0;
    this.loopEndPosition = i.loopEndPosition ?? Infinity;
    this.resumeSpot = 0;
    this.paused = false;
    this.notPlaying = true;
    this.parent = r;
    this._audioNode = null;
    this._audioContext = A;
    this._audioGroup = e;
    this._audioPanner = this._audioContext.createPanner();
    this._audioGainNode = this._audioContext.createGain();
    this._audioAnalyzerNode = this._audioContext.createAnalyser();
    this._audioPanner.panningModel = "equalpower";
    this._audioGainNode.gain.value = 1;
    this._audioGainNode.connect(this._audioPanner);
    this._audioPanner.connect(this._audioAnalyzerNode);
    this._audioAnalyzerNode.connect(r.audioGlobalVolumeNode);
    this._originalConfig = i;
    this._playingSrc = null;
    this._timer = new n(o, A);
    this._disposed = false;
  }
  play(A) {
    if (!this.src) {
      throw "Cannot play an empty audio source";
    }
    try {
      if (this._audioNode) {
        this._audioNode.onended = null;
        this._audioNode.stop();
      }
    } catch (A) {
    } finally {
      this._audioNode = null;
    }
    const e = this._audioContext.createBufferSource();
    this._audioNode = e;
    this.update();
    e.buffer = this.src;
    e.connect(this._audioGainNode);
    this._playingSrc = e.buffer;
    if (this.paused) {
      this.resumeSpot = this.getTimePosition();
      this._timer.start();
    } else {
      this._timer.reset();
      this._timer.setTime(i(A ?? this.startPosition, 0, this.duration) * 1000);
      this._timer.start();
    }
    let t = this.resumeSpot;
    let n = this.endPosition;
    if (this.paused) {
      this.paused = false;
    } else {
      t = A ?? this.startPosition;
    }
    if (this.looping) {
      n = this.loopEndPosition;
    }
    this.notPlaying = false;
    const r = i(n - t, 0, this.duration);
    if (r < 1 / this.src.sampleRate) {
      this._onNodeStop(true);
    } else {
      e.start(0, i(t, 0, this.duration), r);
      e.onended = () => {
        this._onNodeStop();
      };
    }
  }
  stop() {
    this.notPlaying = true;
    this.paused = false;
    this._timer.stop();
    try {
      if (this._audioNode) {
        this._audioNode.stop();
      }
    } catch (A) {
    } finally {
      this._audioNode = null;
    }
  }
  pause() {
    if (this._audioNode) {
      this.paused = true;
      this.notPlaying = true;
      this._timer.pause();
      this._audioNode.onended = null;
      this._audioNode.stop();
      this._audioNode = null;
    }
  }
  update() {
    if (!this._audioNode) {
      return;
    }
    const A = this._audioNode;
    const e = this._audioGroup;
    const t = this._audioGainNode;
    const n = this._audioPanner;
    A.playbackRate.value = this.speed * Math.pow(2, this.pitch / 1200);
    t.gain.value = this.volume;
    A.playbackRate.value *= e.globalSpeed * Math.pow(2, e.globalPitch / 1200);
    t.gain.value *= e.globalVolume;
    this._timer.speed = A.playbackRate.value;
    const r = i(this.pan + e.globalPan, -1, 1);
    n.positionX.value = r;
    n.positionY.value = 0;
    n.positionZ.value = 1 - Math.abs(r);
  }
  dispose() {
    this._disposed = true;
    this._timer.dispose();
    this.stop();
  }
  clone() {
    return new r(
      this._audioContext,
      this._audioGroup,
      this.src,
      this._originalConfig,
      this.parent,
      this.runtime,
    );
  }
  reverse() {
    if (!this.src) {
      throw "Cannot reverse an empty audio source";
    }
    const A = this.src;
    const e = this._audioContext.createBuffer(
      A.numberOfChannels,
      A.length,
      A.sampleRate,
    );
    for (let t = 0; t < A.numberOfChannels; t++) {
      const n = A.getChannelData(t);
      const i = e.getChannelData(t);
      for (let e = 0; e < A.length; e++) {
        i[e] = n[A.length - 1 - e];
      }
    }
    this.src = e;
  }
  setTimePosition(A) {
    if (!this._audioNode && !this.paused) {
      return;
    }
    A = i(A, 0, this._getActiveSource().duration);
    if (this.paused) {
      this._timer.setTime(A * 1000);
    } else {
      this._timer.setTime(A * 1000);
      this.play(A);
    }
  }
  getVolume() {
    const A = this._audioAnalyzerNode;
    const e = A.frequencyBinCount;
    const t = new Uint8Array(e);
    A.getByteTimeDomainData(t);
    let n = 0;
    for (let A = 0; A < e; A++) {
      const e = t[A] / 128 - 1;
      n += e * e;
    }
    return Math.sqrt(n / e);
  }
  getFrequency() {
    const A = this._audioAnalyzerNode;
    const e = this._getActiveSource();
    const t = A.frequencyBinCount;
    const n = new Uint8Array(t);
    A.getByteFrequencyData(n);
    let i = 0;
    for (let A = 1; A < t; A++) {
      if (n[A] > n[i]) {
        i = A;
      }
    }
    return (i * (e.sampleRate / 2)) / t;
  }
  getTimePosition() {
    const A = this._getActiveSource();
    return i(this._timer.getTime(true), 0, A.duration);
  }
  _getActiveSource() {
    if (this._audioNode) {
      return this._playingSrc;
    } else {
      return this.src;
    }
  }
  _onNodeStop(A) {
    if (!this.paused && this._audioNode) {
      if (A || !this.looping || this.notPlaying) {
        this._audioNode.onended = null;
        this.notPlaying = true;
        this._audioNode = null;
        this._timer.stop();
      } else {
        this.play(this.loopStartPosition || 0);
      }
    }
  }
}
module.exports.Helper = class {
  constructor(A) {
    this.runtime = A;
    this.audioGroups = {};
    this.audioContext = new AudioContext();
    this.audioGlobalVolumeNode = this.audioContext.createGain();
    this.audioGlobalVolumeNode.gain.value = 1;
    this.audioGlobalVolumeNode.connect(this.audioContext.destination);
  }
  AddAudioGroup(A, e, t) {
    if (e == null) {
      e = {};
    }
    this.audioGroups[A] = {
      id: A,
      sources: t == null ? {} : t,
      globalVolume: e.globalVolume == null ? 1 : e.globalVolume,
      globalSpeed: e.globalSpeed == null ? 1 : e.globalSpeed,
      globalPitch: e.globalPitch == null ? 0 : e.globalPitch,
      globalPan: e.globalPan == null ? 0 : e.globalPan,
    };
    return this.audioGroups[A];
  }
  DeleteAudioGroup(A) {
    const e = this.audioGroups[A];
    if (e) {
      this.DisposeAudioGroupSources(e);
      delete this.audioGroups[A];
    }
  }
  GetAudioGroup(A) {
    return this.audioGroups[A];
  }
  GetAllAudioGroups() {
    return Object.values(this.audioGroups);
  }
  UpdateAudioGroupSources(A) {
    const e = this.GrabAllGrabAudioSources(A);
    for (let A = 0; A < e.length; A++) {
      e[A].update();
    }
  }
  DisposeAudioGroupSources(A) {
    const e = this.GrabAllGrabAudioSources(A);
    for (let A = 0; A < e.length; A++) {
      e[A].dispose();
    }
  }
  AppendAudioSource(A, e, t, n) {
    const i = typeof A == "string" ? this.GetAudioGroup(A) : A;
    if (i) {
      i.sources[e] = new r(this.audioContext, i, t, n, this, this.runtime);
      return i.sources[e];
    }
  }
  RemoveAudioSource(A, e) {
    const t = typeof A == "string" ? this.GetAudioGroup(A) : A;
    if (!t) {
      return;
    }
    const n = t.sources[e];
    if (n) {
      n.dispose();
      delete t.sources[e];
    }
  }
  GrabAudioSource(A, e) {
    const t = typeof A == "string" ? this.GetAudioGroup(A) : A;
    if (t) {
      return t.sources[e];
    }
  }
  GrabAllGrabAudioSources(A) {
    const e = typeof A == "string" ? this.GetAudioGroup(A) : A;
    if (e) {
      return Object.values(e.sources);
    } else {
      return [];
    }
  }
  FindSoundBySoundId(A, e) {
    for (let t = 0; t < A.length; t++) {
      const n = A[t];
      if (n.soundId == e) {
        return n;
      }
    }
    return null;
  }
  FindSoundByName(A, e) {
    for (let t = 0; t < A.length; t++) {
      const n = A[t];
      if (n.name == e) {
        return n;
      }
    }
    return null;
  }
  Clamp(A, e, t) {
    return Math.min(Math.max(A, e), t);
  }
};
module.exports.AudioSource = r;
