
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './views/Landing';
import IntroPage from './views/Intro';
import SelectGoal from './views/SelectGoal';
import SelectLevel from './views/SelectLevel';
import SelectRhythm from './views/SelectRhythm';
import ResultsPage from './views/Results';
import RegisterPage from './views/Register';
import DashboardPage from './views/Dashboard';
import ProfilePage from './views/Profile';
import PlanPage from './views/Plan';
import ExercisesPage from './views/Exercises';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Alex Morgan',
    goal: 'Perte de poids',
    level: 'intermediate',
    rhythm: 3,
    weight: '75',
    age: '28',
    bio: 'Passionné de fitness et de nouvelles technologies.',
    workoutDays: [2, 4, 7, 9, 11, 14, 16, 18, 21, 23, 25, 28, 30],
    customRoutine: []
  });

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/intro" element={<IntroPage />} />
        <Route path="/onboarding/goal" element={<SelectGoal profile={profile} setProfile={setProfile} />} />
        <Route path="/onboarding/level" element={<SelectLevel profile={profile} setProfile={setProfile} />} />
        <Route path="/onboarding/rhythm" element={<SelectRhythm profile={profile} setProfile={setProfile} />} />
        <Route path="/onboarding/result" element={<ResultsPage profile={profile} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage profile={profile} />} />
        <Route path="/plan" element={<PlanPage profile={profile} setProfile={setProfile} />} />
        <Route path="/exercises" element={<ExercisesPage profile={profile} setProfile={setProfile} />} />
        <Route path="/profile" element={<ProfilePage profile={profile} setProfile={setProfile} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
