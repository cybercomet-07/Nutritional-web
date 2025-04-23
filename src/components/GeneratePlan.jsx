import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function GeneratePlan() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleGeneratePlan = async () => {
    setLoading(true);
    setError('');
    try {
      // Here you would typically call your backend API to generate a new plan
      // For now, we'll simulate a delay and then navigate to the meal plan page
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigate('/meal-plan');
    } catch (error) {
      setError('Failed to generate plan: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy-darkest py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-light-slate mb-4">Generate New Plan</h1>
          <p className="text-slate">Create a personalized nutrition plan based on your preferences</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded p-3 mb-4 text-red-500 text-sm animate-shake">
            {error}
          </div>
        )}

        <div className="bg-navy-dark rounded-lg p-6 space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-light-slate">Plan Options</h2>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="bg-navy-darkest p-4 rounded-lg">
                <h3 className="text-sm font-medium text-slate mb-2">Duration</h3>
                <select
                  className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
                >
                  <option value="7">1 Week</option>
                  <option value="14">2 Weeks</option>
                  <option value="30">1 Month</option>
                </select>
              </div>

              <div className="bg-navy-darkest p-4 rounded-lg">
                <h3 className="text-sm font-medium text-slate mb-2">Meals per Day</h3>
                <select
                  className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50 text-light-slate"
                >
                  <option value="3">3 Meals</option>
                  <option value="4">4 Meals</option>
                  <option value="5">5 Meals</option>
                </select>
              </div>
            </div>

            <div className="bg-navy-darkest p-4 rounded-lg">
              <h3 className="text-sm font-medium text-slate mb-2">Special Requirements</h3>
              <div className="space-y-2">
                {['low_carb', 'high_protein', 'keto', 'paleo', 'mediterranean'].map(requirement => (
                  <label key={requirement} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="rounded border-slate/20 text-green-accent focus:ring-green-accent"
                    />
                    <span className="text-slate capitalize">{requirement.replace('_', ' ')}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={handleGeneratePlan}
              disabled={loading}
              className="w-full btn-primary relative"
            >
              {loading ? (
                <>
                  <span className="opacity-0">Generate Plan</span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                </>
              ) : (
                'Generate Plan'
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="bg-navy-dark p-4 rounded-lg">
            <h3 className="text-sm font-medium text-slate mb-2">Personalized</h3>
            <p className="text-slate text-sm">Based on your health metrics and preferences</p>
          </div>
          <div className="bg-navy-dark p-4 rounded-lg">
            <h3 className="text-sm font-medium text-slate mb-2">Balanced</h3>
            <p className="text-slate text-sm">Optimal nutrition for your goals</p>
          </div>
          <div className="bg-navy-dark p-4 rounded-lg">
            <h3 className="text-sm font-medium text-slate mb-2">Flexible</h3>
            <p className="text-slate text-sm">Easy to adjust and customize</p>
          </div>
        </div>
      </div>
    </div>
  );
} 