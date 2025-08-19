/**
 * @file AnimatedTitle.tsx
 * @description Título animado que aparece con desvanecimiento y deslizamiento vertical.
 */

import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import Text from '@/components/ui/Text';
import { BUTTON_COLOR } from '../constants/constants';

/**
 * Componente de título con animación de entrada.
 * Aparece con una animación de opacidad y deslizamiento vertical.
 */
export const AnimatedTitle = () => {
  const titleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(titleAnim, {
      toValue: 1,
      duration: 700,
      delay: 200,
      useNativeDriver: true,
    }).start();
  }, []);

  const animatedStyle = {
    opacity: titleAnim,
    transform: [
      {
        translateY: titleAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 0],
        }),
      },
    ],
  };

  return (
    <Animated.View style={animatedStyle}>
      <Text style={styles.title}>¡Comparte este enlace!</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: BUTTON_COLOR,
    textAlign: 'center',
    marginBottom: 20,
  },
});
