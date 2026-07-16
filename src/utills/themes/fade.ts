import { hexToAss } from "../assUtils";

export function fadeRenderer(line: any, theme: any) {
  return line.words
    .map((word: any) => {
      return `{\\fad(150,150)}${word.text}`;
    })
    .join(" ");
}
