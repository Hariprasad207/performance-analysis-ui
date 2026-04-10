import { useState, useEffect, useMemo, useCallback } from 'react';
import { api } from '../../services/api';
import ProfitByTypeChart from '../Dashboard/ProfitByTypeChart';
import TopProfitChart from '../Dashboard/TopProfitChart';
import TopTurnoverChart from '../Dashboard/TopTurnoverChart';
import KPICards from '../Dashboard/KPICards';

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ prevent multiple API calls
  const fetchDashboard = useCallback(async () => {
    if (loading) return;

    try {
      setLoading(true);
      const res = await api.getDashboard();

      setDashboardData(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("No analysis data found. Please upload and analyze first.");
    } finally {
      setLoading(false);
    }
  }, [loading]);

  // ✅ run only once
  useEffect(() => {
    fetchDashboard();
  }, []);

  // ✅ memoize chart data (prevents unnecessary re-renders)
  const profitChartData = useMemo(
    () => dashboardData?.profit_by_company_type_chart || null,
    [dashboardData]
  );

  const topProfitData = useMemo(
    () => dashboardData?.top_10_profit_chart || null,
    [dashboardData]
  );

  const topTurnoverData = useMemo(
    () => dashboardData?.top_10_turnover_chart || null,
    [dashboardData]
  );

  // ✅ loading UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-600">
        Loading Performance Analysis...
      </div>
    );
  }

  // ✅ error UI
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
    <div className="bg-gray-50 py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Performance Analysis</h1>
            <p className="text-gray-600 mt-1">Company-wise Profit, Turnover & Insights</p>
          </div>

          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl flex items-center gap-2 font-medium disabled:opacity-50"
          >
            Refresh Analysis
          </button>
        </div>

        {/* KPI Cards */}
        {dashboardData?.kpis && (
          <KPICards kpis={dashboardData.kpis} />
        )}

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">

          {/* Profit By Type */}
          <div className="bg-white rounded-2xl shadow p-4 h-[400px]">
            {profitChartData && (
              <div className="relative h-full w-full">
                <ProfitByTypeChart data={profitChartData} />
              </div>
            )}
          </div>

          {/* Top Profit */}
          <div className="bg-white rounded-2xl shadow p-4 h-[400px]">
            {topProfitData && (
              <div className="relative h-full w-full">
                <TopProfitChart data={topProfitData} />
              </div>
            )}
          </div>
        </div>

        {/* Top Turnover */}
        <div className="mt-8 bg-white rounded-2xl shadow p-4 h-[450px]">
          {topTurnoverData && (
            <div className="relative h-full w-full">
              <TopTurnoverChart data={topTurnoverData} />
            </div>
          )}

          {/* Download Button */}
          <div className="mt-10 flex justify-center">
            <button
              onClick={api.downloadCSV}
              className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white text-lg font-semibold rounded-2xl shadow-lg transition-transform hover:scale-105"
            >
              Download Complete Analysis Report (CSV)
            </button>
          </div>

          {/* Last Updated */}
          {dashboardData?.kpis?.generated_at && (
            <p className="text-center text-sm text-gray-500 mt-4">
              Last updated:{" "}
              {new Date(dashboardData.kpis.generated_at).toLocaleString()}
            </p>
          )}
        </div>

      </div>
    </div>
  );
}