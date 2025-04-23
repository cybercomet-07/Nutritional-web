import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Sample data
const meals = [
  {
    type: 'Breakfast',
    time: '8:00 AM',
    name: 'Oatmeal Bowl',
    calories: 320,
    protein: 12,
    carbs: 45,
    fat: 8,
    image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80'
  },
  {
    type: 'Lunch',
    time: '1:00 PM',
    name: 'Grilled Chicken Salad',
    calories: 450,
    protein: 35,
    carbs: 25,
    fat: 22,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80'
  },
  {
    type: 'Dinner',
    time: '7:00 PM',
    name: 'Salmon with Quinoa',
    calories: 580,
    protein: 42,
    carbs: 48,
    fat: 28,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80'
  }
];

// Utility functions
const getBMIColor = (bmi) => {
  if (bmi < 18.5) return '#3b82f6'; // blue
  if (bmi < 25) return '#22c55e';   // green
  if (bmi < 30) return '#eab308';   // yellow
  return '#ef4444';                 // red
};

const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

// Sample user data
const profile = {
  name: 'John Doe',
  bmi: 23.4,
  dailyCalories: 2000,
  consumedCalories: 1350,
  waterIntake: 1.8
};

const Dashboard = () => {
  const { currentUser } = useAuth();
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  // Add a check for currentUser
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-navy-darkest text-lightest-slate p-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Please sign in to view your dashboard</h1>
          <Link to="/login" className="btn-primary inline-block">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-darkest text-lightest-slate p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {currentUser.email}
            </h1>
            <p className="text-slate">{today}</p>
          </div>
          <button className="btn-primary">
            Update Progress
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* BMI Card */}
          <div className="bg-navy-dark rounded-xl p-6 shadow-lg transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">BMI Status</h3>
              <span className="text-2xl">📊</span>
            </div>
            <div className="text-3xl font-bold mb-2" style={{ color: getBMIColor(profile.bmi) }}>
              {profile.bmi}
            </div>
            <p className="text-slate">{getBMICategory(profile.bmi)}</p>
          </div>

          {/* Calories Card */}
          <div className="bg-navy-dark rounded-xl p-6 shadow-lg transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Daily Calories</h3>
              <span className="text-2xl">🔥</span>
            </div>
            <div className="text-3xl font-bold mb-2">
              {profile.consumedCalories} / {profile.dailyCalories}
            </div>
            <div className="w-full bg-navy-darkest rounded-full h-2">
              <div 
                className="bg-green-accent h-full rounded-full transition-all duration-500"
                style={{ width: `${(profile.consumedCalories / profile.dailyCalories) * 100}%` }}
              />
            </div>
          </div>

          {/* Water Intake Card */}
          <div className="bg-navy-dark rounded-xl p-6 shadow-lg transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Water Intake</h3>
              <span className="text-2xl">💧</span>
            </div>
            <div className="text-3xl font-bold mb-2">
              {profile.waterIntake}L / 2.5L
            </div>
            <div className="w-full bg-navy-darkest rounded-full h-2">
              <div 
                className="bg-blue-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(profile.waterIntake / 2.5) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Meal Plan Section */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Today's Meal Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {meals.map((meal, index) => (
              <div 
                key={index}
                className="bg-navy-dark rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300"
              >
                <img 
                  src={meal.image} 
                  alt={meal.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-green-accent font-semibold">{meal.type}</span>
                    <span className="text-slate">{meal.time}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{meal.name}</h3>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <p className="text-slate text-sm">Calories</p>
                      <p className="font-semibold">{meal.calories}</p>
                    </div>
                    <div>
                      <p className="text-slate text-sm">Protein</p>
                      <p className="font-semibold">{meal.protein}g</p>
                    </div>
                    <div>
                      <p className="text-slate text-sm">Carbs</p>
                      <p className="font-semibold">{meal.carbs}g</p>
                    </div>
                    <div>
                      <p className="text-slate text-sm">Fat</p>
                      <p className="font-semibold">{meal.fat}g</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard; 