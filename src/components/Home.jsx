import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-navy-darkest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl tracking-tight font-extrabold text-light-slate sm:text-5xl md:text-6xl">
            <span className="block">Your Personal</span>
            <span className="block text-green-accent">Nutrition Planner</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-slate sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Get personalized meal plans, track your progress, and achieve your health goals with our AI-powered nutrition platform.
          </p>
          <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
            <div className="rounded-md shadow">
              <Link
                to="/signup"
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-navy-darkest bg-green-accent hover:opacity-90 md:py-4 md:text-lg md:px-10"
              >
                Get Started
              </Link>
            </div>
            <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <Link
                to="/login"
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-light-slate bg-navy-dark hover:bg-navy-light md:py-4 md:text-lg md:px-10"
              >
                Login
              </Link>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-24 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-navy-dark rounded-lg p-6">
            <div className="w-12 h-12 rounded-full bg-green-accent bg-opacity-20 flex items-center justify-center mb-4">
              <span className="text-2xl">🥗</span>
            </div>
            <h2 className="text-xl font-semibold text-light-slate mb-2">Personalized Meal Plans</h2>
            <p className="text-slate">Get customized meal plans based on your preferences and goals.</p>
          </div>
          <div className="bg-navy-dark rounded-lg p-6">
            <div className="w-12 h-12 rounded-full bg-green-accent bg-opacity-20 flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h2 className="text-xl font-semibold text-light-slate mb-2">Progress Tracking</h2>
            <p className="text-slate">Monitor your progress with detailed analytics and insights.</p>
          </div>
          <div className="bg-navy-dark rounded-lg p-6">
            <div className="w-12 h-12 rounded-full bg-green-accent bg-opacity-20 flex items-center justify-center mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h2 className="text-xl font-semibold text-light-slate mb-2">Goal Setting</h2>
            <p className="text-slate">Set and achieve your health and nutrition goals effectively.</p>
          </div>
        </div>
      </div>
    </div>
  );
} 