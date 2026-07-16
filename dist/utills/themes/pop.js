"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.popRenderer = popRenderer;
function popRenderer(line, theme) {
    return line.words
        .map((word) => {
        return `{\\t(0,150,\\fscx130\\fscy130)}${word.text}`;
    })
        .join(" ");
}
//# sourceMappingURL=pop.js.map