const n = require("./59.js");
module.exports = class {
  constructor(A) {
    this.audioContext = A;
    this.connectingToMic = false;
    this.mic = null;
  }
  getLoudness() {
    if (!this.mic && !this.connectingToMic) {
      this.connectingToMic = true;
      navigator.mediaDevices
        .getUserMedia({
          audio: true,
        })
        .then((A) => {
          this.audioStream = A;
          this.mic = this.audioContext.createMediaStreamSource(A);
          this.analyser = this.audioContext.createAnalyser();
          this.mic.connect(this.analyser);
          this.micDataArray = new Float32Array(this.analyser.fftSize);
        })
        .catch((A) => {
          n.warn(A);
        });
    }
    if (this.mic && this.audioStream.active) {
      this.analyser.getFloatTimeDomainData(this.micDataArray);
      let A = 0;
      for (let e = 0; e < this.micDataArray.length; e++) {
        A += Math.pow(this.micDataArray[e], 2);
      }
      let e = Math.sqrt(A / this.micDataArray.length);
      if (this._lastValue) {
        e = Math.max(e, this._lastValue * 0.6);
      }
      this._lastValue = e;
      e *= 1.63;
      e = Math.sqrt(e);
      e = Math.round(e * 100);
      e = Math.min(e, 100);
      return e;
    }
    return -1;
  }
};
