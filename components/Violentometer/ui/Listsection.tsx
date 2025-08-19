/**
 * @file ListSection.tsx
 * @description Componente que renderiza una lista de elementos con viñetas.
 * Permite personalizar estilos de contenedor y texto.
 *
 * @module Components/ListSection
 */

import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import Text from '@/components/ui/Text';

/** Props para el componente ListSection */
export type ListSectionProps = {
  /** Array de cadenas a renderizar como elementos de la lista */
  items: string[];
  /** Estilos adicionales para el contenedor */
  containerStyle?: StyleProp<ViewStyle>;
  /** Estilos adicionales para el texto de cada elemento */
  textStyle?: StyleProp<TextStyle>;
};

/**
 * `ListSection` muestra una lista de elementos precedidos por una viñeta.
 *
 * @param {ListSectionProps} props - Props del componente.
 * @returns {JSX.Element} Vista con la lista de viñetas.
 */
export const ListSection = ({
  items,
  containerStyle,
  textStyle,
}: ListSectionProps): JSX.Element => (
  <View style={[styles.container, containerStyle]}>  
    {items.map((item, index) => (
      <Text key={index} style={[styles.item, textStyle]}>• {item}</Text>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    justifyContent: 'center',
  },
  item: {
    fontSize: 9,
    color: '#000',
  },
});
