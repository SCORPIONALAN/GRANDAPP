import { generarId } from '../utils/helpers';
import { guardarRecordatorio, eliminarRecordatorio as eliminarDB } from './database';
import { programarNotificacionHora, programarNotificacionDia, cancelarNotificaciones } from './notificaciones';

export const crearRecordatorioHora = async (titulo, horas) => {
  const ids = await programarNotificacionHora(titulo, horas);
  
  const recordatorio = {
    id: generarId(),
    titulo,
    tipo: 'hora',
    horas,
    notificacionId: ids,
    activo: true,
    fechaCreacion: new Date().toISOString()
  };
  
  await guardarRecordatorio(recordatorio);
  return recordatorio;
};

export const crearRecordatorioDia = async (titulo, fecha) => {
  const ids = await programarNotificacionDia(titulo, fecha);
  
  const recordatorio = {
    id: generarId(),
    titulo,
    tipo: 'dia',
    fecha,
    notificacionId: ids,
    activo: true,
    fechaCreacion: new Date().toISOString()
  };
  
  await guardarRecordatorio(recordatorio);
  return recordatorio;
};

export const eliminarRecordatorio = async (recordatorio) => {
  await cancelarNotificaciones(recordatorio.notificacionId);
  await eliminarDB(recordatorio.id);
};
