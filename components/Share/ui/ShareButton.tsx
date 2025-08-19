/**
 * @file ShareButton.tsx
 * @description Botón animado reutilizable con icono, label y respuesta visual al presionar.
 */

import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Text from '@/components/ui/Text';
import { BUTTON_COLOR } from '../constants/constants';

interface Props {
  /** Texto que aparece debajo del icono */
  label: string;
  /** Icono de React (SVG, vector, imagen, etc.) */
  icon: React.ReactNode;
  /** Función ejecutada al presionar */
  onPress: () => void;
}

/**
 * Componente de botón con animación de escala, útil para acciones de compartir u otras.
 * 
 * @param {Props} props - Props que definen el ícono, texto y acción del botón.
 * @returns {JSX.Element} Botón animado.
 */
export const ShareButton = ({ label, icon, onPress }: Props): JSX.Element => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 3,
      tension: 40,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={styles.pressable}
    >
      <Animated.View style={[styles.button, { transform: [{ scale: scaleAnim }] }]}>
        {icon}
        <Text style={styles.label}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressable: {
    margin: 8,
  },
  button: {
    width: 100,
    height: 100,
    backgroundColor: BUTTON_COLOR,
    borderRadius: 16,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  label: {
    marginTop: 6,
    fontSize: 12,
    color: '#FFF',
    fontWeight: '600',
    textAlign: 'center',
  },
});
