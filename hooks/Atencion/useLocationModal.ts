/**
 * @file useLocationModal.ts
 * @description Hook personalizado para solicitar permisos de ubicación, obtener coordenadas actuales,
 * y controlar la visibilidad de un modal basado en la ubicación.
 *
 * @module Hooks/useLocationModal
 */

import { useState, useRef, useCallback } from 'react';
import * as Location from 'expo-location';

/**
 * Tipo de coordenadas geográficas.
 */
interface Coordinates {
  latitude: number;
  longitude: number;
}

/**
 * Hook `useLocationModal`.
 *
 * Gestiona:
 * - Solicitud de permisos de ubicación al usuario.
 * - Obtención de la posición actual con alta precisión.
 * - Estados para controlar la visibilidad de un modal.
 * - Manejo de errores si el permiso es denegado o falla la obtención.
 *
 * @returns {Object} Objetos y funciones para controlar el modal y la ubicación.
 * @property {boolean} visible - Indica si el modal de ubicación está visible.
 * @property {Coordinates} location - Coordenadas actuales (predeterminadas en Bogotá SI).
 * @property {string | null} error - Mensaje de error si ocurre alguno.
 * @property {() => Promise<void>} open - Función para solicitar permisos y abrir el modal.
 * @property {() => void} close - Función para cerrar el modal y limpiar errores.
 */
export function useLocationModal() {
  const [visible, setVisible] = useState<boolean>(false);
  const [location, setLocation] = useState<Coordinates>({ latitude: 4.60971, longitude: -74.08175 });
  const [error, setError] = useState<string | null>(null);

  /**
   * Solicita permisos de ubicación y obtiene la posición actual.
   * Si se concede, actualiza `location` y muestra el modal.
   * Si no, establece un mensaje de error.
   */
  const open = useCallback(async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Permiso de ubicación denegado');
      }
      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      setLocation({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
      setVisible(true);
    } catch (e: any) {
      setError(e.message);
    }
  }, []);

  /**
   * Cierra el modal y limpia cualquier mensaje de error.
   */
  const close = useCallback(() => {
    setVisible(false);
    setError(null);
  }, []);

  return { visible, location, error, open, close };
}
