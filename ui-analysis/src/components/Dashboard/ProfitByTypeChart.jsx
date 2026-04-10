import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ProfitByTypeChart({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [{
      data: data.profit_values,
      backgroundColor: ['#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'],
      borderWidth: 2,
    }]
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow h-[400px]">
      <h2 className="text-xl font-semibold mb-4">Profit % by Company Type</h2>
      <Pie data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
    </div>
  );
}