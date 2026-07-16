"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.AppError = void 0;
const responseHelper_1 = require("./responseHelper");
class AppError extends Error {
    statusCode;
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}
exports.AppError = AppError;
const errorHandler = (err, req, res, next) => {
    if (err instanceof AppError) {
        (0, responseHelper_1.sendfailureResponse)(res, err.statusCode, err.message || "Something went wrong");
        return;
    }
    (0, responseHelper_1.sendfailureResponse)(res, 500, "Internal Server Error");
    return;
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map