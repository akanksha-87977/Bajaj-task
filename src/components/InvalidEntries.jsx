import React from 'react';

function InvalidEntries({ entries }) {
  if (!entries || entries.length === 0) {
    return null;
  }
  
  return (
    <div className="invalid-entries-container">
      <h3>❌ Invalid Entries ({entries.length})</h3>
      <div className="entries-list">
        {entries.map((entry, index) => (
          <div key={index} className="entry-item invalid">
            <span className="entry-icon">🚫</span>
            <code>{entry === '' ? '(empty string)' : entry}</code>
          </div>
        ))}
      </div>
      
      <div className="help-box">
        <strong>Common issues:</strong>
        <ul>
          <li>Must be single uppercase letters (A-Z)</li>
          <li>Format: X-&gt;Y</li>
          <li>No self-loops (A-&gt;A)</li>
          <li>No numbers or multiple characters</li>
        </ul>
      </div>
    </div>
  );
}

export default InvalidEntries;