import path from "path";
import { asyncHandler } from "../utills/asyncHandler";
import { AppError } from "../utills/errorHandler";
import { sendsuccessResponse } from "../utills/responseHelper";
import fs from "fs";

export const uploadController = asyncHandler(async (req: any, res: any) => {
  if (!req.files || req.files.length === 0) {
    throw new AppError("No files uploaded", 400);
  }

  const files = req.files;
  const ids = req.body.ids;

  const uploadedFiles = files.map((file: any, index: number) => ({
    id: Array.isArray(ids) ? ids[index] : ids,
    path: `/uploads/${file.filename}`,
  }));

  sendsuccessResponse(res, 200, "Files uploaded successfully", uploadedFiles);
});

export const deleteUpload = asyncHandler(async (req: any, res: any) => {
  const { id, path: serverPath } = req.body;
  if (!id) {
    throw new AppError("No ids provided", 400);
  }

  const filePath = path.join(process.cwd(), serverPath);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  // TODO: Implement file deletion logic

  sendsuccessResponse(res, 200, "File deleted successfully", id);
});
