import { useState, useEffect } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import ProfileCard from './components/ProfileCard';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [profile, setProfile] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    const saved = localStorage.getItem('alesProfile');
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        setProfile(null);
      }
    }
  }, []);

  const handleProfileSave = (profileData) => {
    setProfile(profileData);
    localStorage.setItem('alesProfile', JSON.stringify(profileData));
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('alesProfile');
    setProfile(null);
    setCurrentPage('onboarding');
  };

  if (!profile) {
    return <Onboarding onComplete={handleProfileSave} />;
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>ALAS</h1>
        <button className="menu-btn" onClick={() => setCurrentPage(currentPage === 'profile' ? 'dashboard' : 'profile')}>
          ☰
        </button>
      </header>

      <main className="app-main">
        {currentPage === 'dashboard' && <Dashboard profile={profile} />}
        {currentPage === 'profile' && <ProfileCard profile={profile} onLogout={handleLogout} onProfileUpdate={handleProfileSave} />}
      </main>

      <Footer />
    </div>
  );
}
