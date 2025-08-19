/**
 * @file PopupMessage.tsx
 * @description Componente que muestra un mensaje emergente animado (popup) con opacidad controlada por un valor animado.
 * Utilizado para notificar al usuario al seleccionar fechas especiales en el calendario.
 *
 * @module Components/PopupMessage
 */

import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import Text from '@/components/ui/Text';

interface Props {
  /** Texto que se mostrará en el popup */
  label: string;
  /** Valor animado para controlar la opacidad del popup (0 a 1) */
  anim: Animated.Value;
}

/**
 * `PopupMessage` renderiza un contenedor absoluto con estilo de popup y texto centrado.
 * Su opacidad se enlaza al valor `anim` para animar la entrada y salida.
 *
 * @param label - Mensaje de texto a mostrar.
 * @param anim - Animated.Value que controla la opacidad.
 */
export const PopupMessage: React.FC<Props> = ({ label, anim }) => (
  <Animated.View style={[styles.popup, { opacity: anim }]}>
    <Text style={styles.popupText}>{label}</Text>
  </Animated.View>
);

const styles = StyleSheet.create({
  popup: {
    position: 'absolute',
    top: 10,
    left: '10%',
    right: '10%',
    backgroundColor: '#ff1493',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignSelf: 'center',
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  },
  popupText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
});
