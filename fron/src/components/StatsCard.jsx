import React from 'react';

const StatsCard = ({ title, value }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '1rem',
      margin: '0.5rem',
      flex: '1',
      textAlign: 'center',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <h4>{title}</h4>
      <p style={{ fontSize: '1.5rem', margin: 0 }}>{value !== null && value !== undefined ? value : 'N/A'}</p>
    </div>
  );
};

export default StatsCard;
