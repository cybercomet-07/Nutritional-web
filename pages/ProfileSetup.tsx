import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';

interface FormData {
  age: string;
  gender: string;
  weight: string;
  height: string;
  activityLevel: string;
  dietaryPreferences: string[];
  goals: string[];
  healthConditions: string[];
}

export const ProfileSetup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    age: '',
    gender: '',
    weight: '',
    height: '',
    activityLevel: '',
    dietaryPreferences: [],
    goals: [],
    healthConditions: [],
  });

  const totalSteps = 4;

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const dietaryPreferences = [
    'Vegetarian', 'Vegan', 'Pescatarian', 'Gluten-Free',
    'Dairy-Free', 'Keto', 'Paleo', 'Mediterranean'
  ];

  const goals = [
    'Weight Loss', 'Muscle Gain', 'Maintain Weight',
    'Better Energy', 'Improve Health', 'Sports Performance'
  ];

  const healthConditions = [
    'None', 'Diabetes', 'Hypertension', 'Heart Disease',
    'Celiac Disease', 'Lactose Intolerance', 'Other'
  ];

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Submit form data and navigate to dashboard
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMultiSelect = (field: keyof FormData, value: string) => {
    const array = formData[field] as string[];
    const newArray = array.includes(value)
      ? array.filter(item => item !== value)
      : [...array, value];
    setFormData({ ...formData, [field]: newArray });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            key="step1"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold mb-4">Basic Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-700">
                  Age
                </label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                />
              </div>
              <div>
                <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
                  Gender
                </label>
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="weight" className="block text-sm font-medium text-gray-700">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  id="weight"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                />
              </div>
              <div>
                <label htmlFor="height" className="block text-sm font-medium text-gray-700">
                  Height (cm)
                </label>
                <input
                  type="number"
                  id="height"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                />
              </div>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            key="step2"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold mb-4">Activity Level</h3>
            <div className="space-y-4">
              {['Sedentary', 'Light', 'Moderate', 'Active', 'Very Active'].map((level) => (
                <div
                  key={level}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    formData.activityLevel === level
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-200'
                  }`}
                  onClick={() => setFormData({ ...formData, activityLevel: level })}
                >
                  <h4 className="font-medium">{level}</h4>
                  <p className="text-sm text-gray-500">
                    {getActivityDescription(level)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            key="step3"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold mb-4">Dietary Preferences</h3>
            <div className="grid grid-cols-2 gap-3">
              {dietaryPreferences.map((pref) => (
                <div
                  key={pref}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    formData.dietaryPreferences.includes(pref)
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-200'
                  }`}
                  onClick={() => handleMultiSelect('dietaryPreferences', pref)}
                >
                  {pref}
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div
            key="step4"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold mb-4">Goals & Health</h3>
            <div>
              <h4 className="font-medium mb-3">What are your goals?</h4>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {goals.map((goal) => (
                  <div
                    key={goal}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.goals.includes(goal)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-200'
                    }`}
                    onClick={() => handleMultiSelect('goals', goal)}
                  >
                    {goal}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">Any health conditions?</h4>
              <div className="grid grid-cols-2 gap-3">
                {healthConditions.map((condition) => (
                  <div
                    key={condition}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.healthConditions.includes(condition)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-200'
                    }`}
                    onClick={() => handleMultiSelect('healthConditions', condition)}
                  >
                    {condition}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-gray-900">
            Complete Your Profile
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Help us personalize your nutrition journey
          </p>
        </div>

        <div className="flex justify-center mb-8">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <div
              key={index}
              className="flex items-center"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step > index + 1
                    ? 'bg-primary-600 text-white'
                    : step === index + 1
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {index + 1}
              </div>
              {index < totalSteps - 1 && (
                <div
                  className={`w-12 h-1 ${
                    step > index + 1 ? 'bg-primary-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <Card className="px-6 py-8">
          <AnimatePresence mode="wait" initial={false}>
            {renderStep()}
          </AnimatePresence>

          <div className="mt-8 flex justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
            >
              Back
            </Button>
            <Button onClick={handleNext}>
              {step === totalSteps ? 'Complete Setup' : 'Next'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

function getActivityDescription(level: string): string {
  switch (level) {
    case 'Sedentary':
      return 'Little or no exercise, desk job';
    case 'Light':
      return 'Light exercise 1-3 times/week';
    case 'Moderate':
      return 'Moderate exercise 3-5 times/week';
    case 'Active':
      return 'Heavy exercise 6-7 times/week';
    case 'Very Active':
      return 'Very heavy exercise, physical job or training 2x/day';
    default:
      return '';
  }
} 