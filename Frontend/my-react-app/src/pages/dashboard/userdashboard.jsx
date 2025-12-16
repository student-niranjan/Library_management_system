// components/library/UserDashboard.jsx
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import "./css/user.css";

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
    fetchIssuedBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await api.get('/api/books');
      setBooks(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching books:', error);
      setLoading(false);
    }
  };

  const fetchIssuedBooks = async () => {
    try {
      const response = await api.get('/api/books/issued');
      setIssuedBooks(response.data);
    } catch (error) {
      console.error('Error fetching issued books:', error);
    }
  };

  const handleRequestBook = async (bookId) => {
    try {
      await api.post('/api/books/request', { bookId });
      alert('Book request submitted successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to request book');
    }
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}!</h1>
        <p>Browse and request books from our library</p>
      </div>

      {/* User Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <h4>Total Books</h4>
            <p className="stat-number">{books.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📖</div>
          <div className="stat-content">
            <h4>Issued Books</h4>
            <p className="stat-number">{issuedBooks.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏰</div>
          <div className="stat-content">
            <h4>Due Soon</h4>
            <p className="stat-number">{
              issuedBooks.filter(book => new Date(book.dueDate) < new Date(Date.now() + 7*24*60*60*1000)).length
            }</p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search books by title or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select 
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="category-select"
        >
          <option value="all">All Categories</option>
          <option value="fiction">Fiction</option>
          <option value="non-fiction">Non-Fiction</option>
          <option value="science">Science</option>
          <option value="technology">Technology</option>
        </select>
      </div>

      {/* Issued Books Section */}
      <div className="section">
        <h3>My Issued Books</h3>
        {issuedBooks.length === 0 ? (
          <p className="no-data">No books currently issued</p>
        ) : (
          <div className="books-grid">
            {issuedBooks.map(book => (
              <div key={book._id} className="book-card">
                <div className="book-header">
                  <h4>{book.book.title}</h4>
                  <span className={`status ${book.status}`}>{book.status}</span>
                </div>
                <p className="book-author">By {book.book.author}</p>
                <div className="book-meta">
                  <span>Issued: {new Date(book.issueDate).toLocaleDateString()}</span>
                  <span>Due: {new Date(book.dueDate).toLocaleDateString()}</span>
                </div>
                {book.status === 'issued' && (
                  <button className="btn-return">Return Book</button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Available Books Section */}
      <div className="section">
        <h3>Available Books</h3>
        {loading ? (
          <p>Loading books...</p>
        ) : (
          <div className="books-grid">
            {filteredBooks.map(book => (
              <div key={book._id} className="book-card">
                <div className="book-header">
                  <h4>{book.title}</h4>
                  <span className="availability">
                    {book.copiesAvailable}/{book.totalCopies} available
                  </span>
                </div>
                <p className="book-author">By {book.author}</p>
                <p className="book-category">{book.category}</p>
                <div className="book-actions">
                  <button 
                    className="btn-view"
                    onClick={() => alert(`Details: ${book.description}`)}
                  >
                    View Details
                  </button>
                  <button 
                    className="btn-request"
                    onClick={() => handleRequestBook(book._id)}
                    disabled={book.copiesAvailable === 0}
                  >
                    {book.copiesAvailable > 0 ? 'Request Book' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;