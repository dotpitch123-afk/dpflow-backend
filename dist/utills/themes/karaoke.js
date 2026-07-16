"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.karaokeRenderer = karaokeRenderer;
const assUtils_1 = require("../assUtils");
function karaokeRenderer(line, theme) {
    return line.words
        .map((word) => {
        const duration = Math.round((word.end - word.start) * 100);
        return `{\\kf${duration}\\bord${theme.activeWord.outlineWidth}\\3c${(0, assUtils_1.hexToAss)(theme.activeWord.outlineColor)}&\\1c${(0, assUtils_1.hexToAss)(theme.activeWord.color)}&}${word.text}`;
    })
        .join(" ");
}
//# sourceMappingURL=karaoke.js.map