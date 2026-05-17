import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div style={styles.card} className="animate-fade-in glass">
      <div style={styles.imageContainer}>
        <img src={product.image} alt={product.name} style={styles.image} />
        <span style={styles.categoryBadge} className="badge">
          {product.category}
        </span>
      </div>
      
      <div style={styles.content}>
        <h3 style={styles.title}>{product.name}</h3>
        <p style={styles.description}>{product.description}</p>
        
        <div style={styles.priceContainer}>
          <div>
            <div style={styles.priceHourly}>${product.priceHourly} <span style={styles.priceLabel}>/ hr</span></div>
            <div style={styles.priceDaily}>${product.priceDaily} <span style={styles.priceLabel}>/ day</span></div>
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => navigate(`/product/${product.id}`)} className="btn btn-outline" style={styles.bookBtn}>
              Details
            </button>
            <button onClick={handleAddToCart} className="btn btn-primary" style={styles.bookBtn}>
              <ShoppingCart size={18} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  imageContainer: {
    position: 'relative',
    height: '240px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
  },
  categoryBadge: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'rgba(255,255,255,0.9)',
  },
  content: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  title: {
    fontSize: '1.25rem',
    marginBottom: '8px',
    color: 'var(--text-main)',
  },
  description: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
    marginBottom: '24px',
    flexGrow: 1,
  },
  priceContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTop: '1px solid rgba(0,0,0,0.05)',
    paddingTop: '16px',
  },
  priceHourly: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--primary)',
    lineHeight: '1',
    marginBottom: '4px',
  },
  priceDaily: {
    fontSize: '1rem',
    fontWeight: '600',
    color: 'var(--text-main)',
  },
  priceLabel: {
    fontSize: '0.875rem',
    fontWeight: '400',
    color: 'var(--text-muted)',
  },
  bookBtn: {
    padding: '8px 16px',
    fontSize: '0.9rem',
  }
};
