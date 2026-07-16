import { hexToAss } from "../assUtils";

export function classicRenderer(line: any, theme: any) {
  return line.words
    .map((word: any) => {
      return `{\\1c${hexToAss(theme.subtitle.color)}}${word.text}`;
    })
    .join(" ");
}
