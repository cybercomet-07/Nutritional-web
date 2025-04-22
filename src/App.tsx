import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

// Layouts
import MainLayout from './layouts/MainLayout';

// Pages
import HomePage from './pages/HomePage';
import ProfileSetup from './pages/ProfileSetup';
import Dashboard from './pages/Dashboard';
import MealPlan from './pages/MealPlan';
import Progress from './pages/Progress';

function App() {
  const [userProfile, setUserProfile] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile-setup" element={<ProfileSetup setUserProfile={setUserProfile} />} />
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard userProfile={userProfile} />} />
          <Route path="/meal-plan" element={<MealPlan userProfile={userProfile} />} />
          <Route path="/progress" element={<Progress userProfile={userProfile} />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
