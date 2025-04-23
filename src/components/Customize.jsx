import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Customize() {
  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    targetWeight: '',
    activityLevel: 'sedentary',
    dietaryPreference: 'vegetarian',
    budgetPreference: 'medium',
    allergies: [],
    foodPreferences: []
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { currentUser } = useAuth();

  useEffect(() => {
    // Here you would typically fetch the user's current data from your backend
    // For now, we'll use placeholder data
    setFormData({
      height: '170',
      weight: '70',
      targetWeight: '65',
      activityLevel: 'moderate',
      dietaryPreference: 'vegetarian',
      budgetPreference: 'medium',
      allergies: [],
      foodPreferences: []
    });
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked 
          ? [...prev[name], value]
          : prev[name].filter(item => item !== value)
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Here you would typically save the updated data to your backend
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Failed to update profile: ' + error.message);
      setTimeout(() => setError(''), 3000);
    }
  };

  const calculateBMI = () => {
    if (formData.height && formData.weight) {
      const heightInMeters = formData.height / 100;
      const bmi = formData.weight / (heightInMeters * heightInMeters);
      return bmi.toFixed(1);
    }
    return '--';
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal weight';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  };

  return (
    <div className="min-h-screen bg-navy-darkest py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-light-slate mb-4">Customize Your Plan</h1>
          <p className="text-slate">Update your health metrics and preferences</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded p-3 mb-4 text-red-500 text-sm animate-shake">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-500/10 border border-green-500/20 rounded p-3 mb-4 text-green-500 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate mb-1">Height (cm)</label>
              <input
                type="number"
                name="height"
                value={formData.height}
                onChange={handleInputChange}
                required
                min="100"
                max="250"
                className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate mb-1">Current Weight (kg)</label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleInputChange}
                required
                min="20"
                max="300"
                className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate mb-1">Target Weight (kg)</label>
              <input
                type="number"
                name="targetWeight"
                value={formData.targetWeight}
                onChange={handleInputChange}
                required
                min="20"
                max="300"
                className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
              />
            </div>
            <div className="bg-navy-dark p-4 rounded-lg">
              <h3 className="text-sm font-medium text-slate mb-2">Your BMI</h3>
              <p className="text-2xl font-bold text-light-slate">{calculateBMI()}</p>
              <p className="text-sm text-slate">{getBMICategory(calculateBMI())}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate mb-1">Activity Level</label>
            <select
              name="activityLevel"
              value={formData.activityLevel}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
            >
              <option value="sedentary">Sedentary (little or no exercise)</option>
              <option value="light">Lightly Active (1-3 days/week)</option>
              <option value="moderate">Moderately Active (3-5 days/week)</option>
              <option value="very">Very Active (6-7 days/week)</option>
              <option value="extra">Extra Active (very active + physical job)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate mb-1">Dietary Preference</label>
            <select
              name="dietaryPreference"
              value={formData.dietaryPreference}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
            >
              <option value="vegetarian">Vegetarian</option>
              <option value="non_vegetarian">Non-Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="jain">Jain</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate mb-1">Budget Preference</label>
            <select
              name="budgetPreference"
              value={formData.budgetPreference}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
            >
              <option value="low">Low Budget</option>
              <option value="medium">Medium Budget</option>
              <option value="high">High Budget</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate mb-1">Allergies</label>
            <div className="grid grid-cols-2 gap-2">
              {['nuts', 'dairy', 'gluten', 'shellfish', 'eggs', 'soy'].map(allergy => (
                <label key={allergy} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="allergies"
                    value={allergy}
                    checked={formData.allergies.includes(allergy)}
                    onChange={handleInputChange}
                    className="rounded border-slate/20 text-green-accent focus:ring-green-accent"
                  />
                  <span className="text-slate capitalize">{allergy}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate mb-1">Food Preferences</label>
            <div className="grid grid-cols-2 gap-2">
              {['spicy', 'sweet', 'savory', 'salty', 'bitter', 'sour'].map(preference => (
                <label key={preference} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="foodPreferences"
                    value={preference}
                    checked={formData.foodPreferences.includes(preference)}
                    onChange={handleInputChange}
                    className="rounded border-slate/20 text-green-accent focus:ring-green-accent"
                  />
                  <span className="text-slate capitalize">{preference}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-6">
            <button
              type="submit"
              className="w-full btn-primary"
            >
              Update Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
} 