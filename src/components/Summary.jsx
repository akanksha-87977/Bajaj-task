import React from 'react';

function Summary({ summary, userId, email, rollNumber }) {
  if (!summary) {
    return null;
  }
  
  return (
    <div className="summary-container">
      <h2>📊 Summary</h2>
      
      <div className="summary-grid">
        <div className="summary-card">
          <div className="summary-icon">👤</div>
          <div className="summary-content">
            <h4>User Information</h4>
            <p><strong>ID:</strong> {userId}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Roll:</strong> {rollNumber}</p>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="summary-icon">🌳</div>
          <div className="summary-content">
            <h4>Total Trees</h4>
            <p className="summary-number">{summary.total_trees}</p>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="summary-icon">🔄</div>
          <div className="summary-content">
            <h4>Total Cycles</h4>
            <p className="summary-number">{summary.total_cycles}</p>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="summary-icon">👑</div>
          <div className="summary-content">
            <h4>Largest Tree Root</h4>
            <p className="summary-number">
              {summary.largest_tree_root || 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Summary;