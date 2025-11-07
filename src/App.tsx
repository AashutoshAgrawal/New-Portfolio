import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import HelpHivePage from './pages/HelpHivePage';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/helphive" element={<HelpHivePage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;