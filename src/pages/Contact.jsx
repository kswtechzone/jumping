import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill out all fields.");
      return;
    }
    // Simulate submission
    setIsSubmitted(true);
  };

  return (
    <div className="animate-fade-in" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        <div style={styles.header}>
          <h1 style={{ fontSize: '3rem' }}>Get in <span className="text-gradient">Touch</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Have questions about a rental? We'd love to hear from you.</p>
        </div>

        <div style={styles.grid}>
          {/* Contact Info */}
          <div style={styles.infoCard} className="glass">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Contact Information</h3>
            <div style={styles.infoItem}>
              <div style={styles.iconWrapper}><MapPin size={20} color="var(--primary)" /></div>
              <div>
                <strong>Location</strong>
                <p style={{ color: 'var(--text-muted)' }}>Leander, TX USA (Serving Cedar Park, Georgetown & Liberty Hill)</p>
              </div>
            </div>
            <div style={styles.infoItem}>
              <div style={styles.iconWrapper}><Phone size={20} color="var(--primary)" /></div>
              <div>
                <strong>Phone</strong>
                <p style={{ color: 'var(--text-muted)' }}>(737) 291-1211</p>
              </div>
            </div>
            <div style={styles.infoItem}>
              <div style={styles.iconWrapper}><Mail size={20} color="var(--primary)" /></div>
              <div>
                <strong>Email</strong>
                <p style={{ color: 'var(--text-muted)' }}>jumpingforjoygirl@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div style={styles.formCard} className="glass">
            {isSubmitted ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '16px' }}>Message Sent!</h3>
                <p style={{ color: 'var(--text-muted)' }}>Thank you for reaching out. We will get back to you shortly.</p>
                <button className="btn btn-outline mt-3" onClick={() => setIsSubmitted(false)}>Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Your Name</label>
                  <input type="text" className="input" placeholder="John Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Email Address</label>
                  <input type="email" className="input" placeholder="john@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Message</label>
                  <textarea className="input" rows="5" placeholder="How can we help you?" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={18} /> Send Message
                </button>
              </form>
            )}
          </div>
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '32px',
    alignItems: 'start',
  },
  infoCard: {
    padding: '40px',
    borderRadius: 'var(--radius-lg)',
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '24px',
  },
  iconWrapper: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: 'rgba(245, 158, 11, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  formCard: {
    padding: '40px',
    borderRadius: 'var(--radius-lg)',
  },
  formGroup: {
    marginBottom: '24px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '500',
    color: 'var(--text-main)',
  }
};
