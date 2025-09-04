/**
 * @file useLocationModal.ts
 * @description Hook personalizado para solicitar permisos de ubicación, obtener coordenadas actuales,
 * y controlar la visibilidad de un modal basado en la ubicación.
 *
 * @module Hooks/useLocationModal
 */

import { useState, useCallback } from 'react';
import { Platform } from 'react-native';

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
  const [visible, setVisible] = useState(false);
  const [location, setLocation] = useState<Coordinates>({ latitude: 4.60971, longitude: -74.08175 });
  const [error, setError] = useState<string | null>(null);

  const open = useCallback(async () => {
    try {
      if (Platform.OS === 'web') {
        if (!('geolocation' in navigator)) throw new Error('Geolocalización no soportada en este navegador.');
        await new Promise<void>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              setLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
              resolve();
            },
            (err) => reject(new Error(err?.message || 'No se pudo obtener la ubicación en web.')),
            { enableHighAccuracy: true, timeout: 10000 }
          );
        });
        setVisible(true);
        return;
      }
      const Location = await import('expo-location');
      console.log('Location', Location);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') throw new Error('Permiso de ubicación denegado');

      const pos = await Location.getCurrentPositionAsync({ accuracy: 3 });
      setLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      setVisible(true);
    } catch (e: any) {
      setError(e?.message ?? 'Error de geolocalización');
    }
  }, []);

  const close = useCallback(() => { setVisible(false); setError(null); }, []);

  return { visible, location, error, open, close };
}

