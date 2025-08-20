import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useSearchParams } from 'react-router-dom';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Home from './pages/Home/Home';
import Watch from './pages/Watch/Watch';
import './App.css';

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('home');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleMenuClick = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    navigate('/');
  };

  const handleVideoClick = (videoId: string) => {
    navigate(`/watch?v=${videoId}`);
  };

  const handleSidebarItemClick = (itemId: string) => {
    setCategory(itemId);
    if (itemId === 'home') {
      navigate('/');
    }
  };

  const videoId = searchParams.get('v');

  return (
    <div className="app">
      <Header onMenuClick={handleMenuClick} onSearch={handleSearch} />
      <div className="app-body">
        <Sidebar isOpen={sidebarOpen} onItemClick={handleSidebarItemClick} />
        <main className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  searchQuery={searchQuery} 
                  category={category}
                  onVideoClick={handleVideoClick} 
                />
              } 
            />
            <Route 
              path="/watch" 
              element={
                videoId ? (
                  <Watch videoId={videoId} onVideoClick={handleVideoClick} />
                ) : (
                  <div className="error-message">Video not found</div>
                )
              } 
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
