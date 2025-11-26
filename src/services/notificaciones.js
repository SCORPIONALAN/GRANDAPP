import * as Notifications from 'expo-notifications';
import { Alert } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const solicitarPermisos = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert(
      'Permisos necesarios',
      'Necesitamos permisos para enviarte recordatorios'
    );
  }
};

export const programarNotificacionHora = async (titulo, horas) => {
  const ids = [];
  
  for (const hora of horas) {
    const [hour, minute] = hora.split(':');
    
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: '💊 Recordatorio',
        body: titulo,
        sound: true,
      },
      trigger: {
        hour: parseInt(hour),
        minute: parseInt(minute),
        repeats: true
      }
    });
    
    ids.push(id);
  }
  
  return ids;
};

export const programarNotificacionDia = async (titulo, fecha) => {
  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: '📅 Recordatorio',
      body: titulo,
      sound: true,
    },
    trigger: {
      date: new Date(fecha),
    }
  });
  
  return [id];
};

export const cancelarNotificaciones = async (ids) => {
  for (const id of ids) {
    await Notifications.cancelScheduledNotificationAsync(id);
  }
};