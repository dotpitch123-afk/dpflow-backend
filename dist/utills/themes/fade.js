"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fadeRenderer = fadeRenderer;
function fadeRenderer(line, theme) {
    return line.words
        .map((word) => {
        return `{\\fad(150,150)}${word.text}`;
    })
        .join(" ");
}
//# sourceMappingURL=fade.js.map