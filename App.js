import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import TabNavigator from './src/navigation/TabNavigator';
import { solicitarPermisos } from './src/services/notificaciones';
import { initDB } from './src/services/database';
import {View, Text} from 'react-native';

export default function App() {

  return (
    <View>
      <Text>GRANDAPP</Text>
    </View>
  );
}