import { useState } from 'react';

export default function Count() {
  const [count, setCount] = useState(0);

  return (
    <div style={{
      backgroundColor: '#d3d3d3',
      width: '100vw',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      margin: 0
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '50px 80px',
        borderRadius: '16px',
        textAlign: 'center',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ margin: '0 0 10px 0', fontSize: '24px', fontWeight: 'normal' }}>Counting</h2>
        <div style={{ fontSize: '28px', marginBottom: '20px' }}>{count}</div>
        <button 
          onClick={() => setCount(count + 1)}
          style={{
            padding: '6px 16px',
            fontSize: '14px',
            cursor: 'pointer',
            backgroundColor: '#f0f0f0',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        >
          Add Count
        </button>
      </div>
    </div>
  );
}