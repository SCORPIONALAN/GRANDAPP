export const generarId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export const formatearFecha = (fecha) => {
  const d = new Date(fecha);
  return d.toLocaleDateString('es-MX', { 
    day: '2-digit', 
    month: 'short', 
    year: 'numeric' 
  });
};

export const formatearHora = (hora) => {
  return hora; // Ya viene en formato "HH:mm"
};