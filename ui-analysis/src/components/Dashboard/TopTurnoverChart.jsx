import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function TopTurnoverChart({ data }) {
  const chartData = {
    labels: data.companies,
    datasets: [{
      label: 'Annual Turnover (INR)',
      data: data.turnover,
      backgroundColor: '#3b82f6',
      borderRadius: 6,
    }]
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow h-[450px]">
      <h2 className="text-xl font-semibold mb-4">Top 10 High Turnover Companies</h2>
      <Bar 
        data={chartData} 
        options={{ 
          responsive: true, 
          indexAxis: 'y',
          maintainAspectRatio: false 
        }} 
      />
    </div>
  );
}