import { spawn } from "child_process";
import ffmpegPath from "ffmpeg-static";
import path from "path";
import { createSrt } from "../utills/createsrt";
import { hasAudio } from "../utills/hasAudio";
import { createAss } from "../utills/createAss";
import { generateSubtitlesToStream } from "../utills/renderSkiaSubtitles";
import { io } from "..";

export async function renderImageVideoService(
  project: any,
  tracks: any,
  subtitles: any,
  mute: boolean,
  subtitleTheme: any,
  socketId: any
) {
  return new Promise(async (resolve, reject) => {
    const clips = tracks[0].clips;
    const audioClips = tracks[1].clips;
    // const subtitleFile = project.applySubtitleStyle
    //   ? createAss(subtitles, project, subtitleTheme)
    //   : createSrt(subtitles);
    const subtitleFile = !project.applySubtitleStyle
      ? createSrt(subtitles)
      : "";
    const args = [];
    args.push("-threads", "0");

    const clipInfos = await Promise.all(
      clips.map(async (clip: any) => {
        const input = path.join(process.cwd(), clip.src);

        let audio = false;

        if (clip.type === "video") {
          audio = await hasAudio(input);
        }

        return {
          ...clip,
          input,
          hasAudio: audio,
        };
      })
    );

    const audioInfos = audioClips.map((clip: any) => ({
      ...clip,
      input: path.join(process.cwd(), clip.serverPath),
    }));

    const audioInputOffset = clipInfos.length;

    clipInfos.forEach((clip: any) => {
      if (clip.type === "image") {
        args.push(
          "-loop",
          "1",
          "-t",
          clip.duration.toString(),
          "-i",
          clip.input
        );
      } else {
        args.push(
          "-ss",
          (clip.trimStart || 0).toString(),
          "-t",
          clip.duration.toString(),
          "-i",
          clip.input
        );
      }
    });

    audioInfos.forEach((clip: any) => {
      args.push(
        "-ss",
        (clip.trimStart || 0).toString(),
        "-t",
        clip.duration.toString(),
        "-i",
        clip.input
      );
    });

    if (project.applySubtitleStyle) {
      args.push("-f", "image2pipe", "-vcodec", "png", "-r", "30", "-i", "-");
    }

    const output = path.join(
      process.cwd(),
      "exports",
      `output-${Date.now()}.mp4`
    );

    const filters: string[] = [];

    const mixedAudioInputs: string[] = [];

    clips.forEach((clip: any, index: number) => {
      //       filters.push(
      //         `[${index}:v]scale=${project.width}:${project.height}:force_original_aspect_ratio=decrease,\
      // pad=${project.width}:${project.height}:(ow-iw)/2:(oh-ih)/2,\
      // setsar=1,\
      // fps=${project.fps},\
      // format=yuv420p[v${index}]`
      //       );
      filters.push(
        `[${index}:v]scale=${project.width}:${project.height}:force_original_aspect_ratio=decrease,\
pad=${project.width}:${project.height}:(ow-iw)/2:(oh-ih)/2,\
setsar=1,\
format=yuv420p[v${index}]`
      );
    });

    let concatInputs = "";

    clipInfos.forEach((clip: any, index: number) => {
      concatInputs += `[v${index}]`;

      if (!mute) {
        if (clip.hasAudio) {
          concatInputs += `[${index}:a]`;
        } else {
          filters.push(
            `anullsrc=r=48000:cl=stereo,atrim=duration=${clip.duration}[a${index}]`
          );

          concatInputs += `[a${index}]`;
        }
      }
    });

    if (mute) {
      filters.push(`${concatInputs}concat=n=${clips.length}:v=1:a=0[outv]`);
    } else {
      filters.push(
        `${concatInputs}concat=n=${clips.length}:v=1:a=1[outv][outa]`
      );
    }

    if (!mute) {
      mixedAudioInputs.push("[outa]");
    }

    audioInfos.forEach((clip: any, index: number) => {
      const inputIndex = audioInputOffset + index;

      const delay = Math.round(clip.start * 1000);

      filters.push(
        `[${inputIndex}:a]volume=${clip.volume},adelay=${delay}|${delay}[music${index}]`
      );

      if (clip.volume > 0) {
        mixedAudioInputs.push(`[music${index}]`);
      }
    });

    if (mixedAudioInputs.length > 0) {
      filters.push(
        `${mixedAudioInputs.join("")}amix=inputs=${
          mixedAudioInputs.length
        }:normalize=0[finalaudio]`
      );
    }

    if (project.applySubtitleStyle) {
      const subInputIndex = clipInfos.length + audioInfos.length;
      filters.push(
        `[outv][${subInputIndex}:v]overlay=x=0:y=0:eof_action=pass[video]`
      );
    } else {
      const subtitlePath = subtitleFile
        .replace(/\\/g, "/")
        .replace(/:/g, "\\:");
      const marginV = 60;
      filters.push(
        `[outv]subtitles='${subtitlePath}':force_style='Alignment=2,MarginV=${marginV}'[video]`
      );
    }

    args.push("-filter_complex", filters.join(";"));

    args.push("-map", "[video]");

    if (mixedAudioInputs.length > 0) {
      args.push("-map", "[finalaudio]");
    } else if (!mute) {
      args.push("-map", "[outa]");
    }

    args.push("-pix_fmt", "yuv420p");
    args.push(
      "-c:v",
      process.env.FFMPEG_ENCODER || "libx264",
      "-global_quality",
      "23"
    );

    args.push("-movflags", "+faststart");

    args.push(output);

    const ffmpeg = spawn(ffmpegPath as string, args);

    if (project.applySubtitleStyle) {
      generateSubtitlesToStream(
        ffmpeg.stdin,
        subtitles,
        project,
        subtitleTheme
      ).catch((err) => {
        console.error("Error generating subtitles to stream:", err);
        ffmpeg.kill();
        reject(err);
      });
    }

    ffmpeg.stderr.on("data", (d) => {
      const text = d.toString();
      console.log(text);

      const match = text.match(/time=(\d+):(\d+):(\d+\.\d+)/);

      if (!match) return;

      const hours = Number(match[1]);
      const minutes = Number(match[2]);
      const seconds = Number(match[3]);

      const current = hours * 3600 + minutes * 60 + seconds;

      const percent = Math.min(
        100,
        Math.round((current / project.duration) * 100)
      );

      io.to(socketId).emit("export-progress", percent);
    });

    ffmpeg.on("close", (code) => {
      io.to(socketId).emit("export-progress", 0);
      if (code === 0) {
        resolve(`/exports/${path.basename(output)}`);
      } else {
        reject("FFmpeg failed");
      }
    });
  });
}
