import React from 'react';
import { Shield, Truck, HeartHandshake, Award } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Shield size={32} color="var(--primary)" />,
      title: "Quality Guaranteed",
      desc: "Every item in our inventory is rigorously cleaned, inspected, and maintained to the highest standards."
    },
    {
      icon: <Truck size={32} color="var(--primary)" />,
      title: "Reliable Delivery",
      desc: "We respect your time. Our professional logistics team ensures your rentals arrive exactly when promised."
    },
    {
      icon: <HeartHandshake size={32} color="var(--primary)" />,
      title: "Customer First",
      desc: "Your event's success is our priority. We offer dedicated support from booking to breakdown."
    },
    {
      icon: <Award size={32} color="var(--primary)" />,
      title: "Industry Experts",
      desc: "With over 10 years of experience, we know exactly what it takes to throw an unforgettable party."
    }
  ];



  return (
    <div className="animate-fade-in" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <div className="container">
        
        {/* Header Section */}
        <div style={styles.header}>
          <span style={styles.badge} className="badge">Our Story</span>
          <h1 style={styles.title}>
            Affordable, Mom-Owned <span className="text-gradient">Source for Fun</span>
          </h1>
          <p style={styles.subtitle}>
            Jumping for Toys Party Services, LLC is Mom owned and operated by a busy mother of three! Serving Leander, Cedar Park, Georgetown, and Liberty Hill, TX, we take pride in providing clean, safe rentals at the absolute lowest cost.
          </p>
          <div style={{ textAlign: 'left', marginTop: '32px', padding: '24px', background: 'rgba(255, 255, 255, 0.5)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.05)', fontSize: '1.05rem', color: 'var(--text-main)', lineHeight: '1.8' }}>
            <p style={{ marginBottom: '16px' }}>
              <strong>We thrive in the beautiful chaos of parenthood.</strong> Raising three kids ranging from College Age to early Elementary School, alongside two dogs and two geckos, means our home is always active and full of laughter. My kids are my joy, and seeing them smile, laugh, and experience joy is what drives me every day.
            </p>
            <p style={{ marginBottom: '16px' }}>
              <strong>The $2,000 Party Problem:</strong> A few years ago, trying to host my kids' parties with separate bounce house, shaved ice, and photo vendors ended up costing an overwhelming $2,000. I knew there had to be a better, more unified, and affordable way to throw an epic party—but I couldn't find one. So, I built it!
            </p>
            <p style={{ marginBottom: '16px' }}>
              <strong>Bringing Joy to Youth Sports:</strong> As a forever "Team Mom" in nearly every sport my kids have played, I've felt the stress of planning end-of-season parties. Most ended up as expensive restaurant dinners where families paid too much just to be present. I wanted to make the Team Party about the kids—to give them a real party, free shaved ice, and a sports trophy to collect as a reminder of their hard work, without overcharging the parents.
            </p>
            <p>
              I created Jumping for Toys to solve a problem I personally felt after years of parenting and party planning. Hopefully, our pricing and all-inclusive packages reflect that "sigh of relief" every busy parent deserves.
            </p>
          </div>
        </div>

        {/* Image Grid */}
        <div style={styles.imageGrid}>
          <img src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Party Setup" style={styles.gridImgMain} />
          <div style={styles.gridImgCol}>
            <img src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Cheers" style={styles.gridImgSub} />
            <img src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Catering" style={styles.gridImgSub} />
          </div>
        </div>

        {/* Values Section */}
        <div className="section">
          <div className="text-center mb-6">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Why Choose Us</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
              We're more than just a rental company. We are your partners in creating extraordinary experiences.
            </p>
          </div>
          
          <div style={styles.valuesGrid}>
            {values.map((val, idx) => (
              <div key={idx} style={styles.valueCard} className="glass">
                <div style={styles.iconWrapper}>{val.icon}</div>
                <h3 style={styles.valueTitle}>{val.title}</h3>
                <p style={styles.valueDesc}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

const styles = {
  header: {
    textAlign: 'center',
    maxWidth: '800px',
    margin: '0 auto',
    marginBottom: '64px',
  },
  badge: {
    marginBottom: '24px',
  },
  title: {
    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
    marginBottom: '24px',
    lineHeight: '1.1',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: 'var(--text-muted)',
    lineHeight: '1.8',
  },
  imageGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '24px',
    marginBottom: '80px',
  },
  gridImgMain: {
    width: '100%',
    height: '100%',
    minHeight: '400px',
    objectFit: 'cover',
    borderRadius: 'var(--radius-lg)',
  },
  gridImgCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  gridImgSub: {
    width: '100%',
    height: '100%',
    minHeight: '188px',
    objectFit: 'cover',
    borderRadius: 'var(--radius-lg)',
  },
  valuesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '32px',
  },
  valueCard: {
    padding: '32px',
    borderRadius: 'var(--radius-lg)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  iconWrapper: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'rgba(124, 58, 237, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '24px',
  },
  valueTitle: {
    fontSize: '1.25rem',
    marginBottom: '16px',
    color: 'var(--text-main)',
  },
  valueDesc: {
    color: 'var(--text-muted)',
    lineHeight: '1.6',
  },
  teamGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
    maxWidth: '900px',
    margin: '0 auto',
  },
  teamCard: {
    textAlign: 'center',
  },
  teamImage: {
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginBottom: '24px',
    border: '4px solid white',
    boxShadow: 'var(--shadow-md)',
  },
  teamName: {
    fontSize: '1.25rem',
    marginBottom: '8px',
    color: 'var(--text-main)',
  },
  teamRole: {
    color: 'var(--primary)',
    fontWeight: '500',
  }
};
