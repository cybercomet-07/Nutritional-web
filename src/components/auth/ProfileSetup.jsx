import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProfileSetup = () => {
  const navigate = useNavigate();
  const { user, updateUserProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [profileData, setProfileData] = useState({
    fullName: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    activityLevel: '',
    dietaryPreferences: [],
    healthGoals: [],
    allergies: [],
    medicalConditions: []
  });

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Pescatarian', 'Keto', 
    'Paleo', 'Mediterranean', 'Gluten-Free', 'Dairy-Free'
  ];

  const healthGoalOptions = [
    'Weight Loss', 'Muscle Gain', 'Maintain Weight', 
    'Better Energy', 'Improve Health', 'Sports Performance'
  ];

  const activityLevels = [
    'Sedentary', 'Lightly Active', 'Moderately Active', 
    'Very Active', 'Extra Active'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMultiSelect = (item, category) => {
    setProfileData(prev => ({
      ...prev,
      [category]: prev[category].includes(item)
        ? prev[category].filter(i => i !== item)
        : [...prev[category], item]
    }));
  };

  const handleNext = () => {
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await updateUserProfile(profileData);
      navigate('/dashboard');
    } catch (error) {
      setError('Failed to update profile');
      console.error('Profile setup error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen hero-gradient relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 dot-pattern opacity-10"></div>
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-green-accent/10 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl animate-pulse delay-1000"></div>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-light-slate mb-4">
              Complete Your Profile
            </h1>
            <p className="text-xl text-slate max-w-2xl mx-auto">
              Help us create your personalized nutrition plan by sharing some information about yourself
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center space-x-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    currentStep >= step ? 'bg-green-accent text-navy-dark' : 'bg-navy-light text-slate'
                  }`}>
                    {currentStep > step ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      step
                    )}
                  </div>
                  {step < 3 && (
                    <div className={`w-12 h-0.5 mx-2 ${
                      currentStep > step ? 'bg-green-accent' : 'bg-navy-light'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-navy-light/50 backdrop-blur-xl rounded-2xl p-8 shadow-xl">
            {error && (
              <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-2 rounded mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Basic Information */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-semibold text-light-slate mb-6">Basic Information</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-group">
                      <label htmlFor="fullName" className="block text-light-slate mb-2">Full Name</label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={profileData.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-navy-dark border border-slate/20 rounded focus:border-green-accent focus:ring-1 focus:ring-green-accent outline-none transition-all duration-200 text-light-slate"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="age" className="block text-light-slate mb-2">Age</label>
                      <input
                        type="number"
                        id="age"
                        name="age"
                        value={profileData.age}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-navy-dark border border-slate/20 rounded focus:border-green-accent focus:ring-1 focus:ring-green-accent outline-none transition-all duration-200 text-light-slate"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="gender" className="block text-light-slate mb-2">Gender</label>
                      <select
                        id="gender"
                        name="gender"
                        value={profileData.gender}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-navy-dark border border-slate/20 rounded focus:border-green-accent focus:ring-1 focus:ring-green-accent outline-none transition-all duration-200 text-light-slate"
                        required
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="activityLevel" className="block text-light-slate mb-2">Activity Level</label>
                      <select
                        id="activityLevel"
                        name="activityLevel"
                        value={profileData.activityLevel}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-navy-dark border border-slate/20 rounded focus:border-green-accent focus:ring-1 focus:ring-green-accent outline-none transition-all duration-200 text-light-slate"
                        required
                      >
                        <option value="">Select activity level</option>
                        {activityLevels.map(level => (
                          <option key={level} value={level}>{level}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Body Measurements */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-semibold text-light-slate mb-6">Body Measurements</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-group">
                      <label htmlFor="height" className="block text-light-slate mb-2">Height (cm)</label>
                      <input
                        type="number"
                        id="height"
                        name="height"
                        value={profileData.height}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-navy-dark border border-slate/20 rounded focus:border-green-accent focus:ring-1 focus:ring-green-accent outline-none transition-all duration-200 text-light-slate"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="weight" className="block text-light-slate mb-2">Weight (kg)</label>
                      <input
                        type="number"
                        id="weight"
                        name="weight"
                        value={profileData.weight}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-navy-dark border border-slate/20 rounded focus:border-green-accent focus:ring-1 focus:ring-green-accent outline-none transition-all duration-200 text-light-slate"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-light-slate mb-2">Health Goals</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {healthGoalOptions.map(goal => (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => handleMultiSelect(goal, 'healthGoals')}
                          className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                            profileData.healthGoals.includes(goal)
                              ? 'bg-green-accent text-navy-dark'
                              : 'bg-navy-dark text-slate hover:bg-navy-light'
                          }`}
                        >
                          {goal}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Dietary Preferences */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-semibold text-light-slate mb-6">Dietary Preferences</h2>
                  
                  <div className="space-y-4">
                    <label className="block text-light-slate mb-2">Diet Types</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {dietaryOptions.map(diet => (
                        <button
                          key={diet}
                          type="button"
                          onClick={() => handleMultiSelect(diet, 'dietaryPreferences')}
                          className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                            profileData.dietaryPreferences.includes(diet)
                              ? 'bg-green-accent text-navy-dark'
                              : 'bg-navy-dark text-slate hover:bg-navy-light'
                          }`}
                        >
                          {diet}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="allergies" className="block text-light-slate mb-2">Allergies or Restrictions</label>
                    <input
                      type="text"
                      id="allergies"
                      placeholder="Enter allergies separated by commas"
                      className="w-full px-4 py-2 bg-navy-dark border border-slate/20 rounded focus:border-green-accent focus:ring-1 focus:ring-green-accent outline-none transition-all duration-200 text-light-slate"
                      value={profileData.allergies.join(', ')}
                      onChange={(e) => setProfileData(prev => ({
                        ...prev,
                        allergies: e.target.value.split(',').map(item => item.trim()).filter(Boolean)
                      }))}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="medicalConditions" className="block text-light-slate mb-2">Medical Conditions</label>
                    <input
                      type="text"
                      id="medicalConditions"
                      placeholder="Enter medical conditions separated by commas"
                      className="w-full px-4 py-2 bg-navy-dark border border-slate/20 rounded focus:border-green-accent focus:ring-1 focus:ring-green-accent outline-none transition-all duration-200 text-light-slate"
                      value={profileData.medicalConditions.join(', ')}
                      onChange={(e) => setProfileData(prev => ({
                        ...prev,
                        medicalConditions: e.target.value.split(',').map(item => item.trim()).filter(Boolean)
                      }))}
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="btn-secondary"
                  >
                    Back
                  </button>
                )}
                
                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-primary ml-auto"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`btn-primary ml-auto flex items-center ${isLoading ? 'opacity-80 cursor-not-allowed' : ''}`}
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating Profile...
                      </>
                    ) : (
                      'Complete Setup'
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup; 