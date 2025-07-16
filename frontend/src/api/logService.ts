import axios from "axios";
import { LogEntry, LogStats } from "../types/log";

const API_BASE_URL = "http://localhost:5000/api";

export const fetchLogs = async (filters: {
  level?: string;
  service?: string;
}): Promise<LogEntry[]> => {
  const response = await axios.get(`${API_BASE_URL}/logs`, { params: filters });
  return response.data;
};

export const fetchLogStats = async (timeRange: number): Promise<LogStats> => {
  const response = await axios.get(`${API_BASE_URL}/logs/stats`, {
    params: { timeRange },
  });
  return response.data;
};