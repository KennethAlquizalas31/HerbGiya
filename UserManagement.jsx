import React, { useState } from 'react';
import './UserManagement.css';

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const users = [
    { name: 'Otot hernaez', email: 'cookie@gmail.com', dateJoined: '2023-12-10', status: 'Active' },
    { name: 'Francis Palasay', email: 'Luwi143@gmail.com', dateJoined: '2023-12-10', status: 'Active' },
    { name: 'Dexter Kamang', email: 'Dexdex@gmail.com', dateJoined: '2023-12-10', status: 'Active' },
    { name: 'Trevant Tatum', email: 'TTatum@gmail.com', dateJoined: '2023-12-10', status: 'Active' },
    { name: 'Kobe James', email: 'jamesgoat@gmail.com', dateJoined: '2023-12-10', status: 'Active' },
    { name: 'Jane Doe', email: 'doewe@gmail.com', dateJoined: '2023-12-10', status: 'Active' },
    { name: 'Anthony Smith', email: 'smithy@gmail.com', dateJoined: '2023-12-10', status: 'Active' },
    { name: 'Bret Neo', email: 'Neo@gmail.com', dateJoined: '2023-12-10', status: 'Active' },
    { name: 'Harper Saintclaire', email: 'saintclaire@gmail.com', dateJoined: '2023-12-10', status: 'Active' }
  ];

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="user-management">
      <h1 className="page-title">User Management</h1>

      <div className="users-section">
        <h2>Users</h2>
        
        <div className="search-bar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="users-table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Email Address</th>
                <th>Date Joined</th>
                <th>STATUS</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, index) => (
                <tr key={index}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.dateJoined}</td>
                  <td>
                    <span className="status-badge active">{user.status}</span>
                  </td>
                  <td>
                    <div className="action-icons">
                      <button className="icon-btn edit-btn">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                      </button>
                      <button className="icon-btn delete-btn">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="15" y1="9" x2="9" y2="15"></line>
                          <line x1="9" y1="9" x2="15" y2="15"></line>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
