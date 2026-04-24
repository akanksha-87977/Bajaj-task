import React from 'react';

function DuplicateEdges({ edges }) {
  if (!edges || edges.length === 0) {
    return null;
  }
  
  return (
    <div className="duplicate-edges-container">
      <h3>🔁 Duplicate Edges ({edges.length})</h3>
      <div className="entries-list">
        {edges.map((edge, index) => (
          <div key={index} className="entry-item duplicate">
            <span className="entry-icon">⚡</span>
            <code>{edge}</code>
            <span className="badge">Duplicate</span>
          </div>
        ))}
      </div>
      <p className="info-text">
        These edges appeared multiple times. Only the first occurrence was used.
      </p>
    </div>
  );
}

export default DuplicateEdges;