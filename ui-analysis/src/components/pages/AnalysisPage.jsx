import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import KPICards from '../Dashboard/KPICards';
import ProfitByTypeChart from '../Dashboard/ProfitByTypeChart';
import TopProfitChart from '../Dashboard/TopProfitChart';
import TopTurnoverChart from '../Dashboard/TopTurnoverChart';

export default function AnalysisPage() {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // ✅ FIX: get ID correctly
    const upload_log_id = localStorage.getItem("upload_log_id");

    const loadAnalysis = async () => {
        try {
            setLoading(true);

            const res = await api.getDashboard();
            setDashboardData(res.data);

            setError(null);
        } catch (err) {
            setError("No analysis data found.\nPlease upload a file first.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAnalysis();
    }, []);

    const handleDownload = () => {
        console.log("UPLOAD ID:", upload_log_id);
        if (!upload_log_id) {
            alert("No upload found. Please upload data first.");
            return;
        }
        api.downloadCSV(upload_log_id);
    };

    if (loading)
        return (
            <div className="min-h-screen flex items-center justify-center text-2xl">
                Loading Analysis...
            </div>
        );

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center text-red-600 text-center px-6">
                <div className="max-w-md">
                    <p className="text-2xl font-medium">{error}</p>
                    <button
                        onClick={() => window.location.href = "/"}
                        className="mt-8 px-8 py-4 bg-blue-600 text-white rounded-2xl"
                    >
                        Go Back to Upload
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-7xl mx-auto px-6">

                <div className="flex justify-between items-center mb-10">
                    <h1 className="text-4xl font-bold">Performance Analysis</h1>

                    <button
                        onClick={loadAnalysis}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl"
                    >
                        Refresh
                    </button>
                </div>

                <KPICards kpis={dashboardData.kpis} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
                    <ProfitByTypeChart data={dashboardData.profit_by_company_type_chart} />
                    <TopProfitChart data={dashboardData.top_10_profit_chart} />
                </div>

                <div className="mt-8">
                    <TopTurnoverChart data={dashboardData.top_10_turnover_chart} />
                </div>

                {/* ✅ FIXED DOWNLOAD BUTTON */}
                <div className="mt-16 flex justify-center">
                    <button
                        onClick={handleDownload}
                        className="px-12 py-6 bg-green-600 hover:bg-green-700 text-white text-2xl font-semibold rounded-3xl shadow-2xl"
                    >
                        Download Complete Report (CSV)
                    </button>
                </div>

            </div>
        </div>
    );
}