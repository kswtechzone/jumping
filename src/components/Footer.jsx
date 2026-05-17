import React from 'react';
import { Link } from 'react-router-dom';
import { PartyPopper } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="container grid" style={styles.grid}>
        <div>
          <Link to="/" style={styles.logo} className="mb-3">
            <PartyPopper size={28} color="var(--primary)" />
            <span style={styles.logoText}>Jumping for <span className="text-gradient">Toys</span></span>
          </Link>
          <p style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
            We provide the absolute best bounce houses, waterslides, and Hawaiian shaved ice in Leander, Cedar Park, Liberty Hill, and Georgetown, TX.
          </p>
        </div>

        <div>
          <h4 style={styles.heading}>Quick Links</h4>
          <ul style={styles.list}>
            <li><Link to="/shop" className="footer-link">Shop All Rentals</Link></li>
            <li><Link to="/blog" className="footer-link">Party Inspiration</Link></li>
            <li><Link to="/about" className="footer-link">About Us</Link></li>
            <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
            <li><Link to="/book" className="footer-link">Book Now</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={styles.heading}>Contact Us</h4>
          <ul style={styles.list}>
            <li style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Leander, TX USA</li>
            <li style={{ color: 'rgba(255, 255, 255, 0.6)' }}>(737) 291-1211</li>
            <li style={{ color: 'rgba(255, 255, 255, 0.6)' }}>jumpingforjoygirl@gmail.com</li>
          </ul>
        </div>

        <div>
          <h4 style={styles.heading}>Follow Us</h4>
          <div style={styles.socials}>
            <a href="#" style={styles.socialLink}>IG</a>
            <a href="#" style={styles.socialLink}>X</a>
            <a href="#" style={styles.socialLink}>FB</a>
          </div>
        </div>
      </div>
      
      <div className="text-center" style={styles.copyright}>
        <p>&copy; {new Date().getFullYear()} Jumping for Toys Party Services, LLC. All rights reserved.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    paddingTop: '64px',
    marginTop: '64px',
    color: 'var(--text-light)',
    backgroundColor: 'var(--bg-dark)',
  },
  grid: {
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '40px',
  },
  logo: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoText: {
    fontFamily: 'Outfit, sans-serif',
    fontSize: '1.5rem',
    fontWeight: '800',
    color: 'var(--text-light)',
  },
  heading: {
    fontSize: '1.25rem',
    marginBottom: '24px',
    color: 'var(--text-light)',
  },
  list: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  socials: {
    display: 'flex',
    gap: '16px',
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.1)',
    color: 'var(--text-light)',
    transition: 'all 0.3s ease',
  },
  copyright: {
    padding: '24px 0',
    marginTop: '64px',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: '0.875rem',
  }
};
