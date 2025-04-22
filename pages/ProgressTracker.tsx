import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import {
  ArrowTrendingUpIcon,
  ScaleIcon,
  ChartBarIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface MetricData {
  label: string;
  data: number[];
  color: string;
}

export const ProgressTracker = () => {
  const [timeRange, setTimeRange] = useState<'1W' | '1M' | '3M' | '6M' | '1Y'>('1M');

  const dates = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  });

  const metrics: Record<string, MetricData> = {
    weight: {
      label: 'Weight (kg)',
      data: [75, 74.8, 74.5, 74.2, 74.0, 73.8, 73.5, 73.3, 73.1, 73.0, 72.8, 72.6,
             72.5, 72.3, 72.2, 72.0, 71.9, 71.8, 71.7, 71.6, 71.5, 71.4, 71.3,
             71.2, 71.1, 71.0, 70.9, 70.8, 70.7, 70.5],
      color: 'rgb(79, 70, 229)',
    },
    calories: {
      label: 'Daily Calories',
      data: Array.from({ length: 30 }, () => Math.floor(Math.random() * (2200 - 1800) + 1800)),
      color: 'rgb(16, 185, 129)',
    },
    protein: {
      label: 'Protein (g)',
      data: Array.from({ length: 30 }, () => Math.floor(Math.random() * (180 - 140) + 140)),
      color: 'rgb(245, 158, 11)',
    },
  };

  const quickStats = [
    {
      label: 'Weight Loss',
      value: '4.5 kg',
      change: '-0.3 kg this week',
      trend: 'down',
      icon: <ScaleIcon className="w-6 h-6" />,
    },
    {
      label: 'Avg. Daily Calories',
      value: '1,950',
      change: '-50 from last week',
      trend: 'down',
      icon: <ChartBarIcon className="w-6 h-6" />,
    },
    {
      label: 'Streak',
      value: '15 days',
      change: 'Personal best!',
      trend: 'up',
      icon: <CalendarIcon className="w-6 h-6" />,
    },
  ];

  const createChartData = (metricKey: string) => ({
    labels: dates,
    datasets: [
      {
        label: metrics[metricKey].label,
        data: metrics[metricKey].data,
        borderColor: metrics[metricKey].color,
        backgroundColor: `${metrics[metricKey].color}20`,
        tension: 0.4,
        fill: true,
      },
    ],
  });

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          display: false,
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Progress Tracker</h1>
            <div className="flex items-center space-x-2">
              {(['1W', '1M', '3M', '6M', '1Y'] as const).map((range) => (
                <Button
                  key={range}
                  variant={timeRange === range ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setTimeRange(range)}
                >
                  {range}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <Card
                key={index}
                variant="hover"
                className="flex items-center p-6 space-x-4"
              >
                <div className={`${
                  stat.trend === 'up' ? 'text-green-500' : 'text-primary-500'
                } bg-white p-3 rounded-full`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-xl font-semibold text-gray-900">{stat.value}</p>
                  <div className="flex items-center mt-1">
                    <ArrowTrendingUpIcon
                      className={`w-4 h-4 mr-1 ${
                        stat.trend === 'up'
                          ? 'text-green-500 rotate-0'
                          : 'text-primary-500 rotate-180'
                      }`}
                    />
                    <span className={`text-sm ${
                      stat.trend === 'up' ? 'text-green-500' : 'text-primary-500'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Weight Progress</h3>
              <Line data={createChartData('weight')} options={chartOptions} />
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Calorie Intake</h3>
                <Line data={createChartData('calories')} options={chartOptions} />
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Protein Intake</h3>
                <Line data={createChartData('protein')} options={chartOptions} />
              </Card>
            </div>

            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold">Achievements</h3>
                <Button variant="outline" size="sm">View All</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: '5kg Weight Loss',
                    description: 'Almost there! 0.5kg to go',
                    progress: 90,
                  },
                  {
                    title: '30 Day Streak',
                    description: '15 days completed',
                    progress: 50,
                  },
                  {
                    title: 'Protein Goal',
                    description: 'Hit target 5 days in a row',
                    progress: 75,
                  },
                ].map((achievement, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg p-4"
                  >
                    <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{achievement.description}</p>
                    <div className="mt-3 h-2 bg-gray-200 rounded-full">
                      <div
                        className="h-full bg-primary-500 rounded-full"
                        style={{ width: `${achievement.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}; 