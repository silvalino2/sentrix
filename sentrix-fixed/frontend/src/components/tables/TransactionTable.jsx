function TransactionTable({ rows = [] }) {
    if (!rows.length) return <p className="text-textSecondary py-8 text-center">No transactions available.</p>;

    const riskColor = {
        red: "bg-red-500/15 text-red-600",
        amber: "bg-yellow-500/15 text-yellow-600",
        green: "bg-green-500/15 text-green-600",
    };

    return (
        <div className="overflow-x-auto rounded-xl border border-border">
            <table className="min-w-full bg-white">
                <thead className="bg-gray-50">
                    <tr>
                        {["Ref", "Amount", "Merchant", "Channel", "Risk Score", "Status", "Date"].map(h => (
                            <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-textSecondary uppercase tracking-wide">{h}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, i) => (
                        <tr key={i} className="border-t border-border hover:bg-gray-50">
                            <td className="px-4 py-3 font-mono text-xs text-textSecondary">{row.id?.slice(0, 12)}...</td>
                            <td className="px-4 py-3 font-semibold">{row.amount}</td>
                            <td className="px-4 py-3">{row.merchant}</td>
                            <td className="px-4 py-3 text-sm text-textSecondary">{row.channel}</td>
                            <td className="px-4 py-3 font-bold">{row.score}</td>
                            <td className="px-4 py-3">
                                <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${riskColor[row.riskLevel] || riskColor.green}`}>
                                    {row.risk}
                                </span>
                            </td>
                            <td className="px-4 py-3 text-sm text-textSecondary">{row.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TransactionTable;
