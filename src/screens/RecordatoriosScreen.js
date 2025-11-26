import React, { useState, useCallback } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import RecordatorioItem from '../components/RecordatorioItem';
import BotonGrande from '../components/BotonGrande';
import AgregarRecordatorioScreen from './AgregarRecordatorioScreen';
import { obtenerRecordatorios } from '../services/database';
import { eliminarRecordatorio } from '../services/recordatorios';
import { COLORS } from '../constants/colors';

export default function RecordatoriosScreen() {
  const [recordatorios, setRecordatorios] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  const cargarRecordatorios = async () => {
    const datos = await obtenerRecordatorios();
    setRecordatorios(datos);
  };

  useFocusEffect(
    useCallback(() => {
      cargarRecordatorios();
    }, [])
  );

  const confirmarEliminar = (recordatorio) => {
    Alert.alert(
      'Eliminar Recordatorio',
      '¿Estás seguro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Eliminar', 
          style: 'destructive',
          onPress: async () => {
            await eliminarRecordatorio(recordatorio);
            cargarRecordatorios();
          }
        }
      ]
    );
  };

  const alAgregar = () => {
    setModalVisible(false);
    cargarRecordatorios();
  };

  return (
    <View style={styles.container}>
      <View style={styles.botonContainer}>
        <BotonGrande 
          titulo="➕ Agregar Recordatorio"
          onPress={() => setModalVisible(true)}
          color={COLORS.secondary}
        />
      </View>

      <ScrollView style={styles.lista} contentContainerStyle={styles.listaContent}>
        {recordatorios.map(rec => (
          <RecordatorioItem 
            key={rec.id}
            recordatorio={rec}
            onEliminar={confirmarEliminar}
          />
        ))}
      </ScrollView>

      {modalVisible && (
        <AgregarRecordatorioScreen 
          visible={modalVisible}
          onCerrar={() => setModalVisible(false)}
          onAgregar={alAgregar}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  botonContainer: {
    padding: 20,
    paddingBottom: 10
  },
  lista: {
    flex: 1
  },
  listaContent: {
    padding: 20,
    paddingTop: 10
  }
});