import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import EjerciciosScreen from '../screens/EjerciciosScreen';
import RecordatoriosScreen from '../screens/RecordatoriosScreen';
import { COLORS } from '../constants/colors';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textLight,
          tabBarLabelStyle: { fontSize: 16, fontWeight: 'bold' },
          tabBarStyle: { height: 70, paddingBottom: 10, paddingTop: 10 },
          headerStyle: { height: 80 },
          headerTitleStyle: { fontSize: 24, fontWeight: 'bold' }
        }}
      >
        <Tab.Screen 
          name="Ejercicios" 
          component={EjerciciosScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="fitness" size={size + 8} color={color} />
            )
          }}
        />
        <Tab.Screen 
          name="Recordatorios" 
          component={RecordatoriosScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="alarm" size={size + 8} color={color} />
            )
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}