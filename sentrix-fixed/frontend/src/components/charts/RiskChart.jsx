function RiskChart({ data }) {
    if (!data) return (
        <div className="bg-white border border-border rounded-2xl p-4">
            <h3 className="font-semibold mb-2 text-sm">Risk Distribution</h3>
            <div className="h-32 flex items-center justify-center text-textSecondary text-sm">Loading...</div>
        </div>
    );

    const total = data.totalTransactions || 1;
    const bars = [
        { label: "Safe", count: data.greenCount, color: "bg-green-500" },
        { label: "Watch", count: data.amberCount, color: "bg-yellow-500" },
        { label: "Critical", count: data.redCount, color: "bg-red-500" },
    ];

    return (
        <div className="bg-white border border-border rounded-2xl p-4">
            <h3 className="font-semibold mb-3 text-sm">Risk Distribution</h3>
            <div className="space-y-2">
                {bars.map(({ label, count, color }) => (
                    <div key={label}>
                        <div className="flex justify-between text-xs text-textSecondary mb-1">
                            <span>{label}</span><span>{count}</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                            <div className={`${color} h-2 rounded-full transition-all`} style={{ width: `${Math.round((count / total) * 100)}%` }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default RiskChart;
