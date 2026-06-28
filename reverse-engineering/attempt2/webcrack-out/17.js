class t {
  static get BACKGROUND_LAYER() {
    return "background";
  }
  static get VIDEO_LAYER() {
    return "video";
  }
  static get PEN_LAYER() {
    return "pen";
  }
  static get SPRITE_LAYER() {
    return "sprite";
  }
  static get LAYER_GROUPS() {
    return [t.BACKGROUND_LAYER, t.VIDEO_LAYER, t.PEN_LAYER, t.SPRITE_LAYER];
  }
  static get LAYER_GROUPS_PEN() {
    return [t.BACKGROUND_LAYER, t.VIDEO_LAYER, t.SPRITE_LAYER, t.PEN_LAYER];
  }
}
module.exports = t;
