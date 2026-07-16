import { renderImageVideoService } from "../services/renderImageVideoService";
import { asyncHandler } from "../utills/asyncHandler";
import { sendsuccessResponse } from "../utills/responseHelper";

export const exportVideoController = asyncHandler(
  async (req: any, res: any) => {
    const { project, tracks, subtitles, mute, subtitleTheme, socketId } =
      req.body;
    const output = await renderImageVideoService(
      project,
      tracks,
      subtitles,
      mute,
      subtitleTheme,
      socketId
    );

    sendsuccessResponse(res, 200, "Video exported successfully", output);
  }
);
