// components/pages/About.jsx
import React from 'react';
import './style/about.css';

const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'John Doe',
      role: 'Founder & CEO',
      image: 'https://via.placeholder.com/150',
      bio: '10+ years in restaurant industry',
      social: { linkedin: '#', twitter: '#', email: '#' }
    },
    {
      id: 2,
      name: 'Jane Smith',
      role: 'Head of Operations',
      image: 'https://via.placeholder.com/150',
      bio: 'Specialized in restaurant management',
      social: { linkedin: '#', twitter: '#', email: '#' }
    },
    {
      id: 3,
      name: 'Bob Johnson',
      role: 'CTO',
      image: 'https://via.placeholder.com/150',
      bio: 'Tech enthusiast with restaurant background',
      social: { linkedin: '#', twitter: '#', email: '#' }
    }
  ];

  const features = [
    'Inventory Management',
    'Staff Scheduling',
    'Customer Management',
    'Order Processing',
    'Financial Reporting',
    'Menu Management'
  ];

  const milestones = [
    { year: '2020', event: 'Founded the company' },
    { year: '2021', event: 'Launched MVP version' },
    { year: '2022', event: '100+ restaurants onboarded' },
    { year: '2023', event: 'International expansion' }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About Restaurant Management System</h1>
          <p className="subtitle">
            Revolutionizing restaurant operations with cutting-edge technology
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="grid-2">
            <div className="mission-card">
              <div className="icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To empower restaurants with intuitive tools that streamline operations,
                enhance customer experience, and drive profitability through innovative
                technology solutions.
              </p>
            </div>
            <div className="vision-card">
              <div className="icon">🔭</div>
              <h3>Our Vision</h3>
              <p>
                To become the world's leading restaurant management platform,
                transforming how food businesses operate and succeed in the digital age.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Key Features</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{index + 1}</div>
                <h4>{feature}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">
            Passionate individuals dedicated to revolutionizing restaurant management
          </p>
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h4>{member.name}</h4>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
                <div className="team-social">
                  <a href={member.social.linkedin} aria-label="LinkedIn">💼</a>
                  <a href={member.social.twitter} aria-label="Twitter">🐦</a>
                  <a href={`mailto:${member.social.email}`} aria-label="Email">✉️</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="milestones">
        <div className="container">
          <h2 className="section-title">Our Journey</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="milestone-item">
                <div className="milestone-year">{milestone.year}</div>
                <div className="milestone-content">
                  <h4>{milestone.event}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">500+</div>
              <div className="stat-label">Restaurants</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Cities</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to Transform Your Restaurant?</h2>
          <p>Join thousands of successful restaurants using our platform</p>
          <div className="cta-buttons">
            <a href="/register" className="btn-primary">Get Started</a>
            <a href="/contact" className="btn-secondary">Contact Sales</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;