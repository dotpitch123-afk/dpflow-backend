"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hasAudio = hasAudio;
const child_process_1 = require("child_process");
const ffprobe_static_1 = __importDefault(require("ffprobe-static"));
function hasAudio(file) {
    return new Promise((resolve, reject) => {
        const ffprobe = (0, child_process_1.spawn)(ffprobe_static_1.default.path, [
            "-v",
            "error",
            "-select_streams",
            "a",
            "-show_entries",
            "stream=index",
            "-of",
            "csv=p=0",
            file,
        ]);
        let output = "";
        ffprobe.stdout.on("data", (data) => {
            output += data.toString();
        });
        ffprobe.stderr.on("data", (err) => {
            console.log(err.toString());
        });
        ffprobe.on("close", (code) => {
            if (code !== 0) {
                reject("ffprobe failed");
                return;
            }
            resolve(output.trim().length > 0);
        });
    });
}
//# sourceMappingURL=hasAudio.js.map