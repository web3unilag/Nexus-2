import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './components/LoginPage';
import { OnboardingPage } from './components/OnboardingPage';
import { DashboardPage } from './components/DashboardPage';
import { EarnPage } from './components/EarnPage';
import { CVPage } from './components/CVPage';
import { WalletPage } from './components/WalletPage';
import { AdminPage } from './components/AdminPage';
import { LeaderboardPage } from './components/LeaderboardPage';
import { Layout } from './components/Layout'; // <--- Import the Layout

function App() {
  return (
    <Router>
      <Routes>
        {/* PUBLIC ROUTES (No Sidebar) */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        
        {/* PROTECTED ROUTES (With Sidebar) */}
        <Route element={<Layout />}>
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/cv" element={<CVPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/wallet" element={<WalletPage />} />
           <Route path="/dashboard" element={<DashboardPage />} />
           <Route path="/earn" element={<EarnPage />}
            />
           {/* Add Leaderboard, Wallet, etc. here later */}
        </Route>

      </Routes>
    </Router>
  );
}

export default App;