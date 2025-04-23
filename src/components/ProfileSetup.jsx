import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProfileSetup() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    activityLevel: 'sedentary',
    medicalConditions: [],
    dietaryPreference: 'vegetarian',
    budgetPreference: 'medium'
  });
  const [error, setError] = useState('');
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        medicalConditions: checked 
          ? [...prev.medicalConditions, value]
          : prev.medicalConditions.filter(condition => condition !== value)
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Here you would typically save the profile data to your backend
      navigate('/nutrition-plan');
    } catch (error) {
      setError('Failed to save profile: ' + error.message);
    }
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-navy-darkest py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-light-slate mb-4">Complete Your Profile</h1>
          <p className="text-slate">Help us create your personalized nutrition plan</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-slate">Step {step} of 3</span>
            <span className="text-sm text-slate">{Math.round((step / 3) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-navy-dark rounded-full h-2.5">
            <div 
              className="bg-green-accent h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded p-3 mb-4 text-red-500 text-sm animate-shake">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate mb-1">Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    required
                    min="1"
                    max="120"
                    className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate mb-1">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Health Metrics */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                  <label className="block text-sm font-medium text-slate mb-1">Weight (kg)</label>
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
                <label className="block text-sm font-medium text-slate mb-1">Medical Conditions</label>
                <div className="space-y-2">
                  {['diabetes', 'obesity', 'heart_disease', 'hypertension'].map(condition => (
                    <label key={condition} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        value={condition}
                        checked={formData.medicalConditions.includes(condition)}
                        onChange={handleInputChange}
                        className="rounded border-slate/20 text-green-accent focus:ring-green-accent"
                      />
                      <span className="text-slate capitalize">{condition.replace('_', ' ')}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Preferences */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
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
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6">
            {step > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="px-4 py-2 text-sm font-medium text-slate hover:text-light-slate transition-colors"
              >
                ← Previous
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="ml-auto px-4 py-2 text-sm font-medium text-green-accent hover:text-green-accent/80 transition-colors"
              >
                Next →
              </button>
            ) : (
              <button
                type="submit"
                className="ml-auto btn-primary"
              >
                Complete Profile
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
} 