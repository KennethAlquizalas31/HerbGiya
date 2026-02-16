import React, { useState } from 'react';
import './CommunityMonitor.css';

const CommunityMonitor = () => {
  const [activeTab, setActiveTab] = useState('all');

  const posts = [
    {
      id: 1,
      user: 'Juan Dela Cruz',
      category: 'Community Discussion',
      content: "I've been using this stupid herbal medicine for weeks and it's completely useless! This is a waste of money and time. Don't trust any of these recommendations, they're all fake and dangerous. The admins here don't know what they're talking about!",
      time: '2 hours ago',
      priority: 'high',
      riskScore: 85,
      flags: [
        { type: 'toxicity', label: 'Toxicity Detected: Negative language and aggressive tone' },
        { type: 'misinformation', label: 'Misinformation Risk: Unsubstantiated claims about safety' },
        { type: 'profanity', label: 'Profanity: Inappropriate language detected' },
        { type: 'personal', label: 'Personal Attack: Targeting platform administrators' }
      ]
    },
    {
      id: 2,
      user: 'Anna Reyes',
      category: 'Herbal Remedies',
      content: "Sambong tea worked wonders for my kidney stones! I drank it 3x a day for 2 weeks. Also selling organic sambong leaves, PM me for orders. 100% natural and fresh from our farm. Delivery available nationwide!",
      time: '8 hours ago',
      priority: 'medium',
      riskScore: 65,
      flags: [
        { type: 'commercial', label: 'Commercial Content: Attempting to sell products on community platform' },
        { type: 'spam', label: 'Spam Detection: Promotional language identified' },
        { type: 'policy', label: 'Policy Violation: Unsolicited advertising in discussion forum' }
      ]
    }
  ];

  const tabs = [
    { id: 'all', label: 'All Flagged', count: 5 },
    { id: 'high', label: 'High Priority', count: 3 },
    { id: 'medium', label: 'Medium Priority', count: 2 },
    { id: 'images', label: 'Images', count: 2 }
  ];

  const getRiskColor = (score) => {
    if (score >= 80) return '#ef4444';
    if (score >= 60) return '#f59e0b';
    return '#10b981';
  };

  const getRiskLabel = (score) => {
    if (score >= 80) return 'High Risk';
    if (score >= 60) return 'Medium Risk';
    return 'Low Risk';
  };

  return (
    <div className="community-monitor">
      <h1 className="page-title">Community post</h1>

      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      <div className="posts-container">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <div className="flag-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
                  <line x1="4" y1="22" x2="4" y2="15"></line>
                </svg>
                Flagged for Admin Review
              </div>
              <span className="post-time">Posted {post.time}</span>
            </div>

            <div className="post-user">
              <div className="user-avatar">
                {post.user.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="user-info">
                <strong>{post.user}</strong>
                <span>Posted in {post.category}</span>
              </div>
            </div>

            <div className="post-content">
              "{post.content}"
            </div>

            <div className="ai-analysis">
              <div className="analysis-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
                AI Moderation Analysis
              </div>

              <div className="flags-list">
                {post.flags.map((flag, index) => (
                  <div key={index} className="flag-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                      <line x1="12" y1="9" x2="12" y2="13"></line>
                      <line x1="12" y1="17" x2="12.01" y2="17"></line>
                    </svg>
                    <strong>{flag.type.charAt(0).toUpperCase() + flag.type.slice(1)}:</strong> {flag.label.split(': ')[1]}
                  </div>
                ))}
              </div>

              <div className="risk-meter">
                <span>Risk Score:</span>
                <div className="risk-bar">
                  <div 
                    className="risk-fill" 
                    style={{ 
                      width: `${post.riskScore}%`,
                      backgroundColor: getRiskColor(post.riskScore)
                    }}
                  ></div>
                </div>
                <span className="risk-label" style={{ color: getRiskColor(post.riskScore) }}>
                  {post.riskScore}% {getRiskLabel(post.riskScore)}
                </span>
              </div>
            </div>

            <div className="post-actions">
              <button className="action-btn approve">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Approve
              </button>
              <button className="action-btn edit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                Edit
              </button>
              <button className="action-btn reject">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunityMonitor;
