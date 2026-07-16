import { spawn } from "child_process";
import ffprobePath from "ffprobe-static";

export function hasAudio(file: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    const ffprobe = spawn(ffprobePath.path, [
      "-v",
      "error",
      "-select_streams",
      "a",
      "-show_entries",
      "stream=index",
      "-of",
      "csv=p=0",
      file,
    ]);

    let output = "";

    ffprobe.stdout.on("data", (data) => {
      output += data.toString();
    });

    ffprobe.stderr.on("data", (err) => {
      console.log(err.toString());
    });

    ffprobe.on("close", (code) => {
      if (code !== 0) {
        reject("ffprobe failed");
        return;
      }

      resolve(output.trim().length > 0);
    });
  });
}
