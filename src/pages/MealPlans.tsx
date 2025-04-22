import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  CalendarDaysIcon,
  FireIcon,
  SparklesIcon,
  HeartIcon,
  ArrowPathIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

const mealPlans = [
  {
    id: 1,
    name: "Weight Loss Plan",
    calories: 1800,
    price: 29.99,
    features: [
      "Personalized meal schedule",
      "Calorie-controlled portions",
      "Weekly shopping lists",
      "Healthy recipes database"
    ],
    color: "blue",
    icon: FireIcon
  },
  {
    id: 2,
    name: "Muscle Gain Plan",
    calories: 3000,
    price: 34.99,
    features: [
      "High-protein meals",
      "Mass gaining recipes",
      "Supplement guidance",
      "Workout nutrition timing"
    ],
    color: "green",
    icon: SparklesIcon,
    popular: true
  },
  {
    id: 3,
    name: "Balanced Lifestyle",
    calories: 2200,
    price: 24.99,
    features: [
      "Balanced macro distribution",
      "Flexible meal options",
      "Nutritionist support",
      "Recipe variations"
    ],
    color: "purple",
    icon: HeartIcon
  }
];

const sampleMeals = [
  {
    time: "Breakfast",
    meals: [
      {
        name: "Oatmeal Power Bowl",
        calories: 350,
        image: "/meal-1.jpg",
        description: "Steel-cut oats with berries, nuts, and honey"
      },
      {
        name: "Green Smoothie Bowl",
        calories: 280,
        image: "/meal-2.jpg",
        description: "Spinach, banana, and protein smoothie bowl"
      }
    ]
  },
  {
    time: "Lunch",
    meals: [
      {
        name: "Quinoa Buddha Bowl",
        calories: 450,
        image: "/meal-3.jpg",
        description: "Quinoa, roasted vegetables, and tahini dressing"
      },
      {
        name: "Grilled Chicken Salad",
        calories: 380,
        image: "/meal-4.jpg",
        description: "Mixed greens with grilled chicken and avocado"
      }
    ]
  },
  {
    time: "Dinner",
    meals: [
      {
        name: "Salmon with Vegetables",
        calories: 520,
        image: "/meal-5.jpg",
        description: "Baked salmon with roasted seasonal vegetables"
      },
      {
        name: "Stir-Fry Tofu",
        calories: 420,
        image: "/meal-6.jpg",
        description: "Tofu and vegetable stir-fry with brown rice"
      }
    ]
  }
];

const MealPlans = () => {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Personalized Meal Plans for Your Goals
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Choose from our expertly crafted meal plans designed to help you achieve your nutrition and health goals.
        </p>
      </motion.div>

      {/* Plan Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mealPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${
                plan.popular ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 rounded-bl-lg text-sm font-medium">
                  Popular
                </div>
              )}
              <div className="p-8">
                <div className={`inline-block p-3 rounded-lg bg-${plan.color}-100 mb-4`}>
                  <plan.icon className={`h-6 w-6 text-${plan.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-500 mb-4">{plan.calories} calories per day</p>
                <p className="text-3xl font-bold text-gray-900 mb-6">
                  ${plan.price}
                  <span className="text-base font-normal text-gray-500">/month</span>
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-600">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full py-3 px-4 rounded-lg font-medium ${
                    plan.popular
                      ? 'bg-blue-500 text-white hover:bg-blue-600'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  } transition-colors duration-200`}
                >
                  Choose Plan
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sample Meals Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Sample Meal Schedule</h2>
            
            {/* Meal Time Tabs */}
            <div className="flex space-x-4 mb-8 border-b">
              {sampleMeals.map((mealTime, index) => (
                <button
                  key={mealTime.time}
                  onClick={() => setActiveTab(index)}
                  className={`pb-4 px-4 text-sm font-medium relative ${
                    activeTab === index
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <CalendarDaysIcon className="h-5 w-5" />
                    <span>{mealTime.time}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Meal Cards */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {sampleMeals[activeTab].meals.map((meal, index) => (
                <motion.div
                  key={meal.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl overflow-hidden"
                >
                  <div className="aspect-w-16 aspect-h-9 relative">
                    <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{meal.name}</h3>
                      <span className="text-sm font-medium text-gray-500">{meal.calories} cal</span>
                    </div>
                    <p className="text-gray-600 text-sm">{meal.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Nutrition Facts Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16"
      >
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Our Meal Plans?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <SparklesIcon className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Personalized Plans</h3>
                <p className="text-gray-600">Tailored to your specific goals and dietary preferences</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <ArrowPathIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Weekly Updates</h3>
                <p className="text-gray-600">Fresh meal plans and recipes every week</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <HeartIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Support</h3>
                <p className="text-gray-600">Guidance from certified nutritionists</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MealPlans; 