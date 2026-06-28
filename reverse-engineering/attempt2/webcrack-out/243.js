const n = require("./107.js");
const i = require("./3.js");
const r = require("./1.js");
const o = require("./7.js");
const s = require("./2.js");
const a = require("./4.js");
const B = require("./114.js");
const c = require("./276.js");
const g = {
  MOTION: "motion",
  DIRECTION: "direction",
};
const E = {
  STAGE: "Stage",
  SPRITE: "this sprite",
};
const Q = {
  OFF: "off",
  ON: "on",
  ON_FLIPPED: "on-flipped",
};
class u {
  constructor(A) {
    this.runtime = A;
    this.detect = new c();
    this._lastUpdate = null;
    this.firstInstall = true;
    if (this.runtime.ioDevices) {
      this.runtime.on(n.PROJECT_LOADED, this.updateVideoDisplay.bind(this));
      this.runtime.on(n.PROJECT_RUN_START, this.reset.bind(this));
      this._loop();
    }
  }
  static get INTERVAL() {
    return 33;
  }
  static get DIMENSIONS() {
    return [480, 360];
  }
  static get STATE_KEY() {
    return "Scratch.videoSensing";
  }
  static get DEFAULT_MOTION_STATE() {
    return {
      motionFrameNumber: 0,
      motionAmount: 0,
      motionDirection: 0,
    };
  }
  get globalVideoTransparency() {
    const A = this.runtime.getTargetForStage();
    if (A) {
      return A.videoTransparency;
    } else {
      return 50;
    }
  }
  set globalVideoTransparency(A) {
    const e = this.runtime.getTargetForStage();
    if (e) {
      e.videoTransparency = A;
    }
    return A;
  }
  get globalVideoState() {
    const A = this.runtime.getTargetForStage();
    if (A) {
      return A.videoState;
    } else {
      return Q.OFF;
    }
  }
  set globalVideoState(A) {
    const e = this.runtime.getTargetForStage();
    if (e) {
      e.videoState = A;
    }
    return A;
  }
  updateVideoDisplay() {
    this.setVideoTransparency({
      TRANSPARENCY: this.globalVideoTransparency,
    });
    this.videoToggle({
      VIDEO_STATE: this.globalVideoState,
    });
  }
  reset() {
    this.detect.reset();
    const A = this.runtime.targets;
    for (let e = 0; e < A.length; e++) {
      const t = A[e].getCustomState(u.STATE_KEY);
      if (t) {
        t.motionAmount = 0;
        t.motionDirection = 0;
      }
    }
  }
  _loop() {
    setTimeout(
      this._loop.bind(this),
      Math.max(this.runtime.currentStepTime, u.INTERVAL),
    );
    const A = Date.now();
    if (this._lastUpdate === null) {
      this._lastUpdate = A;
    }
    if (A - this._lastUpdate > u.INTERVAL) {
      const e = this.runtime.ioDevices.video.getFrame({
        format: B.FORMAT_IMAGE_DATA,
        dimensions: u.DIMENSIONS,
      });
      if (e) {
        this._lastUpdate = A;
        this.detect.addFrame(e.data);
      }
    }
  }
  _buildMenu(A) {
    return A.map((A, e) => {
      const t = {
        text: A.name,
      };
      t.value = A.value || String(e + 1);
      return t;
    });
  }
  _getMotionState(A) {
    let e = A.getCustomState(u.STATE_KEY);
    if (!e) {
      e = o.simple(u.DEFAULT_MOTION_STATE);
      A.setCustomState(u.STATE_KEY, e);
    }
    return e;
  }
  static get SensingAttribute() {
    return g;
  }
  get ATTRIBUTE_INFO() {
    return [
      {
        name: a({
          id: "videoSensing.motion",
          default: "motion",
          description:
            'Attribute for the "video [ATTRIBUTE] on [SUBJECT]" block',
        }),
        value: g.MOTION,
      },
      {
        name: a({
          id: "videoSensing.direction",
          default: "direction",
          description:
            'Attribute for the "video [ATTRIBUTE] on [SUBJECT]" block',
        }),
        value: g.DIRECTION,
      },
    ];
  }
  static get SensingSubject() {
    return E;
  }
  get SUBJECT_INFO() {
    return [
      {
        name: a({
          id: "videoSensing.sprite",
          default: "sprite",
          description: 'Subject for the "video [ATTRIBUTE] on [SUBJECT]" block',
        }),
        value: E.SPRITE,
      },
      {
        name: a({
          id: "videoSensing.stage",
          default: "stage",
          description: 'Subject for the "video [ATTRIBUTE] on [SUBJECT]" block',
        }),
        value: E.STAGE,
      },
    ];
  }
  static get VideoState() {
    return Q;
  }
  get VIDEO_STATE_INFO() {
    return [
      {
        name: a({
          id: "videoSensing.off",
          default: "off",
          description: 'Option for the "turn video [STATE]" block',
        }),
        value: Q.OFF,
      },
      {
        name: a({
          id: "videoSensing.on",
          default: "on",
          description: 'Option for the "turn video [STATE]" block',
        }),
        value: Q.ON,
      },
      {
        name: a({
          id: "videoSensing.onFlipped",
          default: "on flipped",
          description:
            'Option for the "turn video [STATE]" block that causes the video to be flipped horizontally (reversed as in a mirror)',
        }),
        value: Q.ON_FLIPPED,
      },
    ];
  }
  getInfo() {
    if (this.firstInstall) {
      this.globalVideoState = Q.ON;
      this.globalVideoTransparency = 50;
      this.updateVideoDisplay();
      this.firstInstall = false;
    }
    return {
      id: "videoSensing",
      name: a({
        id: "videoSensing.categoryName",
        default: "Video Sensing",
        description: "Label for the video sensing extension category",
      }),
      blockIconURI:
        "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNDBweCIgaGVpZ2h0PSI0MHB4IiB2aWV3Qm94PSIwIDAgNDAgNDAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUyLjIgKDY3MTQ1KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL1NvZnR3YXJlL1ZpZGVvLVNlbnNpbmctQmxvY2s8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZyBpZD0iRXh0ZW5zaW9ucy9Tb2Z0d2FyZS9WaWRlby1TZW5zaW5nLUJsb2NrIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utb3BhY2l0eT0iMC4xNSI+CiAgICAgICAgPGcgaWQ9InZpZGVvLW1vdGlvbiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMC4wMDAwMDAsIDEwLjAwMDAwMCkiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSIjMDAwMDAwIj4KICAgICAgICAgICAgPGNpcmNsZSBpZD0iT3ZhbC1Db3B5IiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGN4PSIzMiIgY3k9IjE2IiByPSI0LjUiPjwvY2lyY2xlPgogICAgICAgICAgICA8Y2lyY2xlIGlkPSJPdmFsLUNvcHkiIGZpbGw9IiNGRkZGRkYiIG9wYWNpdHk9IjAuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjeD0iMzIiIGN5PSIxMiIgcj0iNC41Ij48L2NpcmNsZT4KICAgICAgICAgICAgPGNpcmNsZSBpZD0iT3ZhbC1Db3B5IiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjc1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGN4PSIzMiIgY3k9IjgiIHI9IjQuNSI+PC9jaXJjbGU+CiAgICAgICAgICAgIDxjaXJjbGUgaWQ9Ik92YWwiIGZpbGw9IiNGRkZGRkYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgY3g9IjMyIiBjeT0iNCIgcj0iNC41Ij48L2NpcmNsZT4KICAgICAgICAgICAgPHBhdGggZD0iTTIyLjY3MTk0NzcsNC40MTk1NzY0OSBMMTYuNSw4LjQxOTkxMjk4IEwxNi41LDYuMSBDMTYuNSw0LjA4OTc2NDU0IDE0LjkzNzE4MDYsMi41IDEzLDIuNSBMNC4xLDIuNSBDMi4wNzYxNDIzNywyLjUgMC41LDQuMDc2MTQyMzcgMC41LDYuMSBMMC41LDE0IEMwLjUsMTUuOTI3Mzk4NyAyLjA4NDQ5ODM5LDE3LjUxMTg5NzEgNC4xLDE3LjYgTDEzLDE3LjYgQzE0LjkwMTY2MDIsMTcuNiAxNi41LDE1Ljk0NjU0NSAxNi41LDE0IEwxNi41LDExLjcxNjkwNDggTDIyLjc1NzI0NzksMTUuNDcxMjUzNSBMMjIuODUzNTUzNCwxNS41NDY0NDY2IEMyMi44NzM3ODg2LDE1LjU2NjY4MTggMjIuOTUxNTMxLDE1LjYgMjMsMTUuNiBDMjMuMjY2OTg2NSwxNS42IDIzLjUsMTUuMzgyNTIwNyAyMy41LDE1LjEgTDIzLjUsNC44IEMyMy41LDQuODM2NzY1MzggMjMuNDQzODA1OCw0LjcwNTY0NTYzIDIzLjM3MTI1MzUsNC41NTcyNDc4OCBDMjMuMjI1OTA1Niw0LjMxNTAwMTM5IDIyLjk0MTU5MzcsNC4yNTgxMzg5OSAyMi42NzE5NDc3LDQuNDE5NTc2NDkgWiIgaWQ9InZpZGVvXzM3XyIgZmlsbD0iIzRENEQ0RCI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+",
      menuIconURI:
        "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUyLjIgKDY3MTQ1KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL1NvZnR3YXJlL1ZpZGVvLVNlbnNpbmctTWVudTwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxnIGlkPSJFeHRlbnNpb25zL1NvZnR3YXJlL1ZpZGVvLVNlbnNpbmctTWVudSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9InZpZGVvLW1vdGlvbiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMC4wMDAwMDAsIDUuMDAwMDAwKSIgZmlsbC1ydWxlPSJub256ZXJvIj4KICAgICAgICAgICAgPGNpcmNsZSBpZD0iT3ZhbC1Db3B5IiBmaWxsPSIjMEVCRDhDIiBvcGFjaXR5PSIwLjI1IiBjeD0iMTYiIGN5PSI4IiByPSIyIj48L2NpcmNsZT4KICAgICAgICAgICAgPGNpcmNsZSBpZD0iT3ZhbC1Db3B5IiBmaWxsPSIjMEVCRDhDIiBvcGFjaXR5PSIwLjUiIGN4PSIxNiIgY3k9IjYiIHI9IjIiPjwvY2lyY2xlPgogICAgICAgICAgICA8Y2lyY2xlIGlkPSJPdmFsLUNvcHkiIGZpbGw9IiMwRUJEOEMiIG9wYWNpdHk9IjAuNzUiIGN4PSIxNiIgY3k9IjQiIHI9IjIiPjwvY2lyY2xlPgogICAgICAgICAgICA8Y2lyY2xlIGlkPSJPdmFsIiBmaWxsPSIjMEVCRDhDIiBjeD0iMTYiIGN5PSIyIiByPSIyIj48L2NpcmNsZT4KICAgICAgICAgICAgPHBhdGggZD0iTTExLjMzNTk3MzksMi4yMDk3ODgyNSBMOC4yNSw0LjIwOTk1NjQ5IEw4LjI1LDMuMDUgQzguMjUsMi4wNDQ4ODIyNyA3LjQ2ODU5MDMxLDEuMjUgNi41LDEuMjUgTDIuMDUsMS4yNSBDMS4wMzgwNzExOSwxLjI1IDAuMjUsMi4wMzgwNzExOSAwLjI1LDMuMDUgTDAuMjUsNyBDMC4yNSw3Ljk2MzY5OTM3IDEuMDQyMjQ5MTksOC43NTU5NDg1NiAyLjA1LDguOCBMNi41LDguOCBDNy40NTA4MzAwOSw4LjggOC4yNSw3Ljk3MzI3MjUgOC4yNSw3IEw4LjI1LDUuODU4NDUyNDEgTDguNjI4NjIzOTQsNi4wODU2MjY3NyBMMTEuNDI2Nzc2Nyw3Ljc3MzIyMzMgQzExLjQzNjg5NDMsNy43ODMzNDA5MSAxMS40NzU3NjU1LDcuOCAxMS41LDcuOCBDMTEuNjMzNDkzMiw3LjggMTEuNzUsNy42OTEyNjAzNCAxMS43NSw3LjU1IEwxMS43NSwyLjQgQzExLjc1LDIuNDE4MzgyNjkgMTEuNzIxOTAyOSwyLjM1MjgyMjgyIDExLjY4NTYyNjgsMi4yNzg2MjM5NCBDMTEuNjEyOTUyOCwyLjE1NzUwMDY5IDExLjQ3MDc5NjgsMi4xMjkwNjk1IDExLjMzNTk3MzksMi4yMDk3ODgyNSBaIiBpZD0idmlkZW9fMzdfIiBzdHJva2Utb3BhY2l0eT0iMC4xNSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjAuNSIgZmlsbD0iIzRENEQ0RCI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+",
      blocks: [
        {
          opcode: "whenMotionGreaterThan",
          text: a({
            id: "videoSensing.whenMotionGreaterThan",
            default: "when video motion > [REFERENCE]",
            description:
              "Event that triggers when the amount of motion is greater than [REFERENCE]",
          }),
          blockType: r.HAT,
          arguments: {
            REFERENCE: {
              type: i.NUMBER,
              defaultValue: 10,
            },
          },
        },
        {
          opcode: "videoOn",
          blockType: r.REPORTER,
          text: a({
            id: "videoSensing.videoOn",
            default: "video [ATTRIBUTE] on [SUBJECT]",
            description:
              "Reporter that returns the amount of [ATTRIBUTE] for the selected [SUBJECT]",
          }),
          arguments: {
            ATTRIBUTE: {
              type: i.STRING,
              menu: "ATTRIBUTE",
              defaultValue: g.MOTION,
            },
            SUBJECT: {
              type: i.STRING,
              menu: "SUBJECT",
              defaultValue: E.SPRITE,
            },
          },
        },
        {
          opcode: "videoToggle",
          text: a({
            id: "videoSensing.videoToggle",
            default: "turn video [VIDEO_STATE]",
            description: "Controls display of the video preview layer",
          }),
          arguments: {
            VIDEO_STATE: {
              type: i.STRING,
              menu: "VIDEO_STATE",
              defaultValue: Q.ON,
            },
          },
        },
        {
          opcode: "setVideoTransparency",
          text: a({
            id: "videoSensing.setVideoTransparency",
            default: "set video transparency to [TRANSPARENCY]",
            description: "Controls transparency of the video preview layer",
          }),
          arguments: {
            TRANSPARENCY: {
              type: i.NUMBER,
              defaultValue: 50,
            },
          },
        },
      ],
      menus: {
        ATTRIBUTE: {
          acceptReporters: true,
          items: this._buildMenu(this.ATTRIBUTE_INFO),
        },
        SUBJECT: {
          acceptReporters: true,
          items: this._buildMenu(this.SUBJECT_INFO),
        },
        VIDEO_STATE: {
          acceptReporters: true,
          items: this._buildMenu(this.VIDEO_STATE_INFO),
        },
      },
    };
  }
  _analyzeLocalMotion(A) {
    const e = this.runtime.renderer._allDrawables[A.drawableID];
    const t = this._getMotionState(A);
    this.detect.getLocalMotion(e, t);
    return t;
  }
  videoOn(A, e) {
    this.detect.analyzeFrame();
    let t = this.detect;
    if (A.SUBJECT === E.SPRITE) {
      t = this._analyzeLocalMotion(e.target);
    }
    if (A.ATTRIBUTE === g.MOTION) {
      return t.motionAmount;
    } else {
      return t.motionDirection;
    }
  }
  whenMotionGreaterThan(A, e) {
    this.detect.analyzeFrame();
    return (
      this._analyzeLocalMotion(e.target).motionAmount > Number(A.REFERENCE)
    );
  }
  videoToggle(A) {
    const e = A.VIDEO_STATE;
    this.globalVideoState = e;
    if (e === Q.OFF) {
      this.runtime.ioDevices.video.disableVideo();
    } else {
      this.runtime.ioDevices.video.enableVideo();
      this.runtime.ioDevices.video.mirror = e === Q.ON;
    }
  }
  setVideoTransparency(A) {
    const e = s.toNumber(A.TRANSPARENCY);
    this.globalVideoTransparency = e;
    this.runtime.ioDevices.video.setPreviewGhost(e);
  }
}
module.exports = u;
