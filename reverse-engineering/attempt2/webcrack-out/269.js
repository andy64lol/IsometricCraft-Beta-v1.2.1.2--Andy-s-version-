const n = require("./6.js");
const i = require("./2.js");
const r = require("./7.js");
const o = require("./42.js");
class s {
  constructor(A) {
    this.runtime = A;
    this.waitingSounds = {};
    this.stopAllSounds = this.stopAllSounds.bind(this);
    this._stopWaitingSoundsForTarget =
      this._stopWaitingSoundsForTarget.bind(this);
    this._clearEffectsForAllTargets =
      this._clearEffectsForAllTargets.bind(this);
    if (this.runtime) {
      this.runtime.on("PROJECT_STOP_ALL", this.stopAllSounds);
      this.runtime.on("PROJECT_STOP_ALL", this._clearEffectsForAllTargets);
      this.runtime.on("STOP_FOR_TARGET", this._stopWaitingSoundsForTarget);
      this.runtime.on("PROJECT_START", this._clearEffectsForAllTargets);
    }
    this._onTargetCreated = this._onTargetCreated.bind(this);
    if (this.runtime) {
      A.on("targetWasCreated", this._onTargetCreated);
    }
  }
  static get STATE_KEY() {
    return "Scratch.sound";
  }
  static get DEFAULT_SOUND_STATE() {
    return {
      effects: {
        pitch: 0,
        pan: 0,
      },
    };
  }
  static get MIDI_NOTE_RANGE() {
    return {
      min: 36,
      max: 96,
    };
  }
  static get BEAT_RANGE() {
    return {
      min: 0,
      max: 100,
    };
  }
  static get TEMPO_RANGE() {
    return {
      min: 20,
      max: 500,
    };
  }
  static get EFFECT_RANGE() {
    return {
      pitch: {
        min: -360,
        max: 360,
      },
      pan: {
        min: -100,
        max: 100,
      },
    };
  }
  static get LARGER_EFFECT_RANGE() {
    return {
      pitch: {
        min: -1000,
        max: 1000,
      },
      pan: {
        min: -100,
        max: 100,
      },
    };
  }
  _getSoundState(A) {
    let e = A.getCustomState(s.STATE_KEY);
    if (!e) {
      e = r.simple(s.DEFAULT_SOUND_STATE);
      A.setCustomState(s.STATE_KEY, e);
      A.soundEffects = e.effects;
    }
    return e;
  }
  _onTargetCreated(A, e) {
    if (e) {
      const t = e.getCustomState(s.STATE_KEY);
      if (t && A) {
        A.setCustomState(s.STATE_KEY, r.simple(t));
        this._syncEffectsForTarget(A);
      }
    }
  }
  getPrimitives() {
    return {
      sound_play: this.playSound,
      sound_playallsounds:
        this.playSoundAllLolOpAOIUHFoiubea87fge87iufwhef87wye87fn,
      sound_playuntildone: this.playSoundAndWait,
      sound_stop: this.stopSpecificSound,
      sound_stopallsounds: this.stopAllSounds,
      sound_seteffectto: this.setEffect,
      sound_changeeffectby: this.changeEffect,
      sound_cleareffects: this.clearEffects,
      sound_sounds_menu: this.soundsMenu,
      sound_beats_menu: this.beatsMenu,
      sound_effects_menu: this.effectsMenu,
      sound_setvolumeto: this.setVolume,
      sound_changevolumeby: this.changeVolume,
      sound_volume: this.getVolume,
      sound_isSoundPlaying: this.isSoundPlaying,
      sound_getEffectValue: this.getEffectValue,
      sound_getLength: this.getLength,
      sound_set_stop_fadeout_to: this.setStopFadeout,
      sound_play_at_seconds: this.playAtSeconds,
      sound_play_at_seconds_until_done: this.playAtSecondsAndWait,
      sound_getSoundVolume: this.currentSoundVolume,
    };
  }
  getMonitored() {
    return {
      sound_volume: {
        isSpriteSpecific: true,
        getId: (A) => `${A}_volume`,
      },
      sound_getEffectValue: {
        isSpriteSpecific: true,
        getId: (A, e) => o(`${A}_soundgetEffectValue`, e),
      },
    };
  }
  currentSoundVolume(A, e) {}
  playAtSeconds(A, e) {
    const t = i.toNumber(A.VALUE);
    if (!(t < 0)) {
      this._playSoundAtTimePosition(
        {
          sound: i.toString(A.SOUND_MENU),
          seconds: t,
        },
        e,
        true,
      );
    }
  }
  playAtSecondsAndWait(A, e) {
    const t = i.toNumber(A.VALUE);
    if (!(t < 0)) {
      return this._playSoundAtTimePosition(
        {
          sound: i.toString(A.SOUND_MENU),
          seconds: t,
        },
        e,
        true,
      );
    }
  }
  _playSoundAtTimePosition(A, e, t) {
    let n = A.sound;
    let i = A.seconds;
    const r = this._getSoundIndex(n, e);
    if (r >= 0) {
      const A = e.target;
      const n = A.sprite;
      const o = n.sounds[r].soundId;
      if (n.soundBank) {
        if (t === true) {
          this._addWaitingSound(A.id, o);
        } else {
          this._removeWaitingSound(A.id, o);
        }
        return n.soundBank.playSound(A, o, i);
      }
    }
  }
  setStopFadeout(A, e) {
    const t = i.toString(A.SOUND_MENU);
    const n = this._getSoundIndex(t, e);
    if (n < 0) {
      return;
    }
    const r = e.target.sprite;
    if (!r) {
      return;
    }
    if (!r.sounds) {
      return;
    }
    const o = r.sounds[n].soundId;
    const s = r.soundBank;
    if (!s) {
      return;
    }
    const a = i.toNumber(A.VALUE);
    s.soundPlayers[o].stopFadeDecay = a <= 0 ? 0 : a;
  }
  getEffectValue(A, e) {
    const t = e.target.soundEffects;
    if (!t) {
      return 0;
    }
    const n = i.toString(A.EFFECT).toLowerCase();
    if (!t.hasOwnProperty(n)) {
      return 0;
    }
    return i.toNumber(t[n]);
  }
  isSoundPlaying(A, e) {
    const t = this._getSoundIndex(A.SOUND_MENU, e);
    if (t < 0) {
      return false;
    }
    const n = e.target.sprite;
    if (!n) {
      return false;
    }
    const i = n.sounds[t].soundId;
    const r = n.soundBank;
    if (!r) {
      return false;
    }
    const o = r.soundPlayers;
    return !!o && !!o.hasOwnProperty(i) && o[i].isPlaying == 1;
  }
  getLength(A, e) {
    const t = this._getSoundIndex(A.SOUND_MENU, e);
    if (t < 0) {
      return 0;
    }
    const n = e.target.sprite;
    if (!n) {
      return 0;
    }
    const r = n.sounds[t].soundId;
    const o = n.soundBank;
    if (!o) {
      return 0;
    }
    const s = o.soundPlayers;
    if (!s) {
      return 0;
    }
    if (!s.hasOwnProperty(r)) {
      return 0;
    }
    const a = s[r].buffer;
    if (a) {
      return i.toNumber(a.duration);
    } else {
      return 0;
    }
  }
  stopSpecificSound(A, e) {
    const t = this._getSoundIndex(A.SOUND_MENU, e);
    if (t < 0) {
      return;
    }
    const n = e.target;
    const i = n.sprite;
    if (!i) {
      return;
    }
    const r = i.sounds[t].soundId;
    const o = i.soundBank;
    if (o) {
      o.stop(n, r);
    }
  }
  playSound(A, e) {
    this._playSound(A, e);
  }
  playSoundAndWait(A, e) {
    return this._playSound(A, e, true);
  }
  _playSound(A, e, t) {
    const n = this._getSoundIndex(A.SOUND_MENU, e);
    if (n >= 0) {
      const A = e.target;
      const i = A.sprite;
      const r = i.sounds[n].soundId;
      if (i.soundBank) {
        if (t === true) {
          this._addWaitingSound(A.id, r);
        } else {
          this._removeWaitingSound(A.id, r);
        }
        return i.soundBank.playSound(A, r);
      }
    }
  }
  _addWaitingSound(A, e) {
    this.waitingSounds[A] ||= new Set();
    this.waitingSounds[A].add(e);
  }
  _removeWaitingSound(A, e) {
    if (this.waitingSounds[A]) {
      this.waitingSounds[A].delete(e);
    }
  }
  _getSoundIndex(A, e) {
    const t = e.target.sprite.sounds.length;
    if (t === 0) {
      return -1;
    }
    const i = this.getSoundIndexByName(A, e);
    if (i !== -1) {
      return i;
    }
    const r = parseInt(A, 10);
    if (isNaN(r)) {
      return -1;
    } else {
      return n.wrapClamp(r - 1, 0, t - 1);
    }
  }
  getSoundIndexByName(A, e) {
    const t = e.target.sprite.sounds;
    for (let e = 0; e < t.length; e++) {
      if (t[e].name === A) {
        return e;
      }
    }
    return -1;
  }
  stopAllSounds() {
    if (this.runtime.targets === null) {
      return;
    }
    const A = this.runtime.targets;
    for (let e = 0; e < A.length; e++) {
      this._stopAllSoundsForTarget(A[e]);
    }
  }
  playSoundAllLolOpAOIUHFoiubea87fge87iufwhef87wye87fn(A, e) {
    const t = e.target;
    const n = t.sprite;
    if (n) {
      for (let A = 0; A < n.sounds.length; A++) {
        const e = n.sounds[A].soundId;
        if (n.soundBank) {
          n.soundBank.playSound(t, e);
        }
      }
    }
  }
  _stopAllSoundsForTarget(A) {
    if (A.sprite.soundBank) {
      A.sprite.soundBank.stopAllSounds(A);
      if (this.waitingSounds[A.id]) {
        this.waitingSounds[A.id].clear();
      }
    }
  }
  _stopWaitingSoundsForTarget(A) {
    if (A.sprite.soundBank && this.waitingSounds[A.id]) {
      for (const e of this.waitingSounds[A.id].values()) {
        A.sprite.soundBank.stop(A, e);
      }
      this.waitingSounds[A.id].clear();
    }
  }
  setEffect(A, e) {
    return this._updateEffect(A, e, false);
  }
  changeEffect(A, e) {
    return this._updateEffect(A, e, true);
  }
  _updateEffect(A, e, t) {
    const r = i.toString(A.EFFECT).toLowerCase();
    const o = i.toNumber(A.VALUE);
    const a = this._getSoundState(e.target);
    if (!a.effects.hasOwnProperty(r)) {
      return;
    }
    if (t) {
      a.effects[r] += o;
    } else {
      a.effects[r] = o;
    }
    const B = this.runtime.runtimeOptions.miscLimits;
    const c = B ? s.EFFECT_RANGE[r] : s.LARGER_EFFECT_RANGE[r];
    const g = c.min;
    const E = c.max;
    a.effects[r] = n.clamp(a.effects[r], g, E);
    this._syncEffectsForTarget(e.target);
    if (B) {
      return Promise.resolve();
    }
    this.runtime.requestRedraw();
  }
  _syncEffectsForTarget(A) {
    if (A && A.sprite.soundBank) {
      A.soundEffects = this._getSoundState(A).effects;
      A.sprite.soundBank.setEffects(A);
    }
  }
  clearEffects(A, e) {
    this._clearEffectsForTarget(e.target);
  }
  _clearEffectsForTarget(A) {
    const e = this._getSoundState(A);
    for (const A in e.effects) {
      if (e.effects.hasOwnProperty(A)) {
        e.effects[A] = 0;
      }
    }
    this._syncEffectsForTarget(A);
  }
  _clearEffectsForAllTargets() {
    if (this.runtime.targets === null) {
      return;
    }
    const A = this.runtime.targets;
    for (let e = 0; e < A.length; e++) {
      this._clearEffectsForTarget(A[e]);
    }
  }
  setVolume(A, e) {
    const t = i.toNumber(A.VOLUME);
    return this._updateVolume(t, e.target);
  }
  changeVolume(A, e) {
    const t = i.toNumber(A.VOLUME) + e.target.volume;
    return this._updateVolume(t, e.target);
  }
  _updateVolume(A, e) {
    A = n.clamp(A, 0, 100);
    e.volume = A;
    this._syncEffectsForTarget(e);
    if (this.runtime.runtimeOptions.miscLimits) {
      return Promise.resolve();
    }
    this.runtime.requestRedraw();
  }
  getVolume(A, e) {
    return e.target.volume;
  }
  soundsMenu(A) {
    return A.SOUND_MENU;
  }
  beatsMenu(A) {
    return A.BEATS;
  }
  effectsMenu(A) {
    return A.EFFECT;
  }
}
module.exports = s;
