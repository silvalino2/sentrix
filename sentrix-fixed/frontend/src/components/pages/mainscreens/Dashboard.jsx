import { useState, useEffect } from "react";
import Navbar from "../../layout/Navbar";
import Card from "../../ui/Card";
import Badge from "../../ui/Badge";
import RiskChart from "../../charts/RiskChart";
import TransactionChart from "../../charts/TransactionChart";
import { fraudAPI } from "../../../services/api";

function Dashboard() {
    const [summary, setSummary] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [sumRes, txRes] = await Promise.all([
                    fraudAPI.summary(),
                    fraudAPI.transactions(),
                ]);
                if (sumRes.success) setSummary(sumRes.data);
                if (txRes.success) setTransactions(txRes.data.slice(0, 8));
            } catch (e) {
                console.error("Dashboard load error:", e);
            } finally {
                setLoading(false);
            }
        };
        load();
        const interval = setInterval(load, 10000);
        return () => clearInterval(interval);
    }, []);

    const getRiskType = (level) => {
        if (level === "red") return "high";
        if (level === "amber") return "medium";
        return "low";
    };

    return (
        <div>
            <Navbar />
            <div className="p-6 space-y-6">
                {loading ? (
                    <div className="flex items-center justify-center h-40">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <Card>
                                <p className="text-textSecondary text-sm">Total Transactions</p>
                                <h2 className="text-2xl font-bold">{summary?.totalTransactions ?? "—"}</h2>
                            </Card>
                            <Card>
                                <p className="text-textSecondary text-sm">Flagged</p>
                                <h2 className="text-2xl font-bold text-riskHigh">{summary?.flaggedCount ?? "—"}</h2>
                            </Card>
                            <Card>
                                <p className="text-textSecondary text-sm">Critical (Red)</p>
                                <h2 className="text-2xl font-bold text-riskHigh">{summary?.redCount ?? "—"}</h2>
                            </Card>
                            <Card>
                                <p className="text-textSecondary text-sm">Flagged Rate</p>
                                <h2 className="text-2xl font-bold text-riskMedium">{summary?.flaggedPercentage ?? "—"}%</h2>
                            </Card>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                            <Card className="lg:col-span-2">
                                <h2 className="mb-4 font-semibold">Live Transactions</h2>
                                <div className="space-y-2 max-h-64 overflow-y-auto">
                                    {transactions.map((tx) => (
                                        <div key={tx.transactionReference}
                                            className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-border py-2">
                                            <div>
                                                <p className="font-medium">₦{(tx.amount / 100).toLocaleString()}</p>
                                                <p className="text-xs text-textSecondary">{tx.merchantName} · {tx.channel}</p>
                                            </div>
                                            <div className="flex items-center gap-2 mt-2 sm:mt-0">
                                                <p className="font-semibold text-sm">{tx.riskScore}</p>
                                                <Badge type={getRiskType(tx.riskLevel)} text={tx.riskLabel} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                            <div className="grid grid-cols-1 gap-4">
                                <RiskChart data={summary} />
                                <TransactionChart data={transactions} />
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
