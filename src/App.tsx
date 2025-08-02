import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';

/**
 * Main Application Component
 * 
 * This is the root component that sets up the application structure with:
 * - Theme context for dark/light mode switching
 * - React Router for client-side navigation
 * - Layout wrapper for consistent page structure
 * - Route definitions for all application pages
 * 
 * @returns {React.JSX.Element} The main application component
 */
function App(): React.JSX.Element {
  return (
    // Theme provider wraps the entire app to provide theme context
    <ThemeProvider>
      {/* Router enables client-side navigation */}
      <Router>
        {/* Layout provides consistent header, navigation, and footer */}
        <Layout>
          {/* Define all application routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
