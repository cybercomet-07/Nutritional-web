import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const ProfileSetup = () => {
  const { completeProfile, loading } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: '',
    height: '',
    weight: '',
    activityLevel: 'moderate',
    goal: 'maintain',
    dietaryRestrictions: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await completeProfile(formData);
    } catch (error) {
      console.error('Profile setup error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8 bg-navy-800/50 p-8 rounded-2xl backdrop-blur-sm">
        <div className="text-center">
          <h2 className="text-3xl font-bold gradient-text mb-2">Complete Your Profile</h2>
          <p className="text-slate-400">Step {step} of 3</p>
        </div>

        <div className="w-full bg-navy-900/50 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-teal-400 h-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-navy-900/50 border border-slate-700 rounded-lg focus:outline-none focus:border-teal-400 text-slate-300"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Height (cm)</label>
                <input
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-navy-900/50 border border-slate-700 rounded-lg focus:outline-none focus:border-teal-400 text-slate-300"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Weight (kg)</label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-navy-900/50 border border-slate-700 rounded-lg focus:outline-none focus:border-teal-400 text-slate-300"
                  required
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Activity Level</label>
                <select
                  name="activityLevel"
                  value={formData.activityLevel}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-navy-900/50 border border-slate-700 rounded-lg focus:outline-none focus:border-teal-400 text-slate-300"
                >
                  <option value="sedentary">Sedentary</option>
                  <option value="light">Light Activity</option>
                  <option value="moderate">Moderate Activity</option>
                  <option value="high">High Activity</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Goal</label>
                <select
                  name="goal"
                  value={formData.goal}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-navy-900/50 border border-slate-700 rounded-lg focus:outline-none focus:border-teal-400 text-slate-300"
                >
                  <option value="lose">Lose Weight</option>
                  <option value="maintain">Maintain Weight</option>
                  <option value="gain">Gain Weight</option>
                </select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Dietary Restrictions</label>
                <div className="space-y-2">
                  {['vegetarian', 'vegan', 'gluten-free', 'dairy-free'].map(restriction => (
                    <label key={restriction} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        name="dietaryRestrictions"
                        value={restriction}
                        checked={formData.dietaryRestrictions.includes(restriction)}
                        onChange={(e) => {
                          const value = e.target.value;
                          setFormData(prev => ({
                            ...prev,
                            dietaryRestrictions: e.target.checked
                              ? [...prev.dietaryRestrictions, value]
                              : prev.dietaryRestrictions.filter(r => r !== value)
                          }));
                        }}
                        className="text-teal-400 border-slate-700 rounded focus:ring-teal-400 bg-navy-900/50"
                      />
                      <span className="text-slate-300 capitalize">{restriction}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(s => s - 1)}
                className="px-6 py-2 rounded-lg bg-slate-700/50 text-slate-300 hover:bg-slate-700 transition-colors"
              >
                Previous
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(s => s + 1)}
                className="px-6 py-2 rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition-colors ml-auto"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition-colors ml-auto disabled:opacity-50"
              >
                {loading ? 'Completing...' : 'Complete Setup'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup; 