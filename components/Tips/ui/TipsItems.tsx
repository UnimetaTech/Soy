/**
 * @file ConsejosItem.tsx
 * @description Componente de tarjeta que muestra un consejo individual con número,
 * título, descripción y un ícono de flecha. Opción de manejar evento `onPress`.
 *
 * @module Components/ConsejosItem
 */

import React from "react";
import { StyleSheet, View, TouchableOpacity } from "react-native";
import Text from "@/components/ui/Text";
import { Feather } from '@expo/vector-icons';

interface Props {
  /** Número secuencial del consejo */
  number: number;
  /** Título breve del consejo */
  title: string;
  /** Descripción completa del consejo */
  description: string;
  /** Función opcional al pulsar la tarjeta */
  onPress?: () => void;
}

/**
 * `ConsejosItem` renderiza un consejo con:
 * - Un cuadro con el número.
 * - El título y un ícono de flecha.
 * - La descripción, recortada si es muy larga.
 *
 * @param {Props} props - Props del componente.
 * @param {number} props.number - Número del consejo.
 * @param {string} props.title - Título del consejo.
 * @param {string} props.description - Texto del consejo.
 * @param {() => void} [props.onPress] - Callback al pulsar la tarjeta.
 * @returns {JSX.Element} Tarjeta de consejo estilizada y táctil.
 */
export const ConsejosItem = ({
  number,
  title,
  description,
  onPress,
}: Props): JSX.Element => (
  <TouchableOpacity
    activeOpacity={0.8}
    onPress={onPress}
    style={styles.container}
  >
    <View style={styles.headerRow}>
      <View style={styles.numberBox}>
        <Text style={styles.number}>{number}</Text>
      </View>
      <View style={styles.titleRow}>
        <Text style={styles.title}>{title}</Text>
        <Feather name="chevron-right" size={18} color="#0077cc" />
      </View>
    </View>

    <Text
      style={styles.description}
      ellipsizeMode="tail"
      numberOfLines={3}
    >
      {description}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    height: "100%",
    flexDirection: "column",
    backgroundColor: "#eaf6ff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    width: "100%",
  },
  numberBox: {
    backgroundColor: "#bde2ff",
    borderRadius: 12,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  number: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#0077cc",
  },
  titleRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontWeight: "700",
    fontSize: 16,
    color: "#222",
  },
  description: {
    fontSize: 14,
    color: "#444",
    lineHeight: 20,
    paddingHorizontal: 10,
    width: "100%",
  },
});
