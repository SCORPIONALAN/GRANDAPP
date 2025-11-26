import React, { useState } from 'react';
import { View, Modal, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import BotonGrande from '../components/BotonGrande';
import { crearRecordatorioHora, crearRecordatorioDia } from '../services/recordatorios';
import { COLORS} from '../constants/colors';
import { FONTS } from '../constants/fonts';

export default function AgregarRecordatorioScreen({ visible, onCerrar, onAgregar }) {
  const [tipo, setTipo] = useState('hora'); // 'hora' o 'dia'
  const [titulo, setTitulo] = useState('');
  const [horasSeleccionadas, setHorasSeleccionadas] = useState([]);
  const [fecha, setFecha] = useState(new Date());

  const horasDisponibles = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00', '22:00'
  ];

  const toggleHora = (hora) => {
    if (horasSeleccionadas.includes(hora)) {
      setHorasSeleccionadas(horasSeleccionadas.filter(h => h !== hora));
    } else {
      setHorasSeleccionadas([...horasSeleccionadas, hora]);
    }
  };

  const guardar = async () => {
    if (!titulo.trim()) {
      Alert.alert('Error', 'Escribe un título');
      return;
    }

    if (tipo === 'hora' && horasSeleccionadas.length === 0) {
      Alert.alert('Error', 'Selecciona al menos una hora');
      return;
    }

    try {
      if (tipo === 'hora') {
        await crearRecordatorioHora(titulo, horasSeleccionadas);
      } else {
        await crearRecordatorioDia(titulo, fecha.toISOString());
      }
      
      Alert.alert('¡Listo!', 'Recordatorio creado');
      onAgregar();
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar');
    }
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <Text style={styles.titulo}>Nuevo Recordatorio</Text>

        <View style={styles.tipoContainer}>
          <TouchableOpacity 
            style={[styles.tipoBoton, tipo === 'hora' && styles.tipoActivo]}
            onPress={() => setTipo('hora')}
          >
            <Text style={styles.tipoTexto}>💊 Medicamento</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.tipoBoton, tipo === 'dia' && styles.tipoActivo]}
            onPress={() => setTipo('dia')}
          >
            <Text style={styles.tipoTexto}>📅 Tarea</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.input}
          placeholder="¿Qué deseas recordar?"
          value={titulo}
          onChangeText={setTitulo}
          placeholderTextColor={COLORS.textLight}
        />

        {tipo === 'hora' && (
          <ScrollView style={styles.horasContainer}>
            <Text style={styles.subtitulo}>Selecciona las horas:</Text>
            <View style={styles.horasGrid}>
              {horasDisponibles.map(hora => (
                <TouchableOpacity
                  key={hora}
                  style={[
                    styles.horaBoton,
                    horasSeleccionadas.includes(hora) && styles.horaSeleccionada
                  ]}
                  onPress={() => toggleHora(hora)}
                >
                  <Text style={[
                    styles.horaTexto,
                    horasSeleccionadas.includes(hora) && styles.horaTextoSeleccionado
                  ]}>
                    {hora}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}

        <View style={styles.botonesContainer}>
          <BotonGrande titulo="Guardar" onPress={guardar} />
          <BotonGrande 
            titulo="Cancelar" 
            onPress={onCerrar}
            color={COLORS.textLight}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20
  },
  titulo: {
    fontSize: FONTS.title,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: COLORS.text
  },
  tipoContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20
  },
  tipoBoton: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center'
  },
  tipoActivo: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  tipoTexto: {
    fontSize: FONTS.normal,
    fontWeight: 'bold',
    color: COLORS.text
  },
  input: {
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 20,
    fontSize: FONTS.normal,
    marginBottom: 20,
    color: COLORS.text
  },
  horasContainer: {
    flex: 1,
    marginBottom: 20
  },
  subtitulo: {
    fontSize: FONTS.normal,
    fontWeight: 'bold',
    marginBottom: 15,
    color: COLORS.text
  },
  horasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  horaBoton: {
    width: '30%',
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center'
  },
  horaSeleccionada: {
    backgroundColor: COLORS.alert,
    borderColor: COLORS.alert
  },
  horaTexto: {
    fontSize: FONTS.small,
    fontWeight: 'bold',
    color: COLORS.text
  },
  horaTextoSeleccionado: {
    color: '#FFFFFF'
  },
  botonesContainer: {
    marginTop: 20
  }
});