import { Log } from "../models/Log";
import { ILog } from "../types/log";

const services = ["auth", "payments", "notifications"] as const;
const levels = ["INFO", "WARN", "ERROR"] as const;
const messages = {
  auth: ["User logged in", "Failed login attempt", "Token expired"],
  payments: ["Payment processed", "Payment failed", "Refund initiated"],
  notifications: ["Email sent", "SMS failed", "Push notification delivered"]
};

export const startLogGeneration = (interval = 1000) => {
  return setInterval(async () => {
    const service = services[Math.floor(Math.random() * services.length)];
    const level = levels[Math.floor(Math.random() * levels.length)];
    const message = messages[service][Math.floor(Math.random() * messages[service].length)];

    const log = new Log({ level, service, message });
    await log.save();
  }, interval);
};