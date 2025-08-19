/**
 * @file POIMarker.tsx
 * @description Componente que renderiza un marcador en el mapa para un Punto de Interés (POI).
 * Utiliza `react-native-maps` para posicionar el marcador según latitud y longitud, mostrando
 * un título basado en las etiquetas del POI.
 *
 * @module Components/POIMarker
 */

import React from 'react';
import { Marker } from 'react-native-maps';
import { POI } from '../../hooks/usePOIS';

type POIMarkerProps = {
  /** Objeto POI con coordenadas y etiquetas */
  poi: POI;
}

/**
 * `POIMarker` muestra un marcador en el mapa en la ubicación del POI.
 * El título se determina a partir de `tags.name`, o bien de otras etiquetas (`amenity`, `office`).
 *
 * @param poi - Punto de interés con propiedades `id`, `lat`, `lon` y `tags`.
 */
export const POIMarker: React.FC<POIMarkerProps> = ({ poi }) => {
  const title =
    poi.tags.name ||
    poi.tags.amenity ||
    poi.tags.office ||
    'Punto de interés';

  return (
    <Marker
      key={poi.id}
      coordinate={{ latitude: poi.lat, longitude: poi.lon }}
      title={title}
    />
  );
};
