import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-navy-900 text-slate-300 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-teal-400">Dashboard</h1>
            <p className="text-slate-400 mt-1">Welcome back! Here's your nutrition overview.</p>
          </div>
          <Link to="/" className="btn-secondary">Back to Home</Link>
        </div>
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Daily Summary Card */}
          <div className="bg-navy-800 p-6 rounded-xl shadow-lg hover:shadow-teal-400/10 transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-teal-400">Daily Summary</h2>
              <span className="text-sm text-slate-400">Today</span>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-300">Calories</span>
                  <span className="text-teal-400">1,200 / 2,000</span>
                </div>
                <div className="w-full bg-navy-900 rounded-full h-2">
                  <div className="bg-teal-400 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Macronutrients Card */}
          <div className="bg-navy-800 p-6 rounded-xl shadow-lg hover:shadow-teal-400/10 transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-teal-400">Macronutrients</h2>
              <span className="text-sm text-slate-400">Progress</span>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-300">Protein</span>
                  <span className="text-green-400">45g / 80g</span>
                </div>
                <div className="w-full bg-navy-900 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{ width: '56%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-300">Carbs</span>
                  <span className="text-blue-400">150g / 250g</span>
                </div>
                <div className="w-full bg-navy-900 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Water Intake Card */}
          <div className="bg-navy-800 p-6 rounded-xl shadow-lg hover:shadow-teal-400/10 transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-teal-400">Water Intake</h2>
              <span className="text-sm text-slate-400">Daily Goal</span>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-300">Today's Goal</span>
                  <span className="text-blue-400">1.5L / 2.5L</span>
                </div>
                <div className="w-full bg-navy-900 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div className="pt-4">
                <button className="w-full py-2 rounded-lg bg-blue-400/10 text-blue-400 hover:bg-blue-400/20 transition-colors">
                  Add Water +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <button className="p-4 bg-navy-800 rounded-xl text-left hover:bg-navy-700 transition-colors">
            <span className="block text-teal-400 font-medium">Add Meal</span>
            <span className="text-sm text-slate-400">Log your food intake</span>
          </button>
          <button className="p-4 bg-navy-800 rounded-xl text-left hover:bg-navy-700 transition-colors">
            <span className="block text-teal-400 font-medium">Set Goals</span>
            <span className="text-sm text-slate-400">Update your targets</span>
          </button>
          <button className="p-4 bg-navy-800 rounded-xl text-left hover:bg-navy-700 transition-colors">
            <span className="block text-teal-400 font-medium">View Reports</span>
            <span className="text-sm text-slate-400">Check your progress</span>
          </button>
          <button className="p-4 bg-navy-800 rounded-xl text-left hover:bg-navy-700 transition-colors">
            <span className="block text-teal-400 font-medium">Get Recommendations</span>
            <span className="text-sm text-slate-400">Personalized advice</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 