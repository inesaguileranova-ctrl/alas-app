import { useState, useEffect } from 'react'
import { Menu, Home, User } from 'lucide-react'
import './index.css'
import Onboarding from './components/Onboarding'
import Dashboard from './components/Dashboard'
import ProfileCard from './components/ProfileCard'
import Footer from './components/Footer'
import { loadProfile, saveProfile } from './utils/localStorage'

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [profile, setProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const savedProfile = loadProfile()
    if (savedProfile) {
      setProfile(savedProfile)
      setCurrentPage('dashboard')
    } else {
      setCurrentPage('onboarding')
    }
    setIsLoading(false)
  }, [])

  const handleProfileCreated = (newProfile) => {
    setProfile(newProfile)
    saveProfile(newProfile)
    setCurrentPage('dashboard')
  }

  const handleLogout = () => {
    localStorage.clear()
    setProfile(null)
    setCurrentPage('onboarding')
    setMenuOpen(false)
  }

  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: '20px'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '4px solid #E8F5E9',
          borderTopColor: '#1B5E20',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <p>Cargando ALAS...</p>
      </div>
    )
  }

  if (!profile || currentPage === 'onboarding') {
    return <Onboarding onProfileCreated={handleProfileCreated} />
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header style={{
        background: 'linear-gradient(135deg, #1B5E20 0%, #43A047 100%)',
        color: 'white',
        padding: '16px 20px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700, letterSpacing: '2px' }}>ALAS</h1>
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', color: 'white', padding: 0 }}
          >
            <Menu size={24} />
          </button>
        </div>
        
        {menuOpen && (
          <nav style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            marginTop: '16px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <button onClick={() => { setCurrentPage('dashboard'); setMenuOpen(false); }}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                justifyContent: 'flex-start',
                gap: '12px',
                display: 'flex',
                alignItems: 'center',
                padding: '12px 16px',
                borderRadius: '8px'
              }}>
              <Home size={20} /> Dashboard
            </button>
            <button onClick={() => { setCurrentPage('profile'); setMenuOpen(false); }}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                justifyContent: 'flex-start',
                gap: '12px',
                display: 'flex',
                alignItems: 'center',
                padding: '12px 16px',
                borderRadius: '8px'
              }}>
              <User size={20} /> Mi Perfil
            </button>
            <button onClick={handleLogout}
              style={{
                background: 'rgba(255, 67, 54, 0.8)',
                color: 'white',
                padding: '12px 16px',
                borderRadius: '8px'
              }}>
              Salir
            </button>
          </nav>
        )}
      </header>

      <main style={{
        flex: 1,
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {currentPage === 'dashboard' && <Dashboard profile={profile} />}
        {currentPage === 'profile' && <ProfileCard profile={profile} onLogout={handleLogout} />}
      </main>

      <Footer />
    </div>
  )
}
