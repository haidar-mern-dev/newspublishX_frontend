
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js';
import PropTypes from 'prop-types';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  Title
);

function DonutChart({ title, isImageCount=false }) {
  // Data for the chart
  const data = {
    labels: ['Related', 'Original', 'Standalone'],
    datasets: [
      {
        // label: 'Images Count',
        data: [96.26, 2.97, 0.77], // Replace with your data values
        backgroundColor: ['#FFA500', '#FF6347', '#FF4500'], // Colors for the chart sections
        hoverBackgroundColor: ['#FF7F50', '#FF4500', '#FF0000'], // Hover colors
        borderWidth: 1
      }
    ]
  };

  // Options for customizing the donut chart
  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        // text: 'Images Count',
        text: title,
        font: {
          size: 18,
        },
        padding: {
          top: 20,
          bottom: 20
        }
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            const label = tooltipItem.label;
            const percentage = tooltipItem.raw;
            return `${label}: ${percentage.toFixed(2)}%`; // Show percentage with 2 decimals
          }
        }
      },
      legend: {
        position: 'bottom', // Position of the legend
        labels: {
          font: {
            size: 14
          }
        }
      }
    },
    cutout: '70%', // Makes the chart a donut
  };

  return (
    <div style={{ width: '500px', height: '500px' }}>
      <Doughnut data={data} options={options} />
    </div>
  );
}

DonutChart.propTypes = {
  title: PropTypes.string.isRequired,
  isImageCount: PropTypes.bool
}

export default DonutChart;
