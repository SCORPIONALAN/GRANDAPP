import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS} from '../constants/colors';
import { FONTS } from '../constants/fonts';

export default function EjercicioCard({ ejercicio, onPress }) {
  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        <Ionicons name="play-circle" size={60} color={COLORS.primary} />
      </View>
      
      <View style={styles.info}>
        <Text style={styles.titulo}>{ejercicio.titulo}</Text>
        <Text style={styles.descripcion}>{ejercicio.descripcion}</Text>
        <Text style={styles.duracion}>⏱️ {ejercicio.duracion}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 20,
    marginVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border
  },
  iconContainer: {
    marginRight: 20
  },
  info: {
    flex: 1
  },
  titulo: {
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5
  },
  descripcion: {
    fontSize: FONTS.small,
    color: COLORS.textLight,
    marginBottom: 8
  },
  duracion: {
    fontSize: FONTS.small,
    color: COLORS.primary,
    fontWeight: '600'
  }
});
