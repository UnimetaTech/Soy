/**
 * @file Violentometer.tsx
 * @description Componente principal que renderiza el "Violentómetro" interactivo.
 *  - Usa un termómetro con secciones codificadas por color.
 *  - Permite arrastrar un marcador para indicar el nivel de violencia.
 *  - Muestra listas de comportamientos por sección y un indicador con etiqueta.
 *
 * @module Components/Violentometer
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import Text from '@/components/ui/Text';

import {
  YELLOW_ITEMS,
  ORANGE_ITEMS,
  RED_ITEMS,
  SECTION_HEIGHT,
  THERM_WIDTH,
  THERM_HEIGHT,
  MARKER_BOX_HEIGHT,
  MARKER_CONTAINER_MARGIN,
} from '../Constants/constants';
import { useViolentometer } from '../hooks/useViolentometer';
import { Marker } from './Marker';
import { ListSection } from './Listsection';
import { ThermometerSection } from './Thermometersection';


/**
 * Ancho horizontal máximo del conector entre marcador y termómetro.
 * Calculado como la mitad del termómetro más el margen del contenedor.
 */
const CONNECTOR_WIDTH = MARKER_CONTAINER_MARGIN + THERM_WIDTH / 2;

/**
 * `Violentometer` muestra un termómetro de violencia interactivo.
 *
 * - Obtiene del hook `useViolentometer` los handlers y estados del nivel.
 * - Dibuja el termómetro con secciones base y overlay degradado.
 * - Coloca listas de comportamientos según cada sección.
 * - Renderiza un marcador arrastrable con etiqueta y color dinámicos.
 *
 * @returns {JSX.Element} Componente de violentómetro.
 */
export const Violentometer = (): JSX.Element => {
  const {
    panHandlers,
    bottomOffset,
    overlayHeight,
    overlayColor,
    overlayLabel,
  } = useViolentometer();

  // Invertimos el gradiente base para dar efecto visual de termómetro
  const display = [...overlayColor].reverse();

  return (
    <View>
      {/* Título principal */}
      <Text category="h1" appearance="primary" style={styles.title}>
        Violentómetro
      </Text>

      <View style={styles.border}>
        <View style={styles.wrapper}>

          {/* Conector del marcador */}
          <View
            style={[
              styles.connector,
              {
                top: -bottomOffset + MARKER_BOX_HEIGHT * 8.8,
                left: -CONNECTOR_WIDTH,
                width: CONNECTOR_WIDTH + 30,
                backgroundColor: overlayColor,
              },
            ]}
          >
            <View style={styles.connectorShadow} />
          </View>

          {/* Termómetro con secciones base y overlay degradado */}
          <View style={styles.thermometer}>
            {display.map((color, i) => (
              <View
                key={i}
                style={[styles.sectionBase, { backgroundColor: color, opacity: 0.3 }]}
              />
            ))}
            <ThermometerSection height={overlayHeight} />
          </View>

          {/* Listas de comportamientos por sección */}
          <ListSection
            items={YELLOW_ITEMS}
            containerStyle={[styles.listContainer, { bottom: 0 }]}
          />
          <ListSection
            items={ORANGE_ITEMS}
            containerStyle={[styles.listContainer, { bottom: SECTION_HEIGHT }]}
          />
          <ListSection
            items={RED_ITEMS}
            containerStyle={[styles.listContainer, { bottom: SECTION_HEIGHT * 2 }]}
          />

          {/* Marcador arrastrable con etiqueta */}
          <Marker
            panHandlers={panHandlers}
            bottomOffset={bottomOffset - 20}
            overlayColor={overlayColor}
            overlayLabel={overlayLabel}
          />

        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    borderBottomWidth: 4,
    borderBottomColor: '#000',
    paddingBottom: 2,
    textAlign: 'center',
  },
  border: {
    borderWidth: 2,
    borderColor: '#000',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 80,
    alignSelf: 'center',
  },
  wrapper: {
    width: THERM_WIDTH,
    height: THERM_HEIGHT,
    position: 'relative',
  },
  connector: {
    position: 'absolute',
    height: 8,
    borderWidth: 2,
    borderRadius: 10,
    zIndex: 5,
    borderColor: '#000',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 4,
    overflow: 'hidden',
  },
  connectorShadow: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  thermometer: {
    flex: 1,
    width: '100%',
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#000',
    overflow: 'hidden',
    position: 'relative',
  },
  sectionBase: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: SECTION_HEIGHT,
  },
  listContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 14,
    justifyContent: 'center',
  },
});
