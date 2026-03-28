import { useState, useEffect } from "react";
import PageContainer from "../../../layout/PageContainer";
import { fraudAPI } from "../../../../services/api";

function StatBox({ title, value, sub, color }) {
    const colors = {
        red: "border-red-500 text-red-500",
        amber: "border-yellow-500 text-yellow-500",
        green: "border-green-500 text-green-500",
        blue: "border-blue-500 text-blue-500",
    };
    return (
        <div className={`bg-white border-l-4 ${colors[color]} rounded-xl p-5 shadow-sm`}>
            <p className="text-textSecondary text-sm font-medium mb-1">{title}</p>
            <p className={`text-5xl font-bold ${colors[color]}`}>{value}</p>
            {sub && <p className="text-textSecondary text-xs mt-2">{sub}</p>}
        </div>
    );
}

function SummaryInsights() {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fraudAPI.summary()
            .then(res => { if (res.success) setSummary(res.data); })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return (
        <PageContainer title="Summary Insights">
            {loading ? (
                <div className="flex items-center justify-center h-40">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                </div>
            ) : summary ? (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <StatBox title="Total Transactions" value={summary.totalTransactions} color="blue" sub="Monitored this session" />
                        <StatBox title="Flagged Rate" value={`${summary.flaggedPercentage}%`} color={parseFloat(summary.flaggedPercentage) > 20 ? "red" : "amber"} sub="Amber + Red transactions" />
                        <StatBox title="Critical Alerts" value={summary.redCount} color="red" sub="Immediate action required" />
                        <StatBox title="Under Watch" value={summary.amberCount} color="amber" sub="Monitoring closely" />
                    </div>

                    <div className="bg-white border border-border rounded-xl p-5">
                        <h3 className="font-semibold mb-4">Risk Distribution</h3>
                        <div className="space-y-3">
                            {[
                                { label: "Safe (Green)", count: summary.greenCount, total: summary.totalTransactions, color: "bg-green-500" },
                                { label: "Watch (Amber)", count: summary.amberCount, total: summary.totalTransactions, color: "bg-yellow-500" },
                                { label: "Critical (Red)", count: summary.redCount, total: summary.totalTransactions, color: "bg-red-500" },
                            ].map(({ label, count, total, color }) => (
                                <div key={label}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span>{label}</span>
                                        <span className="font-semibold">{count} ({((count / total) * 100).toFixed(1)}%)</span>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-2">
                                        <div className={`${color} h-2 rounded-full`} style={{ width: `${(count / total) * 100}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <p className="text-blue-800 text-sm font-medium">
                            💡 Interswitch lost ₦11.45B to chargeback fraud in 2024. Sentrix provides the early warning layer that didn't exist — flagging {summary.flaggedCount} of {summary.totalTransactions} transactions in this session before they become losses.
                        </p>
                    </div>
                </div>
            ) : (
                <p className="text-textSecondary">No summary data available.</p>
            )}
        </PageContainer>
    );
}

export default SummaryInsights;
