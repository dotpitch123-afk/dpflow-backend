import { hexToAss } from "../assUtils";

export function popRenderer(line: any, theme: any) {
  return line.words
    .map((word: any) => {
      return `{\\t(0,150,\\fscx130\\fscy130)}${word.text}`;
    })
    .join(" ");
}
