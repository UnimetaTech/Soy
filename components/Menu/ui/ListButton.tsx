/**
 * @file ListButton.tsx
 * @description Componente de lista de botones que permite la navegación a diferentes pantallas
 * de la aplicación usando `expo-router`.
 * Renderiza botones como "Inicio" y "Líneas de Atención".
 *
 * @module Components/ListButton
 */

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Text from '@/components/ui/Text';
import { useNavigation } from 'expo-router';

/**
 * Componente `ListButton` que muestra una lista vertical de botones,
 * cada uno navegando a una ruta distinta de la app.
 *
 * Utiliza `useNavigation` de `expo-router` para realizar la navegación.
 */
export const ListButton = () => {
  const navigation = useNavigation<any>();

  /**
   * Arreglo de rutas que define las pantallas a las que se puede navegar.
   * Cada objeto contiene un `name` (clave de la ruta) y `title` (texto mostrado).
   */
  const routes = [
    { name: 'inicio', title: 'Inicio' },
    // { name: 'juegos', title: 'Juegos' },
    // { name: 'aprende', title: 'Aprende' },
    { name: 'atencion', title: 'Líneas de Atención' },
  ];

  return (
    <View style={styles.container}>
      {routes.map((route) => (
        <TouchableOpacity
          key={route.name}
          style={styles.button}
          onPress={() => navigation.navigate(route.name)}
        >
          <Text style={styles.buttonText}>{route.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

/**
 * Estilos utilizados por el componente `ListButton`.
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  button: {
    width: '100%',
    padding: 10,
    borderWidth: 1.5,
    backgroundColor: '#F6009480',
    borderRadius: 60,
    alignItems: 'center',
    marginVertical: 5,
  },
  buttonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
