import { classicRenderer } from "./classic";
import { karaokeRenderer } from "./karaoke";
import { popRenderer } from "./pop";
import { fadeRenderer } from "./fade";

export const themeRenderers: Record<string, any> = {
  none: classicRenderer,
  classic: classicRenderer,
  karaoke: karaokeRenderer,
  pop: popRenderer,
  fade: fadeRenderer,
};
