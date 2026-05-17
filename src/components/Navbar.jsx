import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PartyPopper, Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { getCartTotal } = useCart();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={styles.nav} className="glass">
      <div className="container flex justify-between items-center" style={{ height: '100%' }}>
        <Link to="/" style={styles.logo}>
          <PartyPopper size={28} color="var(--primary)" />
          <span style={styles.logoText}>Jumping for <span className="text-gradient">Toys</span></span>
        </Link>

        {/* Desktop Nav */}
        <div style={styles.desktopNav} className="hidden md-flex">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              style={{
                ...styles.link,
                color: isActive(link.path) ? 'var(--primary)' : 'var(--text-main)',
                fontWeight: isActive(link.path) ? '600' : '500'
              }}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/book" style={{ position: 'relative', color: 'var(--text-main)', display: 'flex', alignItems: 'center' }}>
            <ShoppingCart size={24} />
            {getCartTotal() > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                background: 'var(--primary)',
                color: 'white',
                fontSize: '0.7rem',
                padding: '2px 6px',
                borderRadius: '50%',
                fontWeight: 'bold'
              }}>
                {getCartTotal()}
              </span>
            )}
          </Link>
          <Link to="/book" className="btn btn-primary" style={{ marginLeft: '8px' }}>
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          style={styles.mobileToggle} 
          onClick={() => setIsOpen(!isOpen)}
          className="md-hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div style={styles.mobileNav} className="glass md-hidden">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              style={{
                ...styles.mobileLink,
                color: isActive(link.path) ? 'var(--primary)' : 'var(--text-main)'
              }}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div style={{ padding: '16px' }}>
            <Link to="/book" className="btn btn-primary" style={{ width: '100%' }} onClick={() => setIsOpen(false)}>
              Book Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '80px',
    zIndex: 1000,
    borderBottom: '1px solid rgba(255,255,255,0.2)',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoText: {
    fontFamily: 'Outfit, sans-serif',
    fontSize: '1.5rem',
    fontWeight: '800',
    color: 'var(--text-main)',
  },
  desktopNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
  },
  link: {
    fontSize: '1rem',
  },
  mobileToggle: {
    display: 'block',
    padding: '8px',
  },
  mobileNav: {
    position: 'absolute',
    top: '80px',
    left: 0,
    right: 0,
    padding: '16px 0',
    borderBottom: '1px solid rgba(255,255,255,0.2)',
  },
  mobileLink: {
    display: 'block',
    padding: '12px 24px',
    fontSize: '1.125rem',
    fontWeight: '500',
  }
};
