import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Projects from './components/Projects';

import Guestbook from './components/Guestbook';
import TeamWork from './components/TeamWork';
import { Sun, Moon } from 'lucide-react';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('about');
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Dark Mode Synchronization
  useEffect(() => {
    const savedTheme = localStorage.getItem('kanan_portfolio_theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
      localStorage.setItem('kanan_portfolio_theme', 'light');
    } else {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
      localStorage.setItem('kanan_portfolio_theme', 'dark');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return <Hero onNavigate={(tab) => setActiveTab(tab)} />;
      case 'journey':
        return <Journey />;
      case 'projects':
        return <Projects />;
      case 'teamwork':
        return <TeamWork />;
      case 'connect':
        return <Guestbook />;
      default:
        return <Hero onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Main Header / Navigation Panel */}
      <header 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '20px', 
          marginBottom: '32px',
          borderBottom: '3px solid var(--border-color)',
          paddingBottom: '20px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('about')}
            style={{ 
              fontFamily: 'var(--font-heading)', 
              fontSize: '24px', 
              fontWeight: 900, 
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '-1px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span>DEVELOPER_PORTAL</span>
            <span style={{ color: 'var(--accent-purple)' }}>// KANAN_KOTWANI</span>
          </div>

          {/* Theme switcher toggle button */}
          <button 
            onClick={toggleTheme}
            className="brutalist-btn"
            style={{ padding: '8px 12px', boxShadow: '2px 2px 0px #000' }}
            title="Toggle System Theme"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        {/* Tab Selection Row */}
        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {[
            { id: 'about', label: 'ABOUT // HOME' },
            { id: 'journey', label: 'MY JOURNEY' },
            { id: 'projects', label: 'PROJECTS' },
            { id: 'teamwork', label: 'TEAM WORK' },
            { id: 'connect', label: 'CONNECT' }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`brutalist-btn ${isActive ? 'primary' : ''}`}
                style={{ 
                  padding: '10px 18px', 
                  fontSize: '13px', 
                  boxShadow: isActive ? '2px 2px 0px #000' : '4px 4px 0px #000',
                  transform: isActive ? 'translate(2px, 2px)' : 'none'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Dynamic View Content */}
      <main style={{ flex: '1 0 auto' }}>
        {renderContent()}
      </main>

      {/* System Footer Banner */}
      <footer 
        style={{ 
          marginTop: '64px',
          borderTop: '3px solid var(--border-color)',
          padding: '24px 0',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: '13px',
          color: 'var(--text-muted)',
          gap: '16px'
        }}
      >
        <div>
          <span>© 2026 KANAN KOTWANI // ARCHITECTING DATA AT SCALE.</span>
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <a href="https://github.com/kanankotwani28" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>GITHUB</a>
          <a href="https://www.linkedin.com/in/kanankotwani" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>LINKEDIN</a>
          <a href="https://leetcode.com/u/kanankotwani28/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>LEETCODE</a>
        </div>
      </footer>

    </div>
  );
}
