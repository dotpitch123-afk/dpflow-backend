"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const renderImageVideoService_1 = require("./services/renderImageVideoService");
const project = {
    width: 1280,
    height: 720,
    fps: 30,
    duration: 4,
    applySubtitleStyle: true,
};
const tracks = [
    {
        id: "track-1",
        type: "media",
        clips: [
            {
                id: "clip-1",
                type: "video",
                src: "uploads/1783920499112.mp4",
                start: 0,
                duration: 4,
                trimStart: 0,
            },
        ],
    },
    {
        id: "track-2",
        type: "audio",
        clips: [],
    },
];
const subtitleTheme = {
    id: "vn-classic",
    name: "VN Classic",
    animation: "pop",
    subtitle: {
        fontFamily: "Poppins",
        fontSize: 50,
        color: "#FFFFFF",
        bold: true,
        italic: false,
        underline: false,
        outlineColor: "#000000",
        outlineWidth: 3,
        shadowColor: "#000000",
        shadowBlur: 4,
        shadowOffsetX: 2,
        shadowOffsetY: 2,
        letterSpacing: 2,
        lineHeight: 1.2,
        opacity: 1,
        alignment: 2,
        marginLeft: 40,
        marginRight: 40,
        marginBottom: 80,
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
        backgroundColor: "#00000044",
        backgroundOpacity: 0.3,
        backgroundPadding: 10,
        backgroundBorderRadius: 8,
    },
    activeWord: {
        enabled: true,
        color: "#FF4E88",
        background: "#FFFFFF",
        opacity: 1,
        outlineColor: "#000000",
        outlineWidth: 2,
        shadowColor: "#000000",
        shadowBlur: 0,
        borderRadius: 8,
        paddingLeft: 12,
        paddingRight: 12,
        paddingTop: 2,
        paddingBottom: 4,
        scale: 1.2,
        rotation: 5,
    },
};
const subtitles = [
    {
        id: "line-1",
        auto: true,
        start: 0.5,
        end: 3.5,
        speaker: "Speaker 1",
        useCustomTheme: false,
        x: 640,
        y: 600,
        width: "auto",
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        words: [
            { id: "w1", text: "Hello", start: 0.5, end: 1.2 },
            { id: "w2", text: "this", start: 1.2, end: 1.8 },
            { id: "w3", text: "is", start: 1.8, end: 2.3 },
            { id: "w4", text: "skia", start: 2.3, end: 2.8 },
            { id: "w5", text: "rendering!", start: 2.8, end: 3.5 },
        ],
    },
];
async function run() {
    console.log("Starting test render inside src...");
    try {
        const result = await (0, renderImageVideoService_1.renderImageVideoService)(project, tracks, subtitles, false, // mute
        subtitleTheme, "");
        console.log("Render completed successfully! Output file:", result);
    }
    catch (err) {
        console.error("Render failed:", err);
    }
}
run();
//# sourceMappingURL=verify_render.js.map