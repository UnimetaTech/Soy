/**
 * @file usePopup.ts
 * @description Hook personalizado para mostrar un popup animado con un mensaje emergente.
 * Gestiona la animación de entrada/salida y el texto del popup.
 *
 * @module Hooks/usePopup
 */

import { useRef, useState } from 'react';
import { Animated } from 'react-native';

/**
 * Hook `usePopup` que proporciona:
 * - `popupLabel`: Texto a mostrar en el popup (o null si no hay).
 * - `popupAnim`: Valor animado (0 a 1) para interpolar opacidad/posición.
 * - `showPopup(label)`: Función para disparar la animación y mostrar el popup con el texto dado.
 *
 * Uso típico:
 * ```ts
 * const { popupLabel, popupAnim, showPopup } = usePopup();
 * // ...
 * showPopup("Mensaje de ejemplo");
 * ```
 */
export const usePopup = () => {
  /** Valor animado para controlar la animación de entrada/salida */
  const popupAnim = useRef(new Animated.Value(0)).current;
  /** Estado del texto del popup; `null` oculta el popup */
  const [popupLabel, setPopupLabel] = useState<string | null>(null);

  /**
   * Dispara la animación de mostrar el popup con el texto especificado.
   * La secuencia es:
   * 1. Entrada (opacidad de 0 a 1 en 300ms)
   * 2. Espera (1800ms)
   * 3. Salida (opacidad de 1 a 0 en 300ms)
   * Al finalizar, borra el texto (`popupLabel = null`).
   *
   * @param label - Texto a mostrar en el popup.
   */
  const showPopup = (label: string) => {
    setPopupLabel(label);
    popupAnim.setValue(0);
    Animated.sequence([
      Animated.timing(popupAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(1800),
      Animated.timing(popupAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => setPopupLabel(null));
  };

  return { popupLabel, popupAnim, showPopup };
};
