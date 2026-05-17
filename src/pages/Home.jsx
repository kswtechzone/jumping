import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import GoogleReviews from '../components/GoogleReviews';
import { products, categories } from '../data/products';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const featuredProducts = products.slice(0, 3);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay}></div>
        <div className="container" style={styles.heroContent}>
          <div style={styles.badge} className="badge mb-3">
            <Star size={14} style={{ display: 'inline', marginRight: '4px' }} />
            Leander & Cedar Park's Most Affordable Inflatable Rentals
          </div>
          <h1 style={styles.heroTitle}>
            Jumping for <br />
            <span className="text-gradient">Toys</span>
          </h1>
          <p style={styles.heroSubtitle}>
            Affordable Inflatable Waterslides and Bounce House Rentals!
            Get a FREE Hawaiian Shaved Ice setup or Custom Photo Backdrop with any inflatable rental to make your party epic and affordable!
          </p>

          <form onSubmit={handleSearch} style={styles.searchForm} className="glass">
            <Search color="var(--text-muted)" size={24} />
            <input 
              type="text" 
              placeholder="What are you looking for? (e.g., Bounce House)" 
              style={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '12px 32px' }}>
              Search
            </button>
          </form>

          <div style={styles.quickTags}>
            <span style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Popular:</span>
            {categories.slice(1, 4).map(cat => (
              <button 
                key={cat} 
                style={styles.tagBtn}
                onClick={() => navigate(`/shop?category=${cat}`)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-main)' }}>
        <div className="container">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Featured Rentals</h2>
              <p style={{ color: 'var(--text-muted)' }}>Top picks for your upcoming celebrations.</p>
            </div>
            <button className="btn btn-outline hidden md-flex" onClick={() => navigate('/shop')}>
              View All <ArrowRight size={18} />
            </button>
          </div>

          <div style={styles.grid}>
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-4 md-hidden">
             <button className="btn btn-outline" onClick={() => navigate('/shop')}>
              View All <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
      
      {/* Reviews Section */}
      <GoogleReviews />
      
      {/* CTA Section */}
      <section className="section" style={styles.ctaSection}>
        <div className="container text-center">
          <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '16px' }}>Ready to Book Your Inflatable?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '32px', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 32px' }}>
            Our dynamic booking system lets you reserve bounce houses and water slides by the hour or by the day. Get started now.
          </p>
          <button className="btn" style={{ backgroundColor: 'white', color: 'var(--primary)' }} onClick={() => navigate('/book')}>
            Book Now
          </button>
        </div>
      </section>
    </div>
  );
}

const styles = {
  hero: {
    position: 'relative',
    height: '90vh',
    minHeight: '600px',
    display: 'flex',
    alignItems: 'center',
    backgroundImage: 'url("https://images.unsplash.com/photo-1530103862676-de8892b07439?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    marginTop: '80px',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to right, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.4) 100%)',
  },
  heroContent: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '800px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  badge: {
    background: 'rgba(255,255,255,0.1)',
    color: 'var(--text-light)',
    border: '1px solid rgba(255,255,255,0.2)',
  },
  heroTitle: {
    fontSize: 'clamp(3rem, 5vw, 4.5rem)',
    color: 'var(--text-light)',
    marginBottom: '24px',
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: '40px',
    maxWidth: '600px',
  },
  searchForm: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 8px 8px 24px',
    borderRadius: 'var(--radius-full)',
    gap: '16px',
    marginBottom: '24px',
    maxWidth: '600px',
    width: '100%',
  },
  searchInput: {
    border: 'none',
    background: 'transparent',
    fontSize: '1.1rem',
    flexGrow: 1,
    color: 'var(--text-main)',
    outline: 'none',
  },
  quickTags: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  tagBtn: {
    padding: '6px 16px',
    borderRadius: 'var(--radius-full)',
    background: 'rgba(255,255,255,0.1)',
    color: 'white',
    fontSize: '0.875rem',
    border: '1px solid rgba(255,255,255,0.2)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '32px',
  },
  ctaSection: {
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    margin: '0 24px',
    borderRadius: 'var(--radius-lg)',
  }
};
