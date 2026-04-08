import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function TopProfitChart({ data }) {
  const chartData = {
    labels: data.companies,
    datasets: [{
      label: 'Profit (%)',
      data: data.profit_percent,
      backgroundColor: '#1e40af',
      borderRadius: 6,
    }]
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow h-[400px]">
      <h2 className="text-xl font-semibold mb-4">Top 10 Profit Companies</h2>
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