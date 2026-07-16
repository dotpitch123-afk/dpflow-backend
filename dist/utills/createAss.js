"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAss = createAss;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const assUtils_1 = require("./assUtils");
const themes_1 = require("./themes");
function getLineOverrideTags(line, globalTheme) {
    const theme = line.useCustomTheme && line.theme ? line.theme : globalTheme;
    const sub = theme.subtitle;
    const tags = [];
    // Typography
    if (sub.fontFamily)
        tags.push(`\\fn${sub.fontFamily}`);
    if (sub.fontSize)
        tags.push(`\\fs${sub.fontSize}`);
    tags.push(`\\b${sub.bold ? 1 : 0}`);
    tags.push(`\\i${sub.italic ? 1 : 0}`);
    tags.push(`\\u${sub.underline ? 1 : 0}`);
    // Colors
    if (sub.color)
        tags.push(`\\c${(0, assUtils_1.hexToAss)(sub.color)}`);
    if (sub.outlineColor)
        tags.push(`\\3c${(0, assUtils_1.hexToAss)(sub.outlineColor)}`);
    if (sub.shadowColor)
        tags.push(`\\4c${(0, assUtils_1.hexToAss)(sub.shadowColor)}`);
    // Layout
    tags.push(`\\bord${sub.outlineWidth !== undefined ? sub.outlineWidth : 0}`);
    tags.push(`\\shad${sub.shadowBlur !== undefined ? sub.shadowBlur : 0}`);
    if (sub.letterSpacing !== undefined)
        tags.push(`\\fsp${sub.letterSpacing}`);
    // Custom positioning
    if (line.x !== undefined && line.y !== undefined) {
        tags.push(`\\an5`); // Center alignment anchor for \pos coordinate positioning
        tags.push(`\\pos(${line.x},${line.y})`);
    }
    // Transform controls
    const scaleX = line.scaleX !== undefined ? line.scaleX : (sub.scaleX ?? 1);
    const scaleY = line.scaleY !== undefined ? line.scaleY : (sub.scaleY ?? 1);
    const rotation = line.rotation !== undefined ? line.rotation : (sub.rotation ?? 0);
    tags.push(`\\fscx${Math.round(scaleX * 100)}`);
    tags.push(`\\fscy${Math.round(scaleY * 100)}`);
    tags.push(`\\frz${rotation}`);
    if (tags.length > 0) {
        return `{${tags.join("")}}`;
    }
    return "";
}
function createAss(subtitles, project, subtitleTheme) {
    const output = path_1.default.join(process.cwd(), "exports", `subtitle-${Date.now()}.ass`);
    const ass = [];
    //--------------------------------------------------
    // Header
    //--------------------------------------------------
    ass.push("[Script Info]");
    ass.push("ScriptType: v4.00+");
    ass.push(`PlayResX: ${project.width}`);
    ass.push(`PlayResY: ${project.height}`);
    ass.push("");
    //--------------------------------------------------
    // Styles
    //--------------------------------------------------
    ass.push("[V4+ Styles]");
    ass.push("Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding");
    const style = subtitleTheme.subtitle;
    ass.push(`Style: Default,` +
        `${style.fontFamily},` +
        `${style.fontSize},` +
        `${(0, assUtils_1.hexToAss)(style.color)},` +
        `${(0, assUtils_1.hexToAss)(style.color)},` +
        `${(0, assUtils_1.hexToAss)(style.outlineColor)},` +
        `&H00000000,` +
        `${style.bold ? -1 : 0},` +
        `${style.italic ? -1 : 0},` +
        `${style.underline ? -1 : 0},` +
        `0,` +
        `${style.scaleX * 100},` +
        `${style.scaleY * 100},` +
        `${style.letterSpacing},` +
        `${style.rotation},` +
        `1,` +
        `${style.outlineWidth},` +
        `${style.shadowBlur},` +
        `${style.alignment},` +
        `${style.marginLeft},` +
        `${style.marginRight},` +
        `${style.marginBottom},1`);
    ass.push("");
    //--------------------------------------------------
    // Events
    //--------------------------------------------------
    ass.push("[Events]");
    ass.push("Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text");
    //--------------------------------------------------
    // Dialogue generation with inline line-specific overrides
    //--------------------------------------------------
    subtitles.forEach((line) => {
        const lineTheme = line.useCustomTheme && line.theme ? line.theme : subtitleTheme;
        const lineRenderer = themes_1.themeRenderers[lineTheme.animation] ?? themes_1.themeRenderers.none;
        const tags = getLineOverrideTags(line, subtitleTheme);
        ass.push(`Dialogue: 0,${(0, assUtils_1.assTime)(line.start)},${(0, assUtils_1.assTime)(line.end)},Default,,0,0,0,,${tags}${lineRenderer(line, lineTheme)}`);
    });
    fs_1.default.writeFileSync(output, ass.join("\n"));
    return output;
}
//# sourceMappingURL=createAss.js.map