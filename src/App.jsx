import React, { useState } from 'react';
import InputForm from './components/InputForm';
import TreeDisplay from './components/TreeDisplay';
import InvalidEntries from './components/InvalidEntries';
import DuplicateEdges from './components/DuplicateEdges';
import Summary from './components/Summary';
import { processNodeData } from './services/api';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  
  const handleSubmit = async (dataArray) => {
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const response = await processNodeData(dataArray);
      
      if (response.success) {
        setResult(response.data);
      } else {
        setError(response.error);
      }
    } catch (err) {
      setError('Unexpected error occurred');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="app">
      <header className="app-header">
        <h1>🔗 Hierarchical Node Processor</h1>
        <p className="subtitle">Process and visualize tree structures from node relationships</p>
      </header>
      
      <main className="app-main">
        <div className="container">
          <InputForm onSubmit={handleSubmit} loading={loading} />
          
          {error && (
            <div className="error-container">
              <h3>❌ Error</h3>
              <p>{error}</p>
            </div>
          )}
          
          {result && (
            <div className="results-section">
              <Summary 
                summary={result.summary}
                userId={result.user_id}
                email={result.email_id}
                rollNumber={result.college_roll_number}
              />
              
              <TreeDisplay hierarchies={result.hierarchies} />
              
              <div className="side-info">
                <InvalidEntries entries={result.invalid_entries} />
                <DuplicateEdges edges={result.duplicate_edges} />
              </div>
            </div>
          )}
        </div>
      </main>
      
      <footer className="app-footer">
        <p>Built with React + Express | API Response Time: &lt;3s</p>
      </footer>
    </div>
  );
}

export default App;