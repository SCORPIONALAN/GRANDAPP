import AsyncStorage from '@react-native-async-storage/async-storage';

const RECORDATORIOS_KEY = 'recordatorios';

export const initDB = async () => {
  try {
    const data = await AsyncStorage.getItem(RECORDATORIOS_KEY);
    if (!data) {
      await AsyncStorage.setItem(RECORDATORIOS_KEY, JSON.stringify([]));
    }
  } catch (e) {
    console.error('Error inicializando DB:', e);
  }
};

export const guardarRecordatorio = async (recordatorio) => {
  try {
    const data = await AsyncStorage.getItem(RECORDATORIOS_KEY);
    const recordatorios = data ? JSON.parse(data) : [];
    recordatorios.push(recordatorio);
    await AsyncStorage.setItem(RECORDATORIOS_KEY, JSON.stringify(recordatorios));
    return true;
  } catch (e) {
    console.error('Error guardando:', e);
    return false;
  }
};

export const obtenerRecordatorios = async () => {
  try {
    const data = await AsyncStorage.getItem(RECORDATORIOS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error obteniendo:', e);
    return [];
  }
};

export const eliminarRecordatorio = async (id) => {
  try {
    const data = await AsyncStorage.getItem(RECORDATORIOS_KEY);
    const recordatorios = data ? JSON.parse(data) : [];
    const nuevos = recordatorios.filter(r => r.id !== id);
    await AsyncStorage.setItem(RECORDATORIOS_KEY, JSON.stringify(nuevos));
    return true;
  } catch (e) {
    console.error('Error eliminando:', e);
    return false;
  }
};