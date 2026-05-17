import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { blogPosts } from '../data/posts';

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="container text-center" style={{ paddingTop: '150px', minHeight: '60vh' }}>
        <h2>Post not found</h2>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/blog')}>Back to Blog</button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <button 
          onClick={() => navigate('/blog')} 
          style={styles.backBtn}
        >
          <ArrowLeft size={20} /> Back to Blog
        </button>

        <div style={styles.header}>
          <span style={styles.categoryBadge} className="badge">{post.category}</span>
          <h1 style={styles.title}>{post.title}</h1>
          
          <div style={styles.metaContainer}>
            <div style={styles.metaItem}>
              <User size={16} />
              <span>{post.author}</span>
            </div>
            <div style={styles.metaItem}>
              <Calendar size={16} />
              <span>{post.date}</span>
            </div>
          </div>
        </div>

        <img src={post.image} alt={post.title} style={styles.image} />

        <div style={styles.content}>
          {post.content.split('\n').map((paragraph, index) => (
            paragraph ? <p key={index} style={styles.paragraph}>{paragraph}</p> : <br key={index} />
          ))}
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
  header: {
    marginBottom: '40px',
  },
  categoryBadge: {
    background: 'rgba(245, 158, 11, 0.1)',
    color: 'var(--primary)',
    marginBottom: '16px',
    display: 'inline-block',
  },
  title: {
    fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
    marginBottom: '24px',
    lineHeight: '1.2',
  },
  metaContainer: {
    display: 'flex',
    gap: '24px',
    color: 'var(--text-muted)',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  image: {
    width: '100%',
    height: '400px',
    objectFit: 'cover',
    borderRadius: 'var(--radius-lg)',
    marginBottom: '40px',
  },
  content: {
    fontSize: '1.125rem',
    lineHeight: '1.8',
    color: 'var(--text-main)',
    paddingBottom: '80px',
  },
  paragraph: {
    marginBottom: '16px',
  }
};
