export interface LogEntry {
  _id: string;
  timestamp: string;
  level: "INFO" | "WARN" | "ERROR";
  service: "auth" | "payments" | "notifications";
  message: string;
}

export interface LogStats {
  levelCounts: {
    INFO?: number;
    WARN?: number;
    ERROR?: number;
  };
  total: number;
  errorRate: number;
}