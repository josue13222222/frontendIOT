import React from 'react';

const DataTable = ({ title, columns, data }) => {
  if (!data) return <p>No data available</p>;

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3>{title}</h3>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.id || row.id_temperatura || row.id_humedad || row.id_sensorSuelo}>
              {columns.map(col => (
                <td key={col.key}>{row[col.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
