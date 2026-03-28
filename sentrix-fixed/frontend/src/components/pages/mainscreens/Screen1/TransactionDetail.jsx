import { useState, useEffect } from "react";
import PageContainer from "../../../layout/PageContainer";
import TransactionTable from "../../../tables/TransactionTable";
import { fraudAPI } from "../../../../services/api";

function TransactionDetail() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        const load = async () => {
            try {
                const res = filter === "flagged"
                    ? await fraudAPI.flagged()
                    : await fraudAPI.transactions();
                if (res.success) setTransactions(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [filter]);

    const rows = transactions.map(tx => ({
        id: tx.transactionReference,
        amount: `₦${(tx.amount / 100).toLocaleString()}`,
        merchant: tx.merchantName,
        risk: tx.riskLabel,
        riskLevel: tx.riskLevel,
        score: tx.riskScore,
        date: new Date(tx.transactionDate).toLocaleDateString(),
        channel: tx.channel,
    }));

    return (
        <PageContainer title="Transaction Details">
            <div className="flex gap-3 mb-4">
                {["all", "flagged"].map(f => (
                    <button key={f}
                        onClick={() => { setFilter(f); setLoading(true); }}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${filter === f ? "bg-blue-600 text-white" : "bg-white border border-border text-textSecondary hover:bg-gray-50"}`}>
                        {f === "all" ? "All Transactions" : "Flagged Only"}
                    </button>
                ))}
            </div>
            {loading ? (
                <div className="flex items-center justify-center h-40">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                </div>
            ) : (
                <TransactionTable rows={rows} />
            )}
        </PageContainer>
    );
}

export default TransactionDetail;
