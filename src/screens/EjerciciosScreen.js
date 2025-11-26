import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Modal, Text } from 'react-native';
import EjercicioCard from '../components/EjercicioCard';
import VideoPlayer from '../components/VideoPlayer';
import BotonGrande from '../components/BotonGrande';
import { EJERCICIOS } from '../constants/ejerciciosData';
import { COLORS} from '../constants/colors';
import { FONTS } from '../constants/fonts';


export default function EjerciciosScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [ejercicioSeleccionado, setEjercicioSeleccionado] = useState(null);

  const verVideo = (ejercicio) => {
    setEjercicioSeleccionado(ejercicio);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {EJERCICIOS.map(ejercicio => (
          <EjercicioCard 
            key={ejercicio.id}
            ejercicio={ejercicio}
            onPress={() => verVideo(ejercicio)}
          />
        ))}
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modal}>
          <Text style={styles.modalTitulo}>
            {ejercicioSeleccionado?.titulo}
          </Text>
          
          <VideoPlayer videoUrl={ejercicioSeleccionado?.videoUrl || ''} />
          
          <View style={styles.modalBoton}>
            <BotonGrande 
              titulo="Cerrar"
              onPress={() => setModalVisible(false)}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  scroll: {
    flex: 1
  },
  scrollContent: {
    padding: 20
  },
  modal: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
    justifyContent: 'center'
  },
  modalTitulo: {
    fontSize: FONTS.title,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: COLORS.text
  },
  modalBoton: {
    marginTop: 30
  }
});
