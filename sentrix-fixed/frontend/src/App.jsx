import { useState, useEffect } from "react";
import Login from "./components/pages/auth/Login";
import Signup from "./components/pages/auth/Signup";
import Dashboard from "./components/pages/mainscreens/Dashboard";
import AdminOversight from "./components/pages/mainscreens/AdminOversight";
import TransactionDetail from "./components/pages/mainscreens/Screen1/TransactionDetail";
import Alerts from "./components/pages/mainscreens/Screen2/Alerts";
import MerchantOverview from "./components/pages/mainscreens/Screen3/MerchantOverview";
import SummaryInsights from "./components/pages/mainscreens/Screen4/SummaryInsights";
import Sidebar from "./components/layout/Sidebar";
import { authAPI } from "./services/api";

const tabs = [
    { key: "dashboard", label: "Dashboard" },
    { key: "transaction", label: "Transactions" },
    { key: "alerts", label: "Alerts" },
    { key: "merchant", label: "Merchants" },
    { key: "summary", label: "Summary" },
    { key: "admin", label: "🔒 Admin" },
];

function DashboardLayout({ onLogout }) {
    const [active, setActive] = useState("dashboard");

    const renderActive = () => {
        switch (active) {
            case "transaction": return <TransactionDetail />;
            case "alerts": return <Alerts />;
            case "merchant": return <MerchantOverview />;
            case "summary": return <SummaryInsights />;
            case "admin": return <AdminOversight />;
            default: return <Dashboard />;
        }
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-bg text-textPrimary">
            <Sidebar tabs={tabs} active={active} onTab={setActive} onLogout={onLogout} />
            <div className="flex-1">{renderActive()}</div>
        </div>
    );
}

function App() {
    const [page, setPage] = useState("loading");
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("authToken");
        if (token) {
            setIsAuthenticated(true);
            setPage("dashboard");
        } else {
            setPage("login");
        }
    }, []);

    const handleLogin = () => {
        setIsAuthenticated(true);
        setPage("dashboard");
    };

    const handleLogout = async () => {
        try {
            await authAPI.logout();
        } catch (e) {
            console.error("Logout error:", e);
        } finally {
            localStorage.removeItem("authToken");
            localStorage.removeItem("userName");
            localStorage.removeItem("userEmail");
            localStorage.removeItem("userId");
            setIsAuthenticated(false);
            setPage("login");
        }
    };

    if (page === "loading") return null;

    return (
        <div>
            {page === "login" && (
                <Login onLogin={handleLogin} onSignupClick={() => setPage("signup")} />
            )}
            {page === "signup" && (
                <Signup onSignupSuccess={handleLogin} onLoginClick={() => setPage("login")} />
            )}
            {page === "dashboard" && isAuthenticated && (
                <DashboardLayout onLogout={handleLogout} />
            )}
        </div>
    );
}

export default App;
