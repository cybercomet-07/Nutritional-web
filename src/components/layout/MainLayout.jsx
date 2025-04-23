import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function MainLayout({ children }) {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  if (isAuthPage) {
    return children;
  }

  return (
    <div className="min-h-screen bg-navy-darkest">
      {/* Navigation */}
      <nav className="bg-navy-dark border-b border-slate border-opacity-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link to="/" className="flex items-center">
                <span className="text-xl font-bold text-green-accent">Nutrition Planner</span>
              </Link>
            </div>

            <div className="flex items-center">
              {currentUser ? (
                <>
                  <Link
                    to="/dashboard"
                    className="text-slate hover:text-light-slate px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/meal-plan"
                    className="text-slate hover:text-light-slate px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Meal Plan
                  </Link>
                  <Link
                    to="/progress"
                    className="text-slate hover:text-light-slate px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Progress
                  </Link>
                  <Link
                    to="/customize"
                    className="text-slate hover:text-light-slate px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Customize
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="ml-4 text-slate hover:text-light-slate px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-slate hover:text-light-slate px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="ml-4 bg-green-accent text-navy-darkest hover:opacity-90 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>
    </div>
  );
} 