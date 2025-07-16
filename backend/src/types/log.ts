export interface ILog {
  _id?: string;
  timestamp: Date;
  level: "INFO" | "WARN" | "ERROR";
  service: "auth" | "payments" | "notifications";
  message: string;
}

export interface ILogStats {
  levelCounts: {
    INFO?: number;
    WARN?: number;
    ERROR?: number;
  };
  total: number;
  errorRate: number;
}