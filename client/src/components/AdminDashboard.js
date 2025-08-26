import React from 'react';
import { Link } from 'react-router-dom';
import { getCurrentUser } from '../utils/auth';
import './AdminDashboard.css';

const AdminDashboard = () => {
  // Mock data (will be replaced with API calls)
  const adoptionRequests = [
    {
      id: 1,
      petName: 'Buddy',
      applicantName: 'John Doe',
      status: 'Pending',
      date: '2024-01-15',
      email: 'john.doe@example.com'
    },
    {
      id: 2,
      petName: 'Whiskers',
      applicantName: 'Jane Smith',
      status: 'Approved',
      date: '2024-01-10',
      email: 'jane.smith@example.com'
    }
  ];

  const pets = [
    {
      id: 1,
      name: 'Buddy',
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      name: 'Whiskers',
      status: 'Adopted',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=200&fit=crop'
    }
  ];

  const currentUser = getCurrentUser();

  return (
    <div>
      <div className="admin-dashboard-container">
        <h1 className="dashboard-title">
          Admin Dashboard - Welcome, {currentUser?.name || 'Admin'}! 🔧
        </h1>

        {/* Quick Actions */}
        <div className="quick-actions">
          <button className="action-btn action-btn-success">Add New Pet</button>
          <button className="action-btn action-btn-info">Manage Requests</button>
          <button className="action-btn action-btn-warning">Upload Documents</button>
          <button className="action-btn action-btn-secondary">Message Adopters</button>
        </div>

        <div className="dashboard-grid">
          {/* Adoption Requests */}
          <div className="dashboard-card">
            <h3 className="card-title">Adoption Requests</h3>
            {adoptionRequests.map(request => (
              <div key={request.id} className="request-item">
                <div className="request-header">
                  <h4>{request.petName}</h4>
                  <span className={`status-badge ${
                    request.status === 'Approved' ? 'status-approved' :
                    request.status === 'Rejected' ? 'status-rejected' :
                    'status-pending'
                  }`}>
                    {request.status}
                  </span>
                </div>
                <div className="request-details">
                  <p><strong>Applicant:</strong> {request.applicantName}</p>
                  <p><strong>Email:</strong> {request.email}</p>
                  <p><strong>Date:</strong> {request.date}</p>
                </div>
                <div className="request-actions">
                  <button className="request-btn request-btn-primary">Approve</button>
                  <button className="request-btn request-btn-danger">Reject</button>
                  <button className="request-btn request-btn-secondary">Message</button>
                </div>
              </div>
            ))}
          </div>

          {/* Pet Management */}
          <div className="dashboard-card">
            <h3 className="card-title">Pet Management</h3>
            {pets.map(pet => (
              <div key={pet.id} className="pet-item">
                <img src={pet.image} alt={pet.name} className="pet-image" />
                <div className="pet-info">
                  <h4>{pet.name}</h4>
                  <p>Status: {pet.status}</p>
                </div>
                <div className="pet-actions">
                  <button className="pet-btn pet-btn-primary">Edit</button>
                  <button className="pet-btn pet-btn-danger">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="statistics-section">
          <h3 className="card-title">Statistics</h3>
          <div className="statistics-grid">
            <div className="stat-item">
              <h4 className="stat-number primary">25</h4>
              <p className="stat-label">Total Pets</p>
            </div>
            <div className="stat-item">
              <h4 className="stat-number success">15</h4>
              <p className="stat-label">Adopted Pets</p>
            </div>
            <div className="stat-item">
              <h4 className="stat-number warning">8</h4>
              <p className="stat-label">Pending Requests</p>
            </div>
            <div className="stat-item">
              <h4 className="stat-number info">12</h4>
              <p className="stat-label">Active Users</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
