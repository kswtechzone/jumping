import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ShoppingCart } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container text-center" style={{ paddingTop: '150px', minHeight: '60vh' }}>
        <h2>Product not found</h2>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/shop')}>Back to Shop</button>
      </div>
    );
  }

  const features = [
    "Premium quality material",
    "Professional setup included",
    "Sanitized before every rental",
    "On-time delivery guarantee"
  ];

  return (
    <div className="animate-fade-in" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <div className="container">
        <button 
          onClick={() => navigate('/shop')} 
          style={styles.backBtn}
        >
          <ArrowLeft size={20} /> Back to Shop
        </button>

        <div style={styles.grid}>
          <div style={styles.imageContainer}>
            <img src={product.image} alt={product.name} style={styles.image} />
          </div>

          <div style={styles.content}>
            <span style={styles.categoryBadge} className="badge">{product.category}</span>
            <h1 style={styles.title}>{product.name}</h1>
            
            <div style={styles.priceContainer}>
              <div>
                <div style={styles.priceLabel}>Hourly Rate</div>
                <div style={styles.priceValue}>${product.priceHourly}<span style={styles.priceUnit}>/hr</span></div>
              </div>
              <div style={styles.priceDivider}></div>
              <div>
                <div style={styles.priceLabel}>Daily Rate</div>
                <div style={styles.priceValue}>${product.priceDaily}<span style={styles.priceUnit}>/day</span></div>
              </div>
            </div>

            <p style={styles.description}>
              {product.description}
            </p>

            <div style={styles.featuresList}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>What's Included</h3>
              {features.map((feature, idx) => (
                <div key={idx} style={styles.featureItem}>
                  <CheckCircle size={20} color="var(--primary)" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div style={styles.actions}>
              <button 
                className="btn btn-primary" 
                style={styles.bookBtn}
                onClick={() => addToCart(product)}
              >
                <ShoppingCart size={20} style={{ marginRight: '8px' }} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  backBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'var(--text-muted)',
    marginBottom: '32px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '64px',
    alignItems: 'start',
    marginBottom: '80px',
  },
  imageContainer: {
    width: '100%',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-md)',
  },
  image: {
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
    display: 'block',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
  },
  categoryBadge: {
    background: 'rgba(245, 158, 11, 0.1)',
    color: 'var(--primary)',
    marginBottom: '16px',
    alignSelf: 'flex-start',
  },
  title: {
    fontSize: 'clamp(2rem, 4vw, 3rem)',
    marginBottom: '24px',
    color: 'var(--text-main)',
    lineHeight: '1.2',
  },
  priceContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
    padding: '24px',
    background: 'rgba(0,0,0,0.02)',
    borderRadius: 'var(--radius-md)',
    marginBottom: '32px',
  },
  priceLabel: {
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
    marginBottom: '4px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  priceValue: {
    fontSize: '2rem',
    fontWeight: '800',
    color: 'var(--text-main)',
  },
  priceUnit: {
    fontSize: '1rem',
    fontWeight: '500',
    color: 'var(--text-muted)',
  },
  priceDivider: {
    width: '1px',
    height: '40px',
    background: 'rgba(0,0,0,0.1)',
  },
  description: {
    fontSize: '1.125rem',
    lineHeight: '1.8',
    color: 'var(--text-muted)',
    marginBottom: '32px',
  },
  featuresList: {
    marginBottom: '40px',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px',
    color: 'var(--text-main)',
  },
  actions: {
    marginTop: 'auto',
  },
  bookBtn: {
    width: '100%',
    padding: '16px',
    fontSize: '1.125rem',
  }
};
