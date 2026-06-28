const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
const o = `
<!-- %b4 > nah -->
<block type="event_whenbroadcastreceived"></block>
<block type="pmEventsExpansion_sendWithData">
    <value name="BROADCAST">
        <shadow type="event_broadcast_menu"></shadow>
    </value>
    <value name="DATA">
        <shadow type="text">
            <field name="TEXT">abc</field>
        </shadow>
    </value>
</block>
<block type="pmEventsExpansion_isBroadcastReceived">
    <value name="BROADCAST">
        <shadow type="event_broadcast_menu"></shadow>
    </value>
</block>
%b5>
<sep gap="36"/>
<!-- %b6 > -->
<block type="pmEventsExpansion_broadcastToSprite">
    <value name="BROADCAST">
        <shadow type="event_broadcast_menu"></shadow>
    </value>
</block>
<block type="pmEventsExpansion_broadcastFunction">
    <value name="BROADCAST">
        <shadow type="event_broadcast_menu"></shadow>
    </value>
</block>
<block type="pmEventsExpansion_broadcastFunctionArgs">
    <value name="BROADCAST">
        <shadow type="event_broadcast_menu"></shadow>
    </value>
    <value name="ARGS">
        <shadow type="text">
            <field name="TEXT">abc</field>
        </shadow>
    </value>
</block>
%b8>
<sep gap="36"/>
%b2>
%b0>
%b1>
<sep gap="36"/>
<block type="pmEventsExpansion_broadcastThreadCount">
    <value name="BROADCAST">
        <shadow type="event_broadcast_menu"></shadow>
    </value>
</block>
`;
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this._otherFrame = false;
    this.runtime.on("RUNTIME_STEP_START", () => {
      this._everyOtherFrame();
    });
  }
  _everyOtherFrame() {
    if (this._otherFrame) {
      this.runtime.startHats("pmEventsExpansion_everyOtherFrame");
      this._otherFrame = false;
    } else {
      this._otherFrame = true;
    }
  }
  orderCategoryBlocks(A) {
    let e = o;
    let t = 0;
    for (const n of A) {
      e = e.replace("%b" + t + ">", n);
      t++;
    }
    return [e];
  }
  getInfo() {
    return {
      id: "pmEventsExpansion",
      name: "Events Expansion",
      color1: "#FFBF00",
      color2: "#E6AC00",
      color3: "#CC9900",
      isDynamic: true,
      orderBlocks: this.orderCategoryBlocks,
      blocks: [
        {
          opcode: "everyOtherFrame",
          text: "every other frame",
          blockType: n.EVENT,
          isEdgeActivated: false,
          switches: [
            {
              isNoop: true,
            },
            "neverr",
          ],
        },
        {
          opcode: "neverr",
          text: "never",
          blockType: n.EVENT,
          isEdgeActivated: false,
          switches: [
            "everyOtherFrame",
            {
              isNoop: true,
            },
          ],
        },
        {
          opcode: "whenSpriteClicked",
          text: "when [SPRITE] clicked",
          blockType: n.EVENT,
          isEdgeActivated: false,
          arguments: {
            SPRITE: {
              type: i.STRING,
              menu: "spriteName",
            },
          },
        },
        {
          opcode: "sendWithData",
          text: "broadcast [BROADCAST] with data [DATA]",
          blockType: n.COMMAND,
          arguments: {
            BROADCAST: {
              type: i.STRING,
              defaultValue: "your not supposed to see this?",
            },
            DATA: {
              type: i.STRING,
              defaultValue: "abc",
            },
          },
        },
        {
          opcode: "receivedData",
          text: "when I receive [BROADCAST] with data",
          blockType: n.EVENT,
          isEdgeActivated: false,
          hideFromPallete: true,
          arguments: {
            BROADCAST: {
              type: i.STRING,
              menu: "broadcastMenu",
            },
          },
        },
        {
          opcode: "isBroadcastReceived",
          text: "is message [BROADCAST] received?",
          blockType: n.BOOLEAN,
          hideFromPalette: true,
          arguments: {
            BROADCAST: {
              type: i.STRING,
              defaultValue: "your not supposed to see this?",
            },
          },
        },
        {
          opcode: "recievedDataReporter",
          text: "recieved data",
          blockType: n.REPORTER,
          allowDropAnywhere: true,
          disableMonitor: true,
        },
        {
          opcode: "broadcastToSprite",
          text: "broadcast [BROADCAST] to [SPRITE]",
          blockType: n.COMMAND,
          arguments: {
            BROADCAST: {
              type: i.STRING,
              defaultValue: "your not supposed to see this?",
            },
            SPRITE: {
              type: i.STRING,
              menu: "spriteName",
            },
          },
        },
        {
          opcode: "broadcastFunction",
          text: "broadcast [BROADCAST] and wait",
          blockType: n.REPORTER,
          disableMonitor: true,
          allowDropAnywhere: true,
          arguments: {
            BROADCAST: {
              type: i.STRING,
              defaultValue: "your not supposed to see this?",
            },
          },
          switches: [
            {
              isNoop: true,
            },
            "broadcastFunctionArgs",
            "broadcastThreadCount",
          ],
          switchText: "broadcast and wait",
        },
        {
          opcode: "returnFromBroadcastFunc",
          text: "return [VALUE]",
          blockType: n.COMMAND,
          isTerminal: true,
          disableMonitor: true,
          arguments: {
            VALUE: {
              type: i.STRING,
              defaultValue: "1",
            },
          },
        },
        {
          opcode: "broadcastThreadCount",
          text: "broadcast [BROADCAST] and get # of blocks started",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            BROADCAST: {
              type: i.STRING,
              defaultValue: "your not supposed to see this?",
            },
          },
          switches: [
            "broadcastFunction",
            "broadcastFunctionArgs",
            {
              isNoop: true,
            },
          ],
          switchText: "broadcast and get blocks started",
        },
        {
          opcode: "broadcastFunctionArgs",
          text: "broadcast [BROADCAST] with data [ARGS] and wait",
          blockType: n.REPORTER,
          disableMonitor: true,
          allowDropAnywhere: true,
          arguments: {
            BROADCAST: {
              type: i.STRING,
              defaultValue: "your not supposed to see this?",
            },
            ARGS: {
              type: i.STRING,
              defaultValue: "abc",
            },
          },
          switches: [
            "broadcastFunction",
            {
              isNoop: true,
            },
            "broadcastThreadCount",
          ],
          switchText: "broadcast with data",
        },
      ],
      menus: {
        spriteName: "_spriteName",
        broadcastMenu: "_broadcastMenu",
      },
    };
  }
  _spriteId() {
    const A = [];
    for (const e of this.runtime.targets) {
      if (e.isOriginal) {
        if (e.isStage) {
          A.push({
            text: "stage",
            value: e.id,
          });
        } else {
          A.push({
            text: e.sprite.name,
            value: e.id,
          });
        }
      }
    }
    if (A.length <= 0) {
      return [
        {
          text: "",
          value: "",
        },
      ];
    } else {
      return A;
    }
  }
  _spriteName() {
    const A = [];
    for (const e of this.runtime.targets) {
      if (e.isOriginal) {
        if (e.isStage) {
          A.push({
            text: "stage",
            value: "_stage_",
          });
        } else {
          A.push({
            text: e.sprite.name,
            value: e.sprite.name,
          });
        }
      }
    }
    if (A.length <= 0) {
      return [
        {
          text: "",
          value: "",
        },
      ];
    } else {
      return A;
    }
  }
  _broadcastMenu() {
    const A = [];
    for (const e of this.runtime.targets) {
      if (e.isOriginal) {
        if (e.isStage) {
          A.push({
            text: "stage",
            value: e.id,
          });
        } else {
          A.push({
            text: e.sprite.name,
            value: e.id,
          });
        }
      }
    }
    if (A.length <= 0) {
      return [
        {
          text: "",
          value: "",
        },
      ];
    } else {
      return A;
    }
  }
  sendWithData(A, e) {
    const t = r.toString(A.BROADCAST);
    const n = r.toString(A.DATA);
    const i = e.runtime.getTargetForStage().lookupBroadcastMsg("", t);
    if (i) {
      i.isSent = true;
    }
    const o = e.startHats("event_whenbroadcastreceived", {
      BROADCAST_OPTION: t,
    });
    for (const A of o) {
      A.__evex_recievedDataa = n;
    }
  }
  broadcastToSprite(A, e) {
    const t = r.toString(A.BROADCAST);
    const n = e.runtime.getTargetForStage().lookupBroadcastMsg("", t);
    if (n) {
      n.isSent = true;
    }
    const i = r.toString(A.SPRITE);
    const o =
      i === "_stage_"
        ? this.runtime.getTargetForStage()
        : this.runtime.getSpriteTargetByName(i);
    e.startHats(
      "event_whenbroadcastreceived",
      {
        BROADCAST_OPTION: t,
      },
      o,
    );
  }
  broadcastThreadCount(A, e) {
    const t = r.toString(A.BROADCAST);
    const n = e.runtime.getTargetForStage().lookupBroadcastMsg("", t);
    if (n) {
      n.isSent = true;
    }
    return e.startHats("event_whenbroadcastreceived", {
      BROADCAST_OPTION: t,
    }).length;
  }
  recievedDataReporter(A, e) {
    return e.thread.__evex_recievedDataa;
  }
  returnFromBroadcastFunc(A, e) {
    e.thread.__evex_returnDataa = A.VALUE;
  }
  isBroadcastReceived(A, e) {
    const t = r.toString(A.BROADCAST);
    const n = e.runtime.getTargetForStage().lookupBroadcastMsg("", t);
    return r.toBoolean(n && n.isSent);
  }
  broadcastFunction() {}
  broadcastFunctionArgs() {}
};
