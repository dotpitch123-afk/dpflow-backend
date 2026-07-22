import path from "path";
import { FontLibrary } from "skia-canvas";
import fs from "fs";

const FONT_DIR = path.join(process.cwd(), "fonts");
console.log("path", FONT_DIR);
console.log("exists", fs.existsSync(FONT_DIR));

const FONT_MAP: Record<string, string[]> = {
  Poppins: [
    path.join(FONT_DIR, "Poppins-Regular.ttf"),
    path.join(FONT_DIR, "Poppins-Bold.ttf"),
    path.join(FONT_DIR, "Poppins-BoldItalic.ttf"),
    path.join(FONT_DIR, "Poppins-Italic.ttf"),
  ],

  Inter: [
    path.join(FONT_DIR, "Inter_18pt-Regular.ttf"),
    path.join(FONT_DIR, "Inter_18pt-Bold.ttf"),
    path.join(FONT_DIR, "Inter_18pt-BoldItalic.ttf"),
    path.join(FONT_DIR, "Inter_18pt-Italic.ttf"),
  ],

  Outfit: [
    path.join(FONT_DIR, "Outfit-Regular.ttf"),
    path.join(FONT_DIR, "Outfit-Bold.ttf"),
  ],

  Montserrat: [
    path.join(FONT_DIR, "Montserrat-Regular.ttf"),
    path.join(FONT_DIR, "Montserrat-Bold.ttf"),
    path.join(FONT_DIR, "Montserrat-BoldItalic.ttf"),
    path.join(FONT_DIR, "Montserrat-Italic.ttf"),
  ],

  Roboto: [
    path.join(FONT_DIR, "Roboto-Regular.ttf"),
    path.join(FONT_DIR, "Roboto-Bold.ttf"),
    path.join(FONT_DIR, "Roboto-BoldItalic.ttf"),
    path.join(FONT_DIR, "Roboto-Italic.ttf"),
  ],

  Impact: [path.join(FONT_DIR, "Impact.ttf")],

  "Arial Black": [
    path.join(FONT_DIR, "arial.ttf"),
    path.join(FONT_DIR, "arialbd.ttf"),
    path.join(FONT_DIR, "arialbi.ttf"),
    path.join(FONT_DIR, "ariali.ttf"),
    path.join(FONT_DIR, "ARIALN.ttf"),
    path.join(FONT_DIR, "ARIALNB.ttf"),
    path.join(FONT_DIR, "ARIALNBI.ttf"),
    path.join(FONT_DIR, "ARIALNI.ttf"),
    path.join(FONT_DIR, "ariblk.ttf"),
  ],

  Georgia: [
    path.join(FONT_DIR, "georgia.ttf"),
    path.join(FONT_DIR, "georgiab.ttf"),
    path.join(FONT_DIR, "georgiai.ttf"),
    path.join(FONT_DIR, "georgiaz.ttf"),
  ],

  "Courier New": [
    path.join(FONT_DIR, "cour.ttf"),
    path.join(FONT_DIR, "courbd.ttf"),
    path.join(FONT_DIR, "courbi.ttf"),
    path.join(FONT_DIR, "couri.ttf"),
  ],
};

export async function ensureFont(font: string) {
  console.log(FONT_DIR);

  if (FontLibrary.families.includes(font)) return;

  const files = FONT_MAP[font];

  if (!files) {
    console.warn(`Unknown font ${font}`);
    return;
  }

  FontLibrary.use(font, files);
}
