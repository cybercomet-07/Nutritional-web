import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

interface ProfileData {
  age: number;
  gender: string;
  weight: number;
  height: number;
  activityLevel: string;
  medicalConditions: string[];
  dietaryPreferences: string[];
  goals: string[];
}

interface ProfileSetupProps {
  setUserProfile: (profile: ProfileData) => void;
}

const ProfileSetup: React.FC<ProfileSetupProps> = ({ setUserProfile }) => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileData>();
  const [step, setStep] = useState(1);

  const onSubmit = (data: ProfileData) => {
    setUserProfile(data);
    navigate('/dashboard');
  };

  const medicalConditions = [
    'Diabetes',
    'Hypertension',
    'Heart Disease',
    'Obesity',
    'None'
  ];

  const dietaryPreferences = [
    'Vegetarian',
    'Vegan',
    'Non-Vegetarian',
    'Gluten-Free',
    'Lactose-Free'
  ];

  const goals = [
    'Weight Loss',
    'Muscle Gain',
    'Maintenance',
    'Better Health',
    'Disease Management'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Create Your Profile</h2>
          <p className="mt-2 text-sm text-gray-600">
            Step {step} of 2: {step === 1 ? 'Basic Information' : 'Health & Preferences'}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {step === 1 && (
            <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
              <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700">
                    Age
                  </label>
                  <input
                    type="number"
                    {...register('age', { required: true, min: 1, max: 120 })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                  {errors.age && (
                    <p className="mt-1 text-sm text-red-600">Please enter a valid age</p>
                  )}
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
                    Gender
                  </label>
                  <select
                    {...register('gender', { required: true })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.gender && (
                    <p className="mt-1 text-sm text-red-600">Please select your gender</p>
                  )}
                </div>

                <div>
                  <label htmlFor="weight" className="block text-sm font-medium text-gray-700">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    {...register('weight', { required: true, min: 1 })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                  {errors.weight && (
                    <p className="mt-1 text-sm text-red-600">Please enter a valid weight</p>
                  )}
                </div>

                <div>
                  <label htmlFor="height" className="block text-sm font-medium text-gray-700">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    {...register('height', { required: true, min: 1 })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                  {errors.height && (
                    <p className="mt-1 text-sm text-red-600">Please enter a valid height</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
              <div className="space-y-6">
                <div>
                  <label htmlFor="activityLevel" className="block text-sm font-medium text-gray-700">
                    Activity Level
                  </label>
                  <select
                    {...register('activityLevel', { required: true })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value="">Select activity level</option>
                    <option value="sedentary">Sedentary</option>
                    <option value="light">Lightly Active</option>
                    <option value="moderate">Moderately Active</option>
                    <option value="very">Very Active</option>
                    <option value="extra">Extra Active</option>
                  </select>
                  {errors.activityLevel && (
                    <p className="mt-1 text-sm text-red-600">Please select your activity level</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Medical Conditions
                  </label>
                  <div className="mt-2 space-y-2">
                    {medicalConditions.map((condition) => (
                      <div key={condition} className="flex items-center">
                        <input
                          type="checkbox"
                          value={condition}
                          {...register('medicalConditions')}
                          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                        />
                        <label className="ml-3 text-sm text-gray-700">{condition}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Dietary Preferences
                  </label>
                  <div className="mt-2 space-y-2">
                    {dietaryPreferences.map((preference) => (
                      <div key={preference} className="flex items-center">
                        <input
                          type="checkbox"
                          value={preference}
                          {...register('dietaryPreferences')}
                          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                        />
                        <label className="ml-3 text-sm text-gray-700">{preference}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Goals
                  </label>
                  <div className="mt-2 space-y-2">
                    {goals.map((goal) => (
                      <div key={goal} className="flex items-center">
                        <input
                          type="checkbox"
                          value={goal}
                          {...register('goals')}
                          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                        />
                        <label className="ml-3 text-sm text-gray-700">{goal}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Previous
              </button>
            )}
            {step < 2 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Complete Profile
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup; 