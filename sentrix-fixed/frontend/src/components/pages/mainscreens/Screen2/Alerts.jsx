import { useState, useEffect } from "react";
import PageContainer from "../../../layout/PageContainer";
import { fraudAPI } from "../../../../services/api";

const riskColors = {
    red: "border-red-500 bg-red-500/10",
    amber: "border-yellow-500 bg-yellow-500/10",
    green: "border-green-500 bg-green-500/5",
};

const riskBadge = {
    red: "bg-red-500/20 text-red-600",
    amber: "bg-yellow-500/20 text-yellow-600",
    green: "bg-green-500/20 text-green-600",
};

function Alerts() {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await fraudAPI.flagged();
                if (res.success) setAlerts(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        load();
        const interval = setInterval(load, 8000);
        return () => clearInterval(interval);
    }, []);

    return (
        <PageContainer title="Fraud Alerts">
            <p className="text-textSecondary mb-4 text-sm">
                Live flagged transactions requiring immediate attention. Auto-refreshes every 8 seconds.
            </p>
            {loading ? (
                <div className="flex items-center justify-center h-40">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                </div>
            ) : alerts.length === 0 ? (
                <div className="text-center py-16 text-textSecondary">
                    <p className="text-4xl mb-3">✅</p>
                    <p className="font-semibold">No active alerts</p>
                    <p className="text-sm">All transactions are within normal parameters.</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {alerts.map((alert) => (
                        <div key={alert.transactionReference}
                            className={`border rounded-xl p-4 ${riskColors[alert.riskLevel] || riskColors.amber}`}>
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${riskBadge[alert.riskLevel]}`}>
                                            {alert.riskLabel}
                                        </span>
                                        <span className="text-xs text-textSecondary font-mono">{alert.transactionReference}</span>
                                    </div>
                                    <p className="font-semibold">{alert.merchantName}</p>
                                    <p className="text-sm text-textSecondary">
                                        ₦{(alert.amount / 100).toLocaleString()} · {alert.channel} · {new Date(alert.transactionDate).toLocaleTimeString()}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold">{alert.riskScore}</p>
                                    <p className="text-xs text-textSecondary">Risk Score</p>
                                </div>
                            </div>
                            {alert.triggeredRules?.length > 0 && (
                                <div className="mt-3 pt-3 border-t border-white/10">
                                    <p className="text-xs font-semibold text-textSecondary mb-1">Triggered Rules:</p>
                                    <div className="flex flex-wrap gap-1">
                                        {alert.triggeredRules.map((rule, i) => (
                                            <span key={i} className="px-2 py-0.5 bg-black/10 rounded text-xs font-mono">
                                                {rule.rule}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </PageContainer>
    );
}

export default Alerts;
