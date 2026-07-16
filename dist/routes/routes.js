"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const upload_1 = require("../middleware/upload");
const exportController_1 = require("../controllers/exportController");
const MediaController_1 = require("../controllers/MediaController");
const captionController_1 = require("../controllers/captionController");
const router = (0, express_1.Router)();
//health check endpoint
router.get("/health", (req, res) => {
    res.send({
        status: "ok",
        message: "Server is healthy",
        timestamp: new Date().toISOString(),
    });
});
//upload attachment endpoint
router.post("/upload", upload_1.upload.array("attachments"), MediaController_1.uploadController);
//export video endpoint
router.post("/export-video", exportController_1.exportVideoController);
//generate-captions endpoint
router.post("/generate-captions", captionController_1.generateCaptionsController);
//deleteupload endpoint
router.post("/delete-upload", MediaController_1.deleteUpload);
exports.default = router;
//# sourceMappingURL=routes.js.map