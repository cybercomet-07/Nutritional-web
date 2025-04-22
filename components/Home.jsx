import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen hero-pattern relative overflow-hidden bg-navy-900">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900/80 to-navy-800/80 -z-10"></div>
      <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-1/4 -left-1/4 w-96 h-96 bg-green-400/10 rounded-full blur-3xl"></div>

      {/* Main Content */}
      <div className="container mx-auto px-4 h-screen flex items-center">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8 fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold gradient-text leading-tight">
              Personalized Daily Nutrition Plans
            </h1>
            <p className="text-xl text-slate-400 max-w-xl">
              Get meal recommendations tailored to your health goals, culture, and medical needs
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/login" className="btn-primary">
                Get Started
              </Link>
              <button className="btn-secondary">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Column - App Mockup */}
          <div className="relative fade-in-up hidden md:block">
            <div className="relative z-10">
              <div className="w-full max-w-lg mx-auto bg-navy-700 rounded-2xl p-4 glow">
                <div className="aspect-[9/16] rounded-xl overflow-hidden bg-navy-900 p-4">
                  {/* Mock Dashboard Content */}
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="h-8 w-24 bg-teal-400/20 rounded-lg"></div>
                      <div className="h-8 w-8 bg-teal-400/20 rounded-full"></div>
                    </div>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-navy-800 p-4 rounded-lg">
                        <div className="h-4 w-16 bg-teal-400/20 rounded mb-2"></div>
                        <div className="h-6 w-24 bg-teal-400/30 rounded"></div>
                      </div>
                      <div className="bg-navy-800 p-4 rounded-lg">
                        <div className="h-4 w-16 bg-green-400/20 rounded mb-2"></div>
                        <div className="h-6 w-24 bg-green-400/30 rounded"></div>
                      </div>
                    </div>

                    {/* Chart Area */}
                    <div className="bg-navy-800 p-4 rounded-lg h-32">
                      <div className="h-full flex items-end justify-between gap-2">
                        <div className="h-1/3 w-6 bg-teal-400/30 rounded-t"></div>
                        <div className="h-2/3 w-6 bg-teal-400/30 rounded-t"></div>
                        <div className="h-1/2 w-6 bg-teal-400/30 rounded-t"></div>
                        <div className="h-full w-6 bg-teal-400/30 rounded-t"></div>
                        <div className="h-3/4 w-6 bg-teal-400/30 rounded-t"></div>
                        <div className="h-1/2 w-6 bg-teal-400/30 rounded-t"></div>
                      </div>
                    </div>

                    {/* Bottom Navigation */}
                    <div className="flex justify-between items-center">
                      <div className="h-10 w-10 bg-teal-400/20 rounded-full"></div>
                      <div className="h-10 w-10 bg-teal-400/20 rounded-full"></div>
                      <div className="h-10 w-10 bg-teal-400/20 rounded-full"></div>
                      <div className="h-10 w-10 bg-teal-400/20 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute top-1/2 -right-8 w-24 h-24 bg-teal-400/20 rounded-full blur-2xl"></div>
            <div className="absolute bottom-1/4 -left-8 w-24 h-24 bg-green-400/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 