import express from "express";
import cors from "cors";
import router from "./routes/routes";
import dotenv from "dotenv";
import { errorHandler } from "./utills/errorHandler";
import path from "path";
import http from "http";
import { Server } from "socket.io";
import fs from "fs";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads", { recursive: true });
}

if (!fs.existsSync("exports")) {
  fs.mkdirSync("exports", { recursive: true });
}

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/exports", express.static(path.join(process.cwd(), "exports")));

const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.use("/", router);

app.use(errorHandler);

io.on("connection", (socket) => {
  console.log("Connected", socket.id);

  socket.on("disconnect", () => {
    console.log("Disconnected", socket.id);
  });
});

server.listen(8000, () => {
  console.log("Server is running on port 8000");
});
