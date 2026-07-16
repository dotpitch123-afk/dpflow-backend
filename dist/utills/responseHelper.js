"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendfailureResponse = exports.sendsuccessResponse = void 0;
const sendsuccessResponse = (res, statusCode, message = "Request successful", results) => {
    res.status(statusCode).json({ status: "success", statusCode, message, results });
};
exports.sendsuccessResponse = sendsuccessResponse;
const sendfailureResponse = (res, statusCode, message = "Request failed", results) => {
    res.status(statusCode).json({ status: "failure", statusCode, message, results });
};
exports.sendfailureResponse = sendfailureResponse;
//# sourceMappingURL=responseHelper.js.map