import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FaGoogle, FaGithub } from 'react-icons/fa';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }

    try {
      setError('');
      setLoading(true);
      await signup(email, password);
      navigate('/nutrition-plan');
    } catch (error) {
      setError('Failed to create an account: ' + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center hero-gradient relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 dot-pattern opacity-[0.15]" />
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-green-accent/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-green-accent/5 rounded-full blur-3xl animate-pulse-slow" />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto gap-12">
          {/* Left Side - Welcome Message */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl lg:text-5xl font-bold text-light-slate mb-6 animate-float">
              Join
              <span className="text-green-accent"> Nutrition Planner</span>
            </h1>
            <p className="text-slate text-lg mb-8 max-w-lg">
              Start your journey to better health with personalized nutrition planning and expert guidance.
            </p>
            <div className="hidden lg:block">
              <div className="feature-highlight mb-4">
                <h3 className="text-green-accent font-medium mb-2">AI-Powered Meal Planning</h3>
                <p className="text-slate text-sm">Get personalized meal suggestions based on your preferences</p>
              </div>
              <div className="feature-highlight">
                <h3 className="text-green-accent font-medium mb-2">Track Your Progress</h3>
                <p className="text-slate text-sm">Monitor your nutrition goals with detailed analytics</p>
              </div>
            </div>
          </div>

          {/* Right Side - Signup Form */}
          <div className="w-full lg:w-1/2 max-w-md">
            <div className="auth-card">
              <h2 className="text-2xl font-bold text-light-slate mb-6">Create Account</h2>
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded p-3 mb-4 text-red-500 text-sm animate-shake">
                  {error}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="group">
                  <label htmlFor="email" className="block mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50"
                  />
                </div>
                <div className="group">
                  <label htmlFor="password" className="block mb-2">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50"
                  />
                </div>
                <div className="group">
                  <label htmlFor="confirm-password" className="block mb-2">
                    Confirm Password
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2 rounded border border-slate/20 focus:border-green-accent/50 focus-ring bg-navy-darkest/50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <svg className="loading-spinner mr-2" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Creating Account...
                    </>
                  ) : (
                    'Create Account'
                  )}
                </button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate/20"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-navy-dark text-slate">Or continue with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button type="button" className="social-login-button">
                    <FaGoogle className="social-icon" />
                    <span>Google</span>
                  </button>
                  <button type="button" className="social-login-button">
                    <FaGithub className="social-icon" />
                    <span>GitHub</span>
                  </button>
                </div>
              </form>

              <p className="mt-8 text-center text-sm text-slate">
                Already have an account?{' '}
                <Link to="/login" className="text-green-accent hover:text-green-accent/80 font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 