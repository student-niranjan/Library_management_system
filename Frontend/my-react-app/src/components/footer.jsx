import React from 'react';
import './footer.css'; // Create this CSS file
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaEnvelope, FaGlobe, FaHome, FaBook, FaUsers, FaEnvelopeOpen } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-main">
        <div className="footer-section">
          <div className="footer-brand">
            <h2 className="footer-logo">📚 Knowledge Hub</h2>
            <p className="footer-tagline">Your Gateway to Infinite Learning</p>
            <p className="footer-description">
              A modern library management system connecting readers with knowledge, 
              fostering community, and promoting lifelong learning.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="#" className="social-icon" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="social-icon" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="social-icon" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li>
              <FaHome className="link-icon" />
              <a href="/">Home</a>
            </li>
            <li>
              <FaBook className="link-icon" />
              <a href="/books">Book Catalog</a>
            </li>
            <li>
              <FaUsers className="link-icon" />
              <a href="/members">Membership</a>
            </li>
            <li>
              <FaEnvelopeOpen className="link-icon" />
              <a href="/contact">Contact Us</a>
            </li>
            <li>
              <a href="/events">Events & Workshops</a>
            </li>
            <li>
              <a href="/digital">Digital Library</a>
            </li>
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/faq">FAQ</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-heading">Resources</h3>
          <ul className="footer-links">
            <li><a href="/research">Research Guides</a></li>
            <li><a href="/databases">Online Databases</a></li>
            <li><a href="/ebooks">E-Books</a></li>
            <li><a href="/audiobooks">Audiobooks</a></li>
            <li><a href="/journals">Academic Journals</a></li>
            <li><a href="/tools">Study Tools</a></li>
            <li><a href="/tutorials">Research Tutorials</a></li>
            <li><a href="/career">Career Resources</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-heading">Contact Info</h3>
          <div className="contact-info">
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <div>
                <h4>Visit Us</h4>
                <p>123 Knowledge Avenue</p>
                <p>Learning City, LC 12345</p>
              </div>
            </div>
            
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <div>
                <h4>Call Us</h4>
                <p>+1 (555) 123-4567</p>
                <p>+1 (555) 987-6543 (Fax)</p>
              </div>
            </div>
            
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <div>
                <h4>Email Us</h4>
                <p>info@knowledgehub.com</p>
                <p>support@knowledgehub.com</p>
              </div>
            </div>
            
            <div className="contact-item">
              <FaGlobe className="contact-icon" />
              <div>
                <h4>Website</h4>
                <p>www.knowledgehub.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="copyright">
            © {new Date().getFullYear()} Knowledge Hub Library Management System. All rights reserved.
          </p>
          <div className="legal-links">
            <a href="/privacy">Privacy Policy</a>
            <span className="separator">•</span>
            <a href="/terms">Terms of Service</a>
            <span className="separator">•</span>
            <a href="/accessibility">Accessibility</a>
            <span className="separator">•</span>
            <a href="/sitemap">Sitemap</a>
          </div>
        </div>
      </div>

      <div className="library-hours">
        <h4>Library Hours</h4>
        <div className="hours-grid">
          <div className="hour-item">
            <span className="day">Mon - Fri:</span>
            <span className="time">9:00 AM - 9:00 PM</span>
          </div>
          <div className="hour-item">
            <span className="day">Saturday:</span>
            <span className="time">10:00 AM - 6:00 PM</span>
          </div>
          <div className="hour-item">
            <span className="day">Sunday:</span>
            <span className="time">12:00 PM - 5:00 PM</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;