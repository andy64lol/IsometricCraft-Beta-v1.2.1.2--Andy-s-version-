const n = require("./3.js");
const i = require("./1.js");
const r = require("./7.js");
const o = require("./2.js");
const s = require("./4.js");
const a = require("./6.js");
const B = require("./18.js");
let c = {};
try {
  c = require("./178.js");
} catch (A) {}
class g {
  constructor(A) {
    this.runtime = A;
    this._concurrencyCounter = 0;
    this._drumPlayers = [];
    this._instrumentPlayerArrays = [];
    this._instrumentPlayerNoteArrays = [];
    this._bufferSources = [];
    this._loadAllSounds();
    this._onTargetCreated = this._onTargetCreated.bind(this);
    this.runtime.on("targetWasCreated", this._onTargetCreated);
    this._playNoteForPicker = this._playNoteForPicker.bind(this);
    this.runtime.on("PLAY_NOTE", this._playNoteForPicker);
  }
  _loadAllSounds() {
    const A = [];
    this.DRUM_INFO.forEach((e, t) => {
      const n = `drums/${e.fileName}`;
      const i = this._storeSound(n, t, this._drumPlayers);
      A.push(i);
    });
    this.INSTRUMENT_INFO.forEach((e, t) => {
      this._instrumentPlayerArrays[t] = [];
      this._instrumentPlayerNoteArrays[t] = [];
      e.samples.forEach((n, i) => {
        const r = `instruments/${e.dirName}/${n}`;
        const o = this._storeSound(r, i, this._instrumentPlayerArrays[t]);
        A.push(o);
      });
    });
    Promise.all(A).then(() => {});
  }
  _storeSound(A, e, t) {
    const n = `${A}.mp3`;
    if (!c[n]) {
      return;
    }
    const i = c[n];
    return fetch(i)
      .then((A) => A.arrayBuffer())
      .then((A) => this._decodeSound(A))
      .then((A) => {
        t[e] = A;
      });
  }
  _decodeSound(A) {
    const e = this.runtime.audioEngine;
    if (e) {
      return e.decodeSoundPlayer({
        data: {
          buffer: A,
        },
      });
    } else {
      return Promise.reject(new Error("No Audio Context Detected"));
    }
  }
  _buildMenu(A) {
    return A.map((A, e) => {
      const t = {
        text: A.name,
      };
      t.value = String(e + 1);
      return t;
    });
  }
  get DRUM_INFO() {
    return [
      {
        name: s({
          id: "music.drumSnare",
          default: "(1) Snare Drum",
          description: "Sound of snare drum as used in a standard drum kit",
        }),
        fileName: "1-snare",
      },
      {
        name: s({
          id: "music.drumBass",
          default: "(2) Bass Drum",
          description: "Sound of bass drum as used in a standard drum kit",
        }),
        fileName: "2-bass-drum",
      },
      {
        name: s({
          id: "music.drumSideStick",
          default: "(3) Side Stick",
          description:
            "Sound of a drum stick hitting the side of a drum (usually the snare)",
        }),
        fileName: "3-side-stick",
      },
      {
        name: s({
          id: "music.drumCrashCymbal",
          default: "(4) Crash Cymbal",
          description: "Sound of a drum stick hitting a crash cymbal",
        }),
        fileName: "4-crash-cymbal",
      },
      {
        name: s({
          id: "music.drumOpenHiHat",
          default: "(5) Open Hi-Hat",
          description: "Sound of a drum stick hitting a hi-hat while open",
        }),
        fileName: "5-open-hi-hat",
      },
      {
        name: s({
          id: "music.drumClosedHiHat",
          default: "(6) Closed Hi-Hat",
          description: "Sound of a drum stick hitting a hi-hat while closed",
        }),
        fileName: "6-closed-hi-hat",
      },
      {
        name: s({
          id: "music.drumTambourine",
          default: "(7) Tambourine",
          description: "Sound of a tambourine being struck",
        }),
        fileName: "7-tambourine",
      },
      {
        name: s({
          id: "music.drumHandClap",
          default: "(8) Hand Clap",
          description: "Sound of two hands clapping together",
        }),
        fileName: "8-hand-clap",
      },
      {
        name: s({
          id: "music.drumClaves",
          default: "(9) Claves",
          description: "Sound of claves being struck together",
        }),
        fileName: "9-claves",
      },
      {
        name: s({
          id: "music.drumWoodBlock",
          default: "(10) Wood Block",
          description: "Sound of a wood block being struck",
        }),
        fileName: "10-wood-block",
      },
      {
        name: s({
          id: "music.drumCowbell",
          default: "(11) Cowbell",
          description: "Sound of a cowbell being struck",
        }),
        fileName: "11-cowbell",
      },
      {
        name: s({
          id: "music.drumTriangle",
          default: "(12) Triangle",
          description: "Sound of a triangle (instrument) being struck",
        }),
        fileName: "12-triangle",
      },
      {
        name: s({
          id: "music.drumBongo",
          default: "(13) Bongo",
          description: "Sound of a bongo being struck",
        }),
        fileName: "13-bongo",
      },
      {
        name: s({
          id: "music.drumConga",
          default: "(14) Conga",
          description: "Sound of a conga being struck",
        }),
        fileName: "14-conga",
      },
      {
        name: s({
          id: "music.drumCabasa",
          default: "(15) Cabasa",
          description: "Sound of a cabasa being shaken",
        }),
        fileName: "15-cabasa",
      },
      {
        name: s({
          id: "music.drumGuiro",
          default: "(16) Guiro",
          description: "Sound of a guiro being played",
        }),
        fileName: "16-guiro",
      },
      {
        name: s({
          id: "music.drumVibraslap",
          default: "(17) Vibraslap",
          description: "Sound of a Vibraslap being played",
        }),
        fileName: "17-vibraslap",
      },
      {
        name: s({
          id: "music.drumCuica",
          default: "(18) Cuica",
          description: "Sound of a cuica being played",
        }),
        fileName: "18-cuica",
      },
    ];
  }
  get INSTRUMENT_INFO() {
    return [
      {
        name: s({
          id: "music.instrumentPiano",
          default: "(1) Piano",
          description: "Sound of a piano",
        }),
        dirName: "1-piano",
        releaseTime: 0.5,
        samples: [24, 36, 48, 60, 72, 84, 96, 108],
      },
      {
        name: s({
          id: "music.instrumentElectricPiano",
          default: "(2) Electric Piano",
          description: "Sound of an electric piano",
        }),
        dirName: "2-electric-piano",
        releaseTime: 0.5,
        samples: [60],
      },
      {
        name: s({
          id: "music.instrumentOrgan",
          default: "(3) Organ",
          description: "Sound of an organ",
        }),
        dirName: "3-organ",
        releaseTime: 0.5,
        samples: [60],
      },
      {
        name: s({
          id: "music.instrumentGuitar",
          default: "(4) Guitar",
          description: "Sound of an accoustic guitar",
        }),
        dirName: "4-guitar",
        releaseTime: 0.5,
        samples: [60],
      },
      {
        name: s({
          id: "music.instrumentElectricGuitar",
          default: "(5) Electric Guitar",
          description: "Sound of an electric guitar",
        }),
        dirName: "5-electric-guitar",
        releaseTime: 0.5,
        samples: [60],
      },
      {
        name: s({
          id: "music.instrumentBass",
          default: "(6) Bass",
          description: "Sound of an accoustic upright bass",
        }),
        dirName: "6-bass",
        releaseTime: 0.25,
        samples: [36, 48],
      },
      {
        name: s({
          id: "music.instrumentPizzicato",
          default: "(7) Pizzicato",
          description:
            "Sound of a string instrument (e.g. violin) being plucked",
        }),
        dirName: "7-pizzicato",
        releaseTime: 0.25,
        samples: [60],
      },
      {
        name: s({
          id: "music.instrumentCello",
          default: "(8) Cello",
          description: "Sound of a cello being played with a bow",
        }),
        dirName: "8-cello",
        releaseTime: 0.1,
        samples: [36, 48, 60],
      },
      {
        name: s({
          id: "music.instrumentTrombone",
          default: "(9) Trombone",
          description: "Sound of a trombone being played",
        }),
        dirName: "9-trombone",
        samples: [36, 48, 60],
      },
      {
        name: s({
          id: "music.instrumentClarinet",
          default: "(10) Clarinet",
          description: "Sound of a clarinet being played",
        }),
        dirName: "10-clarinet",
        samples: [48, 60],
      },
      {
        name: s({
          id: "music.instrumentSaxophone",
          default: "(11) Saxophone",
          description: "Sound of a saxophone being played",
        }),
        dirName: "11-saxophone",
        samples: [36, 60, 84],
      },
      {
        name: s({
          id: "music.instrumentFlute",
          default: "(12) Flute",
          description: "Sound of a flute being played",
        }),
        dirName: "12-flute",
        samples: [60, 72],
      },
      {
        name: s({
          id: "music.instrumentWoodenFlute",
          default: "(13) Wooden Flute",
          description: "Sound of a wooden flute being played",
        }),
        dirName: "13-wooden-flute",
        samples: [60, 72],
      },
      {
        name: s({
          id: "music.instrumentBassoon",
          default: "(14) Bassoon",
          description: "Sound of a bassoon being played",
        }),
        dirName: "14-bassoon",
        samples: [36, 48, 60],
      },
      {
        name: s({
          id: "music.instrumentChoir",
          default: "(15) Choir",
          description: "Sound of a choir singing",
        }),
        dirName: "15-choir",
        releaseTime: 0.25,
        samples: [48, 60, 72],
      },
      {
        name: s({
          id: "music.instrumentVibraphone",
          default: "(16) Vibraphone",
          description: "Sound of a vibraphone being struck",
        }),
        dirName: "16-vibraphone",
        releaseTime: 0.5,
        samples: [60, 72],
      },
      {
        name: s({
          id: "music.instrumentMusicBox",
          default: "(17) Music Box",
          description: "Sound of a music box playing",
        }),
        dirName: "17-music-box",
        releaseTime: 0.25,
        samples: [60],
      },
      {
        name: s({
          id: "music.instrumentSteelDrum",
          default: "(18) Steel Drum",
          description: "Sound of a steel drum being struck",
        }),
        dirName: "18-steel-drum",
        releaseTime: 0.5,
        samples: [60],
      },
      {
        name: s({
          id: "music.instrumentMarimba",
          default: "(19) Marimba",
          description: "Sound of a marimba being struck",
        }),
        dirName: "19-marimba",
        samples: [60],
      },
      {
        name: s({
          id: "music.instrumentSynthLead",
          default: "(20) Synth Lead",
          description: 'Sound of a "lead" synthesizer being played',
        }),
        dirName: "20-synth-lead",
        releaseTime: 0.1,
        samples: [60],
      },
      {
        name: s({
          id: "music.instrumentSynthPad",
          default: "(21) Synth Pad",
          description: 'Sound of a "pad" synthesizer being played',
        }),
        dirName: "21-synth-pad",
        releaseTime: 0.25,
        samples: [60],
      },
    ];
  }
  get MIDI_INSTRUMENTS() {
    return [
      1, 1, 1, 1, 2, 2, 4, 4, 17, 17, 17, 16, 19, 16, 17, 17, 3, 3, 3, 3, 3, 3,
      3, 3, 4, 4, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 8, 8, 8, 8, 8, 7, 8,
      19, 8, 8, 8, 8, 15, 15, 15, 19, 9, 9, 9, 9, 9, 9, 9, 9, 11, 11, 11, 11,
      14, 14, 14, 10, 12, 12, 13, 13, 13, 13, 12, 12, 20, 20, 20, 20, 20, 20,
      20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 4,
      4, 4, 4, 17, 14, 8, 10, 17, 17, 18, 19, 1, 1, 1, 1, 21, 21, 21, 21, 21,
      21, 21, 21,
    ];
  }
  get MIDI_DRUMS() {
    return [
      [1, -4],
      [1, 0],
      [2, 0],
      [0, 0],
      [7, 0],
      [0, 2],
      [1, -6, 4],
      [5, 0],
      [1, -3, 3.2],
      [5, 0],
      [1, 0, 3],
      [4, -8],
      [1, 4, 3],
      [1, 7, 2.7],
      [3, -8],
      [1, 10, 2.7],
      [4, -2],
      [3, -11],
      [4, 2],
      [6, 0],
      [3, 0, 3.5],
      [10, 0],
      [3, -8, 3.5],
      [16, -6],
      [4, 2],
      [12, 2],
      [12, 0],
      [13, 0, 0.2],
      [13, 0, 2],
      [13, -5, 2],
      [12, 12],
      [12, 5],
      [10, 19],
      [10, 12],
      [14, 0],
      [14, 0],
      [17, 12],
      [17, 5],
      [15, 0],
      [15, 0],
      [8, 0],
      [9, 0],
      [9, -4],
      [17, -5],
      [17, 0],
      [11, -6, 1],
      [11, -6, 3],
    ];
  }
  static get STATE_KEY() {
    return "Scratch.music";
  }
  static get DEFAULT_MUSIC_STATE() {
    return {
      currentInstrument: 0,
    };
  }
  static get MIDI_NOTE_RANGE() {
    return {
      min: 0,
      max: 130,
    };
  }
  static get BEAT_RANGE() {
    return {
      min: 0,
      max: 1024,
    };
  }
  static get TEMPO_RANGE() {
    return {
      min: 10,
      max: 1024,
    };
  }
  static get CONCURRENCY_LIMIT() {
    return 1024;
  }
  _getMusicState(A) {
    let e = A.getCustomState(g.STATE_KEY);
    if (!e) {
      e = r.simple(g.DEFAULT_MUSIC_STATE);
      A.setCustomState(g.STATE_KEY, e);
    }
    return e;
  }
  _onTargetCreated(A, e) {
    if (e) {
      const t = e.getCustomState(g.STATE_KEY);
      if (t) {
        A.setCustomState(g.STATE_KEY, r.simple(t));
      }
    }
  }
  getInfo() {
    return {
      id: "music",
      name: s({
        id: "music.categoryName",
        default: "Music",
        description: "Label for the Music extension category",
      }),
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTE2LjA5IDEyLjkzN2MuMjI4IDEuMTQxLS44MzMgMi4wNjMtMi4zNzMgMi4wNjMtMS41MzUgMC0yLjk2Mi0uOTIyLTMuMTg2LTIuMDYzLS4yMy0xLjE0Mi44MzMtMi4wNjggMi4zNzItMi4wNjguMzIzIDAgLjY0MS4wNDIuOTQ1LjExN2EzLjUgMy41IDAgMCAxIC40NjguMTUxYy40MzUtLjAxLS4wNTItMS4xNDctLjkxNy02LjExNC0xLjA2Ny02LjE1MiAxLjUzLS45MzUgNC4zODQtMS4zNzcgMi44NTQtLjQ0Mi4wMzggMi40MS0xLjgyNSAxLjkyMi0xLjg2Mi0uNDkzLTIuMzI1LTMuNTc3LjEzMiA3LjM3ek03LjQ2IDguNTYzYy0xLjg2Mi0uNDkzLTIuMzI1LTMuNTc2LjEzIDcuMzdDNy44MTYgMTcuMDczIDYuNzU0IDE4IDUuMjIgMThjLTEuNTM1IDAtMi45NjEtLjkyNi0zLjE5LTIuMDY4LS4yMjQtMS4xNDIuODM3LTIuMDY3IDIuMzc1LTIuMDY3LjUwMSAwIC45ODcuMDk4IDEuNDI3LjI3Mi40MTItLjAyOC0uMDc0LTEuMTg5LS45My02LjExNEMzLjgzNCAxLjg3IDYuNDMgNy4wODcgOS4yODIgNi42NDZjMi44NTQtLjQ0Ny4wMzggMi40MS0xLjgyMyAxLjkxN3oiIGZpbGw9IiM1NzVFNzUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==",
      blockIconURI:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PHRpdGxlPm11c2ljLWJsb2NrLWljb248L3RpdGxlPjxkZWZzPjxwYXRoIGQ9Ik0zMi4xOCAyNS44NzRDMzIuNjM2IDI4LjE1NyAzMC41MTIgMzAgMjcuNDMzIDMwYy0zLjA3IDAtNS45MjMtMS44NDMtNi4zNzItNC4xMjYtLjQ1OC0yLjI4NSAxLjY2NS00LjEzNiA0Ljc0My00LjEzNi42NDcgMCAxLjI4My4wODQgMS44OS4yMzQuMzM4LjA4Ni42MzcuMTguOTM4LjMwMi44Ny0uMDItLjEwNC0yLjI5NC0xLjgzNS0xMi4yMy0yLjEzNC0xMi4zMDIgMy4wNi0xLjg3IDguNzY4LTIuNzUyIDUuNzA4LS44ODUuMDc2IDQuODItMy42NSAzLjg0NC0zLjcyNC0uOTg3LTQuNjUtNy4xNTMuMjYzIDE0LjczOHptLTE2Ljk5OCA1Ljk5QzE1LjYzIDM0LjE0OCAxMy41MDcgMzYgMTAuNDQgMzZjLTMuMDcgMC01LjkyMi0xLjg1Mi02LjM4LTQuMTM2LS40NDgtMi4yODQgMS42NzQtNC4xMzUgNC43NS00LjEzNSAxLjAwMyAwIDEuOTc1LjE5NiAyLjg1NS41NDMuODIyLS4wNTUtLjE1LTIuMzc3LTEuODYyLTEyLjIyOC0yLjEzMy0xMi4zMDMgMy4wNi0xLjg3IDguNzY0LTIuNzUzIDUuNzA2LS44OTQuMDc2IDQuODItMy42NDggMy44MzQtMy43MjQtLjk4Ny00LjY1LTcuMTUyLjI2MiAxNC43Mzh6IiBpZD0iYSIvPjwvZGVmcz48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjx1c2UgZmlsbD0iI0ZGRiIgeGxpbms6aHJlZj0iI2EiLz48cGF0aCBzdHJva2Utb3BhY2l0eT0iLjEiIHN0cm9rZT0iIzAwMCIgZD0iTTI4LjQ1NiAyMS42NzVjLS4wMS0uMzEyLS4wODctLjgyNS0uMjU2LTEuNzAyLS4wOTYtLjQ5NS0uNjEyLTMuMDIyLS43NTMtMy43My0uMzk1LTEuOTgtLjc2LTMuOTItMS4xNDItNi4xMTMtLjczMi00LjIyMy0uNjkzLTYuMDUuMzQ0LTYuNTI3LjUtLjIzIDEuMDYtLjA4IDEuODQuMzUuNDE0LjIyNyAyLjE4MiAxLjM2NSAyLjA3IDEuMjk2IDEuOTk0IDEuMjQyIDMuNDY0IDEuNzc0IDQuOTMgMS41NDggMS41MjYtLjIzNyAyLjUwNC0uMDYgMi44NzYuNjE4LjM0OC42MzUuMDE1IDEuNDE2LS43MyAyLjE4LTEuNDcyIDEuNTE2LTMuOTc1IDIuNTE0LTUuODQ4IDIuMDIzLS44MjItLjIyLTEuMjM4LS40NjUtMi4zOC0xLjI2N2wtLjA5NS0uMDY2Yy4wNDcuNTkzLjI2NCAxLjc0LjcxNyAzLjgwMy4yOTQgMS4zMzYgMi4wOCA5LjE4NyAyLjYzNyAxMS42NzRsLjAwMi4wMTJjLjUyOCAyLjYzNy0xLjg3MyA0LjcyNC01LjIzNiA0LjcyNC0zLjI5IDAtNi4zNjMtMS45ODgtNi44NjItNC41MjgtLjUzLTIuNjQgMS44NzMtNC43MzQgNS4yMzMtNC43MzQuNjcyIDAgMS4zNDcuMDg1IDIuMDE0LjI1LjIyNy4wNTcuNDM2LjExOC42MzYuMTg3em0tMTYuOTk2IDUuOTljLS4wMS0uMzE4LS4wOS0uODM4LS4yNjYtMS43MzctLjA5LS40Ni0uNTk1LTIuOTM3LS43NTMtMy43MjctLjM5LTEuOTYtLjc1LTMuODktMS4xMy02LjA3LS43MzItNC4yMjMtLjY5Mi02LjA1LjM0NC02LjUyNi41MDItLjIzIDEuMDYtLjA4MiAxLjg0LjM1LjQxNS4yMjcgMi4xODIgMS4zNjQgMi4wNyAxLjI5NSAxLjk5MyAxLjI0MiAzLjQ2MiAxLjc3NCA0LjkyNiAxLjU0OCAxLjUyNS0uMjQgMi41MDQtLjA2NCAyLjg3Ni42MTQuMzQ4LjYzNS4wMTUgMS40MTUtLjcyOCAyLjE4LTEuNDc0IDEuNTE3LTMuOTc3IDIuNTEzLTUuODQ3IDIuMDE3LS44Mi0uMjItMS4yMzYtLjQ2NC0yLjM3OC0xLjI2N2wtLjA5NS0uMDY1Yy4wNDcuNTkzLjI2NCAxLjc0LjcxNyAzLjgwMi4yOTQgMS4zMzcgMi4wNzggOS4xOSAyLjYzNiAxMS42NzVsLjAwMy4wMTNjLjUxNyAyLjYzOC0xLjg4NCA0LjczMi01LjIzNCA0LjczMi0zLjI4NyAwLTYuMzYtMS45OTMtNi44Ny00LjU0LS41Mi0yLjY0IDEuODg0LTQuNzMgNS4yNC00LjczLjkwNSAwIDEuODAzLjE1IDIuNjUuNDM2eiIvPjwvZz48L3N2Zz4=",
      blocks: [
        {
          opcode: "playDrumForBeats",
          blockType: i.COMMAND,
          text: s({
            id: "music.playDrumForBeats",
            default: "play drum [DRUM] for [BEATS] beats",
            description: "play drum sample for a number of beats",
          }),
          arguments: {
            DRUM: {
              type: n.NUMBER,
              menu: "DRUM",
              defaultValue: 1,
            },
            BEATS: {
              type: n.NUMBER,
              defaultValue: 0.25,
            },
          },
        },
        {
          opcode: "midiPlayDrumForBeats",
          blockType: i.COMMAND,
          text: s({
            id: "music.midiPlayDrumForBeats",
            default: "play drum [DRUM] for [BEATS] beats",
            description:
              "play drum sample for a number of beats according to a mapping of MIDI codes",
          }),
          arguments: {
            DRUM: {
              type: n.NUMBER,
              menu: "DRUM",
              defaultValue: 1,
            },
            BEATS: {
              type: n.NUMBER,
              defaultValue: 0.25,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "restForBeats",
          blockType: i.COMMAND,
          text: s({
            id: "music.restForBeats",
            default: "rest for [BEATS] beats",
            description: "rest (play no sound) for a number of beats",
          }),
          arguments: {
            BEATS: {
              type: n.NUMBER,
              defaultValue: 0.25,
            },
          },
        },
        {
          opcode: "playNoteForBeats",
          blockType: i.COMMAND,
          text: s({
            id: "music.playNoteForBeats",
            default: "play note [NOTE] for [BEATS] beats",
            description: "play a note for a number of beats",
          }),
          arguments: {
            NOTE: {
              type: n.NOTE,
              defaultValue: 60,
            },
            BEATS: {
              type: n.NUMBER,
              defaultValue: 0.25,
            },
          },
        },
        {
          opcode: "setInstrument",
          blockType: i.COMMAND,
          text: s({
            id: "music.setInstrument",
            default: "set instrument to [INSTRUMENT]",
            description:
              "set the instrument (e.g. piano, guitar, trombone) for notes played",
          }),
          arguments: {
            INSTRUMENT: {
              type: n.NUMBER,
              menu: "INSTRUMENT",
              defaultValue: 1,
            },
          },
        },
        {
          opcode: "midiSetInstrument",
          blockType: i.COMMAND,
          text: s({
            id: "music.midiSetInstrument",
            default: "set instrument to [INSTRUMENT]",
            description:
              "set the instrument for notes played according to a mapping of MIDI codes",
          }),
          arguments: {
            INSTRUMENT: {
              type: n.NUMBER,
              defaultValue: 1,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "setTempo",
          blockType: i.COMMAND,
          text: s({
            id: "music.setTempo",
            default: "set tempo to [TEMPO]",
            description: "set tempo (speed) for notes, drums, and rests played",
          }),
          arguments: {
            TEMPO: {
              type: n.NUMBER,
              defaultValue: 60,
            },
          },
        },
        {
          opcode: "changeTempo",
          blockType: i.COMMAND,
          text: s({
            id: "music.changeTempo",
            default: "change tempo by [TEMPO]",
            description:
              "change tempo (speed) for notes, drums, and rests played",
          }),
          arguments: {
            TEMPO: {
              type: n.NUMBER,
              defaultValue: 20,
            },
          },
        },
        {
          opcode: "getTempo",
          text: s({
            id: "music.getTempo",
            default: "tempo",
            description:
              "get the current tempo (speed) for notes, drums, and rests played",
          }),
          blockType: i.REPORTER,
        },
      ],
      menus: {
        DRUM: {
          acceptReporters: true,
          items: this._buildMenu(this.DRUM_INFO),
        },
        INSTRUMENT: {
          acceptReporters: true,
          items: this._buildMenu(this.INSTRUMENT_INFO),
        },
      },
    };
  }
  playDrumForBeats(A, e) {
    this._playDrumForBeats(A.DRUM, A.BEATS, e);
  }
  midiPlayDrumForBeats(A, e) {
    let t = o.toNumber(A.DRUM);
    t = Math.round(t);
    const n = this.MIDI_DRUMS[t - 35];
    t = n ? n[0] : 2;
    t += 1;
    this._playDrumForBeats(t, A.BEATS, e);
  }
  _playDrumForBeats(A, e, t) {
    if (this._stackTimerNeedsInit(t)) {
      A = o.toNumber(A);
      A = Math.round(A);
      A -= 1;
      A = a.wrapClamp(A, 0, this.DRUM_INFO.length - 1);
      e = o.toNumber(e);
      e = this._clampBeats(e);
      this._playDrumNum(t, A);
      this._startStackTimer(t, this._beatsToSec(e));
    } else {
      this._checkStackTimer(t);
    }
  }
  _playDrumNum(A, e) {
    if (A.runtime.audioEngine === null) {
      return;
    }
    if (A.target.sprite.soundBank === null) {
      return;
    }
    if (this._concurrencyCounter > g.CONCURRENCY_LIMIT) {
      return;
    }
    const t = this._drumPlayers[e];
    if (t === undefined) {
      return;
    }
    if (t.isPlaying && !t.isStarting) {
      t.take();
    }
    const n = A.runtime.audioEngine;
    const i = n.audioContext.createGain();
    i.gain.setValueAtTime(A.target.volume / 100, n.currentTime);
    i.connect(n.getInputNode());
    this._concurrencyCounter++;
    t.once("stop", () => {
      this._concurrencyCounter--;
    });
    t.play();
    t.connect({
      getInputNode: () => i,
    });
  }
  restForBeats(A, e) {
    if (this._stackTimerNeedsInit(e)) {
      let t = o.toNumber(A.BEATS);
      t = this._clampBeats(t);
      this._startStackTimer(e, this._beatsToSec(t));
    } else {
      this._checkStackTimer(e);
    }
  }
  playNoteForBeats(A, e) {
    if (this._stackTimerNeedsInit(e)) {
      let t = o.toNumber(A.NOTE);
      t = a.clamp(t, g.MIDI_NOTE_RANGE.min, g.MIDI_NOTE_RANGE.max);
      let n = o.toNumber(A.BEATS);
      n = this._clampBeats(n);
      if (n === 0) {
        return;
      }
      const i = this._beatsToSec(n);
      this._playNote(e, t, i);
      this._startStackTimer(e, i);
    } else {
      this._checkStackTimer(e);
    }
  }
  _playNoteForPicker(A, e) {
    if (e !== this.getInfo().name) {
      return;
    }
    const t = {
      runtime: this.runtime,
      target: this.runtime.getEditingTarget(),
    };
    this._playNote(t, A, 0.25);
  }
  _playNote(A, e, t) {
    if (A.runtime.audioEngine === null) {
      return;
    }
    if (A.target.sprite.soundBank === null) {
      return;
    }
    if (this._concurrencyCounter > g.CONCURRENCY_LIMIT) {
      return;
    }
    const n = this._getMusicState(A.target).currentInstrument;
    const i = this.INSTRUMENT_INFO[n].samples;
    const r = this._selectSampleIndexForNote(e, i);
    if (this._instrumentPlayerArrays[n] === undefined) {
      return;
    }
    if (this._instrumentPlayerArrays[n][r] === undefined) {
      return;
    }
    const o = A.runtime.audioEngine;
    this._instrumentPlayerNoteArrays[n][e] ||=
      this._instrumentPlayerArrays[n][r].take();
    const s = this._instrumentPlayerNoteArrays[n][e];
    if (s.isPlaying && !s.isStarting) {
      s.take();
    }
    const a = i[r];
    const B = this._ratioForPitchInterval(e - a);
    const c = o.audioContext;
    const E = c.createGain();
    E.gain.setValueAtTime(A.target.volume / 100, o.currentTime);
    const Q = c.createGain();
    E.connect(Q);
    Q.connect(o.getInputNode());
    let u = this.INSTRUMENT_INFO[n].releaseTime;
    if (u === undefined) {
      u = 0.01;
    }
    const l = c.currentTime + t;
    const h = l + u;
    Q.gain.setValueAtTime(1, l);
    Q.gain.linearRampToValueAtTime(0.0001, h);
    this._concurrencyCounter++;
    s.once("stop", () => {
      this._concurrencyCounter--;
    });
    s.play();
    s.connect({
      getInputNode: () => E,
    });
    s.outputNode.playbackRate.value = B;
    s.outputNode.stop(h);
  }
  _selectSampleIndexForNote(A, e) {
    for (let t = e.length - 1; t >= 0; t--) {
      if (A >= e[t]) {
        return t;
      }
    }
    return 0;
  }
  _ratioForPitchInterval(A) {
    return Math.pow(2, A / 12);
  }
  _clampBeats(A) {
    return a.clamp(A, g.BEAT_RANGE.min, g.BEAT_RANGE.max);
  }
  _beatsToSec(A) {
    return (60 / this.getTempo()) * A;
  }
  _stackTimerNeedsInit(A) {
    return !A.stackFrame.timer;
  }
  _startStackTimer(A, e) {
    A.stackFrame.timer = new B();
    A.stackFrame.timer.start();
    A.stackFrame.duration = e;
    A.yield();
  }
  _checkStackTimer(A) {
    if (A.stackFrame.timer.timeElapsed() < A.stackFrame.duration * 1000) {
      A.yield();
    }
  }
  setInstrument(A, e) {
    this._setInstrument(A.INSTRUMENT, e, false);
  }
  midiSetInstrument(A, e) {
    this._setInstrument(A.INSTRUMENT, e, true);
  }
  _setInstrument(A, e, t) {
    const n = this._getMusicState(e.target);
    A = o.toNumber(A);
    A = Math.round(A);
    A -= 1;
    if (t) {
      A = (this.MIDI_INSTRUMENTS[A] || 0) - 1;
    }
    A = a.wrapClamp(A, 0, this.INSTRUMENT_INFO.length - 1);
    n.currentInstrument = A;
  }
  setTempo(A) {
    const e = o.toNumber(A.TEMPO);
    this._updateTempo(e);
  }
  changeTempo(A) {
    const e = o.toNumber(A.TEMPO) + this.getTempo();
    this._updateTempo(e);
  }
  _updateTempo(A) {
    A = a.clamp(A, g.TEMPO_RANGE.min, g.TEMPO_RANGE.max);
    const e = this.runtime.getTargetForStage();
    if (e) {
      e.tempo = A;
    }
  }
  getTempo() {
    const A = this.runtime.getTargetForStage();
    if (A) {
      return A.tempo;
    } else {
      return 60;
    }
  }
}
module.exports = g;
