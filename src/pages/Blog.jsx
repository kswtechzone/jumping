import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { blogPosts } from '../data/posts';

export default function Blog() {
  const navigate = useNavigate();
  return (
    <div className="animate-fade-in" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <div className="container">
        <div style={styles.header}>
          <h1 style={{ fontSize: '3rem' }}>Party <span className="text-gradient">Inspiration</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Tips, guides, and ideas for your next big event.</p>
        </div>

        <div style={styles.grid}>
          {blogPosts.map(post => (
            <article key={post.id} style={styles.card} className="glass">
              <div style={styles.imageContainer}>
                <img src={post.image} alt={post.title} style={styles.image} />
                <span style={styles.categoryBadge} className="badge">{post.category}</span>
              </div>
              <div style={styles.content}>
                <div style={styles.meta}>
                  <Calendar size={14} />
                  <span>{post.date}</span>
                </div>
                <h3 style={styles.title}>{post.title}</h3>
                <p style={styles.excerpt}>{post.excerpt}</p>
                <button style={styles.readMore} onClick={() => navigate(`/blog/${post.id}`)}>
                  Read More <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  header: {
    textAlign: 'center',
    marginBottom: '64px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '32px',
  },
  card: {
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  imageContainer: {
    position: 'relative',
    height: '240px',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  categoryBadge: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'rgba(255,255,255,0.9)',
  },
  content: {
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
    marginBottom: '16px',
  },
  title: {
    fontSize: '1.5rem',
    marginBottom: '16px',
    color: 'var(--text-main)',
  },
  excerpt: {
    color: 'var(--text-muted)',
    marginBottom: '24px',
    flexGrow: 1,
  },
  readMore: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'var(--primary)',
    fontWeight: '600',
    fontSize: '1rem',
    padding: 0,
  }
};
