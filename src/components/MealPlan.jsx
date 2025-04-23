import React, { useState } from 'react';

export default function MealPlan() {
  const [selectedDay, setSelectedDay] = useState(0);

  // Sample meal plan data
  const mealPlan = [
    {
      day: 'Monday',
      meals: [
        {
          name: 'Breakfast',
          time: '8:00 AM',
          items: [
            { name: 'Oatmeal Bowl', calories: 320, protein: 12, carbs: 45, fat: 8 },
            { name: 'Green Tea', calories: 0, protein: 0, carbs: 0, fat: 0 }
          ]
        },
        {
          name: 'Lunch',
          time: '1:00 PM',
          items: [
            { name: 'Grilled Chicken Salad', calories: 450, protein: 35, carbs: 20, fat: 15 },
            { name: 'Whole Grain Bread', calories: 120, protein: 4, carbs: 22, fat: 2 }
          ]
        },
        {
          name: 'Dinner',
          time: '7:00 PM',
          items: [
            { name: 'Salmon with Quinoa', calories: 580, protein: 40, carbs: 45, fat: 25 },
            { name: 'Steamed Vegetables', calories: 80, protein: 3, carbs: 12, fat: 0 }
          ]
        }
      ]
    },
    {
      day: 'Tuesday',
      meals: [
        {
          name: 'Breakfast',
          time: '8:00 AM',
          items: [
            { name: 'Greek Yogurt with Berries', calories: 280, protein: 20, carbs: 30, fat: 5 },
            { name: 'Green Tea', calories: 0, protein: 0, carbs: 0, fat: 0 }
          ]
        },
        {
          name: 'Lunch',
          time: '1:00 PM',
          items: [
            { name: 'Quinoa Bowl', calories: 420, protein: 15, carbs: 60, fat: 12 },
            { name: 'Mixed Salad', calories: 100, protein: 2, carbs: 15, fat: 3 }
          ]
        },
        {
          name: 'Dinner',
          time: '7:00 PM',
          items: [
            { name: 'Grilled Fish with Sweet Potato', calories: 520, protein: 35, carbs: 50, fat: 20 },
            { name: 'Steamed Broccoli', calories: 60, protein: 3, carbs: 8, fat: 0 }
          ]
        }
      ]
    }
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="min-h-screen bg-navy-darkest py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-light-slate mb-4">Your Meal Plan</h1>
          <p className="text-slate">Follow your personalized nutrition plan</p>
        </div>

        {/* Day Selector */}
        <div className="flex overflow-x-auto space-x-2 mb-6 pb-2">
          {days.map((day, index) => (
            <button
              key={day}
              onClick={() => setSelectedDay(index)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap ${
                selectedDay === index
                  ? 'bg-green-accent text-navy-darkest'
                  : 'bg-navy-dark text-slate hover:bg-navy-light'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Meal Plan for Selected Day */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {mealPlan[selectedDay]?.meals.map((meal, index) => (
            <div key={index} className="bg-navy-dark rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-light-slate">{meal.name}</h2>
                <span className="text-slate">{meal.time}</span>
              </div>

              <div className="space-y-4">
                {meal.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="bg-navy-darkest rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-light-slate font-medium">{item.name}</h3>
                      <span className="text-green-accent">{item.calories} kcal</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="text-center">
                        <span className="text-slate">Protein</span>
                        <p className="text-light-slate font-medium">{item.protein}g</p>
                      </div>
                      <div className="text-center">
                        <span className="text-slate">Carbs</span>
                        <p className="text-light-slate font-medium">{item.carbs}g</p>
                      </div>
                      <div className="text-center">
                        <span className="text-slate">Fat</span>
                        <p className="text-light-slate font-medium">{item.fat}g</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Daily Summary */}
        <div className="mt-8 bg-navy-dark rounded-lg p-6">
          <h2 className="text-xl font-semibold text-light-slate mb-4">Daily Summary</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="bg-navy-darkest rounded-lg p-4 text-center">
              <span className="text-slate block mb-1">Total Calories</span>
              <p className="text-2xl font-bold text-light-slate">1,350</p>
              <p className="text-sm text-slate">of 2,000 goal</p>
            </div>
            <div className="bg-navy-darkest rounded-lg p-4 text-center">
              <span className="text-slate block mb-1">Protein</span>
              <p className="text-2xl font-bold text-light-slate">85g</p>
              <p className="text-sm text-slate">of 100g goal</p>
            </div>
            <div className="bg-navy-darkest rounded-lg p-4 text-center">
              <span className="text-slate block mb-1">Carbs</span>
              <p className="text-2xl font-bold text-light-slate">150g</p>
              <p className="text-sm text-slate">of 200g goal</p>
            </div>
            <div className="bg-navy-darkest rounded-lg p-4 text-center">
              <span className="text-slate block mb-1">Fat</span>
              <p className="text-2xl font-bold text-light-slate">45g</p>
              <p className="text-sm text-slate">of 65g goal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 