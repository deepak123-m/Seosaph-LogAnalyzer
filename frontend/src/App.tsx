

import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { fetchLogs, fetchLogStats } from "./api/logService";
import { LogTable } from "./components/LogTable";
import { LogStatsChart } from "./components/LogStatsChart";
import { LogFilters } from "./components/LogFilters";
import { LogEntry, LogStats } from "./types/log";
import React from "react";

export default function App() {
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [stats, setStats] = useState<LogStats>({
        levelCounts: {},
        total: 0,
        errorRate: 0,
    });
    const [filters, setFilters] = useState({
        level: "",
        service: "",
        searchText: "",
    });
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);
    const [logsPerPage, setLogsPerPage] = useState(10);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const logsData = await fetchLogs({
                    level: filters.level || undefined,
                    service: filters.service || undefined,
                });
                const statsData = await fetchLogStats(60);

                const filteredLogs = filters.searchText
                    ? logsData.filter((log) =>
                        log.message.toLowerCase().includes(filters.searchText.toLowerCase())
                    )
                    : logsData;

                setLogs(filteredLogs);
                setStats(statsData);
                setCurrentPage(1);
            } catch (error) {
                console.error("Error loading data:", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [filters]);

    useEffect(() => {
        const socket = io("http://localhost:5000");

        socket.on("newLog", (log: LogEntry) => {
            setLogs((prevLogs) => [log, ...prevLogs.slice(0, 99)]);
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(async () => {
            const statsData = await fetchLogStats(60);
            setStats(statsData);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const handleLevelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFilters({ ...filters, level: e.target.value });
    };

    const handleServiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFilters({ ...filters, service: e.target.value });
    };

    const handleSearchTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFilters({ ...filters, searchText: e.target.value });
    };

    const handleRefresh = () => {
        setFilters({ ...filters });
    };

    const indexOfLastLog = currentPage * logsPerPage;
    const indexOfFirstLog = indexOfLastLog - logsPerPage;
    const currentLogs = logs.slice(indexOfFirstLog, indexOfLastLog);
    const totalPages = Math.ceil(logs.length / logsPerPage);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-6 md:p-10">
            <div className="max-w-7xl mx-auto space-y-8">
                <header className="text-center">
                    <h1 className="text-4xl font-extrabold text-indigo-700 mb-2">
                        Real-Time Log Analyzer
                    </h1>
                    <p className="text-gray-700 text-lg"></p>
                </header>

                <section className="bg-white rounded-lg shadow-lg p-6 border border-indigo-100">
                    <LogStatsChart stats={stats} />
                </section>

                <section className="bg-white rounded-lg shadow-lg p-6 border border-indigo-100">
                    <LogFilters
                        level={filters.level}
                        service={filters.service}
                        searchText={filters.searchText}
                        onLevelChange={handleLevelChange}
                        onServiceChange={handleServiceChange}
                        onSearchTextChange={handleSearchTextChange}
                        onRefresh={handleRefresh}
                    />
                </section>

                <section className="bg-white rounded-lg shadow-lg p-6 border border-indigo-100">
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-500 border-solid"></div>
                        </div>
                    ) : (
                        <>
                            <LogTable logs={currentLogs} />


                            <div className="mt-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">

                                <div className="flex items-center space-x-2">
                                    <label htmlFor="pageSize" className="text-sm text-gray-700">
                                        Show
                                    </label>
                                    <select
                                        id="pageSize"
                                        value={logsPerPage}
                                        onChange={(e) => {
                                            setLogsPerPage(Number(e.target.value));
                                            setCurrentPage(1);
                                        }}
                                        className="border border-gray-300 rounded px-2 py-1 text-sm bg-indigo-50"
                                    >
                                        <option value={10}>10</option>
                                        <option value={50}>50</option>
                                        <option value={100}>100</option>
                                    </select>
                                    <span className="text-sm text-gray-700">logs per page</span>
                                </div>


                                <div className="flex flex-wrap items-center gap-2 justify-center mt-4">

                                    <button
                                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                        disabled={currentPage === 1}
                                        className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 disabled:opacity-50"
                                    >
                                        Prev
                                    </button>


                                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                                        .filter((num) => {
                                            return (
                                                num === 1 ||
                                                num === totalPages ||
                                                (num >= currentPage - 1 && num <= currentPage + 1)
                                            );
                                        })
                                        .map((num, idx, arr) => {
                                            const prev = arr[idx - 1];
                                            const isGap = prev && num - prev > 1;

                                            return (
                                                <React.Fragment key={num}>
                                                    {isGap && <span className="px-2 text-gray-500">...</span>}
                                                    <button
                                                        onClick={() => setCurrentPage(num)}
                                                        className={`px-3 py-1 rounded transition ${currentPage === num
                                                                ? "bg-violet-600 text-white font-semibold"
                                                                : "bg-indigo-100 text-indigo-800 hover:bg-indigo-200"
                                                            }`}
                                                    >
                                                        {num}
                                                    </button>
                                                </React.Fragment>
                                            );
                                        })}


                                    <button
                                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                        disabled={currentPage === totalPages}
                                        className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 disabled:opacity-50"
                                    >
                                        Next
                                    </button>
                                </div>

                            </div>
                        </>
                    )}
                </section>
            </div>
        </div>
    );
}
