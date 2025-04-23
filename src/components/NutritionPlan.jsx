import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const NutritionPlan = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('today');

  const mealPlans = {
    today: [
      {
        time: '8:00 AM',
        name: 'Breakfast',
        meal: 'Oatmeal with Berries',
        calories: 320,
        protein: 12,
        carbs: 45,
        fat: 8
      },
      {
        time: '12:30 PM',
        name: 'Lunch',
        meal: 'Grilled Chicken Salad',
        calories: 450,
        protein: 35,
        carbs: 25,
        fat: 22
      },
      {
        time: '6:00 PM',
        name: 'Dinner',
        meal: 'Salmon with Quinoa',
        calories: 580,
        protein: 42,
        carbs: 48,
        fat: 28
      }
    ],
    tomorrow: [
      {
        time: '8:00 AM',
        name: 'Breakfast',
        meal: 'Greek Yogurt Parfait',
        calories: 280,
        protein: 15,
        carbs: 35,
        fat: 6
      },
      {
        time: '12:30 PM',
        name: 'Lunch',
        meal: 'Turkey Wrap',
        calories: 420,
        protein: 30,
        carbs: 40,
        fat: 18
      },
      {
        time: '6:00 PM',
        name: 'Dinner',
        meal: 'Vegetable Stir Fry',
        calories: 520,
        protein: 25,
        carbs: 55,
        fat: 20
      }
    ]
  };

  return (
    <div className="min-h-screen bg-navy-darkest text-lightest-slate p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Your Nutrition Plan
            </h1>
            <p className="text-slate">Welcome back, {currentUser?.profile?.name}</p>
          </div>
          <div className="flex gap-4">
            <button className="btn-primary">
              Generate New Plan
            </button>
            <button className="btn-secondary">
              Customize
            </button>
          </div>
        </header>

        {/* Tabs */}
        <div className="flex border-b border-navy-light">
          <button
            className={`px-4 py-2 font-medium ${
              activeTab === 'today'
                ? 'text-green-accent border-b-2 border-green-accent'
                : 'text-slate hover:text-light-slate'
            }`}
            onClick={() => setActiveTab('today')}
          >
            Today's Plan
          </button>
          <button
            className={`px-4 py-2 font-medium ${
              activeTab === 'tomorrow'
                ? 'text-green-accent border-b-2 border-green-accent'
                : 'text-slate hover:text-light-slate'
            }`}
            onClick={() => setActiveTab('tomorrow')}
          >
            Tomorrow's Plan
          </button>
        </div>

        {/* Meal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mealPlans[activeTab].map((meal, index) => (
            <div
              key={index}
              className="bg-navy-dark rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-green-accent font-semibold">{meal.name}</span>
                  <span className="text-slate">{meal.time}</span>
                </div>
                <h3 className="text-xl font-semibold mb-4">{meal.meal}</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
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
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Nutrition Summary */}
        <div className="bg-navy-dark rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-4">Daily Nutrition Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-navy-darkest rounded-lg p-4">
              <p className="text-slate text-sm">Total Calories</p>
              <p className="text-2xl font-bold">1,350</p>
              <p className="text-slate text-sm">of 2,000 goal</p>
            </div>
            <div className="bg-navy-darkest rounded-lg p-4">
              <p className="text-slate text-sm">Protein</p>
              <p className="text-2xl font-bold">89g</p>
              <p className="text-slate text-sm">of 100g goal</p>
            </div>
            <div className="bg-navy-darkest rounded-lg p-4">
              <p className="text-slate text-sm">Carbs</p>
              <p className="text-2xl font-bold">118g</p>
              <p className="text-slate text-sm">of 200g goal</p>
            </div>
            <div className="bg-navy-darkest rounded-lg p-4">
              <p className="text-slate text-sm">Fat</p>
              <p className="text-2xl font-bold">58g</p>
              <p className="text-slate text-sm">of 70g goal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NutritionPlan; 