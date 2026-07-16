import fs from "fs";
import path from "path";

function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
    2,
    "0"
  )}:${String(secs).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
}

export function createSrt(subtitles: any[]) {
  let srt = "";

  subtitles.forEach((line, index) => {
    srt += `${index + 1}\n`;

    srt += `${formatTime(line.start)} --> ${formatTime(line.end)}\n`;

    srt += line.words.map((w: any) => w.text).join(" ");

    srt += "\n\n";
  });

  const file = path.join(
    process.cwd(),
    "exports",
    `subtitle-${Date.now()}.srt`
  );

  fs.writeFileSync(file, srt);

  return file;
}
