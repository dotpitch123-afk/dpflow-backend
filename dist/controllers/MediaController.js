"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUpload = exports.uploadController = void 0;
const path_1 = __importDefault(require("path"));
const asyncHandler_1 = require("../utills/asyncHandler");
const errorHandler_1 = require("../utills/errorHandler");
const responseHelper_1 = require("../utills/responseHelper");
const fs_1 = __importDefault(require("fs"));
exports.uploadController = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.files || req.files.length === 0) {
        throw new errorHandler_1.AppError("No files uploaded", 400);
    }
    const files = req.files;
    const ids = req.body.ids;
    const uploadedFiles = files.map((file, index) => ({
        id: Array.isArray(ids) ? ids[index] : ids,
        path: `/uploads/${file.filename}`,
    }));
    (0, responseHelper_1.sendsuccessResponse)(res, 200, "Files uploaded successfully", uploadedFiles);
});
exports.deleteUpload = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id, path: serverPath } = req.body;
    if (!id) {
        throw new errorHandler_1.AppError("No ids provided", 400);
    }
    const filePath = path_1.default.join(process.cwd(), serverPath);
    if (fs_1.default.existsSync(filePath)) {
        fs_1.default.unlinkSync(filePath);
    }
    // TODO: Implement file deletion logic
    (0, responseHelper_1.sendsuccessResponse)(res, 200, "File deleted successfully", id);
});
//# sourceMappingURL=MediaController.js.map