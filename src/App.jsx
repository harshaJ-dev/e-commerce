import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import './theme.css';

import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';

function App() {
  const [theme, setTheme] = useState('electronics');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <Router>
      <div className="app">
        <Navbar theme={theme} setTheme={setTheme} />
        <main>
          <Routes>
            <Route path="/" element={<Home theme={theme} />} />
            <Route path="/products" element={<ProductListing theme={theme} />} />
            <Route path="/product/:id" element={<ProductDetail theme={theme} />} />
          </Routes>
        </main>
        <footer style={{ padding: '2rem', textAlign: 'center', backgroundColor: 'var(--color-bg-card)', borderTop: 'var(--card-border)' }}>
          <p>&copy; 2026 Multi-Tenant E-Commerce. Built with Love.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
