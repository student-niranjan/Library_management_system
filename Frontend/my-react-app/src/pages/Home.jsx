import React from 'react';
import './style/home.css'; // Create this CSS file for styling

const Home = () => {  
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to Knowledge Hub</h1>
            <p className="hero-subtitle">Discover, Learn, and Explore Our Vast Collection of Books</p>
            <button className="cta-button">Browse Collection</button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose Our Library</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Extensive Collection</h3>
            <p>Over 50,000 books across various genres and subjects</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Quick Access</h3>
            <p>Easy search and instant book availability status</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🕒</div>
            <h3>24/7 Digital Access</h3>
            <p>Access e-books and resources anytime, anywhere</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Community Events</h3>
            <p>Regular book clubs, author talks, and workshops</p>
          </div>
        </div>
      </section>

      {/* Library Stats */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <h3>50K+</h3>
            <p>Books Available</p>
          </div>
          <div className="stat-item">
            <h3>5K+</h3>
            <p>Active Members</p>
          </div>
          <div className="stat-item">
            <h3>200+</h3>
            <p>Daily Visitors</p>
          </div>
          <div className="stat-item">
            <h3>100+</h3>
            <p>New Arrivals Monthly</p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="actions-section">
        <h2 className="section-title">Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-button">
            <span className="action-icon">🔍</span>
            Search Books
          </button>
          <button className="action-button">
            <span className="action-icon">📖</span>
            View Catalog
          </button>
          <button className="action-button">
            <span className="action-icon">👤</span>
            My Account
          </button>
          <button className="action-button">
            <span className="action-icon">📅</span>
            Book Events
          </button>
        </div>
      </section>

      {/* Latest Arrivals Preview */}
      <section className="arrivals-section">
        <h2 className="section-title">Latest Arrivals</h2>
        <div className="books-grid">
          <div className="book-card">
            <div className="book-cover">
              <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop" alt="Book Cover" />
            </div>
            <h4>The Silent Echo</h4>
            <p>Fiction • 2024</p>
          </div>
          
          <div className="book-card">
            <div className="book-cover">
              <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w-400&h=600&fit=crop" alt="Book Cover" />
            </div>
            <h4>Cosmic Journey</h4>
            <p>Science • 2024</p>
          </div>
          
          <div className="book-card">
            <div className="book-cover">
              <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop" alt="Book Cover" />
            </div>
            <h4>Art of Mindful Living</h4>
            <p>Self-Help • 2024</p>
          </div>
        </div>
      </section>
    </div>
  );
} 

export default Home;