import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import ProfitByTypeChart from '../Dashboard/ProfitByTypeChart';
import TopProfitChart from '../Dashboard/TopProfitChart';
import TopTurnoverChart from '../Dashboard/TopTurnoverChart';
import KPICards from '../Dashboard/KPICards';

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.getDashboard();
      console.log("Dashboard Data:", res.data); // debug
      setDashboardData(res.data);
      setError(null);
    } catch (err) {
      setError("No analysis data found. Please upload a file and run Analysis first.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // 🔄 LOADING
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-600">
        Loading Performance Analysis...
      </div>
    );
  }

  // ❌ ERROR
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-center px-6">
        <div>
          <p className="text-2xl font-medium">{error}</p>
          <button
            onClick={fetchDashboard}
            className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-8"> {/* ❌ removed min-h-screen */}
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              Performance Analysis
            </h1>
            <p className="text-gray-600 mt-1">
              Company-wise Profit, Turnover & Insights
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl flex items-center gap-2 font-medium"
          >
            🔄 Refresh Analysis
          </button>
        </div>

        {/* KPI CARDS (safe render) */}
        {dashboardData?.kpis && (
          <KPICards kpis={dashboardData.kpis} />
        )}

        {/* CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">

          {/* Profit By Type */}
          <div className="bg-white rounded-2xl shadow p-4 h-[400px]">
            <ProfitByTypeChart
              data={dashboardData?.profit_by_company_type_chart || []}
            />
          </div>

          {/* Top Profit */}
          <div className="bg-white rounded-2xl shadow p-4 h-[400px]">
            <TopProfitChart
              data={dashboardData?.top_10_profit_chart || []}
            />
          </div>
        </div>

        {/* Top Turnover */}
        <div className="mt-8 bg-white rounded-2xl shadow p-4 h-[450px]">
          <TopTurnoverChart
            data={dashboardData?.top_10_turnover_chart || []}
          />
        </div>

        {/* DOWNLOAD BUTTON */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={api.downloadCSV}
            className="flex items-center gap-3 px-10 py-5 bg-green-600 hover:bg-green-700 text-white text-xl font-semibold rounded-3xl shadow-xl transition-all hover:scale-105"
          >
            Download Complete Analysis Report (CSV)
          </button>
        </div>

        {/* LAST UPDATED */}
        {dashboardData?.kpis?.generated_at && (
          <p className="text-center text-sm text-gray-500 mt-4">
            Last updated:{" "}
            {new Date(dashboardData.kpis.generated_at).toLocaleString()}
          </p>
        )}

      </div>
    </div>
  );
}