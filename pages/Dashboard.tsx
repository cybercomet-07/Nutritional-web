import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import {
  ChartBarIcon,
  CalendarIcon,
  ClipboardDocumentListIcon,
  ArrowTrendingUpIcon,
  FireIcon,
  ScaleIcon,
} from '@heroicons/react/24/outline';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export const Dashboard = () => {
  // Mock data for charts
  const calorieData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Calories',
        data: [2100, 1950, 2200, 2300, 1800, 2000, 2150],
        borderColor: 'rgb(79, 70, 229)',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const macroData = {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [
      {
        data: [25, 55, 20],
        backgroundColor: [
          'rgba(79, 70, 229, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
        ],
        borderWidth: 0,
      },
    ],
  };

  const nutrientProgress = {
    labels: ['Protein', 'Carbs', 'Fat', 'Fiber', 'Water'],
    datasets: [
      {
        label: 'Today\'s Progress',
        data: [80, 65, 70, 45, 90],
        backgroundColor: 'rgba(79, 70, 229, 0.8)',
        borderRadius: 4,
      },
    ],
  };

  const quickStats = [
    {
      icon: <FireIcon className="w-6 h-6" />,
      label: 'Calories',
      value: '1,850',
      target: '2,000',
      color: 'text-orange-500',
    },
    {
      icon: <ScaleIcon className="w-6 h-6" />,
      label: 'Weight',
      value: '75.5 kg',
      change: '-0.5 kg',
      color: 'text-green-500',
    },
    {
      icon: <ArrowTrendingUpIcon className="w-6 h-6" />,
      label: 'Progress',
      value: '85%',
      status: 'On Track',
      color: 'text-primary-500',
    },
  ];

  const quickActions = [
    {
      icon: <CalendarIcon className="w-6 h-6" />,
      label: 'Plan Meals',
      href: '/meal-planner',
    },
    {
      icon: <ClipboardDocumentListIcon className="w-6 h-6" />,
      label: 'Log Food',
      href: '/food-log',
    },
    {
      icon: <ChartBarIcon className="w-6 h-6" />,
      label: 'View Stats',
      href: '/stats',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl font-bold text-gray-900 mb-8">
            Welcome back, Alex! 👋
          </h1>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <Card
                key={index}
                variant="hover"
                className="flex items-center p-6 space-x-4"
              >
                <div className={`${stat.color} bg-white p-3 rounded-full`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500">
                    {stat.target && `Target: ${stat.target}`}
                    {stat.change && `This week: ${stat.change}`}
                    {stat.status && stat.status}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {quickActions.map((action, index) => (
              <Card
                key={index}
                variant="interactive"
                className="flex items-center justify-between p-6"
                onClick={() => {/* Navigate to action.href */}}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-primary-600">{action.icon}</div>
                  <span className="font-medium">{action.label}</span>
                </div>
                <Button variant="ghost" size="sm">
                  Go →
                </Button>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calorie Trend */}
            <Card className="lg:col-span-2 p-6">
              <h3 className="text-lg font-semibold mb-4">Calorie Trend</h3>
              <Line
                data={calorieData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      display: false,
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
                }}
              />
            </Card>

            {/* Macro Distribution */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Macro Distribution</h3>
              <div className="aspect-square relative">
                <Doughnut
                  data={macroData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: 'bottom',
                      },
                    },
                    cutout: '70%',
                  }}
                />
              </div>
            </Card>

            {/* Nutrient Progress */}
            <Card className="lg:col-span-3 p-6">
              <h3 className="text-lg font-semibold mb-4">Today's Nutrients</h3>
              <Bar
                data={nutrientProgress}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      max: 100,
                      ticks: {
                        callback: (value) => `${value}%`,
                      },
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
                }}
              />
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}; 