import React, { useState } from 'react';

function InputForm({ onSubmit, loading }) {
  const [input, setInput] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Split by new lines and filter empty lines
    const lines = input
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);
    
    if (lines.length === 0) {
      alert('Please enter at least one edge');
      return;
    }
    
    onSubmit(lines);
  };
  
  const handleClear = () => {
    setInput('');
  };
  
  const loadExample = () => {
    const example = `A->B
A->C
B->D
E->F
hello
1->2
G->G`;
    setInput(example);
  };
  
  return (
    <div className="input-form-container">
      <h2>📝 Input Node Relationships</h2>
      <p className="help-text">
        Enter one relationship per line (e.g., A-&gt;B)
      </p>
      
      <form onSubmit={handleSubmit}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="A->B&#10;B->C&#10;C->D"
          rows={12}
          className="input-textarea"
          disabled={loading}
        />
        
        <div className="button-group">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? '⏳ Processing...' : '🚀 Process Data'}
          </button>
          
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={loadExample}
            disabled={loading}
          >
            📋 Load Example
          </button>
          
          <button 
            type="button" 
            className="btn btn-tertiary"
            onClick={handleClear}
            disabled={loading}
          >
            🗑️ Clear
          </button>
        </div>
      </form>
    </div>
  );
}

export default InputForm;