import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { ArrowRightIcon, CalendarIcon, ChartBarIcon } from '@heroicons/react/24/outline';

ChartJS.register(ArcElement, Tooltip, Legend);

interface UserProfile {
  age: number;
  gender: string;
  weight: number;
  height: number;
  activityLevel: string;
  medicalConditions: string[];
  dietaryPreferences: string[];
  goals: string[];
}

interface DashboardProps {
  userProfile: UserProfile | null;
}

const Dashboard: React.FC<DashboardProps> = ({ userProfile }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Mock data for nutrition breakdown
  const nutritionData = {
    labels: ['Protein', 'Carbs', 'Fats'],
    datasets: [
      {
        data: [30, 50, 20],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 206, 86, 0.8)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  // Mock daily recommendations
  const dailyRecommendations = {
    calories: 2000,
    protein: 150,
    carbs: 250,
    fats: 67,
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {userProfile?.gender === 'male' ? 'Mr.' : 'Ms.'} User!
        </h1>
        <p className="mt-2 text-gray-600">
          Here's your personalized nutrition overview for today.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900">Daily Calories</h3>
          <p className="mt-2 text-3xl font-bold text-indigo-600">{dailyRecommendations.calories}</p>
          <p className="mt-1 text-sm text-gray-500">Target intake</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900">Protein</h3>
          <p className="mt-2 text-3xl font-bold text-indigo-600">{dailyRecommendations.protein}g</p>
          <p className="mt-1 text-sm text-gray-500">Daily goal</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900">Carbs</h3>
          <p className="mt-2 text-3xl font-bold text-indigo-600">{dailyRecommendations.carbs}g</p>
          <p className="mt-1 text-sm text-gray-500">Daily goal</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900">Fats</h3>
          <p className="mt-2 text-3xl font-bold text-indigo-600">{dailyRecommendations.fats}g</p>
          <p className="mt-1 text-sm text-gray-500">Daily goal</p>
        </div>
      </div>

      {/* Nutrition Breakdown and Quick Actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Nutrition Breakdown */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Nutrition Breakdown</h3>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={nutritionData} />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-4">
            <Link
              to="/meal-plan"
              className="flex items-center p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
            >
              <CalendarIcon className="h-6 w-6 text-indigo-600" />
              <div className="ml-4">
                <h4 className="text-base font-medium text-gray-900">View Meal Plan</h4>
                <p className="text-sm text-gray-500">Check your daily meal recommendations</p>
              </div>
              <ArrowRightIcon className="h-5 w-5 text-gray-400 ml-auto" />
            </Link>
            <Link
              to="/progress"
              className="flex items-center p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
            >
              <ChartBarIcon className="h-6 w-6 text-indigo-600" />
              <div className="ml-4">
                <h4 className="text-base font-medium text-gray-900">Track Progress</h4>
                <p className="text-sm text-gray-500">Monitor your nutrition goals</p>
              </div>
              <ArrowRightIcon className="h-5 w-5 text-gray-400 ml-auto" />
            </Link>
          </div>
        </div>
      </div>

      {/* Health Profile Summary */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Your Health Profile</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-sm text-gray-500">Age</p>
            <p className="text-lg font-medium text-gray-900">{userProfile?.age} years</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Weight</p>
            <p className="text-lg font-medium text-gray-900">{userProfile?.weight} kg</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Height</p>
            <p className="text-lg font-medium text-gray-900">{userProfile?.height} cm</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Activity Level</p>
            <p className="text-lg font-medium text-gray-900">{userProfile?.activityLevel}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Dietary Preferences</p>
            <p className="text-lg font-medium text-gray-900">
              {userProfile?.dietaryPreferences.join(', ')}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Goals</p>
            <p className="text-lg font-medium text-gray-900">
              {userProfile?.goals.join(', ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 