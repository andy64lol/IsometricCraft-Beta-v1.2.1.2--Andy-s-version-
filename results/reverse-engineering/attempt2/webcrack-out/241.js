const n = require("./4.js");
const i = require("./106.js");
const r = require("./3.js");
const o = require("./1.js");
const s = require("./2.js");
const a = require("./6.js");
const B = require("./7.js");
const c = require("./5.js");
const g = require("./64.js");
const E = (A) => Math.min(Math.max(A, 0.0625), 16);
class Q {
  constructor(A) {
    this.runtime = A;
    this._soundPlayers = new Map();
    this._stopAllSpeech = this._stopAllSpeech.bind(this);
    if (this.runtime) {
      this.runtime.on("PROJECT_STOP_ALL", this._stopAllSpeech);
    }
    this._onTargetCreated = this._onTargetCreated.bind(this);
    if (this.runtime) {
      A.on("targetWasCreated", this._onTargetCreated);
    }
    this._supportedLocales = this._getSupportedLocales();
  }
  get VOICE_INFO() {
    return {
      ALTO: {
        name: n({
          id: "text2speech.alto",
          default: "alto",
          description: "Name for a voice with ambiguous gender.",
        }),
        gender: "female",
        playbackRate: 1,
      },
      TENOR: {
        name: n({
          id: "text2speech.tenor",
          default: "tenor",
          description: "Name for a voice with ambiguous gender.",
        }),
        gender: "male",
        playbackRate: 1,
      },
      SQUEAK: {
        name: n({
          id: "text2speech.squeak",
          default: "squeak",
          description: "Name for a funny voice with a high pitch.",
        }),
        gender: "female",
        playbackRate: 1.19,
      },
      GIANT: {
        name: n({
          id: "text2speech.giant",
          default: "giant",
          description: "Name for a funny voice with a low pitch.",
        }),
        gender: "male",
        playbackRate: 0.84,
      },
      KITTEN: {
        name: n({
          id: "text2speech.kitten",
          default: "kitten",
          description: "A baby cat.",
        }),
        gender: "female",
        playbackRate: 1.41,
      },
      GOOGLE: {
        name: n({
          id: "text2speech.google",
          default: "google",
          description: "Name for a voice with ambiguous gender.",
        }),
        special: "google",
        gender: "mixed",
        playbackRate: 1,
      },
    };
  }
  get LANGUAGE_INFO() {
    return {
      ar: {
        name: "Arabic",
        locales: ["ar"],
        speechSynthLocale: "arb",
        penguinmodSynthLocale: "ar",
        singleGender: true,
      },
      "zh-cn": {
        name: "Chinese (Mandarin)",
        locales: ["zh-cn", "zh-tw"],
        speechSynthLocale: "cmn-CN",
        penguinmodSynthLocale: "zh-cn",
        singleGender: true,
      },
      da: {
        name: "Danish",
        locales: ["da"],
        speechSynthLocale: "da-DK",
        penguinmodSynthLocale: "da",
      },
      nl: {
        name: "Dutch",
        locales: ["nl"],
        speechSynthLocale: "nl-NL",
        penguinmodSynthLocale: "nl",
      },
      en: {
        name: "English",
        locales: ["en"],
        speechSynthLocale: "en-US",
        penguinmodSynthLocale: "en",
      },
      fr: {
        name: "French",
        locales: ["fr"],
        speechSynthLocale: "fr-FR",
        penguinmodSynthLocale: "fr",
      },
      de: {
        name: "German",
        locales: ["de"],
        speechSynthLocale: "de-DE",
        penguinmodSynthLocale: "de",
      },
      hi: {
        name: "Hindi",
        locales: ["hi"],
        speechSynthLocale: "hi-IN",
        penguinmodSynthLocale: "hi",
        singleGender: true,
      },
      is: {
        name: "Icelandic",
        locales: ["is"],
        speechSynthLocale: "is-IS",
        penguinmodSynthLocale: "is",
      },
      it: {
        name: "Italian",
        locales: ["it"],
        speechSynthLocale: "it-IT",
        penguinmodSynthLocale: "it",
      },
      ja: {
        name: "Japanese",
        locales: ["ja", "ja-hira"],
        speechSynthLocale: "ja-JP",
        penguinmodSynthLocale: "ja",
      },
      ko: {
        name: "Korean",
        locales: ["ko"],
        speechSynthLocale: "ko-KR",
        penguinmodSynthLocale: "ko",
        singleGender: true,
      },
      nb: {
        name: "Norwegian",
        locales: ["nb", "nn"],
        speechSynthLocale: "nb-NO",
        penguinmodSynthLocale: "no",
        singleGender: true,
      },
      pl: {
        name: "Polish",
        locales: ["pl"],
        speechSynthLocale: "pl-PL",
        penguinmodSynthLocale: "pl",
      },
      "pt-br": {
        name: "Portuguese (Brazilian)",
        locales: ["pt-br"],
        speechSynthLocale: "pt-BR",
        penguinmodSynthLocale: "pt-br",
      },
      pt: {
        name: "Portuguese (European)",
        locales: ["pt"],
        speechSynthLocale: "pt-PT",
        penguinmodSynthLocale: "pt",
      },
      ro: {
        name: "Romanian",
        locales: ["ro"],
        speechSynthLocale: "ro-RO",
        penguinmodSynthLocale: "ro",
        singleGender: true,
      },
      ru: {
        name: "Russian",
        locales: ["ru"],
        speechSynthLocale: "ru-RU",
        penguinmodSynthLocale: "ru",
      },
      es: {
        name: "Spanish (European)",
        locales: ["es"],
        speechSynthLocale: "es-ES",
        penguinmodSynthLocale: "es-es",
      },
      "es-419": {
        name: "Spanish (Latin American)",
        locales: ["es-419"],
        speechSynthLocale: "es-US",
        penguinmodSynthLocale: "es-us",
      },
      sv: {
        name: "Swedish",
        locales: ["sv"],
        speechSynthLocale: "sv-SE",
        penguinmodSynthLocale: "sv",
        singleGender: true,
      },
      tr: {
        name: "Turkish",
        locales: ["tr"],
        speechSynthLocale: "tr-TR",
        penguinmodSynthLocale: "tr",
        singleGender: true,
      },
      cy: {
        name: "Welsh",
        locales: ["cy"],
        speechSynthLocale: "cy-GB",
        penguinmodSynthLocale: "cy",
        singleGender: true,
      },
    };
  }
  get PENGUINMOD_VOICES() {
    return ["GOOGLE"];
  }
  get PENGUINMOD_VOICE_MAP() {
    return {
      GOOGLE: "google",
    };
  }
  get PENGUINMOD_VOICE_VOLUMES() {
    return {
      GOOGLE: 100,
    };
  }
  static get STATE_KEY() {
    return "Scratch.text2speech";
  }
  static get DEFAULT_TEXT2SPEECH_STATE() {
    return {
      voiceId: "ALTO",
    };
  }
  get DEFAULT_LANGUAGE() {
    return "en";
  }
  _getState(A) {
    let e = A.getCustomState(Q.STATE_KEY);
    if (!e) {
      e = B.simple(Q.DEFAULT_TEXT2SPEECH_STATE);
      A.setCustomState(Q.STATE_KEY, e);
    }
    return e;
  }
  _onTargetCreated(A, e) {
    if (e) {
      const t = e.getCustomState(Q.STATE_KEY);
      if (t) {
        A.setCustomState(Q.STATE_KEY, B.simple(t));
      }
    }
  }
  getInfo() {
    let A = "hello";
    if (this.isSupportedLanguage(this.getEditorLanguage())) {
      A = n({
        id: "text2speech.defaultTextToSpeak",
        default: "hello",
        description: "hello: the default text to speak",
      });
    }
    return {
      id: "text2speech",
      name: n({
        id: "text2speech.categoryName",
        default: "Text to Speech",
        description: "Name of the Text to Speech extension.",
      }),
      blockIconURI:
        "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNDBweCIgaGVpZ2h0PSI0MHB4IiB2aWV3Qm94PSIwIDAgNDAgNDAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUyLjIgKDY3MTQ1KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL1NvZnR3YXJlL1RleHQtdG8tU3BlZWNoLUJsb2NrPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGcgaWQ9IkV4dGVuc2lvbnMvU29mdHdhcmUvVGV4dC10by1TcGVlY2gtQmxvY2siIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS1vcGFjaXR5PSIwLjE1Ij4KICAgICAgICA8ZyBpZD0idGV4dDJzcGVlY2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQuMDAwMDAwLCA0LjAwMDAwMCkiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSIjMDAwMDAwIj4KICAgICAgICAgICAgPHBhdGggZD0iTTExLjUsMTcuNjY5MzQzNSBDMTEuNSwxNi42NTM5MjY5IDEwLjAwNjAxNDUsMTYuMDg0NDI3NCA5LjExMjU2MDI0LDE2Ljg4ODMgTDYuNDEyNTYwMjQsMTkuMDUwNzE0IEM1LjM5MzQ2NzU1LDE5Ljg2Njg5OTQgNC4wNzQ5NzM1MSwyMC4zMzE3NTc1IDIuNywyMC4zMzE3NTc1IEwyLjMsMjAuMzMxNzU3NSBDMS4yNjUxOTIzMywyMC4zMzE3NTc1IDAuNSwyMS4wMjEyMDAzIDAuNSwyMS45MDQwNzEgTDAuNSwyNi4xMzg3OTg2IEMwLjUsMjcuMDIxNjY5MyAxLjI2NTE5MjMzLDI3LjcxMTExMiAyLjMsMjcuNzExMTEyIEwyLjcsMjcuNzExMTEyIEM0LjE1NzU1NjgyLDI3LjcxMTExMiA1LjQ1MzcyMzIyLDI4LjEzMzUyNzEgNi41MTk3MjA5OCwyOC45OTggTDkuMTE4NDAyOTMsMzEuMTU5MzIxNiBDMTAuMDI2MTg1NSwzMS45MDkwNzkzIDExLjUsMzEuMzQ3MjY4OSAxMS41LDMwLjI4MzQyNTUgTDExLjUsMTcuNjY5MzQzNSBaIiBpZD0ic3BlYWtlciIgZmlsbD0iIzRENEQ0RCI+PC9wYXRoPgogICAgICAgICAgICA8cGF0aCBkPSJNMjEuNjQzNjA2NiwxNi41IEMxOS45NzcwMDk5LDE4LjQzNzAyMzQgMTcuMTA1MDI3NSwxOS45Mjg1NzE0IDE1LjY2NjY2NjcsMTkuOTI4NTcxNCBDMTUuNTEyNjM5NywxOS45Mjg1NzE0IDE1LjMxNjYyOTIsMTkuODk1OTAzIDE1LjEwOTcyNjUsMTkuNzkyNDUxNyBDMTQuNzM3NjAzOSwxOS42MDYzOTA0IDE0LjUsMTkuMjQ5OTg0NiAxNC41LDE4Ljc2MTkwNDggQzE0LjUsMTguNjU2ODA0MSAxNC41MTcwNTU1LDE4LjU1NDUwNzYgMTQuNTQ5NDQ2NywxOC40NTQwODQ0IEMxNC42MjU3NTQ1LDE4LjIxNzUwNjMgMTUuMTczNTcyMSwxNy40Njc1MzEgMTUuMjc3MjA3MSwxNy4yODA5ODgxIEMxNS41NDYzNTI2LDE2Ljc5NjUyNjEgMTUuNzM5MDI1LDE2LjIwNjM1NjEgMTUuODQzMjg5MSwxNS40MTYwMDM0IEMxMy4xODk3MDA1LDEzLjkyNjgzNjkgMTEuNSwxMS4xMTM5NjY4IDExLjUsOCBDMTEuNSwzLjMwNTU3OTYzIDE1LjMwNTU3OTYsLTAuNSAyMCwtMC41IEwyNCwtMC41IEMyOC42OTQ0MjA0LC0wLjUgMzIuNSwzLjMwNTU3OTYzIDMyLjUsOCBDMzIuNSwxMi42OTQ0MjA0IDI4LjY5NDQyMDQsMTYuNSAyNCwxNi41IEwyMS42NDM2MDY2LDE2LjUgWiIgaWQ9InNwZWVjaCIgZmlsbD0iI0ZGRkZGRiI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+",
      menuIconURI:
        "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUyLjIgKDY3MTQ1KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL1NvZnR3YXJlL1RleHQtdG8tU3BlZWNoLU1lbnU8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZyBpZD0iRXh0ZW5zaW9ucy9Tb2Z0d2FyZS9UZXh0LXRvLVNwZWVjaC1NZW51IiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0idGV4dDJzcGVlY2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIuMDAwMDAwLCAyLjAwMDAwMCkiIGZpbGwtcnVsZT0ibm9uemVybyI+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik01Ljc1LDguODM0NjcxNzMgQzUuNzUsOC4zMjY5NjM0NCA1LjAwMzAwNzI3LDguMDQyMjEzNzEgNC41NTYyODAxMiw4LjQ0NDE0OTk5IEwzLjIwNjI4MDEyLDkuNTI1MzU3MDIgQzIuNjk2NzMzNzgsOS45MzM0NDk2OCAyLjAzNzQ4Njc1LDEwLjE2NTg3ODggMS4zNSwxMC4xNjU4Nzg4IEwxLjE1LDEwLjE2NTg3ODggQzAuNjMyNTk2MTY1LDEwLjE2NTg3ODggMC4yNSwxMC41MTA2MDAyIDAuMjUsMTAuOTUyMDM1NSBMMC4yNSwxMy4wNjkzOTkzIEMwLjI1LDEzLjUxMDgzNDYgMC42MzI1OTYxNjUsMTMuODU1NTU2IDEuMTUsMTMuODU1NTU2IEwxLjM1LDEzLjg1NTU1NiBDMi4wNzg3Nzg0MSwxMy44NTU1NTYgMi43MjY4NjE2MSwxNC4wNjY3NjM2IDMuMjU5ODYwNDksMTQuNDk5IEw0LjU1OTIwMTQ3LDE1LjU3OTY2MDggQzUuMDEzMDkyNzYsMTUuOTU0NTM5NiA1Ljc1LDE1LjY3MzYzNDQgNS43NSwxNS4xNDE3MTI4IEw1Ljc1LDguODM0NjcxNzMgWiIgaWQ9InNwZWFrZXIiIHN0cm9rZS1vcGFjaXR5PSIwLjE1IiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMC41IiBmaWxsPSIjNEQ0RDREIj48L3BhdGg+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMC43MDQ4MzEzLDggQzkuNzkwNjc0NjgsOS4xMzExNDg0NyA4LjMwNjYxODQsOS43MTQyODU3MSA3LjgzMzMzMzMzLDkuNzE0Mjg1NzEgQzcuODMzMzMzMzMsOS43MTQyODU3MSA3LjUsOS43MTQyODU3MSA3LjUsOS4zODA5NTIzOCBDNy41LDkuMDg1MjI2ODQgOC4wNjIyMDE2OCw4LjkwMTk0MTY0IDguMTg5MDYwNjcsNy41Njc1NDA1OCBDNi44ODk5Njk5MSw2LjkwNjc5MDA1IDYsNS41NTczMjY4MyA2LDQgQzYsMS43OTA4NjEgNy43OTA4NjEsNC4wNTgxMjI1MWUtMTYgMTAsMCBMMTIsMCBDMTQuMjA5MTM5LC00LjA1ODEyMjUxZS0xNiAxNiwxLjc5MDg2MSAxNiw0IEMxNiw2LjIwOTEzOSAxNC4yMDkxMzksOCAxMiw4IEwxMC43MDQ4MzEzLDggWiIgaWQ9InNwZWVjaCIgZmlsbD0iIzBFQkQ4QyI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+",
      blocks: [
        {
          opcode: "speakAndWait",
          text: n({
            id: "text2speech.speakAndWaitBlock",
            default: "speak [WORDS]",
            description: "Speak some words.",
          }),
          blockType: o.COMMAND,
          arguments: {
            WORDS: {
              type: r.STRING,
              defaultValue: A,
            },
          },
        },
        {
          opcode: "setVoice",
          text: n({
            id: "text2speech.setVoiceBlock",
            default: "set voice to [VOICE]",
            description: "Set the voice for speech synthesis.",
          }),
          blockType: o.COMMAND,
          arguments: {
            VOICE: {
              type: r.STRING,
              menu: "voices",
              defaultValue: "ALTO",
            },
          },
        },
        {
          opcode: "setLanguage",
          text: n({
            id: "text2speech.setLanguageBlock",
            default: "set language to [LANGUAGE]",
            description: "Set the language for speech synthesis.",
          }),
          blockType: o.COMMAND,
          arguments: {
            LANGUAGE: {
              type: r.STRING,
              menu: "languages",
              defaultValue: this.getCurrentLanguage(),
            },
          },
        },
        {
          opcode: "setSpeed",
          text: n({
            id: "text2speech.setSpeedBlock",
            default: "set reading speed to [SPEED]%",
            description:
              "Set the reading speed and pitch for speech synthesis.",
          }),
          blockType: o.COMMAND,
          arguments: {
            SPEED: {
              type: r.NUMBER,
              defaultValue: 100,
            },
          },
        },
      ],
      menus: {
        voices: {
          acceptReporters: true,
          items: this.getVoiceMenu(),
        },
        languages: {
          acceptReporters: true,
          items: this.getLanguageMenu(),
        },
      },
    };
  }
  getEditorLanguage() {
    return (
      n.setup().locale ||
      navigator.language ||
      navigator.userLanguage ||
      this.DEFAULT_LANGUAGE
    ).toLowerCase();
  }
  getCurrentLanguage() {
    const A = this.runtime.getTargetForStage();
    if (A) {
      if (!A.textToSpeechLanguage) {
        this.setCurrentLanguage(this.getEditorLanguage());
      }
      return A.textToSpeechLanguage;
    } else {
      return this.DEFAULT_LANGUAGE;
    }
  }
  setCurrentLanguage(A) {
    const e = this.runtime.getTargetForStage();
    if (!e) {
      return;
    }
    if (this.isSupportedLanguage(A)) {
      e.textToSpeechLanguage = this._getExtensionLocaleForSupportedLocale(A);
    }
    const t = i.nameMap[A.toLowerCase()];
    if (t && this.isSupportedLanguage(t)) {
      e.textToSpeechLanguage = this._getExtensionLocaleForSupportedLocale(t);
    }
    e.textToSpeechLanguage ||= this.DEFAULT_LANGUAGE;
  }
  _getExtensionLocaleForSupportedLocale(A) {
    for (const e in this.LANGUAGE_INFO) {
      if (this.LANGUAGE_INFO[e].locales.includes(A)) {
        return e;
      }
    }
    c.error(`cannot find extension locale for locale ${A}`);
  }
  _getSpeechSynthLocale() {
    let A = this.LANGUAGE_INFO[this.DEFAULT_LANGUAGE].speechSynthLocale;
    if (this.LANGUAGE_INFO[this.getCurrentLanguage()]) {
      A = this.LANGUAGE_INFO[this.getCurrentLanguage()].speechSynthLocale;
    }
    return A;
  }
  _getPenguinModSynthLocale() {
    let A = this.LANGUAGE_INFO[this.DEFAULT_LANGUAGE].penguinmodSynthLocale;
    if (this.LANGUAGE_INFO[this.getCurrentLanguage()]) {
      A = this.LANGUAGE_INFO[this.getCurrentLanguage()].penguinmodSynthLocale;
    }
    return A;
  }
  _getSupportedLocales() {
    return Object.keys(this.LANGUAGE_INFO).reduce(
      (A, e) => A.concat(this.LANGUAGE_INFO[e].locales),
      [],
    );
  }
  isSupportedLanguage(A) {
    return this._supportedLocales.includes(A);
  }
  getVoiceMenu() {
    return Object.keys(this.VOICE_INFO).map((A) => ({
      text: this.VOICE_INFO[A].name,
      value: A,
    }));
  }
  getLanguageMenu() {
    const A = this.getEditorLanguage();
    const e = {};
    let t = i.menuMap[A];
    if (t) {
      let n = [];
      if (i.spokenLanguages) {
        n = i.spokenLanguages[A];
        t = t.concat(n);
      }
      t.forEach((A) => {
        e[A.code] = A.name;
      });
    }
    return Object.keys(this.LANGUAGE_INFO).map((A) => {
      let t = this.LANGUAGE_INFO[A].name;
      const n = e[A];
      if (n) {
        t = n;
      }
      t = t.charAt(0).toUpperCase() + t.slice(1);
      return {
        text: t,
        value: A,
      };
    });
  }
  setVoice(A, e) {
    const t = this._getState(e.target);
    let n = A.VOICE;
    let i = parseInt(n, 10);
    if (!isNaN(i)) {
      i -= 1;
      i = a.wrapClamp(i, 0, Object.keys(this.VOICE_INFO).length - 1);
      n = Object.keys(this.VOICE_INFO)[i];
    }
    if (Object.keys(this.VOICE_INFO).includes(n)) {
      t.voiceId = n;
    }
  }
  setLanguage(A) {
    this.setCurrentLanguage(A.LANGUAGE);
  }
  setSpeed(A, e) {
    const t = this._getState(e.target);
    const n = s.toNumber(A.SPEED) / 100;
    t.speed = E(n);
  }
  _stopAllSpeech() {
    this._soundPlayers.forEach((A) => {
      A.stop();
    });
  }
  speakAndWait(A, e) {
    let t = s.toString(A.WORDS);
    let n = this._getSpeechSynthLocale();
    const i = this._getState(e.target);
    let r = this.VOICE_INFO[i.voiceId].gender;
    let o = this.VOICE_INFO[i.voiceId].playbackRate;
    if (this.LANGUAGE_INFO[this.getCurrentLanguage()].singleGender) {
      r = "female";
      if (i.voiceId === "TENOR") {
        o = 0.89;
      }
      if (i.voiceId === "GIANT") {
        o = 0.79;
      }
    }
    if (i.voiceId === "KITTEN") {
      t = t.replace(/\S+/g, "meow");
      n = this.LANGUAGE_INFO[this.DEFAULT_LANGUAGE].speechSynthLocale;
    }
    let a = false;
    let B = "";
    let Q = 250;
    if (this.PENGUINMOD_VOICES.includes(i.voiceId)) {
      a = true;
      n = this._getPenguinModSynthLocale();
      B = this.PENGUINMOD_VOICE_MAP[i.voiceId];
      Q = this.PENGUINMOD_VOICE_VOLUMES[i.voiceId];
    }
    let u = "";
    u = a
      ? `https://gextapi.derpygamer2142.com/tts`
      : `https://synthesis-service.scratch.mit.edu/synth`;
    if (a) {
      u += `?lang=${n}`;
      u += `&voice=${B}`;
    } else {
      u += `?locale=${n}`;
    }
    u += `&gender=${r}`;
    let l = 128;
    if (a) {
      l = 512;
    }
    u += `&text=${encodeURIComponent(t.substring(0, l))}`;
    if (typeof i.speed == "number") {
      o *= i.speed;
      o = E(o);
    }
    return g(u, {}, 10000)
      .then((A) => {
        if (A.status !== 200) {
          throw new Error(
            `HTTP ${A.status} error reaching translation service`,
          );
        }
        return A.arrayBuffer();
      })
      .then((A) => {
        const e = {
          data: {
            buffer: A,
          },
        };
        return this.runtime.audioEngine.decodeSoundPlayer(e);
      })
      .then((A) => {
        this._soundPlayers.set(A.id, A);
        A.setPlaybackRate(o);
        const e = this.runtime.audioEngine.createEffectChain();
        e.set("volume", Q);
        A.connect(e);
        A.play();
        return new Promise((e) => {
          A.on("stop", () => {
            this._soundPlayers.delete(A.id);
            e();
          });
        });
      })
      .catch((A) => {
        c.warn(A);
      });
  }
}
module.exports = Q;
