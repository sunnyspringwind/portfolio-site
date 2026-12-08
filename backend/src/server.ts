import "./config/env";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import { appConfig } from "./config/app";
import { dbConfig } from "./config/db";
import messageRoutes from "./routes/message.routes";

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || appConfig.allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Origin not allowed by CORS"));
    },
  })
);
app.use(express.json({ limit: "16kb" }));

app.use("/api/message", messageRoutes);

mongoose
  .connect(dbConfig.uri)
  .then(() => console.log("MongoDB connected"))
  .catch((error: unknown) => console.error("MongoDB connection error:", error));

app.listen(appConfig.port, () => {
  console.log(`Server is running at http://localhost:${appConfig.port}`);
});
