"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.themeRenderers = void 0;
const classic_1 = require("./classic");
const karaoke_1 = require("./karaoke");
const pop_1 = require("./pop");
const fade_1 = require("./fade");
exports.themeRenderers = {
    none: classic_1.classicRenderer,
    classic: classic_1.classicRenderer,
    karaoke: karaoke_1.karaokeRenderer,
    pop: pop_1.popRenderer,
    fade: fade_1.fadeRenderer,
};
//# sourceMappingURL=index.js.map