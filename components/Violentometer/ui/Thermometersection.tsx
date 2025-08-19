/**
 * @file ThermometerSection.tsx
 * @description Componente que renderiza las secciones coloreadas del termómetro de violencia
 *              mediante degradados lineales. Cada sección ocupa una fracción igual de la altura
 *              total y mezcla su color con el de la siguiente sección.
 *
 * @module Components/ThermometerSection
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SECTION_COLORS, SECTION_HEIGHT } from '../Constants/constants';

type ThermometerSectionProps = {
  /** Altura actual del overlay que cubre el termómetro (px) */
  height: number;
};

/**
 * `ThermometerSection` dibuja un overlay con múltiples degradados verticales,
 * uno por cada nivel de violencia definido en `SECTION_COLORS`. Cada sección:
 *  - Se posiciona en su nivel correspondiente (multiplo de `SECTION_HEIGHT`).
 *  - Se degrada del color de la sección actual al color de la siguiente.
 *
 * @param {ThermometerSectionProps} props - Props del componente.
 * @param {number} props.height - Altura del overlay visible.
 * @returns {JSX.Element} Overlay coloreado para el termómetro.
 */
export const ThermometerSection = ({ height }: ThermometerSectionProps): JSX.Element => (
  <View style={[styles.overlay, { height }]}>
    {SECTION_COLORS.map((color, idx) => {
      const nextColor = SECTION_COLORS[idx + 1] ?? color;
      return (
        <LinearGradient
          key={idx}
          colors={[color, nextColor] as [string, string]}
          style={[
            styles.section,
            { bottom: idx * SECTION_HEIGHT, height: SECTION_HEIGHT },
          ]}
          start={{ x: 0.5, y: 1 }}
          end={{ x: 0.5, y: 0 }}
        />
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
    zIndex: 1,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  section: {
    position: 'absolute',
    width: '100%',
  },
});
