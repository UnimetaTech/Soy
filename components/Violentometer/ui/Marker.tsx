/**
 * @file Marker.tsx
 * @description Componente marcador móvil para el termómetro de violencia.
 *   - Se posiciona según el desplazamiento vertical (`bottomOffset`).
 *   - Cambia de color y etiqueta según la sección activa.
 *   - Escala brevemente al cambiar de posición para enfatizar el movimiento.
 *
 * @module Components/Marker
 */

import React, { useRef, useEffect } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import Text from '@/components/ui/Text';
import { MARKER_BOX_HEIGHT, MARKER_CONTAINER_MARGIN } from '../Constants/constants';

type MarkerProps = {
  /** Handlers del gesto (PanResponder.panHandlers) para arrastrar el marcador */
  panHandlers: any;
  /** Desplazamiento vertical actual desde la base del termómetro (px) */
  bottomOffset: number;
  /** Color de fondo del cuadro según sección activa */
  overlayColor: string;
  /** Etiqueta de texto dentro del marcador */
  overlayLabel: string;
};

/**
 * `Marker` renderiza un indicador rotado en -90º que:
 *  - Se ubica a la derecha del termómetro y se mueve verticalmente.
 *  - Muestra una etiqueta y cambia de color según el nivel de violencia.
 *  - Realiza una pequeña animación de escala al actualizar `bottomOffset`.
 *
 * @param {MarkerProps} props - Props del componente.
 * @param {any} props.panHandlers - Eventos de gesto para el marcador.
 * @param {number} props.bottomOffset - Offset vertical para posicionar el marcador.
 * @param {string} props.overlayColor - Color de fondo del marcador.
 * @param {string} props.overlayLabel - Texto a mostrar en el marcador.
 * @returns {JSX.Element} Marcador animado.
 */
export const Marker = ({
  panHandlers,
  bottomOffset,
  overlayColor,
  overlayLabel,
}: MarkerProps): JSX.Element => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Animación de pulso breve al cambiar de posición
  useEffect(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.1, duration: 150, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();
  }, [bottomOffset, scaleAnim]);

  return (
    <Animated.View
      {...panHandlers}
      style={[
        styles.container,
        { bottom: bottomOffset, transform: [{ scale: scaleAnim }] },
      ]}
    >
      <View style={[styles.box, { backgroundColor: overlayColor }]}>
        <Text style={styles.text}>{overlayLabel}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: '100%',
    marginRight: MARKER_CONTAINER_MARGIN,
    zIndex: 6,
  },
  box: {
    width: 120,
    height: MARKER_BOX_HEIGHT,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '-90deg' }],
    borderWidth: 2,
    borderColor: '#000',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  text: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 14,
    color: '#000',
  },
});
