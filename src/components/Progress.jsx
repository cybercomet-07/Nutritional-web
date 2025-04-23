import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Progress() {
  const [timeRange, setTimeRange] = useState('week');
  const [weightData, setWeightData] = useState({
    labels: [],
    datasets: [{
      label: 'Weight (kg)',
      data: [],
      borderColor: 'rgb(75, 192, 192)',
      tension: 0.1
    }]
  });

  useEffect(() => {
    // Here you would typically fetch the user's progress data from your backend
    // For now, we'll use sample data
    const sampleData = {
      week: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        data: [70, 69.8, 69.5, 69.3, 69.1, 69, 68.8]
      },
      month: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        data: [70, 69.2, 68.8, 68.5]
      },
      year: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        data: [75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64]
      }
    };

    setWeightData({
      labels: sampleData[timeRange].labels,
      datasets: [{
        label: 'Weight (kg)',
        data: sampleData[timeRange].data,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
      }]
    });
  }, [timeRange]);

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#94a3b8'
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(148, 163, 184, 0.1)'
        },
        ticks: {
          color: '#94a3b8'
        }
      },
      x: {
        grid: {
          color: 'rgba(148, 163, 184, 0.1)'
        },
        ticks: {
          color: '#94a3b8'
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-navy-darkest py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-light-slate mb-4">Your Progress</h1>
          <p className="text-slate">Track your journey towards better health</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Weight Progress Card */}
          <div className="bg-navy-dark rounded-lg p-6">
            <h2 className="text-xl font-semibold text-light-slate mb-4">Weight Progress</h2>
            <div className="mb-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
              >
                <option value="week">Last 7 Days</option>
                <option value="month">Last 30 Days</option>
                <option value="year">Last 12 Months</option>
              </select>
            </div>
            <div className="h-64">
              <Line data={weightData} options={chartOptions} />
            </div>
          </div>

          {/* Goals Card */}
          <div className="bg-navy-dark rounded-lg p-6">
            <h2 className="text-xl font-semibold text-light-slate mb-4">Your Goals</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate">Target Weight</span>
                  <span className="text-sm text-slate">65 kg</span>
                </div>
                <div className="w-full bg-navy-darkest rounded-full h-2">
                  <div
                    className="bg-green-accent h-2 rounded-full transition-all duration-500"
                    style={{ width: '75%' }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate">Daily Calories</span>
                  <span className="text-sm text-slate">1,800 / 2,000</span>
                </div>
                <div className="w-full bg-navy-darkest rounded-full h-2">
                  <div
                    className="bg-green-accent h-2 rounded-full transition-all duration-500"
                    style={{ width: '90%' }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate">Water Intake</span>
                  <span className="text-sm text-slate">1.8L / 2L</span>
                </div>
                <div className="w-full bg-navy-darkest rounded-full h-2">
                  <div
                    className="bg-green-accent h-2 rounded-full transition-all duration-500"
                    style={{ width: '90%' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements Card */}
          <div className="bg-navy-dark rounded-lg p-6">
            <h2 className="text-xl font-semibold text-light-slate mb-4">Achievements</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-green-accent/20 flex items-center justify-center">
                  <span className="text-green-accent">🏆</span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-light-slate">5kg Lost</h3>
                  <p className="text-xs text-slate">Achieved 2 weeks ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-green-accent/20 flex items-center justify-center">
                  <span className="text-green-accent">💪</span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-light-slate">30 Days Streak</h3>
                  <p className="text-xs text-slate">Consistent meal tracking</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-green-accent/20 flex items-center justify-center">
                  <span className="text-green-accent">🥗</span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-light-slate">Healthy Eating</h3>
                  <p className="text-xs text-slate">7 days of balanced meals</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 