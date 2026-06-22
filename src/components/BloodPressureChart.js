import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

const BloodPressureChart = ({ data }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!data || !chartRef.current) return;

    const years = data.map(entry => entry.year);
    const systolicData = data.map(entry => entry.systolic);
    const diastolicData = data.map(entry => entry.diastolic);

    const ctx = chartRef.current.getContext('2d');
    
    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: years,
        datasets: [
          {
            label: 'Systolic',
            data: systolicData,
            borderColor: '#4a6fa5',
            backgroundColor: 'rgba(74, 111, 165, 0.1)',
            tension: 0.3,
            fill: true
          },
          {
            label: 'Diastolic',
            data: diastolicData,
            borderColor: '#166088',
            backgroundColor: 'rgba(22, 96, 136, 0.1)',
            tension: 0.3,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Blood Pressure Over Time',
            font: {
              size: 16
            }
          },
          legend: {
            position: 'top'
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            title: {
              display: true,
              text: 'mmHg'
            }
          },
          x: {
            title: {
              display: true,
              text: 'Year'
            }
          }
        }
      }
    });

    return () => {
      chart.destroy();
    };
  }, [data]);

  return <canvas ref={chartRef} />;
};

export default BloodPressureChart;