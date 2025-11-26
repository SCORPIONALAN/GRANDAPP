import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS} from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { formatearFecha } from '../utils/helpers';

export default function RecordatorioItem({ recordatorio, onEliminar }) {
  const esHora = recordatorio.tipo === 'hora';
  
  return (
    <View style={styles.item}>
      <View style={styles.iconContainer}>
        <Ionicons 
          name={esHora ? 'medical' : 'calendar'} 
          size={40} 
          color={esHora ? COLORS.alert : COLORS.primary} 
        />
      </View>
      
      <View style={styles.info}>
        <Text style={styles.titulo}>{recordatorio.titulo}</Text>
        {esHora ? (
          <Text style={styles.detalle}>
            🕐 {recordatorio.horas.join(', ')}
          </Text>
        ) : (
          <Text style={styles.detalle}>
            📅 {formatearFecha(recordatorio.fecha)}
          </Text>
        )}
      </View>
      
      <TouchableOpacity 
        style={styles.botonEliminar}
        onPress={() => onEliminar(recordatorio)}
      >
        <Ionicons name="trash" size={30} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border
  },
  iconContainer: {
    marginRight: 15
  },
  info: {
    flex: 1
  },
  titulo: {
    fontSize: FONTS.normal,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5
  },
  detalle: {
    fontSize: FONTS.small,
    color: COLORS.textLight
  },
  botonEliminar: {
    padding: 10
  }
});