/**
 * @file usePOIs.ts
 * @description Hook personalizado que consulta puntos de interés (POIs) cercanos a una ubicación usando la API Overpass de OpenStreetMap.
 * Permite buscar hospitales, clínicas, comisarías, estaciones de bomberos y oficinas gubernamentales dentro de un radio dado.
 *
 * @module Hooks/usePOIs
 */

import { useEffect, useState } from 'react';

export interface POI {
  /** Identificador único del nodo OSM */
  id: number;
  /** Latitud del punto de interés */
  lat: number;
  /** Longitud del punto de interés */
  lon: number;
  /** Etiquetas asociadas al POI (por ejemplo, name, operator, etc.) */
  tags: { name: string; [key: string]: string };
}

/** Tipos de amenidades y oficinas a buscar en Overpass */
const SEARCH_TYPES = [
  { key: 'amenity', value: 'hospital' },
  { key: 'amenity', value: 'clinic' },
  { key: 'amenity', value: 'police' },
  { key: 'amenity', value: 'fire_station' },
  { key: 'office',   value: 'government' },
] as const;

/**
 * Construye una consulta Overpass para buscar nodos de los tipos definidos dentro de un radio alrededor
 * de una coordenada.
 *
 * @param lat - Latitud del centro de búsqueda.
 * @param lon - Longitud del centro de búsqueda.
 * @param radius - Radio de búsqueda en metros.
 * @returns Cadena de la consulta Overpass en formato de texto.
 */
function buildOverpassQuery(lat: number, lon: number, radius: number): string {
  const clauses = SEARCH_TYPES
    .map(t => `node["${t.key}"="${t.value}"](around:${radius},${lat},${lon});`)
    .join('\n');
  return `
    [out:json][timeout:25];
    (
      ${clauses}
    );
    out body;
  `;
}
/**
 * Hook `usePOIs` que gestiona la búsqueda de puntos de interés cercanos.
 *
 * @param visible - Booleano que indica si la consulta debe ejecutarse (por ejemplo, al mostrar un mapa).
 * @param location - Objeto con las propiedades `latitude` y `longitude` para el centro de búsqueda.
 * @param radius - Radio de búsqueda en metros (por defecto 2000 m).
 * @returns Un objeto con:
 *   - `pois`: Array de POIs encontrados.
 *   - `loading`: Booleano que indica si la solicitud está en curso.
 */
export function usePOIs(
  visible: boolean,
  location: { latitude: number; longitude: number },
  radius: number = 2000
) {
  const [pois, setPois] = useState<POI[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!visible) return;

    const query = buildOverpassQuery(location.latitude, location.longitude, radius);
    setLoading(true);

    fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'MiAppReactNative/1.0 (tucorreo@ejemplo.com)',
      },
      body: query,
    })
      .then(res => res.json())
      .then(json => {
        const elements: POI[] = json.elements.map((el: any) => ({
          id: el.id,
          lat: el.lat,
          lon: el.lon,
          tags: el.tags || {},
        }));
        setPois(elements);
      })
      .catch(err => console.warn('Error cargando POIs:', err))
      .finally(() => setLoading(false));
  }, [visible, location, radius]);

  return { pois, loading };
}
