function TransactionChart({ data = [] }) {
    const last7 = data.slice(-7);
    const max = Math.max(...last7.map(t => t.riskScore || 0), 1);

    return (
        <div className="bg-white border border-border rounded-2xl p-4">
            <h3 className="font-semibold mb-3 text-sm">Recent Risk Scores</h3>
            <div className="h-24 grid gap-1 items-end" style={{ gridTemplateColumns: `repeat(${last7.length || 7}, 1fr)` }}>
                {last7.length > 0 ? last7.map((tx, i) => {
                    const score = tx.riskScore || 0;
                    const color = score >= 61 ? "bg-red-500" : score >= 31 ? "bg-yellow-500" : "bg-green-500";
                    return (
                        <div key={i} className={`${color} rounded-t w-full`} style={{ height: `${Math.max(8, (score / max) * 100)}%` }} title={`Score: ${score}`} />
                    );
                }) : [20, 30, 45, 60, 55, 35, 50].map((h, i) => (
                    <div key={i} className="bg-blue-400 rounded-t w-full" style={{ height: `${h}%` }} />
                ))}
            </div>
        </div>
    );
}

export default TransactionChart;
