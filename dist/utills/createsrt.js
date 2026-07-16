"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSrt = createSrt;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 1000);
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
}
function createSrt(subtitles) {
    let srt = "";
    subtitles.forEach((line, index) => {
        srt += `${index + 1}\n`;
        srt += `${formatTime(line.start)} --> ${formatTime(line.end)}\n`;
        srt += line.words.map((w) => w.text).join(" ");
        srt += "\n\n";
    });
    const file = path_1.default.join(process.cwd(), "exports", `subtitle-${Date.now()}.srt`);
    fs_1.default.writeFileSync(file, srt);
    return file;
}
//# sourceMappingURL=createsrt.js.map