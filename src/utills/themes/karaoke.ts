import { hexToAss } from "../assUtils";

export function karaokeRenderer(line: any, theme: any) {
  return line.words
    .map((word: any) => {
      const duration = Math.round((word.end - word.start) * 100);
      return `{\\kf${duration}\\bord${
        theme.activeWord.outlineWidth
      }\\3c${hexToAss(theme.activeWord.outlineColor)}&\\1c${hexToAss(
        theme.activeWord.color
      )}&}${word.text}`;
    })
    .join(" ");
}
