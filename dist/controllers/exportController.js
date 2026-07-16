"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportVideoController = void 0;
const renderImageVideoService_1 = require("../services/renderImageVideoService");
const asyncHandler_1 = require("../utills/asyncHandler");
const responseHelper_1 = require("../utills/responseHelper");
exports.exportVideoController = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { project, tracks, subtitles, mute, subtitleTheme, socketId } = req.body;
    const output = await (0, renderImageVideoService_1.renderImageVideoService)(project, tracks, subtitles, mute, subtitleTheme, socketId);
    (0, responseHelper_1.sendsuccessResponse)(res, 200, "Video exported successfully", output);
});
//# sourceMappingURL=exportController.js.map