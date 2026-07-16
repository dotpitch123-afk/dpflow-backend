"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assTime = assTime;
exports.hexToAss = hexToAss;
function assTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    const cs = Math.round((seconds - Math.floor(seconds)) * 100);
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}
function hexToAss(hex) {
    hex = hex.replace("#", "");
    let r, g, b, a;
    if (hex.length === 8) {
        r = hex.substring(0, 2);
        g = hex.substring(2, 4);
        b = hex.substring(4, 6);
        const cssAlpha = parseInt(hex.substring(6, 8), 16);
        // CSS: 00 = transparent, FF = opaque
        // ASS: 00 = opaque, FF = transparent
        a = (255 - cssAlpha).toString(16).padStart(2, "0").toUpperCase();
    }
    else {
        r = hex.substring(0, 2);
        g = hex.substring(2, 4);
        b = hex.substring(4, 6);
        a = "00";
    }
    return `&H${a}${b}${g}${r}`;
}
//# sourceMappingURL=assUtils.js.map