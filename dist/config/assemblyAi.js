"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.assembly = void 0;
const assemblyai_1 = require("assemblyai");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.assembly = new assemblyai_1.AssemblyAI({
    apiKey: process.env.ASSEMBLYAI_API_KEY || "",
});
//# sourceMappingURL=assemblyAi.js.map