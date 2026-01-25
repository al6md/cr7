import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SmartRecommend from './pages/SmartRecommend';
import BookDetails from './pages/BookDetails';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recommend" element={<SmartRecommend />} />
            <Route path="/book/:id" element={<BookDetails />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <footer style={{ textAlign: 'center', padding: '20px', background: 'var(--primary)', color: 'white', marginTop: 'auto' }}>
            © 2024 لُب للكتب - جميع الحقوق محفوظة
        </footer>
      </div>
    </Router>
  );
}

export default App;
