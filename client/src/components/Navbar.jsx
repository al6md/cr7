import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="logo">
          <BookOpen style={{ marginLeft: '10px', verticalAlign: 'middle' }} />
          لُب
        </Link>
        <ul className="nav-links">
          <li><Link to="/">الرئيسية</Link></li>
          <li><Link to="/recommend">توصيات ذكية</Link></li>
          <li><Link to="/login">دخول</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
