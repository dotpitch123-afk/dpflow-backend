import fs from "fs";
import path from "path";
import { assTime, hexToAss } from "./assUtils";
import { themeRenderers } from "./themes";

function getLineOverrideTags(line: any, globalTheme: any) {
  const theme = line.useCustomTheme && line.theme ? line.theme : globalTheme;
  const sub = theme.subtitle;

  const tags: string[] = [];

  // Typography
  if (sub.fontFamily) tags.push(`\\fn${sub.fontFamily}`);
  if (sub.fontSize) tags.push(`\\fs${sub.fontSize}`);
  tags.push(`\\b${sub.bold ? 1 : 0}`);
  tags.push(`\\i${sub.italic ? 1 : 0}`);
  tags.push(`\\u${sub.underline ? 1 : 0}`);

  // Colors
  if (sub.color) tags.push(`\\c${hexToAss(sub.color)}`);
  if (sub.outlineColor) tags.push(`\\3c${hexToAss(sub.outlineColor)}`);
  if (sub.shadowColor) tags.push(`\\4c${hexToAss(sub.shadowColor)}`);

  // Layout
  tags.push(`\\bord${sub.outlineWidth !== undefined ? sub.outlineWidth : 0}`);
  tags.push(`\\shad${sub.shadowBlur !== undefined ? sub.shadowBlur : 0}`);
  if (sub.letterSpacing !== undefined) tags.push(`\\fsp${sub.letterSpacing}`);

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

export function createAss(subtitles: any[], project: any, subtitleTheme: any) {
  const output = path.join(
    process.cwd(),
    "exports",
    `subtitle-${Date.now()}.ass`
  );

  const ass: string[] = [];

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

  ass.push(
    "Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding"
  );

  const style = subtitleTheme.subtitle;

  ass.push(
    `Style: Default,` +
      `${style.fontFamily},` +
      `${style.fontSize},` +
      `${hexToAss(style.color)},` +
      `${hexToAss(style.color)},` +
      `${hexToAss(style.outlineColor)},` +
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
      `${style.marginBottom},1`
  );

  ass.push("");

  //--------------------------------------------------
  // Events
  //--------------------------------------------------

  ass.push("[Events]");

  ass.push(
    "Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text"
  );

  //--------------------------------------------------
  // Dialogue generation with inline line-specific overrides
  //--------------------------------------------------

  subtitles.forEach((line) => {
    const lineTheme = line.useCustomTheme && line.theme ? line.theme : subtitleTheme;
    const lineRenderer = themeRenderers[lineTheme.animation] ?? themeRenderers.none;
    const tags = getLineOverrideTags(line, subtitleTheme);

    ass.push(
      `Dialogue: 0,${assTime(line.start)},${assTime(
        line.end
      )},Default,,0,0,0,,${tags}${lineRenderer(line, lineTheme)}`
    );
  });

  fs.writeFileSync(output, ass.join("\n"));

  return output;
}
