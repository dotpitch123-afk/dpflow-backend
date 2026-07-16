import { generateCaptionsService } from "../services/generateCaptionServices";
import { asyncHandler } from "../utills/asyncHandler";
import { sendsuccessResponse } from "../utills/responseHelper";

export const generateCaptionsController = asyncHandler(
  async (req: any, res: any) => {
    const { id, themeId, mediaPath, selectedLanguage, socketId } = req.body;
    const subtitles = await generateCaptionsService(
      id,
      themeId,
      mediaPath,
      selectedLanguage,
      socketId
    );
    sendsuccessResponse(res, 200, "Captions generated successfully", subtitles);
  }
);
