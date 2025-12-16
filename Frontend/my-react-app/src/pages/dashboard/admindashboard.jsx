// components/library/AdminDashboard.jsx
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import './css/admin.css';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState('');
  const [reports, setReports] = useState({});

  useEffect(() => {
    fetchUsers();
    fetchCategories();
    fetchReports();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/api/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/api/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchReports = async () => {
    try {
      const response = await api.get('/api/admin/reports');
      setReports(response.data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await api.put(`/api/users/${userId}/role`, { role: newRole });
      alert('User role updated successfully!');
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update role');
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/categories', { name: newCategory });
      alert('Category added successfully!');
      setNewCategory('');
      fetchCategories();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add category');
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await api.delete(`/api/categories/${categoryId}`);
        alert('Category deleted!');
        fetchCategories();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to delete category');
      }
    }
  };

  const handleToggleUserStatus = async (userId, currentStatus) => {
    try {
      await api.put(`/api/users/${userId}/status`, { 
        status: currentStatus === 'active' ? 'suspended' : 'active' 
      });
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update status');
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header admin">
        <h1>Admin Dashboard</h1>
        <p>Complete system control and management</p>
      </div>

      {/* Admin Stats */}
      <div className="admin-stats">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h4>Total Users</h4>
            <p className="stat-number">{users.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <h4>Total Books</h4>
            <p className="stat-number">{reports.totalBooks || 0}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📖</div>
          <div className="stat-content">
            <h4>Issued Today</h4>
            <p className="stat-number">{reports.issuedToday || 0}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h4>Total Fines</h4>
            <p className="stat-number">${reports.totalFines || 0}</p>
          </div>
        </div>
      </div>

      {/* Admin Navigation */}
      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          👥 User Management
        </button>
        <button 
          className={`tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
          onClick={() => setActiveTab('categories')}
        >
          🗂️ Categories
        </button>
        <button 
          className={`tab-btn ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          📊 Reports
        </button>
        <button 
          className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          ⚙️ System Settings
        </button>
      </div>

      {/* Tab Content */}
      <div className="admin-content">
        {activeTab === 'users' && (
          <div className="users-management">
            <h3>User Management</h3>
            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <select 
                          value={user.role}
                          onChange={(e) => handleRoleChange(user._id, e.target.value)}
                        >
                          <option value="user">User</option>
                          <option value="staff">Staff</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td>
                        <span className={`status ${user.status}`}>
                          {user.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className={`btn-status ${user.status === 'active' ? 'btn-suspend' : 'btn-activate'}`}
                            onClick={() => handleToggleUserStatus(user._id, user.status)}
                          >
                            {user.status === 'active' ? 'Suspend' : 'Activate'}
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

        {activeTab === 'categories' && (
          <div className="categories-management">
            <div className="add-category">
              <h4>Add New Category</h4>
              <form onSubmit={handleAddCategory}>
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Enter category name"
                  required
                />
                <button type="submit" className="btn-primary">
                  Add Category
                </button>
              </form>
            </div>
            
            <div className="categories-list">
              <h4>Existing Categories</h4>
              {categories.map(category => (
                <div key={category._id} className="category-item">
                  <span>{category.name}</span>
                  <div className="category-actions">
                    <button className="btn-edit">Edit</button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDeleteCategory(category._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="reports-section">
            <h3>Library Reports</h3>
            <div className="reports-grid">
              <div className="report-card">
                <h4>📈 Monthly Usage</h4>
                {/* Chart would go here */}
                <div className="chart-placeholder">Monthly usage chart</div>
              </div>
              <div className="report-card">
                <h4>📚 Top Books</h4>
                {/* List of top books */}
                <div className="top-books">
                  <p>Most popular books this month</p>
                </div>
              </div>
              <div className="report-card">
                <h4>👥 User Activity</h4>
                {/* User activity metrics */}
                <div className="activity-metrics">
                  <p>Active users: {reports.activeUsers || 0}</p>
                  <p>New users this month: {reports.newUsers || 0}</p>
                </div>
              </div>
            </div>
            
            <div className="report-actions">
              <button className="btn-primary">Export All Data</button>
              <button className="btn-secondary">Generate Monthly Report</button>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-section">
            <h3>System Settings</h3>
            <form className="settings-form">
              <div className="setting-group">
                <label>Max Books Per User</label>
                <input type="number" defaultValue="5" />
              </div>
              <div className="setting-group">
                <label>Issue Duration (Days)</label>
                <input type="number" defaultValue="14" />
              </div>
              <div className="setting-group">
                <label>Fine Per Day ($)</label>
                <input type="number" defaultValue="0.50" step="0.01" />
              </div>
              <div className="setting-group">
                <label>Enable Email Notifications</label>
                <input type="checkbox" defaultChecked />
              </div>
              <button type="submit" className="btn-primary">
                Save Settings
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;