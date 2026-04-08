export default function KPICards({ kpis }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-2xl shadow text-center">
        <p className="text-gray-500 text-sm">Total Companies</p>
        <p className="text-5xl font-bold text-blue-600 mt-2">{kpis.total_records}</p>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow text-center">
        <p className="text-gray-500 text-sm">Average Profit (%)</p>
        <p className="text-5xl font-bold text-green-600 mt-2">
          {kpis.overall_average_profit_percent}%
        </p>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow text-center h-[200px]">
        <p className="text-gray-500 text-sm">Total Turnover (INR)</p>
        <p className="text-5xl font-bold text-purple-600 mt-2">
          {(kpis.total_annual_turnover_inr / 1000000000).toFixed(0)} Cr
        </p>
      </div>
    </div>
  );
}