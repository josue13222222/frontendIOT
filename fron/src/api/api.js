// src/api/api.js
import axios from 'axios';

// Crear instancia axios con baseURL apuntando a tu backend
const api = axios.create({
  baseURL: 'http://localhost:3000/api', 
  timeout: 5000, // Opcional: tiempo máximo de espera en ms
  headers: {
    'Content-Type': 'application/json',
  },
});

// ----------- Funciones para consumir los endpoints -----------

// Temperatura
export const getTemperaturas = () => api.get('/temperatura');
export const getTemperaturaPorFecha = (fecha) => api.get('/temperatura/fecha', { params: { fecha } });
export const getPromedioTemperaturaHoy = () => api.get('/temperatura/promedio-dia');

// Humedad
export const getHumedad = () => api.get('/humedad');
export const getHumedadPorFecha = (fecha) => api.get('/humedad/fecha', { params: { fecha } });
export const getPromedioHumedadHoy = () => api.get('/humedad/promedio-dia');
export const getMediaHumedad = () => api.get('/humedad/media');
export const getMedianaHumedad = () => api.get('/humedad/mediana');

// Humedad Suelo
export const getHumedadSuelo = () => api.get('/humedadSuelo');
export const postRiegoManual = () => api.post('/humedadSuelo/riego-manual');

// Exportar la instancia axios por si la quieres usar directamente
export default api;
