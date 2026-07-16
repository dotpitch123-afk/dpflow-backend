"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCaptionsService = void 0;
const assemblyAi_1 = require("../config/assemblyAi");
const errorHandler_1 = require("../utills/errorHandler");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const __1 = require("..");
const generateCaptionsService = async (id, themeId, mediaPath, selectedLanguage, socketId) => {
    // Validate input
    if (!themeId || !mediaPath || !selectedLanguage) {
        throw new errorHandler_1.AppError("Media path, themeId and language are required", 400);
    }
    const videoPath = path_1.default.join(process.cwd(), mediaPath);
    try {
        __1.io.to(socketId).emit("caption-progress", {
            progress: 5,
            status: "Uploading",
        });
        const uploadUrl = await assemblyAi_1.assembly.files.upload(fs_1.default.createReadStream(videoPath));
        __1.io.to(socketId).emit("caption-progress", {
            progress: 20,
            status: "Uploaded",
        });
        const transcript = await assemblyAi_1.assembly.transcripts.submit({
            audio: uploadUrl,
            speaker_labels: true,
            ...(selectedLanguage !== "auto" && {
                language_code: selectedLanguage,
            }),
        });
        let result;
        let progress = 25;
        // Wait until transcription completes
        while (true) {
            result = await assemblyAi_1.assembly.transcripts.get(transcript.id);
            console.log("AssemblyAI Status:", result.status);
            if (result.status === "queued") {
                __1.io.to(socketId).emit("caption-progress", {
                    progress: 25,
                    status: "Queued",
                });
            }
            if (result.status === "processing") {
                progress = Math.min(progress + 3, 95);
                __1.io.to(socketId).emit("caption-progress", {
                    progress,
                    status: "Processing",
                });
            }
            if (result.status === "completed") {
                __1.io.to(socketId).emit("caption-progress", {
                    progress: 100,
                    status: "Completed",
                });
                break;
            }
            if (result.status === "error") {
                __1.io.to(socketId).emit("caption-progress", {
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
    }
    catch (error) {
        __1.io.to(socketId).emit("caption-progress", {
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
exports.generateCaptionsService = generateCaptionsService;
//# sourceMappingURL=generateCaptionServices.js.map