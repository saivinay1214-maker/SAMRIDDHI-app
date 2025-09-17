import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import LanguageSelection from './pages/LanguageSelection';
import LoginRegister from './pages/LoginRegister';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import Skills from './pages/Skills';
import Mentorship from './pages/Mentorship';
import CommunityWisdom from './pages/CommunityWisdom';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <LanguageProvider>
        <AuthProvider>
          <div className="min-h-screen app-background">
            <Routes>
              <Route path="/" element={<LanguageSelection />} />
              <Route path="/auth" element={<LoginRegister />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/mentorship" element={<Mentorship />} />
              <Route path="/community" element={<CommunityWisdom />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </div>
        </AuthProvider>
      </LanguageProvider>
    </Router>
  );
}

export default App;