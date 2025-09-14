import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Clausula from './pages/Clausula';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/clausula/:numero" element={<Clausula />} />
      </Routes>
    </Router>
  );
}

export default App;