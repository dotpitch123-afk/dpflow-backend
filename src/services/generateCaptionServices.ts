import { assembly } from "../config/assemblyAi";
import { AppError } from "../utills/errorHandler";
import path from "path";
import fs from "fs";
import { io } from "..";

export const generateCaptionsService = async (
  id: string,
  themeId: string,
  mediaPath: string,
  selectedLanguage: string,
  socketId: string
) => {
  // Validate input
  if (!themeId || !mediaPath || !selectedLanguage) {
    throw new AppError("Media path, themeId and language are required", 400);
  }

  const videoPath = path.join(process.cwd(), mediaPath);
  try {
    io.to(socketId).emit("caption-progress", {
      progress: 5,
      status: "Uploading",
    });

    const uploadUrl = await assembly.files.upload(
      fs.createReadStream(videoPath)
    );

    io.to(socketId).emit("caption-progress", {
      progress: 20,
      status: "Uploaded",
    });

    const transcript = await assembly.transcripts.submit({
      audio: uploadUrl,
      speaker_labels: true,
      ...(selectedLanguage !== "auto" && {
        language_code: selectedLanguage,
      }),
    });

    let result: any;
    let progress: number = 25;

    // Wait until transcription completes
    while (true) {
      result = await assembly.transcripts.get(transcript.id);

      console.log("AssemblyAI Status:", result.status);

      if (result.status === "queued") {
        io.to(socketId).emit("caption-progress", {
          progress: 25,
          status: "Queued",
        });
      }

      if (result.status === "processing") {
        progress = Math.min(progress + 3, 95);

        io.to(socketId).emit("caption-progress", {
          progress,
          status: "Processing",
        });
      }

      if (result.status === "completed") {
        io.to(socketId).emit("caption-progress", {
          progress: 100,
          status: "Completed",
        });

        break;
      }

      if (result.status === "error") {
        io.to(socketId).emit("caption-progress", {
          progress: 0,
          status: "Error",
        });

        throw new Error(result.error);
      }

      // Poll every 2 seconds
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
    return {
      id: id,
      themeId: themeId,
      caption: result.words,
    };
  } catch (error: any) {
    io.to(socketId).emit("caption-progress", {
      progress: 0,
      status: "Failed",
    });

    console.error("AssemblyAI Error:");
    console.error(error);

    console.error("Message:", error.message);
    console.error("Response:", error.response?.data);

    throw error;
  }
};
