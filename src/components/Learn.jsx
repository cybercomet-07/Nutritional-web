import React from 'react';
import { Link } from 'react-router-dom';

const Learn = () => {
  return (
    <div className="min-h-screen bg-navy-darkest">
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 dot-pattern opacity-[0.15]" />
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-green-accent/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-green-accent/5 rounded-full blur-3xl animate-pulse-slow" />

        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-light-slate mb-6">
              Learn About <span className="text-green-accent">Nutrition Planner</span>
            </h1>
            <p className="text-xl text-slate mb-8">
              Discover how our AI-powered platform can help you achieve your nutrition and health goals.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* AI-Powered Recommendations */}
            <div className="feature-card bg-navy-dark/50 p-8 rounded-xl border border-slate/10">
              <div className="feature-icon text-green-accent mb-6">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-light-slate mb-4">AI-Powered Meal Planning</h3>
              <p className="text-slate mb-6">
                Our advanced AI system creates personalized meal plans based on your:
              </p>
              <ul className="space-y-3 text-slate">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Health Goals
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Dietary Restrictions
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Cultural Preferences
                </li>
              </ul>
            </div>

            {/* Progress Tracking */}
            <div className="feature-card bg-navy-dark/50 p-8 rounded-xl border border-slate/10">
              <div className="feature-icon text-green-accent mb-6">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-light-slate mb-4">Detailed Progress Tracking</h3>
              <p className="text-slate mb-6">
                Monitor your journey with comprehensive tracking features:
              </p>
              <ul className="space-y-3 text-slate">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Nutritional Analytics
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Goal Progress
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Health Metrics
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-navy-dark/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-light-slate text-center mb-12">
            How It <span className="text-green-accent">Works</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-green-accent text-xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold text-light-slate mb-4">Create Your Profile</h3>
              <p className="text-slate">Tell us about your goals, preferences, and dietary needs</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-green-accent text-xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold text-light-slate mb-4">Get Your Plan</h3>
              <p className="text-slate">Receive a personalized nutrition plan tailored to you</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-green-accent text-xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold text-light-slate mb-4">Track Progress</h3>
              <p className="text-slate">Monitor your progress and adjust your plan as needed</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-light-slate mb-6">
            Ready to Transform Your Health?
          </h2>
          <p className="text-slate text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of users who have already started their journey to better health with Nutrition Planner.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/signup" className="btn-primary">
              Get Started Now
            </Link>
            <Link to="/login" className="btn-secondary">
              Sign In
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Learn; 