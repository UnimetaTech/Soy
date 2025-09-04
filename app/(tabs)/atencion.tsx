/**
 * @file Atencion.tsx
 * @description Pantalla de atención de emergencias en la aplicación móvil.
 * Esta pantalla proporciona una lista de contactos de emergencia y un botón flotante
 * para obtener la ubicación actual del usuario. Forma parte del módulo de atención al usuario.
 *
 * @module Atencion
 */

import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, Alert, Animated, View } from 'react-native';
import { Image } from 'expo-image';
import { Layout } from '@ui-kitten/components';
import { useLocationModal } from '@/hooks/Atencion/useLocationModal';
import Header from '@/components/ui/Headersection';
import { EmergencyItem, LocationModal } from '@/components/Atention';
import { emergencyNumbers } from '@/components/Atention/Constants/number';

/**
 * Componente principal de la pantalla de atención.
 * Renderiza una lista de contactos de emergencia y permite al usuario ver su ubicación actual
 * mediante un modal, accedido a través de un botón flotante animado.
 */
export default function Atencion() {
  // Imagen para el botón flotante (ícono del mundo)
  const Mundologo = require('@/assets/images/MundoLogo.webp');
  const [logoLoaded, setLogoLoaded] = useState(false);

  // // Animación para la entrada del botón flotante desde la derecha
  const slideAnim = useRef(new Animated.Value(-100)).current;

  // // Inicia la animación cuando el componente se monta
  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 20,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [slideAnim]);

  // // Hook personalizado que maneja el estado del modal de ubicación
  const { visible, location, error, open, close } = useLocationModal();

  // // Muestra una alerta si ocurre un error al obtener la ubicación
  useEffect(() => {
    if (error) {
      Alert.alert(
        'Error',
        error.includes('nativo')
          ? 'Módulo de geolocalización no vinculado.'
          : 'No se pudo obtener la ubicación.'
      );
    }
  }, [error]);

  return (
    <Layout style={{ flex: 1 }}>
      {/* Encabezado superior reutilizable */}
      <Header />

      {/* Lista de contactos de emergencia */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
      >
        {emergencyNumbers.map((item: any) => (
          <EmergencyItem
            key={item.id}
            number={item.number}
            title={item.title}
            description={item.description}
          />
        ))}
      </ScrollView>

      {/* Botón flotante animado que abre el modal de ubicación */}
      <Animated.View style={[styles.floatingButton, { right: slideAnim }]}>
        <TouchableOpacity style={styles.circularButton} onPress={open}>
          <Image
            source={Mundologo}
            style={styles.buttonIcon}
            contentFit="contain"
            transition={300}
            onLoad={() => setLogoLoaded(true)}
            placeholder={!logoLoaded ? Mundologo : null}
            cachePolicy="memory-disk"
          />
        </TouchableOpacity>
      </Animated.View>

      {/* Modal para mostrar la ubicación actual del usuario */}
      <LocationModal visible={visible} location={location} onClose={close} />
    </Layout>
  );
}

/**
 * Estilos de la pantalla de atención.
 * Define estilos visuales para contenedores, botones y elementos flotantes.
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  floatingButton: {
    position: 'absolute',
    top: 200,
    zIndex: 999,
  },
  circularButton: {
    width: 60,
    height: 60,
    padding: 2,
    borderWidth: 2,
    borderRadius: 30,
    backgroundColor: '#47B6FF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 2, height: 2 },
    shadowRadius: 4,
  },
  buttonIcon: {
    width: '120%',
    height: '120%',
  },
});
