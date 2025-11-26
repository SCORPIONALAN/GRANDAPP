import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS} from '../constants/colors';
import { FONTS } from '../constants/fonts';

export default function BotonGrande({ titulo, onPress, color = COLORS.primary }) {
  return (
    <TouchableOpacity 
      style={[styles.boton, { backgroundColor: color }]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    paddingHorizontal: 20
  },
  texto: {
    color: '#FFFFFF',
    fontSize: FONTS.button,
    fontWeight: 'bold'
  }
});