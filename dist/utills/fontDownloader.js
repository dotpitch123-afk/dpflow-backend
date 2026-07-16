"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureFont = ensureFont;
const path_1 = __importDefault(require("path"));
const skia_canvas_1 = require("skia-canvas");
const FONT_DIR = path_1.default.join(process.cwd(), "/fonts");
const FONT_MAP = {
    Poppins: [
        path_1.default.join(FONT_DIR, "Poppins-Regular.ttf"),
        path_1.default.join(FONT_DIR, "Poppins-Bold.ttf"),
        path_1.default.join(FONT_DIR, "Poppins-BoldItalic.ttf"),
        path_1.default.join(FONT_DIR, "Poppins-Italic.ttf"),
    ],
    Inter: [
        path_1.default.join(FONT_DIR, "Inter_18pt-Regular.ttf"),
        path_1.default.join(FONT_DIR, "Inter_18pt-Bold.ttf"),
        path_1.default.join(FONT_DIR, "Inter_18pt-BoldItalic.ttf"),
        path_1.default.join(FONT_DIR, "Inter_18pt-Italic.ttf"),
    ],
    Outfit: [
        path_1.default.join(FONT_DIR, "Outfit-Regular.ttf"),
        path_1.default.join(FONT_DIR, "Outfit-Bold.ttf"),
    ],
    Montserrat: [
        path_1.default.join(FONT_DIR, "Montserrat-Regular.ttf"),
        path_1.default.join(FONT_DIR, "Montserrat-Bold.ttf"),
        path_1.default.join(FONT_DIR, "Montserrat-BoldItalic.ttf"),
        path_1.default.join(FONT_DIR, "Montserrat-Italic.ttf"),
    ],
    Roboto: [
        path_1.default.join(FONT_DIR, "Roboto-Regular.ttf"),
        path_1.default.join(FONT_DIR, "Roboto-Bold.ttf"),
        path_1.default.join(FONT_DIR, "Roboto-BoldItalic.ttf"),
        path_1.default.join(FONT_DIR, "Roboto-Italic.ttf"),
    ],
    Impact: [path_1.default.join(FONT_DIR, "Impact.ttf")],
    "Arial Black": [
        path_1.default.join(FONT_DIR, "arial.ttf"),
        path_1.default.join(FONT_DIR, "arialbd.ttf"),
        path_1.default.join(FONT_DIR, "arialbi.ttf"),
        path_1.default.join(FONT_DIR, "ariali.ttf"),
        path_1.default.join(FONT_DIR, "ARIALN.ttf"),
        path_1.default.join(FONT_DIR, "ARIALNB.ttf"),
        path_1.default.join(FONT_DIR, "ARIALNBI.ttf"),
        path_1.default.join(FONT_DIR, "ARIALNI.ttf"),
        path_1.default.join(FONT_DIR, "ariblk.ttf"),
    ],
    Georgia: [
        path_1.default.join(FONT_DIR, "georgia.ttf"),
        path_1.default.join(FONT_DIR, "georgiab.ttf"),
        path_1.default.join(FONT_DIR, "georgiai.ttf"),
        path_1.default.join(FONT_DIR, "georgiaz.ttf"),
    ],
    "Courier New": [
        path_1.default.join(FONT_DIR, "cour.ttf"),
        path_1.default.join(FONT_DIR, "courbd.ttf"),
        path_1.default.join(FONT_DIR, "courbi.ttf"),
        path_1.default.join(FONT_DIR, "couri.ttf"),
    ],
};
async function ensureFont(font) {
    console.log(FONT_DIR);
    if (skia_canvas_1.FontLibrary.families.includes(font))
        return;
    const files = FONT_MAP[font];
    if (!files) {
        console.warn(`Unknown font ${font}`);
        return;
    }
    skia_canvas_1.FontLibrary.use(font, files);
}
//# sourceMappingURL=fontDownloader.js.map