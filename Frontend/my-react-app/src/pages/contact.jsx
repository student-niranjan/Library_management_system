// components/pages/Contact.jsx
import React, { useState } from 'react';
;import './style/contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    contactType: 'general'
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const contactTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'support', label: 'Technical Support' },
    { value: 'sales', label: 'Sales Inquiry' },
    { value: 'feedback', label: 'Feedback' },
    { value: 'partnership', label: 'Partnership' }
  ];

  const contactInfo = [
    {
      icon: '📍',
      title: 'Visit Us',
      details: ['123 Restaurant Street', 'Food City, FC 12345', 'United States'],
      link: '#'
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: ['+1 (555) 123-4567', 'Mon-Fri: 9AM-6PM EST'],
      link: 'tel:+15551234567'
    },
    {
      icon: '✉️',
      title: 'Email Us',
      details: ['support@restaurantms.com', 'sales@restaurantms.com'],
      link: 'mailto:support@restaurantms.com'
    }
  ];

  const departments = [
    {
      name: 'Customer Support',
      email: 'support@restaurantms.com',
      phone: '+1 (555) 123-4567',
      hours: '24/7'
    },
    {
      name: 'Sales Department',
      email: 'sales@restaurantms.com',
      phone: '+1 (555) 987-6543',
      hours: 'Mon-Fri 9AM-5PM EST'
    },
    {
      name: 'Technical Support',
      email: 'tech@restaurantms.com',
      phone: '+1 (555) 456-7890',
      hours: '24/7'
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
    if (success) setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Send contact form data to backend
      const response = await api.post('/contact', formData);
      
      if (response.data.success) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          contactType: 'general'
        });
        
        // Auto reset success message after 5 seconds
        setTimeout(() => {
          setSuccess(false);
        }, 5000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="subtitle">
            We're here to help. Get in touch with our team for any inquiries.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-form-section">
            <h2>Send us a Message</h2>
            
            {success && (
              <div className="alert success">
                Thank you! Your message has been sent successfully.
              </div>
            )}
            
            {error && (
              <div className="alert error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contactType">Inquiry Type</label>
                <select
                  id="contactType"
                  name="contactType"
                  value={formData.contactType}
                  onChange={handleChange}
                  className="form-select"
                >
                  {contactTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What is this regarding?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Please describe your inquiry in detail..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="contact-info-section">
            <h2>Get in Touch</h2>
            
            <div className="contact-info-cards">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-info-card">
                  <div className="contact-icon">{info.icon}</div>
                  <h4>{info.title}</h4>
                  <div className="contact-details">
                    {info.details.map((detail, idx) => (
                      <p key={idx}>{detail}</p>
                    ))}
                  </div>
                  <a href={info.link} className="contact-link">
                    Contact via {info.title.toLowerCase()}
                  </a>
                </div>
              ))}
            </div>

            {/* Departments */}
            <div className="departments-section">
              <h3>Contact Departments</h3>
              <div className="departments-list">
                {departments.map((dept, index) => (
                  <div key={index} className="department-card">
                    <h5>{dept.name}</h5>
                    <div className="department-info">
                      <div className="info-item">
                        <span className="info-label">Email:</span>
                        <a href={`mailto:${dept.email}`}>{dept.email}</a>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Phone:</span>
                        <a href={`tel:${dept.phone}`}>{dept.phone}</a>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Hours:</span>
                        <span>{dept.hours}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Quick Links */}
            <div className="faq-section">
              <h3>Quick Links</h3>
              <div className="faq-links">
                <a href="/faq" className="faq-link">
                  <span>📖</span>
                  <span>Frequently Asked Questions</span>
                </a>
                <a href="/support" className="faq-link">
                  <span>🔧</span>
                  <span>Technical Support</span>
                </a>
                <a href="/docs" className="faq-link">
                  <span>📚</span>
                  <span>Documentation</span>
                </a>
                <a href="/privacy" className="faq-link">
                  <span>🔒</span>
                  <span>Privacy Policy</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <h2>Find Us</h2>
          <div className="map-placeholder">
            <div className="map-content">
              <div className="map-pin">📍</div>
              <h3>Our Headquarters</h3>
              <p>123 Restaurant Street, Food City, FC 12345</p>
              <a 
                href="https://maps.google.com/?q=123+Restaurant+Street+Food+City+FC+12345" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Response Time Info */}
        <div className="response-time">
          <div className="response-card">
            <div className="response-icon">⏱️</div>
            <div className="response-content">
              <h4>Response Time</h4>
              <p>We typically respond within 24 hours during business days.</p>
              <p className="note">For urgent matters, please call our support line.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;