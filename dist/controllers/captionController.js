"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCaptionsController = void 0;
const generateCaptionServices_1 = require("../services/generateCaptionServices");
const asyncHandler_1 = require("../utills/asyncHandler");
const responseHelper_1 = require("../utills/responseHelper");
exports.generateCaptionsController = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id, themeId, mediaPath, selectedLanguage, socketId } = req.body;
    const subtitles = await (0, generateCaptionServices_1.generateCaptionsService)(id, themeId, mediaPath, selectedLanguage, socketId);
    (0, responseHelper_1.sendsuccessResponse)(res, 200, "Captions generated successfully", subtitles);
});
//# sourceMappingURL=captionController.js.map