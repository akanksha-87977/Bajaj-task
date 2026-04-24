import React from 'react';

function TreeDisplay({ hierarchies }) {
  if (!hierarchies || hierarchies.length === 0) {
    return null;
  }
  
  const renderTree = (treeObj, level = 0) => {
    if (!treeObj || typeof treeObj !== 'object') {
      return null;
    }
    
    return (
      <ul className="tree-list" style={{ marginLeft: level * 20 }}>
        {Object.keys(treeObj).map(key => (
          <li key={key} className="tree-node">
            <span className="node-label">{key}</span>
            {renderTree(treeObj[key], level + 1)}
          </li>
        ))}
      </ul>
    );
  };
  
  return (
    <div className="tree-display-container">
      <h2>🌲 Hierarchical Trees</h2>
      
      <div className="trees-grid">
        {hierarchies.map((hierarchy, index) => (
          <div key={index} className="tree-card">
            <div className="tree-header">
              <h3>Tree {index + 1}</h3>
              <span className="root-badge">Root: {hierarchy.root}</span>
            </div>
            
            {hierarchy.has_cycle ? (
              <div className="cycle-warning">
                <span className="warning-icon">⚠️</span>
                <strong>Cycle Detected</strong>
                <p>This graph contains a circular dependency</p>
              </div>
            ) : (
              <>
                {hierarchy.depth && (
                  <div className="tree-info">
                    <span className="info-label">Depth:</span>
                    <span className="info-value">{hierarchy.depth}</span>
                  </div>
                )}
                
                <div className="tree-visualization">
                  {renderTree(hierarchy.tree)}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TreeDisplay;