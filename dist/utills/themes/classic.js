"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.classicRenderer = classicRenderer;
const assUtils_1 = require("../assUtils");
function classicRenderer(line, theme) {
    return line.words
        .map((word) => {
        return `{\\1c${(0, assUtils_1.hexToAss)(theme.subtitle.color)}}${word.text}`;
    })
        .join(" ");
}
//# sourceMappingURL=classic.js.map