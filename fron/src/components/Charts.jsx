// src/components/Charts.js
import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const Charts = ({ tempData, humData, sueloData }) => {
  // Para mostrar bien las fechas, las convertimos en formato legible
  const formatDate = (fecha) => new Date(fecha).toLocaleString();

  // Mapear datos para gráficas (puedes hacer transformaciones si quieres)
  const tempChartData = tempData?.map(item => ({
    fecha: formatDate(item.fecha),
    valor: item.valor,
  })) || [];

  const humChartData = humData?.map(item => ({
    fecha: formatDate(item.fecha),
    valor: item.valor,
  })) || [];

  const sueloChartData = sueloData?.map(item => ({
    fecha: formatDate(item.fecha),
    valor: item.valor,
  })) || [];

  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '2rem', flexWrap: 'wrap' }}>
      <div style={{ width: '30%', minWidth: 300, height: 300 }}>
        <h3>Temperatura</h3>
        <ResponsiveContainer width="100%" height="90%">
          <LineChart data={tempChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="fecha" tick={{ fontSize: 10 }} interval={Math.floor(tempChartData.length / 5)} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="valor" stroke="#ff7300" name="°C" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ width: '30%', minWidth: 300, height: 300 }}>
        <h3>Humedad</h3>
        <ResponsiveContainer width="100%" height="90%">
          <LineChart data={humChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="fecha" tick={{ fontSize: 10 }} interval={Math.floor(humChartData.length / 5)} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="valor" stroke="#387908" name="%" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ width: '30%', minWidth: 300, height: 300 }}>
        <h3>Humedad Suelo</h3>
        <ResponsiveContainer width="100%" height="90%">
          <LineChart data={sueloChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="fecha" tick={{ fontSize: 10 }} interval={Math.floor(sueloChartData.length / 5)} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="valor" stroke="#8884d8" name="%" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Charts;
