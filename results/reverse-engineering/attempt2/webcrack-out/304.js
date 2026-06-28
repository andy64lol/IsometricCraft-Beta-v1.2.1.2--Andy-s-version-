const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
const o = new (require("./305.js").Helper)();
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.helper = o;
    this.helper.runtime = this.runtime;
    this.runtime.on("PROJECT_STOP_ALL", () => {
      for (const A in o.audioGroups) {
        const e = o.GetAudioGroup(A);
        for (const A in e.sources) {
          e.sources[A].stop();
        }
      }
    });
    this.runtime.registerExtensionAudioContext(
      "jgExtendedAudio",
      this.helper.audioContext,
      this.helper.audioGlobalVolumeNode,
    );
  }
  deserialize(A) {
    for (const A in o.audioGroups) {
      o.DeleteAudioGroup(A);
    }
    o.audioGroups = {};
    for (const e of A) {
      o.AddAudioGroup(e.id, e);
    }
  }
  serialize() {
    return o.GetAllAudioGroups().map((A) => ({
      id: A.id,
      sources: {},
      globalVolume: A.globalVolume,
      globalSpeed: A.globalSpeed,
      globalPitch: A.globalPitch,
      globalPan: A.globalPan,
    }));
  }
  orderCategoryBlocks(A) {
    const e = {
      create: A[0],
      delete: A[1],
    };
    const t = A[2];
    A.splice(0, 3);
    const n = o
      .GetAllAudioGroups()
      .map((A) => t.replace("{audioGroupId}", A.id));
    if (n.length) {
      n.reverse();
      n.push(e.delete);
      n.push(e.create);
      return (A = n.reverse().concat(A));
    } else {
      return [e.create];
    }
  }
  getInfo() {
    return {
      id: "jgExtendedAudio",
      name: "Sound Systems",
      color1: "#E256A1",
      color2: "#D33388",
      isDynamic: true,
      orderBlocks: this.orderCategoryBlocks,
      blocks: [
        {
          opcode: "createAudioGroup",
          text: "New Audio Group",
          blockType: n.BUTTON,
        },
        {
          opcode: "deleteAudioGroup",
          text: "Remove an Audio Group",
          blockType: n.BUTTON,
        },
        {
          opcode: "audioGroupGet",
          text: "[AUDIOGROUP]",
          blockType: n.REPORTER,
          arguments: {
            AUDIOGROUP: {
              menu: "audioGroup",
              defaultValue: "{audioGroupId}",
              type: i.STRING,
            },
          },
        },
        {
          text: "Operations",
          blockType: n.LABEL,
        },
        {
          opcode: "audioGroupSetVolumeSpeedPitchPan",
          text: "set [AUDIOGROUP] [VSPP] to [VALUE]%",
          blockType: n.COMMAND,
          arguments: {
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
            VSPP: {
              type: i.STRING,
              menu: "vspp",
              defaultValue: "",
            },
            VALUE: {
              type: i.NUMBER,
              defaultValue: 100,
            },
          },
        },
        {
          opcode: "audioGroupGetModifications",
          text: "[AUDIOGROUP] [OPTION]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
            OPTION: {
              type: i.STRING,
              menu: "audioGroupOptions",
              defaultValue: "",
            },
          },
        },
        "---",
        {
          opcode: "audioSourceCreate",
          text: "[CREATEOPTION] audio source named [NAME] in [AUDIOGROUP]",
          blockType: n.COMMAND,
          arguments: {
            CREATEOPTION: {
              type: i.STRING,
              menu: "createOptions",
              defaultValue: "",
            },
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
          },
        },
        {
          opcode: "audioSourceDuplicate",
          text: "duplicate audio source from [NAME] to [COPY] in [AUDIOGROUP]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            COPY: {
              type: i.STRING,
              defaultValue: "AudioSource2",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
          },
        },
        {
          opcode: "audioSourceReverse",
          text: "reverse audio source used in [NAME] in [AUDIOGROUP]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            COPY: {
              type: i.STRING,
              defaultValue: "AudioSource2",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
          },
        },
        {
          opcode: "audioSourceDeleteAll",
          text: "[DELETEOPTION] all audio sources in [AUDIOGROUP]",
          blockType: n.COMMAND,
          arguments: {
            DELETEOPTION: {
              type: i.STRING,
              menu: "deleteOptions",
              defaultValue: "",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
          },
        },
        "---",
        {
          opcode: "audioSourceSetScratch",
          text: "set audio source [NAME] in [AUDIOGROUP] to use [SOUND]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
            SOUND: {
              type: i.STRING,
              menu: "sounds",
              defaultValue: "",
            },
          },
        },
        {
          opcode: "audioSourceSetUrl",
          text: "set audio source [NAME] in [AUDIOGROUP] to use [URL]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
            URL: {
              type: i.STRING,
              defaultValue: "https://extensions.turbowarp.org/meow.mp3",
            },
          },
        },
        {
          opcode: "audioSourcePlayerOption",
          text: "[PLAYEROPTION] audio source [NAME] in [AUDIOGROUP]",
          blockType: n.COMMAND,
          arguments: {
            PLAYEROPTION: {
              type: i.STRING,
              menu: "playerOptions",
              defaultValue: "",
            },
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
          },
        },
        "---",
        {
          opcode: "audioSourceSetLoop",
          text: "set audio source [NAME] in [AUDIOGROUP] to [LOOP]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
            LOOP: {
              type: i.STRING,
              menu: "loop",
              defaultValue: "loop",
            },
          },
        },
        {
          opcode: "audioSourceSetTime2",
          text: "set audio source [NAME] [TIMEPOS] position in [AUDIOGROUP] to [TIME] seconds",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            TIMEPOS: {
              type: i.STRING,
              menu: "timePosition",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
            TIME: {
              type: i.NUMBER,
              defaultValue: 0.3,
            },
          },
        },
        {
          opcode: "audioSourceSetVolumeSpeedPitchPan",
          text: "set audio source [NAME] [VSPP] in [AUDIOGROUP] to [VALUE]%",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            VSPP: {
              type: i.STRING,
              menu: "vspp",
              defaultValue: "",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
            VALUE: {
              type: i.NUMBER,
              defaultValue: 100,
            },
          },
        },
        "---",
        {
          opcode: "audioSourceGetModificationsBoolean",
          text: "audio source [NAME] [OPTION] in [AUDIOGROUP]",
          blockType: n.BOOLEAN,
          disableMonitor: true,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            OPTION: {
              type: i.STRING,
              menu: "audioSourceOptionsBooleans",
              defaultValue: "",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
          },
        },
        {
          opcode: "audioSourceGetModificationsNormal",
          text: "audio source [NAME] [OPTION] in [AUDIOGROUP]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            OPTION: {
              type: i.STRING,
              menu: "audioSourceOptions",
              defaultValue: "",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
          },
        },
        {
          opcode: "audioSourceSetTime",
          text: "set audio source [NAME] start position in [AUDIOGROUP] to [TIME] seconds",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "AudioSource1",
            },
            AUDIOGROUP: {
              type: i.STRING,
              menu: "audioGroup",
              defaultValue: "",
            },
            TIME: {
              type: i.NUMBER,
              defaultValue: 0.3,
            },
          },
          hideFromPalette: true,
        },
      ],
      menus: {
        audioGroup: "fetchAudioGroupMenu",
        sounds: "fetchScratchSoundMenu",
        vspp: {
          acceptReporters: true,
          items: [
            {
              text: "volume",
              value: "volume",
            },
            {
              text: "speed",
              value: "speed",
            },
            {
              text: "detune",
              value: "pitch",
            },
            {
              text: "pan",
              value: "pan",
            },
          ],
        },
        playerOptions: {
          acceptReporters: true,
          items: [
            {
              text: "play",
              value: "play",
            },
            {
              text: "pause",
              value: "pause",
            },
            {
              text: "stop",
              value: "stop",
            },
          ],
        },
        loop: {
          acceptReporters: true,
          items: [
            {
              text: "loop",
              value: "loop",
            },
            {
              text: "not loop",
              value: "not loop",
            },
          ],
        },
        timePosition: {
          acceptReporters: true,
          items: [
            {
              text: "time",
              value: "time",
            },
            {
              text: "start",
              value: "start",
            },
            {
              text: "end",
              value: "end",
            },
            {
              text: "start loop",
              value: "start loop",
            },
            {
              text: "end loop",
              value: "end loop",
            },
          ],
        },
        deleteOptions: {
          acceptReporters: true,
          items: [
            {
              text: "delete",
              value: "delete",
            },
            {
              text: "play",
              value: "play",
            },
            {
              text: "pause",
              value: "pause",
            },
            {
              text: "stop",
              value: "stop",
            },
          ],
        },
        createOptions: {
          acceptReporters: true,
          items: [
            {
              text: "create",
              value: "create",
            },
            {
              text: "delete",
              value: "delete",
            },
          ],
        },
        audioGroupOptions: {
          acceptReporters: true,
          items: [
            {
              text: "volume",
              value: "volume",
            },
            {
              text: "speed",
              value: "speed",
            },
            {
              text: "detune",
              value: "pitch",
            },
            {
              text: "pan",
              value: "pan",
            },
          ],
        },
        audioSourceOptionsBooleans: {
          acceptReporters: true,
          items: [
            {
              text: "playing",
              value: "playing",
            },
            {
              text: "paused",
              value: "paused",
            },
            {
              text: "looping",
              value: "looping",
            },
          ],
        },
        audioSourceOptions: {
          acceptReporters: true,
          items: [
            {
              text: "volume",
              value: "volume",
            },
            {
              text: "speed",
              value: "speed",
            },
            {
              text: "detune",
              value: "pitch",
            },
            {
              text: "pan",
              value: "pan",
            },
            {
              text: "time position",
              value: "time position",
            },
            {
              text: "output volume",
              value: "output volume",
            },
            {
              text: "start position",
              value: "start position",
            },
            {
              text: "end position",
              value: "end position",
            },
            {
              text: "start loop position",
              value: "start loop position",
            },
            {
              text: "end loop position",
              value: "end loop position",
            },
            {
              text: "sound length",
              value: "sound length",
            },
            {
              text: "origin sound",
              value: "origin sound",
            },
          ],
        },
      },
    };
  }
  createAudioGroup() {
    const A = prompt(
      "Set a name for this Audio Group:",
      "audio group " + (o.GetAllAudioGroups().length + 1),
    );
    if (A) {
      if (o.GetAudioGroup(A)) {
        return alert(`"${A}" is taken!`);
      } else {
        o.AddAudioGroup(A);
        vm.emitWorkspaceUpdate();
        this.serialize();
        return;
      }
    } else {
      return alert("Canceled");
    }
  }
  deleteAudioGroup() {
    const A = prompt("Which audio group would you like to delete?");
    o.DeleteAudioGroup(A);
    vm.emitWorkspaceUpdate();
    this.serialize();
  }
  fetchAudioGroupMenu() {
    const A = o.GetAllAudioGroups();
    if (A.length <= 0) {
      return [
        {
          text: "",
          value: "",
        },
      ];
    } else {
      return A.map((A) => ({
        text: A.id,
        value: A.id,
      }));
    }
  }
  fetchScratchSoundMenu() {
    const A = vm.editingTarget.sprite.sounds;
    if (A.length <= 0) {
      return [
        {
          text: "",
          value: "",
        },
      ];
    } else {
      return A.map((A) => ({
        text: A.name,
        value: A.name,
      }));
    }
  }
  audioGroupGet(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    return JSON.stringify(Object.getOwnPropertyNames(e.sources));
  }
  audioGroupSetVolumeSpeedPitchPan(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    switch (A.VSPP) {
      case "volume":
        e.globalVolume = o.Clamp(r.toNumber(A.VALUE) / 100, 0, 1);
        break;
      case "speed":
        e.globalSpeed = o.Clamp(r.toNumber(A.VALUE) / 100, 0, Infinity);
        break;
      case "detune":
      case "pitch":
        e.globalPitch = r.toNumber(A.VALUE);
        break;
      case "pan":
        e.globalPan = o.Clamp(r.toNumber(A.VALUE), -100, 100) / 100;
    }
    o.UpdateAudioGroupSources(e);
  }
  audioSourceCreate(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    switch (A.CREATEOPTION) {
      case "create":
        o.RemoveAudioSource(e, A.NAME);
        o.AppendAudioSource(e, A.NAME);
        break;
      case "delete":
        o.RemoveAudioSource(e, A.NAME);
    }
  }
  audioSourceDuplicate(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    const t = r.toString(A.NAME);
    const n = r.toString(A.COPY);
    if (!e) {
      return;
    }
    const i = o.GrabAudioSource(e, t);
    if (i) {
      o.RemoveAudioSource(e, n);
      e.sources[n] = i.clone();
    }
  }
  audioSourceReverse(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    const t = r.toString(A.NAME);
    if (!e) {
      return;
    }
    const n = o.GrabAudioSource(e, t);
    if (n) {
      n.reverse();
    }
  }
  audioSourceDeleteAll(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    for (const t in e.sources) {
      switch (A.DELETEOPTION) {
        case "delete":
          o.RemoveAudioSource(e, t);
          break;
        case "play":
          e.sources[t].play();
          break;
        case "pause":
          e.sources[t].pause();
          break;
        case "stop":
          e.sources[t].stop();
      }
    }
  }
  audioSourceSetScratch(A, e) {
    return new Promise((t, n) => {
      const i = o.GetAudioGroup(A.AUDIOGROUP);
      if (!i) {
        return t();
      }
      const r = o.GrabAudioSource(i, A.NAME);
      if (!r) {
        return t();
      }
      const s = o.FindSoundByName(e.target.sprite.sounds, A.SOUND);
      if (!s) {
        return t();
      }
      let a = true;
      try {
        e.target.sprite.soundBank.getSoundPlayer(s.soundId).buffer;
      } catch (A) {
        a = false;
      }
      if (!a) {
        return t();
      }
      const B = e.target.sprite.soundBank.getSoundPlayer(s.soundId).buffer;
      r.duration = B.duration;
      r.src = B;
      r.originAudioName = `${A.SOUND}`;
      t();
    });
  }
  audioSourceSetUrl(A, e) {
    return new Promise((t, n) => {
      const i = o.GetAudioGroup(A.AUDIOGROUP);
      if (!i) {
        return t();
      }
      const r = o.GrabAudioSource(i, A.NAME);
      if (!r) {
        return t();
      }
      fetch(A.URL)
        .then((e) =>
          e
            .arrayBuffer()
            .then((e) => {
              o.audioContext.decodeAudioData(
                e,
                (e) => {
                  r.duration = e.duration;
                  r.src = e;
                  r.originAudioName = `${A.URL}`;
                  t();
                },
                t,
              );
            })
            .catch(t),
        )
        .catch((n) => {
          const i = o.FindSoundByName(e.target.sprite.sounds, A.URL);
          if (i) {
            let n = true;
            try {
              e.target.sprite.soundBank.getSoundPlayer(i.soundId).buffer;
            } catch (A) {
              n = false;
            }
            if (!n) {
              return t();
            }
            const o = e.target.sprite.soundBank.getSoundPlayer(
              i.soundId,
            ).buffer;
            r.duration = o.duration;
            r.src = o;
            r.originAudioName = `${A.URL}`;
            return t();
          }
          console.warn(n);
          return t();
        });
    });
  }
  audioSourcePlayerOption(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    if (!e) {
      return;
    }
    const t = o.GrabAudioSource(e, A.NAME);
    if (t && ["play", "pause", "stop"].includes(A.PLAYEROPTION)) {
      t[A.PLAYEROPTION]();
    }
  }
  audioSourceSetLoop(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    if (!e) {
      return;
    }
    const t = o.GrabAudioSource(e, A.NAME);
    if (t && ["loop", "not loop"].includes(A.LOOP)) {
      t.looping = A.LOOP == "loop";
    }
  }
  audioSourceSetTime(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    if (!e) {
      return;
    }
    const t = o.GrabAudioSource(e, A.NAME);
    if (t) {
      t.startPosition = r.toNumber(A.TIME);
    }
  }
  audioSourceSetTime2(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    if (!e) {
      return;
    }
    const t = o.GrabAudioSource(e, A.NAME);
    if (t) {
      switch (A.TIMEPOS) {
        case "start":
          t.startPosition = r.toNumber(A.TIME);
          break;
        case "end":
          t.endPosition = r.toNumber(A.TIME);
          break;
        case "start loop":
          t.loopStartPosition = r.toNumber(A.TIME);
          break;
        case "end loop":
          t.loopEndPosition = r.toNumber(A.TIME);
          break;
        case "time":
          t.setTimePosition(r.toNumber(A.TIME));
      }
    }
  }
  audioSourceSetVolumeSpeedPitchPan(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    if (!e) {
      return;
    }
    const t = o.GrabAudioSource(e, A.NAME);
    if (t) {
      switch (A.VSPP) {
        case "volume":
          t.volume = o.Clamp(r.toNumber(A.VALUE) / 100, 0, 1);
          break;
        case "speed":
          t.speed = o.Clamp(r.toNumber(A.VALUE) / 100, 0, Infinity);
          break;
        case "detune":
        case "pitch":
          t.pitch = r.toNumber(A.VALUE);
          break;
        case "pan":
          t.pan = o.Clamp(r.toNumber(A.VALUE), -100, 100) / 100;
      }
      o.UpdateAudioGroupSources(e);
    }
  }
  audioGroupGetModifications(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    switch (A.OPTION) {
      case "volume":
        return e.globalVolume * 100;
      case "speed":
        return e.globalSpeed * 100;
      case "detune":
      case "pitch":
        return e.globalPitch;
      case "pan":
        return e.globalPan * 100;
      default:
        return 0;
    }
  }
  audioSourceGetModificationsBoolean(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    if (!e) {
      return false;
    }
    const t = o.GrabAudioSource(e, A.NAME);
    if (!t) {
      return false;
    }
    switch (A.OPTION) {
      case "playing":
        return !t.paused && !t.notPlaying;
      case "paused":
        return t.paused;
      case "looping":
        return t.looping;
      default:
        return false;
    }
  }
  audioSourceGetModificationsNormal(A) {
    const e = o.GetAudioGroup(A.AUDIOGROUP);
    if (!e) {
      return "";
    }
    const t = o.GrabAudioSource(e, A.NAME);
    if (!t) {
      return "";
    }
    switch (A.OPTION) {
      case "volume":
        return t.volume * 100;
      case "speed":
        return t.speed * 100;
      case "detune":
      case "pitch":
        return t.pitch;
      case "pan":
        return t.pan * 100;
      case "start position":
        return t.startPosition;
      case "end position":
        return t.endPosition;
      case "start loop position":
        return t.loopStartPosition;
      case "end loop position":
        return t.loopEndPosition;
      case "time position":
        return t.getTimePosition();
      case "sound length":
        return t.duration;
      case "origin sound":
        return t.originAudioName;
      case "output volume":
        return t.getVolume() * 100;
      case "dominant frequency":
        return t.getFrequency();
      default:
        return "";
    }
  }
};
