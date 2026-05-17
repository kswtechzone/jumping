import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Sarah Jenkins",
    date: "2 weeks ago",
    content: "Absolutely amazing service! The 18 ft Green & Yellow curve waterslide was incredibly clean and perfect for the hot weather in Cedar Park. Plus, the free Hawaiian Shaved Ice setup was a massive hit!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Michael Chen",
    date: "1 month ago",
    content: "We rented the Sports Team Combo Package for our baseball team's end-of-season ceremony in Leander. Getting a giant waterslide, shaved ice, and custom trophies in one affordable package was fantastic! Highly recommend!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    date: "3 months ago",
    content: "The Bounce House / Slide combo and custom photo backdrop were gorgeous! Meticulous delivery in Georgetown and extremely clean equipment. The owner is so kind and responsive. 5 stars all the way.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  }
];

export default function GoogleReviews() {
  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-card)', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
      <div className="container">
        <div style={styles.header}>
          <div style={styles.googleBadge}>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" 
              alt="Google Logo" 
              style={{ width: '24px', height: '24px' }} 
            />
            <span style={{ fontWeight: '600', fontSize: '1.25rem' }}>Reviews</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>What Our Clients Say</h2>
          <div style={styles.overallRating}>
            <span style={{ fontSize: '1.5rem', fontWeight: '700', marginRight: '8px' }}>4.9</span>
            <div style={{ display: 'flex', gap: '2px', color: '#FABB05' }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" stroke="none" />)}
            </div>
            <span style={{ color: 'var(--text-muted)', marginLeft: '8px' }}>(128 reviews)</span>
          </div>
        </div>

        <div style={styles.grid}>
          {reviews.map(review => (
            <div key={review.id} style={styles.card} className="glass">
              <div style={styles.cardHeader}>
                <img src={review.avatar} alt={review.name} style={styles.avatar} />
                <div>
                  <h4 style={styles.name}>{review.name}</h4>
                  <p style={styles.date}>{review.date}</p>
                </div>
                <div style={styles.googleIconContainer}>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="G" style={{width: '16px'}} />
                </div>
              </div>
              <div style={styles.stars}>
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#FABB05" stroke="none" />)}
              </div>
              <p style={styles.content}>"{review.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  header: {
    textAlign: 'center',
    marginBottom: '48px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  googleBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    background: 'white',
    borderRadius: 'var(--radius-full)',
    boxShadow: 'var(--shadow-sm)',
    marginBottom: '16px',
    border: '1px solid #E2E8F0',
  },
  overallRating: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
  },
  card: {
    padding: '24px',
    borderRadius: 'var(--radius-lg)',
    position: 'relative',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '16px',
  },
  avatar: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  name: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: 'var(--text-main)',
    marginBottom: '2px',
  },
  date: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
  },
  googleIconContainer: {
    marginLeft: 'auto',
  },
  stars: {
    display: 'flex',
    gap: '2px',
    marginBottom: '12px',
  },
  content: {
    color: 'var(--text-muted)',
    lineHeight: '1.6',
    fontStyle: 'italic',
  }
};
