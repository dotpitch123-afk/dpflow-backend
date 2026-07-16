"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.io = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = __importDefault(require("./routes/routes"));
const dotenv_1 = __importDefault(require("dotenv"));
const errorHandler_1 = require("./utills/errorHandler");
const path_1 = __importDefault(require("path"));
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const fs_1 = __importDefault(require("fs"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
if (!fs_1.default.existsSync("uploads")) {
    fs_1.default.mkdirSync("uploads", { recursive: true });
}
if (!fs_1.default.existsSync("exports")) {
    fs_1.default.mkdirSync("exports", { recursive: true });
}
app.use("/uploads", express_1.default.static(path_1.default.join(process.cwd(), "uploads")));
app.use("/exports", express_1.default.static(path_1.default.join(process.cwd(), "exports")));
const server = http_1.default.createServer(app);
exports.io = new socket_io_1.Server(server, {
    cors: {
        origin: "*",
    },
});
app.use("/", routes_1.default);
app.use(errorHandler_1.errorHandler);
exports.io.on("connection", (socket) => {
    console.log("Connected", socket.id);
    socket.on("disconnect", () => {
        console.log("Disconnected", socket.id);
    });
});
server.listen(8000, () => {
    console.log("Server is running on port 8000");
});
//# sourceMappingURL=index.js.map