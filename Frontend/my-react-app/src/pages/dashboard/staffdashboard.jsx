// components/library/StaffDashboard.jsx
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import './css/staff.css';

const StaffDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('add-book');
  const [books, setBooks] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [users, setUsers] = useState([]);
  
  // Add Book Form
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    publicationYear: '',
    publisher: '',
    totalCopies: 1,
    description: ''
  });

  // Issue Book Form
  const [issueForm, setIssueForm] = useState({
    bookId: '',
    userId: '',
    dueDate: ''
  });

  useEffect(() => {
    fetchBooks();
    fetchPendingRequests();
    fetchUsers();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await api.get('/api/books');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  const fetchPendingRequests = async () => {
    try {
      const response = await api.get('/api/books/requests');
      setPendingRequests(response.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await api.get('/api/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/books', bookForm);
      alert('Book added successfully!');
      setBookForm({
        title: '',
        author: '',
        isbn: '',
        category: '',
        publicationYear: '',
        publisher: '',
        totalCopies: 1,
        description: ''
      });
      fetchBooks();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add book');
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await api.delete(`/api/books/${bookId}`);
        alert('Book deleted successfully!');
        fetchBooks();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to delete book');
      }
    }
  };

  const handleIssueBook = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/books/issue', issueForm);
      alert('Book issued successfully!');
      setIssueForm({
        bookId: '',
        userId: '',
        dueDate: ''
      });
      fetchPendingRequests();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to issue book');
    }
  };

  const handleApproveRequest = async (requestId) => {
    try {
      await api.post(`/api/books/approve/${requestId}`);
      alert('Request approved!');
      fetchPendingRequests();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to approve request');
    }
  };

  return (
    <div className="staff-dashboard">
      <div className="dashboard-header">
        <h1>Staff Dashboard</h1>
        <p>Welcome, {user?.name}. Manage library operations here.</p>
      </div>

      {/* Staff Navigation Tabs */}
      <div className="staff-tabs">
        <button 
          className={`tab-btn ${activeTab === 'add-book' ? 'active' : ''}`}
          onClick={() => setActiveTab('add-book')}
        >
          📕 Add Book
        </button>
        <button 
          className={`tab-btn ${activeTab === 'manage-books' ? 'active' : ''}`}
          onClick={() => setActiveTab('manage-books')}
        >
          📚 Manage Books
        </button>
        <button 
          className={`tab-btn ${activeTab === 'issue-book' ? 'active' : ''}`}
          onClick={() => setActiveTab('issue-book')}
        >
          📖 Issue Book
        </button>
        <button 
          className={`tab-btn ${activeTab === 'manage-requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('manage-requests')}
        >
          📋 Manage Requests ({pendingRequests.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'view-issued' ? 'active' : ''}`}
          onClick={() => setActiveTab('view-issued')}
        >
          📊 View Issued Books
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'add-book' && (
          <div className="add-book-form">
            <h3>Add New Book</h3>
            <form onSubmit={handleAddBook}>
              <div className="form-row">
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    type="text"
                    value={bookForm.title}
                    onChange={(e) => setBookForm({...bookForm, title: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Author *</label>
                  <input
                    type="text"
                    value={bookForm.author}
                    onChange={(e) => setBookForm({...bookForm, author: e.target.value})}
                    required
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>ISBN *</label>
                  <input
                    type="text"
                    value={bookForm.isbn}
                    onChange={(e) => setBookForm({...bookForm, isbn: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category *</label>
                  <select
                    value={bookForm.category}
                    onChange={(e) => setBookForm({...bookForm, category: e.target.value})}
                    required
                  >
                    <option value="">Select category</option>
                    <option value="fiction">Fiction</option>
                    <option value="non-fiction">Non-Fiction</option>
                    <option value="science">Science</option>
                    <option value="technology">Technology</option>
                    <option value="biography">Biography</option>
                  </select>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Publication Year</label>
                  <input
                    type="number"
                    value={bookForm.publicationYear}
                    onChange={(e) => setBookForm({...bookForm, publicationYear: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Publisher</label>
                  <input
                    type="text"
                    value={bookForm.publisher}
                    onChange={(e) => setBookForm({...bookForm, publisher: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Total Copies *</label>
                  <input
                    type="number"
                    value={bookForm.totalCopies}
                    onChange={(e) => setBookForm({...bookForm, totalCopies: e.target.value})}
                    required
                    min="1"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={bookForm.description}
                  onChange={(e) => setBookForm({...bookForm, description: e.target.value})}
                  rows="3"
                />
              </div>
              
              <button type="submit" className="btn-primary">
                Add Book
              </button>
            </form>
          </div>
        )}

        {activeTab === 'manage-books' && (
          <div className="manage-books">
            <h3>Manage Books ({books.length})</h3>
            <div className="books-table">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>ISBN</th>
                    <th>Category</th>
                    <th>Available</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map(book => (
                    <tr key={book._id}>
                      <td>{book.title}</td>
                      <td>{book.author}</td>
                      <td>{book.isbn}</td>
                      <td>{book.category}</td>
                      <td>{book.copiesAvailable}/{book.totalCopies}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-edit">Edit</button>
                          <button 
                            className="btn-delete"
                            onClick={() => handleDeleteBook(book._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'issue-book' && (
          <div className="issue-book-form">
            <h3>Issue Book to User</h3>
            <form onSubmit={handleIssueBook}>
              <div className="form-group">
                <label>Select Book *</label>
                <select
                  value={issueForm.bookId}
                  onChange={(e) => setIssueForm({...issueForm, bookId: e.target.value})}
                  required
                >
                  <option value="">Select a book</option>
                  {books.filter(b => b.copiesAvailable > 0).map(book => (
                    <option key={book._id} value={book._id}>
                      {book.title} by {book.author} (Available: {book.copiesAvailable})
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Select User *</label>
                <select
                  value={issueForm.userId}
                  onChange={(e) => setIssueForm({...issueForm, userId: e.target.value})}
                  required
                >
                  <option value="">Select a user</option>
                  {users.map(user => (
                    <option key={user._id} value={user._id}>
                      {user.name} ({user.email})
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Due Date *</label>
                <input
                  type="date"
                  value={issueForm.dueDate}
                  onChange={(e) => setIssueForm({...issueForm, dueDate: e.target.value})}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <button type="submit" className="btn-primary">
                Issue Book
              </button>
            </form>
          </div>
        )}

        {activeTab === 'manage-requests' && (
          <div className="manage-requests">
            <h3>Pending Book Requests</h3>
            {pendingRequests.length === 0 ? (
              <p className="no-data">No pending requests</p>
            ) : (
              <div className="requests-list">
                {pendingRequests.map(request => (
                  <div key={request._id} className="request-card">
                    <div className="request-info">
                      <h4>{request.book.title}</h4>
                      <p>Requested by: {request.user.name}</p>
                      <p>Requested on: {new Date(request.requestedAt).toLocaleDateString()}</p>
                    </div>
                    <div className="request-actions">
                      <button 
                        className="btn-approve"
                        onClick={() => handleApproveRequest(request._id)}
                      >
                        Approve
                      </button>
                      <button className="btn-reject">Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'view-issued' && (
          <div className="view-issued">
            <h3>Currently Issued Books</h3>
            <button className="btn-secondary">Generate Report</button>
            {/* Similar to User's issued books but with staff controls */}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffDashboard;