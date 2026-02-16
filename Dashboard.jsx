import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const recentScans = [
    { user: 'Maria Santos', plant: 'Lagundi (Vitex negundo)', confidence: '98.5%', status: 'Verified', time: '2 mins ago' },
    { user: 'Juan Cruz', plant: 'Sambong (Blumea balsamifera)', confidence: '96.2%', status: 'Verified', time: '15 mins ago' },
    { user: 'Ana Reyes', plant: 'Lagundi (Vitex negundo)', confidence: '89.1%', status: 'Review', time: '32 mins ago' },
    { user: 'Pedro Garcia', plant: 'Sambong (Blumea balsamifera)', confidence: '95.7%', status: 'Verified', time: '1 hour ago' },
    { user: 'Lisa Tan', plant: 'Guava (Psidium guajava)', confidence: '97.3%', status: 'Verified', time: '2 hours ago' }
  ];

  const topPlants = [
    { rank: 1, name: 'Yerba Buena', scientific: 'Clinopodium douglasii', scans: 100, confidence: '97.2%' },
    { rank: 2, name: 'Lagundi', scientific: 'Vitex negundo', scans: 70, confidence: '95.8%' },
    { rank: 3, name: 'Sambong', scientific: 'Blumea balsamifera', scans: 30, confidence: '96.4%' }
  ];

  const recentActivity = [
    { type: 'new-plant', title: 'New plant added', desc: 'Yerba Buena added to database', time: '2 mins ago' },
    { type: 'new-user', title: 'New user registered', desc: 'John Doe joined', time: '15 mins ago' },
    { type: 'database', title: 'Database updated', desc: '12 plants updated with new info', time: '1 hour ago' },
    { type: 'review', title: 'Scan needs review', desc: 'Low confidence detection', time: '2 hours ago' },
    { type: 'verified', title: 'Batch verification complete', desc: '45 scans verified', time: '5 hours ago' }
  ];

  return (
    <div className="dashboard">
      <h1 className="page-title">Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon plant-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
              <path d="M12 12a3 3 0 0 0-3 3v7"></path>
              <path d="M12 12a3 3 0 0 1 3 3v7"></path>
            </svg>
          </div>
          <div className="stat-content">
            <h3>4</h3>
            <p>Total Plants</p>
            <span className="stat-change positive">↑ 12% from last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon scan-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
              <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
              <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
              <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
            </svg>
          </div>
          <div className="stat-content">
            <h3>200</h3>
            <p>Total Scans</p>
            <span className="stat-change positive">↑ 24% from last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon user-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <div className="stat-content">
            <h3>20</h3>
            <p>Active Users</p>
            <span className="stat-change positive">↑ 8% from last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon accuracy-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <div className="stat-content">
            <h3>94.3%</h3>
            <p>Recognition Accuracy</p>
            <span className="stat-change positive">↑ 2.1% from last month</span>
          </div>
        </div>
      </div>

      <div className="content-grid">
        <div className="content-section recent-scans">
          <div className="section-header">
            <h2>Recent Scans</h2>
            <button className="view-all-btn">View All</button>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Plant Identified</th>
                  <th>Confidence</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentScans.map((scan, index) => (
                  <tr key={index}>
                    <td>{scan.user}</td>
                    <td>{scan.plant}</td>
                    <td>{scan.confidence}</td>
                    <td>
                      <span className={`status-badge ${scan.status.toLowerCase()}`}>
                        {scan.status}
                      </span>
                    </td>
                    <td className="time-cell">{scan.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="content-section recent-activity">
          <h2>Recent Activity</h2>
          <div className="activity-list">
            {recentActivity.map((activity, index) => (
              <div key={index} className="activity-item">
                <div className={`activity-icon ${activity.type}`}>
                  {activity.type === 'new-plant' && '+'}
                  {activity.type === 'new-user' && '👤'}
                  {activity.type === 'database' && '🔄'}
                  {activity.type === 'review' && '⚠'}
                  {activity.type === 'verified' && '✓'}
                </div>
                <div className="activity-content">
                  <strong>{activity.title}</strong>
                  <p>{activity.desc}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="content-section top-plants">
        <h2>Top Identified Plants This Week</h2>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Plant Name</th>
                <th>Scientific Name</th>
                <th>Scans</th>
                <th>Avg. Confidence</th>
              </tr>
            </thead>
            <tbody>
              {topPlants.map((plant) => (
                <tr key={plant.rank}>
                  <td><span className="rank-badge">{plant.rank}</span></td>
                  <td>
                    <span className="plant-name-cell">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
                      </svg>
                      {plant.name}
                    </span>
                  </td>
                  <td className="scientific-name">{plant.scientific}</td>
                  <td>{plant.scans}</td>
                  <td>{plant.confidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
