import { useState, useEffect } from "react";
import PageContainer from "../../../layout/PageContainer";
import { fraudAPI } from "../../../../services/api";

const statusStyle = {
    red: { label: "Flagged", cls: "bg-red-500/20 text-red-600" },
    amber: { label: "Monitoring", cls: "bg-yellow-500/20 text-yellow-600" },
    green: { label: "Normal", cls: "bg-green-500/20 text-green-600" },
};

function MerchantOverview() {
    const [merchants, setMerchants] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fraudAPI.merchants()
            .then(res => { if (res.success) setMerchants(res.data); })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const getStatus = (score) => {
        if (score >= 61) return statusStyle.red;
        if (score >= 31) return statusStyle.amber;
        return statusStyle.green;
    };

    return (
        <PageContainer title="Merchant Overview">
            <p className="text-textSecondary mb-4 text-sm">Risk profiles and transaction volumes per merchant.</p>
            {loading ? (
                <div className="flex items-center justify-center h-40">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-xl border border-border">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-50">
                            <tr>
                                {["Merchant", "Avg Risk Score", "Transactions", "Total Volume", "Status"].map(h => (
                                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-textSecondary uppercase tracking-wide">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {merchants.map((m, i) => {
                                const status = getStatus(m.avgRiskScore);
                                return (
                                    <tr key={i} className="border-t border-border hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{m.merchantName}</td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 h-2 bg-gray-200 rounded-full">
                                                    <div className={`h-2 rounded-full ${m.avgRiskScore >= 61 ? "bg-red-500" : m.avgRiskScore >= 31 ? "bg-yellow-500" : "bg-green-500"}`}
                                                        style={{ width: `${m.avgRiskScore}%` }} />
                                                </div>
                                                <span className="font-semibold">{m.avgRiskScore}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">{m.totalTransactions}</td>
                                        <td className="px-4 py-3">₦{(m.totalVolume / 100).toLocaleString()}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${status.cls}`}>{status.label}</span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </PageContainer>
    );
}

export default MerchantOverview;
