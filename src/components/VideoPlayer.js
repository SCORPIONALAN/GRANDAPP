import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS} from '../constants/colors';
import { FONTS } from '../constants/fonts';

export default function VideoPlayer({ videoUrl }) {
  const abrirVideo = () => {
    Linking.openURL(videoUrl);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.boton} onPress={abrirVideo}>
        <Ionicons name="logo-youtube" size={60} color="#FF0000" />
        <Text style={styles.texto}>Ver Video</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border
  },
  boton: {
    alignItems: 'center'
  },
  texto: {
    fontSize: FONTS.normal,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 10
  }
});