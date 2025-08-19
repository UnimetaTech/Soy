/**
 * @file useViolentometer.ts
 * @description Hook personalizado que gestiona la interacción con un termómetro de violencia:
 *   - Detecta gestos de arrastre vertical para ajustar el nivel.
 *   - Persiste la posición del termómetro en AsyncStorage.
 *   - Calcula color, etiqueta y altura del overlay según la sección.
 *
 * @module Hooks/useViolentometer
 */

import { useEffect, useRef, useState } from 'react';
import { PanResponder, PanResponderInstance } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  SECTION_COLORS,
  SECTION_LABELS,
  THERM_HEIGHT,
  SECTION_HEIGHT,
  NUM_SECTIONS,
} from '../Constants/constants';

const STORAGE_KEY = '@violentometer_offset';

/**
 * useViolentometer
 *
 * Proporciona los manejadores de gesto y estados necesarios para un termómetro de violencia.
 *
 * @returns {Object} Objeto con propiedades:
 *  - panHandlers: Manejadores de pan para asociar a la vista interactiva.
 *  - bottomOffset: Desplazamiento vertical actual del control.
 *  - overlayHeight: Altura del overlay que representa el nivel.
 *  - overlayColor: Color de la sección activa.
 *  - overlayLabel: Etiqueta descriptiva de la sección activa.
 */
export function useViolentometer(): {
  panHandlers: PanResponderInstance['panHandlers'];
  bottomOffset: number;
  overlayHeight: number;
  overlayColor: string;
  overlayLabel: string;
} {
  /** Offset actual del termómetro (en px desde la base) */
  const [bottomOffset, setBottomOffset] = useState<number>(0);
  const loaded = useRef(false);
  const gestureStart = useRef<number>(0);
  const offsetRef = useRef<number>(0);

  // Carga inicial del offset persistido
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(saved => {
      if (saved !== null) {
        const off = parseFloat(saved);
        setBottomOffset(off);
        offsetRef.current = off;
        gestureStart.current = off;
      }
      loaded.current = true;
    });
  }, []);

  // Persiste cambios en bottomOffset y sincroniza ref
  useEffect(() => {
    offsetRef.current = bottomOffset;
    if (loaded.current) {
      AsyncStorage.setItem(STORAGE_KEY, bottomOffset.toString());
    }
  }, [bottomOffset]);

  // Configura el PanResponder para arrastrar verticalmente
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => loaded.current,
      onMoveShouldSetPanResponder: () => loaded.current,
      onPanResponderGrant: () => {
        gestureStart.current = offsetRef.current;
      },
      onPanResponderMove: (_e, gestureState) => {
        let newOffset = gestureStart.current - gestureState.dy;
        newOffset = Math.max(0, Math.min(newOffset, THERM_HEIGHT));
        setBottomOffset(newOffset);
      },
      onPanResponderRelease: () => {
        gestureStart.current = offsetRef.current;
      },
    })
  ).current;

  /** Altura efectiva del overlay (limitada a THERM_HEIGHT) */
  const overlayHeight = Math.min(bottomOffset, THERM_HEIGHT);

  // Determina índice de sección según la altura del overlay
  let idx = Math.min(
    Math.floor(overlayHeight / SECTION_HEIGHT),
    NUM_SECTIONS - 1
  );
  let overlayColor = SECTION_COLORS[idx];
  let overlayLabel = SECTION_LABELS[idx];

  // Caso especial: sin violencia
  if (overlayHeight === 0) {
    overlayColor = '#FFFFFF';
    overlayLabel = 'Sin violencia';
  }

  return {
    panHandlers: panResponder.panHandlers,
    bottomOffset,
    overlayHeight,
    overlayColor,
    overlayLabel,
  };
}
