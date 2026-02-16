import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './PlantManagement.css';

const PlantManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [plants] = useState([
    { id: 1, name: 'Lagundi', scientific: 'Vitex negundo', addedBy: 'Admin', date: '2024-01-15' },
    { id: 2, name: 'Sambong', scientific: 'Blumea balsamifera', addedBy: 'Admin', date: '2024-01-15' },
    { id: 3, name: 'Bayabas', scientific: 'Psidium guajava', addedBy: 'Admin', date: '2024-01-15' },
    { id: 4, name: 'Yerba Buena', scientific: 'Mentha villosa', addedBy: 'Admin', date: '2024-01-15' }
  ]);

  const stats = [
    { value: 5, label: 'Total Plants' },
    { value: 5, label: 'Active' },
    { value: 0, label: 'Drafts' },
    { value: 5, label: 'Added This Month' }
  ];

  const filteredPlants = plants.filter(plant =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    plant.scientific.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="plant-management">
      <h1 className="page-title">Plant Management</h1>

      <div className="stats-row">
        {stats.map((stat, index) => (
          <div key={index} className="stat-box">
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="search-bar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <input
          type="text"
          placeholder="Search plants by name or scientific name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="plants-table-wrapper">
        <table className="plants-table">
          <thead>
            <tr>
              <th>Plant Name</th>
              <th>Scientific Name</th>
              <th>Added By</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredPlants.map((plant) => (
              <tr key={plant.id}>
                <td>{plant.name}</td>
                <td className="scientific-cell">{plant.scientific}</td>
                <td>{plant.addedBy}</td>
                <td>{plant.date}</td>
                <td>
                  <div className="action-buttons">
                    <Link to={`/edit-plant/${plant.id}`} className="action-btn edit-btn">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                      </svg>
                    </Link>
                    <button className="action-btn delete-btn">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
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
  );
};

export default PlantManagement;
