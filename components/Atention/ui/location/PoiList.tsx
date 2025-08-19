/**
 * @file POIList.tsx
 * @description Componente que renderiza una lista desplazable de puntos de interés (POIs).
 * Cada ítem es pulsable y dispara un callback con el POI seleccionado.
 *
 * @module Components/POIList
 */

import React from 'react';
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import Text from '@/components/ui/Text';
import { POI } from '../../hooks/usePOIS';

type POIListProps = {
  /** Array de puntos de interés a mostrar */
  pois: POI[];
  /** Callback que se ejecuta al pulsar un POI, recibe el POI seleccionado */
  onPressPOI: (poi: POI) => void;
  /** Estilos opcionales para personalizar la lista */
  style?: ViewStyle;
}

/**
 * `POIList` muestra una lista de nombres de POIs en un FlatList.
 * Permite al usuario tocar un ítem para seleccionar ese POI.
 *
 * @param pois - Lista de puntos de interés.
 * @param onPressPOI - Función llamada con el POI seleccionado.
 * @param style - Estilos adicionales para el FlatList.
 */
export const POIList: React.FC<POIListProps> = ({ pois, onPressPOI, style }) => {
  return (
    <FlatList
      data={pois}
      keyExtractor={(item) => item.id.toString()}
      style={[styles.poiList, style]}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => onPressPOI(item)}
          style={styles.poiItem}
        >
          <Text style={styles.poiName}>
            {item.tags.name || 'Sin nombre'}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  poiList: {
    maxHeight: 150,
    marginBottom: 10,
  },
  poiItem: {
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  poiName: {
    fontSize: 14,
    color: '#222',
  },
});
