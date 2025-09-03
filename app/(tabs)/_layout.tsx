/**
 * @file TabLayout.tsx
 * @description Configuración del layout de navegación por pestañas (bottom tabs) utilizando `expo-router`.
 * Este layout contiene las pestañas principales de la aplicación: Inicio, Contactos, y una pestaña central personalizada.
 * También gestiona animaciones, diseño visual, e integración con `@ui-kitten` para estilos.
 *
 * @module Navigation/TabLayout
 */

import { Tabs } from 'expo-router';
import * as eva from '@eva-design/eva';
import React from 'react';
import { Platform, View } from 'react-native';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { FontAwesome6, MaterialIcons } from '@expo/vector-icons';
import { ApplicationProvider } from '@ui-kitten/components/theme/application/applicationProvider.component';

/**
 * Componente de layout que envuelve la navegación inferior (bottom tab bar).
 * Proporciona configuración visual, animaciones de transición y estilo adaptativo según plataforma.
 */
export default function TabLayout() {
  return (
    <ApplicationProvider {...eva} theme={eva.light}>
      <Tabs
        screenOptions={({ route }) => ({
          animation: "shift", // Transición animada entre pantallas
          transitionSpec: {
            animation: "spring",
            config: {
              damping: 50,
              stiffness: 500,
              overshootClamping: true,
              restDisplacementThreshold: 0.1,
              restSpeedThreshold: 0.1,
            },
          },
          tabBarActiveTintColor: '#3BA3FF',
          tabBarInactiveTintColor: '#000',
          tabBarLabelStyle: {
            fontWeight: 'bold',
            fontSize: 12,
          },
          headerShown: false,
          tabBarBackground: TabBarBackground,
          tabBarHideOnKeyboard: true,
          sceneContainerStyle: {
            backgroundColor: '#3BA3FF',
          },
          tabBarStyle: [
            Platform.select({
              ios: {
                position: 'absolute',
                backgroundColor: 'white',
                borderTopWidth: 2,
                borderTopColor: '#ddd',
                height: 60,
              },
              default: {
                backgroundColor: 'white',
                borderTopWidth: 2,
                borderTopColor: '#ddd',
                height: 70,
              },
            }),
          ],
        })}
      >
        {/* Pestaña de inicio */}
        <Tabs.Screen
          name="inicio"
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="home" size={28} color={color} />
            ),
          }}
        />

        {/* Pestaña central personalizada, sin etiqueta visible y sin barra visible */}
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon: ({ color }) => (
              <View
                style={{
                  width: 50,
                  height: 60,
                  marginTop: 40,
                  alignItems: 'center',
                  backgroundColor: 'white',
                  borderRadius: 35,
                }}
              >
                <FontAwesome6 name="people-group" size={38} color={color} />
              </View>
            ),
            tabBarLabel: () => null,
            tabBarStyle: { display: 'none' }, // Oculta el tabBar para esta ruta
          }}
        />

        {/* Pestaña de contactos de emergencia */}
        <Tabs.Screen
          name="atencion"
          options={{
            title: 'Contactos',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="phone" size={28} color={color} />
            ),
          }}
        />

        {/* Pestañas adicionales comentadas temporalmente, se pueden habilitar si se usan en producción */}
        {/*
        <Tabs.Screen
          name="juegos"
          options={{
            title: 'Juegos',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="gamepad" size={28} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="aprende"
          options={{
            title: 'Aprende',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="book" size={28} color={color} />
            ),
          }}
        />
        */}
      </Tabs>
    </ApplicationProvider>
  );
}
