import { Search, RefreshCcw } from "lucide-react";

export const LogFilters = ({
  level,
  service,
  searchText,
  onLevelChange,
  onServiceChange,
  onSearchTextChange,
  onRefresh,
}: {
  level: string;
  service: string;
  searchText: string;
  onLevelChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onServiceChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onSearchTextChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRefresh: () => void;
}) => {
  return (
    <div className="bg-gradient-to-br from-white via-indigo-50 to-purple-50 p-6 rounded-xl shadow-lg border border-indigo-100">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      
        <div>
          <label htmlFor="level" className="block text-sm font-semibold text-indigo-700 mb-1">
            Level
          </label>
          <select
            id="level"
            value={level}
            onChange={onLevelChange}
            className="w-full p-2 border border-indigo-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option value="">All</option>
            <option value="INFO">INFO</option>
            <option value="WARN">WARN</option>
            <option value="ERROR">ERROR</option>
          </select>
        </div>

    
        <div>
          <label htmlFor="service" className="block text-sm font-semibold text-indigo-700 mb-1">
            Service
          </label>
          <select
            id="service"
            value={service}
            onChange={onServiceChange}
            className="w-full p-2 border border-indigo-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option value="">All</option>
            <option value="auth">Auth</option>
            <option value="payments">Payments</option>
            <option value="notifications">Notifications</option>
          </select>
        </div>

      
        <div className="md:col-span-2">
          <label htmlFor="search" className="block text-sm font-semibold text-indigo-700 mb-1">
            Search Message
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-indigo-400" />
            </div>
            <input
              type="text"
              id="search"
              value={searchText}
              onChange={onSearchTextChange}
              placeholder="Search messages..."
              className="w-full pl-10 p-2 border border-indigo-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            />
          </div>
        </div>
      </div>

    
      <div className="mt-5 flex justify-end">
        <button
          onClick={onRefresh}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold text-sm rounded-md shadow hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <RefreshCcw size={16} /> Refresh everytime branch2
        </button>
      </div>
    </div>
  );
};
