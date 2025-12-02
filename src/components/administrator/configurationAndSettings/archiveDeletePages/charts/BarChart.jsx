import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

 const generateBackgroundColors = (numBars) => {
    const colors = [];
    for (let i = 0; i < numBars; i++) {
      if (i % 2 === 0) {
        colors.push('#FFFFFF');
      } else {
        colors.push('#D3D3D3');
      }
    }
    return colors;
  };

function BarChart() {
  const data = {
    labels: ['Articles', 'Images', 'JPEG', 'PDFs', 'InDesign'],
    datasets: [
      {
        label: 'Count of Records in Tables',
        data: [5000, 400, 3, 10, 2],
        // backgroundColor: generateBackgroundColors(5),
        backgroundColor: '#FF7300',
        // backgroundColor: ['#FF7300', '#FF7300', '#FFFFFF', '#FFFFFF', '#FFFFFF'],
        // backgroundColor: generateBackgroundColors(5),  // Generate dynamic background colors
        borderColor: '#FF7300',
        borderWidth: 1
      }
    ]
  };
  // 2. Configure chart options
  const options = {
    responsive: true,
    maintainAspectRatio: false, // Allows you to control the height using CSS
    plugins: {
      title: {
        display: true,
        text: 'Count Of Records in Tables' // Title above the chart
      },
      legend: {
        display: false // Hide the legend if you only have one dataset
      },
      tooltip: {
        enabled: true
      },
      backgroundColor: {
        color: 'lightgray'
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Tables'
        },
        grid: {
          offset: true,
          color: '#F2F2F2',
          lineWidth: 1
        }
        // grid: {
        //   display: false
        // },
        // stacked: false,
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Count'
        },
        grid: {
          drawBorder: false
        },
        border: {
          dash: [2, 4],
        },
        
        // stacked: false,
      }
    }
  };

  return (
    <div style={{ alignItems: 'center', marginTop: "24px", width: '600px', height: '400px' }}>
      <Bar data={data} options={options} />
    </div>
  );
}

export default BarChart;
