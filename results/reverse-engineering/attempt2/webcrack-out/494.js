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
const r = require("./19.js");
const o = require("./58.js");
const s = require("./35.js");
const a = require("./46.js");
const B = {
  color4f: [0, 0, 1, 1],
  diameter: 1,
};
module.exports = class extends s {
  constructor(A, e) {
    super(A, e);
    this._size = null;
    this._framebuffer = null;
    this._silhouetteDirty = false;
    this._silhouettePixels = null;
    this._silhouetteImageData = null;
    this._lineOnBufferDrawRegionId = {
      enter: () => this._enterDrawLineOnBuffer(),
      exit: () => this._exitDrawLineOnBuffer(),
    };
    this._usePenBufferDrawRegionId = {
      enter: () => this._enterUsePenBuffer(),
      exit: () => this._exitUsePenBuffer(),
    };
    const t = this._renderer.gl;
    this.renderQuality = 1;
    this._nativeSize = e.getNativeSize();
    this._lineShader = this._renderer._shaderManager.getShader(
      a.DRAW_MODE.line,
      0,
    );
    this._drawTextureShader = this._renderer._shaderManager.getShader(
      a.DRAW_MODE.default,
      0,
    );
    this._drawTextureRegionId = {
      enter: () => this._enterDrawTexture(),
      exit: () => this._exitDrawTexture(),
    };
    this.a_position_glbuffer = t.createBuffer();
    this.a_position_loc = t.getAttribLocation(
      this._lineShader.program,
      "a_position",
    );
    this.a_lineColor_loc = t.getAttribLocation(
      this._lineShader.program,
      "a_lineColor",
    );
    this.a_lineThicknessAndLength_loc = t.getAttribLocation(
      this._lineShader.program,
      "a_lineThicknessAndLength",
    );
    this.a_penPoints_loc = t.getAttribLocation(
      this._lineShader.program,
      "a_penPoints",
    );
    this.attribute_glbuffer = t.createBuffer();
    this.attribute_index = 0;
    this.attribute_data = new Float32Array(163800);
    t.bindBuffer(t.ARRAY_BUFFER, this.attribute_glbuffer);
    t.bufferData(t.ARRAY_BUFFER, this.attribute_data.length * 4, t.STREAM_DRAW);
    if (t.drawArraysInstanced) {
      this.instancedRendering = true;
      this.glDrawArraysInstanced = t.drawArraysInstanced.bind(t);
      this.glVertexAttribDivisor = t.vertexAttribDivisor.bind(t);
    } else {
      const A = t.getExtension("ANGLE_instanced_arrays");
      if (A) {
        this.instancedRendering = true;
        this.glDrawArraysInstanced = A.drawArraysInstancedANGLE.bind(A);
        this.glVertexAttribDivisor = A.vertexAttribDivisorANGLE.bind(A);
      } else {
        this.instancedRendering = false;
      }
    }
    if (this.instancedRendering) {
      t.bindBuffer(t.ARRAY_BUFFER, this.a_position_glbuffer);
      t.bufferData(
        t.ARRAY_BUFFER,
        new Float32Array([1, 0, 0, 0, 1, 1, 0, 1]),
        t.STATIC_DRAW,
      );
    } else {
      const A = new Float32Array(32760);
      for (let e = 0; e < A.length; e += 12) {
        A[e + 0] = 1;
        A[e + 1] = 0;
        A[e + 2] = 0;
        A[e + 3] = 0;
        A[e + 4] = 1;
        A[e + 5] = 1;
        A[e + 6] = 1;
        A[e + 7] = 1;
        A[e + 8] = 0;
        A[e + 9] = 0;
        A[e + 10] = 0;
        A[e + 11] = 1;
      }
      t.bindBuffer(t.ARRAY_BUFFER, this.a_position_glbuffer);
      t.bufferData(t.ARRAY_BUFFER, A, t.STATIC_DRAW);
    }
    this.onNativeSizeChanged = this.onNativeSizeChanged.bind(this);
    this._renderer.on(o.Events.NativeSizeChanged, this.onNativeSizeChanged);
    this._setCanvasSize(e.getNativeSize());
  }
  dispose() {
    this._renderer.removeListener(
      o.Events.NativeSizeChanged,
      this.onNativeSizeChanged,
    );
    this._renderer.gl.deleteTexture(this._texture);
    this._texture = null;
    super.dispose();
  }
  get size() {
    return this._nativeSize;
  }
  useNearest(A) {
    return Math.max(A[0], A[1]) >= 100;
  }
  getTexture(A, e) {
    return this._texture;
  }
  clear() {
    this._renderer.enterDrawRegion(this._usePenBufferDrawRegionId);
    const A = this._renderer.gl;
    A.clearColor(0, 0, 0, 0);
    A.clear(A.COLOR_BUFFER_BIT);
    this._silhouetteDirty = true;
  }
  drawPoint(A, e, t) {
    this.drawLine(A, e, t, e, t);
  }
  drawLine(A, e, t, n, i) {
    const r = A.diameter || B.diameter;
    const o = r === 1 || r === 3 ? 0.5 : 0;
    this._drawLineOnBuffer(A, e + o, t + o, n + o, i + o);
    this._silhouetteDirty = true;
  }
  _enterDrawLineOnBuffer() {
    const A = this._renderer.gl;
    r.bindFramebufferInfo(A, this._framebuffer);
    A.viewport(0, 0, this._size[0], this._size[1]);
    const e = this._lineShader;
    A.useProgram(e.program);
    const t = {
      u_skin: this._texture,
      u_stageSize: this._size,
    };
    r.setUniforms(e, t);
    A.bindBuffer(A.ARRAY_BUFFER, this.a_position_glbuffer);
    A.enableVertexAttribArray(this.a_position_loc);
    A.vertexAttribPointer(this.a_position_loc, 2, A.FLOAT, false, 8, 0);
    this.attribute_index = 0;
  }
  _exitDrawLineOnBuffer() {
    if (this.attribute_index) {
      this._flushLines();
    }
    const A = this._renderer.gl;
    r.bindFramebufferInfo(A, null);
  }
  _enterUsePenBuffer() {
    r.bindFramebufferInfo(this._renderer.gl, this._framebuffer);
  }
  _exitUsePenBuffer() {
    r.bindFramebufferInfo(this._renderer.gl, null);
  }
  _enterDrawTexture() {
    this._enterUsePenBuffer();
    const A = this._renderer.gl;
    A.viewport(0, 0, this._size[0], this._size[1]);
    A.useProgram(this._drawTextureShader.program);
    r.setBuffersAndAttributes(
      A,
      this._drawTextureShader,
      this._renderer._bufferInfo,
    );
  }
  _exitDrawTexture() {
    this._exitUsePenBuffer();
  }
  _drawPenTexture(A) {
    this._renderer.enterDrawRegion(this._drawTextureRegionId);
    const e = this._renderer.gl;
    const t = this._size[0];
    const n = this._size[1];
    const i = {
      u_skin: A,
      u_projectionMatrix: r.m4.ortho(
        t / 2,
        t / -2,
        n / -2,
        n / 2,
        -1,
        1,
        r.m4.identity(),
      ),
      u_modelMatrix: r.m4.scaling(r.v3.create(t, n, 0), r.m4.identity()),
    };
    r.setTextureParameters(e, A, {
      minMag: e.NEAREST,
    });
    r.setUniforms(this._drawTextureShader, i);
    r.drawBufferInfo(e, this._renderer._bufferInfo, e.TRIANGLES);
  }
  _drawLineOnBuffer(A, e, t, n, i) {
    this._renderer.enterDrawRegion(this._lineOnBufferDrawRegionId);
    const r = this.instancedRendering ? 1 : 6;
    if (this.attribute_index + r * 10 > 163800) {
      this._flushLines();
    }
    const o = A.color4f || B.color4f;
    e *= this.renderQuality;
    t *= this.renderQuality;
    const s = (n *= this.renderQuality) - e;
    const a = (i *= this.renderQuality) - t;
    const c = Math.sqrt(s * s + a * a);
    const g = (A.diameter || B.diameter) * this.renderQuality;
    for (let A = 0; A < r; A++) {
      this.attribute_data[this.attribute_index] = o[0] * o[3];
      this.attribute_index++;
      this.attribute_data[this.attribute_index] = o[1] * o[3];
      this.attribute_index++;
      this.attribute_data[this.attribute_index] = o[2] * o[3];
      this.attribute_index++;
      this.attribute_data[this.attribute_index] = o[3];
      this.attribute_index++;
      this.attribute_data[this.attribute_index] = g;
      this.attribute_index++;
      this.attribute_data[this.attribute_index] = c;
      this.attribute_index++;
      this.attribute_data[this.attribute_index] = e;
      this.attribute_index++;
      this.attribute_data[this.attribute_index] = -t;
      this.attribute_index++;
      this.attribute_data[this.attribute_index] = s;
      this.attribute_index++;
      this.attribute_data[this.attribute_index] = -a;
      this.attribute_index++;
    }
  }
  _flushLines() {
    const A = this._renderer.gl;
    A.bindBuffer(A.ARRAY_BUFFER, this.attribute_glbuffer);
    A.bufferSubData(
      A.ARRAY_BUFFER,
      0,
      new Float32Array(this.attribute_data.buffer, 0, this.attribute_index),
    );
    A.enableVertexAttribArray(this.a_lineColor_loc);
    A.vertexAttribPointer(this.a_lineColor_loc, 4, A.FLOAT, false, 40, 0);
    A.enableVertexAttribArray(this.a_lineThicknessAndLength_loc);
    A.vertexAttribPointer(
      this.a_lineThicknessAndLength_loc,
      2,
      A.FLOAT,
      false,
      40,
      16,
    );
    A.enableVertexAttribArray(this.a_penPoints_loc);
    A.vertexAttribPointer(this.a_penPoints_loc, 4, A.FLOAT, false, 40, 24);
    if (this.instancedRendering) {
      this.glVertexAttribDivisor(this.a_lineColor_loc, 1);
      this.glVertexAttribDivisor(this.a_lineThicknessAndLength_loc, 1);
      this.glVertexAttribDivisor(this.a_penPoints_loc, 1);
      this.glDrawArraysInstanced(
        A.TRIANGLE_STRIP,
        0,
        4,
        this.attribute_index / 10,
      );
      this.glVertexAttribDivisor(this.a_lineColor_loc, 0);
      this.glVertexAttribDivisor(this.a_lineThicknessAndLength_loc, 0);
      this.glVertexAttribDivisor(this.a_penPoints_loc, 0);
    } else {
      A.drawArrays(A.TRIANGLES, 0, this.attribute_index / 10);
    }
    this.attribute_index = 0;
    this._silhouetteDirty = true;
  }
  onNativeSizeChanged(A) {
    this._nativeSize = A.newSize;
    this._setCanvasSize([
      A.newSize[0] * this.renderQuality,
      A.newSize[1] * this.renderQuality,
    ]);
    this.emitWasAltered();
  }
  _setCanvasSize(A) {
    const e = n(A, 2);
    const t = e[0];
    const i = e[1];
    if (this._size && this._size[0] === t && this._size[1] === i) {
      return;
    }
    this._size = A;
    this._rotationCenter[0] = this._nativeSize[0] / 2;
    this._rotationCenter[1] = this._nativeSize[1] / 2;
    const o = this._renderer.gl;
    const s = this._texture;
    this._texture = r.createTexture(o, {
      mag: o.NEAREST,
      min: o.NEAREST,
      wrap: o.CLAMP_TO_EDGE,
      width: t,
      height: i,
    });
    const a = [
      {
        format: o.RGBA,
        attachment: this._texture,
      },
    ];
    this._framebuffer;
    this._framebuffer = r.createFramebufferInfo(o, a, t, i);
    o.clearColor(0, 0, 0, 0);
    o.clear(o.COLOR_BUFFER_BIT);
    if (s) {
      this._drawPenTexture(s);
    }
    this._silhouettePixels = new Uint8Array(Math.floor(t * i * 4));
    this._silhouetteImageData = new ImageData(t, i);
    this._silhouetteDirty = true;
  }
  setRenderQuality(A) {
    if (this.renderQuality !== A) {
      this.renderQuality = A;
      this._setCanvasSize([
        Math.round(this._nativeSize[0] * A),
        Math.round(this._nativeSize[1] * A),
      ]);
    }
  }
  updateSilhouette() {
    if (this._silhouetteDirty) {
      this._renderer.enterDrawRegion(this._usePenBufferDrawRegionId);
      const A = this._renderer.gl;
      A.readPixels(
        0,
        0,
        this._size[0],
        this._size[1],
        A.RGBA,
        A.UNSIGNED_BYTE,
        this._silhouettePixels,
      );
      this._silhouetteImageData.data.set(this._silhouettePixels);
      this._silhouette.update(this._silhouetteImageData, true);
      this._silhouetteDirty = false;
    }
  }
  updatePenPointOffset(A, e, t, n) {
    for (let i = 0; i < 24; i += 4) {
      this.a_cameraOffset[i + 0] = A;
      this.a_cameraOffset[i + 1] = e;
      this.a_cameraOffset[i + 2] = t;
      this.a_cameraOffset[i + 3] = n;
    }
    this._silhouetteDirty = true;
  }
};
