import { Schema, model } from "mongoose";
import { ILog } from "../types/log";

const logSchema = new Schema<ILog>({
  timestamp: { type: Date, default: Date.now },
  level: { type: String, enum: ["INFO", "WARN", "ERROR"], required: true },
  service: { type: String, enum: ["auth", "payments", "notifications"], required: true },
  message: { type: String, required: true },
}, { timestamps: true });

export const Log = model<ILog>("Log", logSchema);