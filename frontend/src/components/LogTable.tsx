import { LogEntry } from "../types/log";

export const LogTable = ({ logs }: { logs: LogEntry[] }) => {
  const getLevelStyles = (level: string) => {
    switch (level) {
      case "ERROR":
        return "bg-red-100 text-red-800 border border-red-300";
      case "WARN":
        return "bg-yellow-100 text-yellow-800 border border-yellow-300";
      default:
        return "bg-green-100 text-green-800 border border-green-300";
    }
  };

  const getServiceStyles = (service: string) => {
    switch (service.toLowerCase()) {
      case "auth":
        return "bg-blue-100 text-blue-800 border border-blue-300";
      case "notifications":
        return "bg-purple-100 text-purple-800 border border-purple-300";
      case "payments":
        return "bg-teal-100 text-teal-800 border border-teal-300";
      default:
        return "bg-gray-100 text-gray-700 border border-gray-300";
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case "ERROR":
        return "❌";
      case "WARN":
        return "⚠️";
      default:
        return "ℹ️";
    }
  };

  return (
    <div className="overflow-x-auto shadow-lg rounded-xl border border-gray-200">
      <table className="w-full text-sm text-left text-gray-600 font-medium">
        <thead className="text-xs text-gray-800 uppercase bg-gradient-to-r from-indigo-100 to-purple-100">
          <tr>
            <th className="px-6 py-3">Timestamp</th>
            <th className="px-6 py-3">Level</th>
            <th className="px-6 py-3">Service</th>
            <th className="px-6 py-3">Message</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {logs.map((log) => (
            <tr
              key={log._id}
              className="bg-white hover:bg-indigo-50 transition duration-150 ease-in-out"
            >
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                {new Date(log.timestamp).toLocaleString()}
              </td>
              <td className="px-6 py-4">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${getLevelStyles(
                    log.level
                  )}`}
                >
                  {getLevelIcon(log.level)} {log.level}
                </span>
              </td>
              <td className="px-6 py-4">
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getServiceStyles(
                    log.service
                  )}`}
                >
                  {log.service}
                </span>
              </td>
              <td className="px-6 py-4 text-gray-700">{log.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
