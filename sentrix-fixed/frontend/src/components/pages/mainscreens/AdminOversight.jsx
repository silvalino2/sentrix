import { useState, useEffect } from "react";
import { adminAPI } from "../../../services/api";

const StatCard = ({ label, value, color = "blue" }) => {
    const colors = {
        blue: "bg-blue-500/10 border-blue-500/20 text-blue-300 text-blue-100",
        green: "bg-green-500/10 border-green-500/20 text-green-300 text-green-100",
        red: "bg-red-500/10 border-red-500/20 text-red-300 text-red-100",
        yellow: "bg-yellow-500/10 border-yellow-500/20 text-yellow-300 text-yellow-100",
        cyan: "bg-cyan-500/10 border-cyan-500/20 text-cyan-300 text-cyan-100",
        purple: "bg-purple-500/10 border-purple-500/20 text-purple-300 text-purple-100",
    };
    const [bg, border, labelC, valC] = colors[color]?.split(" ") || colors.blue.split(" ");
    return (
        <div className={`${bg} border ${border} rounded-xl p-6`}>
            <p className={`${labelC} text-sm font-semibold mb-2`}>{label}</p>
            <p className={`${valC} text-3xl font-bold`}>{value ?? "—"}</p>
        </div>
    );
};

function AdminOversight() {
    const [activeTab, setActiveTab] = useState("overview");
    const [overview, setOverview] = useState(null);
    const [sessions, setSessions] = useState([]);
    const [logs, setLogs] = useState([]);
    const [securityStats, setSecurityStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                setError("");
                if (activeTab === "overview") {
                    const data = await adminAPI.dashboard();
                    if (data.success) setOverview(data);
                } else if (activeTab === "sessions") {
                    const data = await adminAPI.sessions();
                    if (data.success) setSessions(data.sessions);
                } else if (activeTab === "logs") {
                    const data = await adminAPI.logs();
                    if (data.success) setLogs(data.logs);
                } else if (activeTab === "security") {
                    const data = await adminAPI.securityStats();
                    if (data.success) setSecurityStats(data.stats);
                }
            } catch (err) {
                setError("Failed to load data. Is the auth backend running?");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
        const interval = setInterval(fetchData, 5000);
        return () => clearInterval(interval);
    }, [activeTab]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent mb-1">
                        Admin Oversight
                    </h1>
                    <p className="text-gray-400 text-sm">Real-time account activity and security monitoring</p>
                </div>

                <div className="flex gap-3 mb-8 border-b border-white/10 pb-4 flex-wrap">
                    {["overview", "sessions", "logs", "security"].map(tab => (
                        <button key={tab}
                            onClick={() => { setActiveTab(tab); setLoading(true); }}
                            className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all ${activeTab === tab ? "bg-blue-600 text-white" : "bg-white/5 text-gray-300 hover:bg-white/10"}`}>
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 text-red-200 text-sm">{error}</div>
                )}

                {loading ? (
                    <div className="flex items-center justify-center p-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    </div>
                ) : (
                    <>
                        {activeTab === "overview" && overview && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                                    <StatCard label="Total Users" value={overview.overview.totalUsers} color="blue" />
                                    <StatCard label="Active Users" value={overview.overview.activeUsers} color="green" />
                                    <StatCard label="Active Sessions" value={overview.overview.activeSessions} color="cyan" />
                                    <StatCard label="Total Logins" value={overview.overview.totalLogins} color="purple" />
                                    <StatCard label="Failed Logins" value={overview.overview.failedLoginAttempts} color="red" />
                                    <StatCard label="24h Activity" value={overview.overview.total24hActivity} color="yellow" />
                                </div>
                                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                                    <h2 className="text-lg font-bold mb-4">Recent Activity</h2>
                                    <div className="space-y-2 max-h-80 overflow-y-auto">
                                        {overview.recentActivity.map((a, i) => (
                                            <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                                                <div>
                                                    <p className="font-medium text-sm">{a.userEmail || "Unknown"}</p>
                                                    <p className="text-xs text-gray-400">{a.action}</p>
                                                </div>
                                                <p className="text-xs text-gray-500">{new Date(a.timestamp).toLocaleTimeString()}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "sessions" && (
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6 overflow-x-auto">
                                <h2 className="text-lg font-bold mb-4">Active Sessions</h2>
                                <table className="w-full text-sm">
                                    <thead><tr className="border-b border-white/10">
                                        {["User", "Session ID", "Created", "Last Activity"].map(h => (
                                            <th key={h} className="text-left py-2 px-3 text-gray-400 font-semibold">{h}</th>
                                        ))}
                                    </tr></thead>
                                    <tbody>
                                        {sessions.map(s => (
                                            <tr key={s.id} className="border-b border-white/10 hover:bg-white/5">
                                                <td className="py-3 px-3">{s.userName}</td>
                                                <td className="py-3 px-3 font-mono text-xs text-cyan-300">{s.id.slice(0, 8)}...</td>
                                                <td className="py-3 px-3 text-xs text-gray-400">{new Date(s.createdAt).toLocaleString()}</td>
                                                <td className="py-3 px-3 text-xs text-gray-400">{new Date(s.lastActivity).toLocaleTimeString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                {sessions.length === 0 && <p className="text-gray-400 mt-4 text-sm">No active sessions</p>}
                            </div>
                        )}

                        {activeTab === "logs" && (
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6 overflow-x-auto">
                                <h2 className="text-lg font-bold mb-4">Activity Logs</h2>
                                <table className="w-full text-sm">
                                    <thead><tr className="border-b border-white/10">
                                        {["User", "Action", "IP", "Time"].map(h => (
                                            <th key={h} className="text-left py-2 px-3 text-gray-400 font-semibold">{h}</th>
                                        ))}
                                    </tr></thead>
                                    <tbody>
                                        {logs.slice(0, 50).map((log, i) => (
                                            <tr key={i} className="border-b border-white/10 hover:bg-white/5">
                                                <td className="py-3 px-3 text-sm">{log.userEmail}</td>
                                                <td className="py-3 px-3">
                                                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${log.action === "LOGIN_SUCCESS" ? "bg-green-500/20 text-green-300" : log.action === "LOGIN_FAILED" ? "bg-red-500/20 text-red-300" : log.action === "LOGOUT" ? "bg-yellow-500/20 text-yellow-300" : "bg-blue-500/20 text-blue-300"}`}>
                                                        {log.action}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-3 text-xs text-gray-400">{log.ipAddress}</td>
                                                <td className="py-3 px-3 text-xs text-gray-400">{new Date(log.timestamp).toLocaleString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === "security" && securityStats && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <StatCard label="Total Attempts" value={securityStats.totalLoginAttempts} />
                                    <StatCard label="Successful" value={securityStats.successfulLogins} color="green" />
                                    <StatCard label="Failed" value={securityStats.failedLogins} color="red" />
                                    <StatCard label="Failure Rate" value={securityStats.failureRate} color="yellow" />
                                </div>
                                {securityStats.suspiciousIps?.length > 0 && (
                                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6">
                                        <h2 className="text-lg font-bold mb-4 text-red-300">⚠️ Suspicious IPs</h2>
                                        {securityStats.suspiciousIps.map((item, i) => (
                                            <div key={i} className="flex justify-between p-3 bg-red-500/5 rounded-lg mb-2">
                                                <p className="font-mono text-sm">{item.ip}</p>
                                                <p className="text-red-300 font-bold">{item.failureCount} failed</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default AdminOversight;
