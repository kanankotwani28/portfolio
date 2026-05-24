import React from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';

const NavBar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
          Kanan Kotwani
        </div>
        <ul className="hidden md:flex space-x-6">
          <li><Link to="/" className="nav-link">Home</Link></li>
          <li><Link to="/journey" className="nav-link">Journey</Link></li>
          <li><Link to="/education" className="nav-link">Education</Link></li>
          <li><Link to="/projects" className="nav-link">Projects</Link></li>
          <li><Link to="/certifications" className="nav-link">Certifications</Link></li>
          <li><Link to="/dsa" className="nav-link">DSA Hub</Link></li>
          <li><Link to="/contact" className="nav-link">Contact</Link></li>
        </ul>
        {/* Mobile menu icon */}
        <button className="md:hidden">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
