import React from 'react';
import DataTable from './DataTable';
import StatsCard from './StatsCard';
import Charts from './Charts';  // <- Importa Charts aquí
import { 
  getTemperaturas, 
  getHumedad, 
  getHumedadSuelo, 
  getPromedioTemperaturaHoy,
  getPromedioHumedadHoy,
  getMediaHumedad,
  getMedianaHumedad
} from '../api/api';

import { useFetchData } from '../hooks/useFetchData';

const Dashboard = () => {
  // Fetch data
  const { data: tempData, loading: tempLoading } = useFetchData(getTemperaturas);
  const { data: humData, loading: humLoading } = useFetchData(getHumedad);
  const { data: sueloData, loading: sueloLoading } = useFetchData(getHumedadSuelo);
  const { data: promTempData } = useFetchData(getPromedioTemperaturaHoy);
  const { data: promHumData } = useFetchData(getPromedioHumedadHoy);
  const { data: mediaHumData } = useFetchData(getMediaHumedad);
  const { data: medianaHumData } = useFetchData(getMedianaHumedad);

  if (tempLoading || humLoading || sueloLoading) {
    return <p>Cargando datos...</p>;
  }

  // Definimos columnas para tablas
  const tempColumns = [
    { key: 'id_temperatura', label: 'ID' },
    { key: 'dispositivo', label: 'Dispositivo' },
    { key: 'valor', label: 'Temperatura (°C)' },
    { key: 'fecha', label: 'Fecha' },
  ];

  const humColumns = [
    { key: 'id_humedad', label: 'ID' },
    { key: 'dispositivo', label: 'Dispositivo' },
    { key: 'valor', label: 'Humedad (%)' },
    { key: 'fecha', label: 'Fecha' },
  ];

  const sueloColumns = [
    { key: 'id_sensorSuelo', label: 'ID' },
    { key: 'dispositivo', label: 'Dispositivo' },
    { key: 'valor', label: 'Humedad Suelo (%)' },
    { key: 'fecha', label: 'Fecha' },
  ];

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Dashboard de Sensores</h1>

      <section style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '2rem' }}>
        <StatsCard title="Promedio Temperatura Hoy" value={promTempData?.promedio || 'N/A'} />
        <StatsCard title="Promedio Humedad Hoy" value={promHumData?.promedio || 'N/A'} />
        <StatsCard title="Media Humedad" value={mediaHumData?.media || 'N/A'} />
        <StatsCard title="Mediana Humedad" value={medianaHumData?.mediana || 'N/A'} />
      </section>

      {/* Gráficas */}
      <Charts tempData={tempData} humData={humData} sueloData={sueloData} />

      <DataTable title="Temperaturas Registradas" columns={tempColumns} data={tempData} />
      <DataTable title="Humedad Registrada" columns={humColumns} data={humData} />
      <DataTable title="Humedad Suelo Registrada" columns={sueloColumns} data={sueloData} />
    </div>
  );
};

export default Dashboard;
