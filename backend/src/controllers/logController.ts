import { Request, Response } from "express";
import { Log } from "../models/Log";
import { ILogStats } from "../types/log";

export const getLogs = async (req: Request, res: Response) => {
  const { level, service } = req.query;
  const query: Record<string, any> = {};

  if (level) query.level = level;
  if (service) query.service = service;

  const logs = await Log.find(query).sort({ timestamp: -1 });
  res.json(logs);
};

export const getLogStats = async (req: Request, res: Response) => {
  const timeRange = parseInt(req.query.timeRange as string) || 60;
  const startTime = new Date(Date.now() - timeRange * 1000);

  const stats = await Log.aggregate<ILogStats>([
    { $match: { timestamp: { $gte: startTime } } },
    { $group: { _id: "$level", count: { $sum: 1 } } },
    { $group: { _id: null, levels: { $push: { level: "$_id", count: "$count" } }, total: { $sum: "$count" } } },
    { $unwind: "$levels" },
    { $project: { level: "$levels.level", count: "$levels.count", total: 1 } },
    { $group: { _id: null, levelCounts: { $push: { k: "$level", v: "$count" } }, total: { $first: "$total" } } },
    { $project: { levelCounts: { $arrayToObject: "$levelCounts" }, total: 1 } }
  ]);

  const errorCount = stats[0]?.levelCounts.ERROR || 0;
  const errorRate = stats[0]?.total ? errorCount / stats[0].total : 0;

  res.json({
    levelCounts: stats[0]?.levelCounts || {},
    total: stats[0]?.total || 0,
    errorRate
  });
};