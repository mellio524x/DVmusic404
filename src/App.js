import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import Navigation from './components/Navigation';
import TerminalBoot from './components/TerminalBoot';
import FlowingCode from './components/FlowingCode';
import Home from './pages/Home';
import Albums from './pages/Albums';
import Videos from './pages/Videos';
import Contact from './pages/Contact';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

function App() {
  const [showBoot, setShowBoot] = useState(false);

  useEffect(() => {
    // Check if boot sequence has been seen in this session
    const bootSeen = sessionStorage.getItem('dev404-boot-seen');
    if (!bootSeen) {
      setShowBoot(true);
    }
  }, []);

  const handleBootComplete = () => {
    setShowBoot(false);
    sessionStorage.setItem('dev404-boot-seen', 'true');
  };

  return (
    <div className="App">
      {showBoot && <TerminalBoot onComplete={handleBootComplete} />}
      
      <div className={`main-content ${showBoot ? 'hidden' : 'app-fade-in'}`}>
        {/* Flowing Code Background */}
        <FlowingCode />
        
        <BrowserRouter>
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative">
            {/* Background Pattern */}
            <div className="fixed inset-0 bg-grid-pattern opacity-10 pointer-events-none z-1"></div>
            
            <Navigation />
            
            <main className="relative z-10">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/albums" element={<Albums />} />
                <Route path="/videos" element={<Videos />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;