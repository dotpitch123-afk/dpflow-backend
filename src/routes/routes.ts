import { Router } from "express";
import { upload } from "../middleware/upload";
import { exportVideoController } from "../controllers/exportController";
import { deleteUpload, uploadController } from "../controllers/MediaController";
import { generateCaptionsController } from "../controllers/captionController";

const router = Router();

//health check endpoint
router.get("/health", (req, res) => {
  res.send({
    status: "ok",
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
  });
});

//upload attachment endpoint
router.post("/upload", upload.array("attachments"), uploadController);

//export video endpoint
router.post("/export-video", exportVideoController);

//generate-captions endpoint
router.post("/generate-captions", generateCaptionsController);

//deleteupload endpoint
router.post("/delete-upload", deleteUpload);

export default router;
