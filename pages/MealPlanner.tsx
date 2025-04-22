import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';

interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  time: string;
}

interface DayPlan {
  date: Date;
  meals: Meal[];
}

export const MealPlanner = () => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date>(new Date());

  // Mock data for meal suggestions
  const mealSuggestions: Meal[] = [
    {
      id: '1',
      name: 'Oatmeal with Berries',
      calories: 350,
      protein: 12,
      carbs: 45,
      fat: 8,
      time: '08:00',
    },
    {
      id: '2',
      name: 'Grilled Chicken Salad',
      calories: 420,
      protein: 35,
      carbs: 25,
      fat: 12,
      time: '13:00',
    },
    {
      id: '3',
      name: 'Salmon with Quinoa',
      calories: 550,
      protein: 40,
      carbs: 35,
      fat: 15,
      time: '19:00',
    },
  ];

  const getWeekDays = (date: Date): Date[] => {
    const week = [];
    const start = new Date(date);
    start.setDate(start.getDate() - start.getDay());

    for (let i = 0; i < 7; i++) {
      week.push(new Date(start));
      start.setDate(start.getDate() + 1);
    }
    return week;
  };

  const weekDays = getWeekDays(currentWeek);

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      day: 'numeric',
    }).format(date);
  };

  const isToday = (date: Date): boolean => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (date: Date): boolean => {
    return (
      date.getDate() === selectedDay.getDate() &&
      date.getMonth() === selectedDay.getMonth() &&
      date.getFullYear() === selectedDay.getFullYear()
    );
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentWeek(newDate);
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
            <h1 className="text-2xl font-bold text-gray-900">Meal Planner</h1>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateWeek('prev')}
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </Button>
              <span className="text-gray-600 font-medium">
                {new Intl.DateTimeFormat('en-US', {
                  month: 'long',
                  year: 'numeric',
                }).format(currentWeek)}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateWeek('next')}
              >
                <ChevronRightIcon className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-4 mb-8">
            {weekDays.map((date, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className={`cursor-pointer rounded-lg p-4 ${
                  isSelected(date)
                    ? 'bg-primary-500 text-white'
                    : isToday(date)
                    ? 'bg-primary-50 border-2 border-primary-500'
                    : 'bg-white'
                }`}
                onClick={() => setSelectedDay(date)}
              >
                <p className={`text-sm ${isSelected(date) ? 'text-white' : 'text-gray-500'}`}>
                  {formatDate(date)}
                </p>
                <div className="mt-2 space-y-1">
                  {mealSuggestions.map((meal, idx) => (
                    <div
                      key={idx}
                      className={`text-xs truncate ${
                        isSelected(date) ? 'text-white/80' : 'text-gray-600'
                      }`}
                    >
                      {meal.time} - {meal.name}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold">
                  Meals for {formatDate(selectedDay)}
                </h3>
                <Button>
                  <PlusIcon className="w-5 h-5 mr-2" />
                  Add Meal
                </Button>
              </div>

              <div className="space-y-4">
                {mealSuggestions.map((meal) => (
                  <motion.div
                    key={meal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-lg border border-gray-200 p-4"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-900">{meal.name}</h4>
                        <p className="text-sm text-gray-500">{meal.time}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-400 hover:text-primary-500">
                          <PencilIcon className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-500">
                          <TrashIcon className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Calories</p>
                        <p className="font-medium">{meal.calories}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Protein</p>
                        <p className="font-medium">{meal.protein}g</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Carbs</p>
                        <p className="font-medium">{meal.carbs}g</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Fat</p>
                        <p className="font-medium">{meal.fat}g</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-6">Meal Suggestions</h3>
              <div className="space-y-4">
                {mealSuggestions.map((meal) => (
                  <motion.div
                    key={meal.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-lg border border-gray-200 cursor-pointer hover:border-primary-500"
                  >
                    <h4 className="font-medium text-gray-900">{meal.name}</h4>
                    <p className="text-sm text-gray-500 mt-1">
                      {meal.calories} calories • {meal.protein}g protein
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2"
                    >
                      Add to Plan
                    </Button>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}; 