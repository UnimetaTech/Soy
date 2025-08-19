/**
 * @file LocationModal.tsx
 * @description Modal que muestra la ubicación del usuario en un mapa interactivo (Leaflet dentro de WebView)
 * y una lista de puntos de interés (POIs) cercanos. Permite centrar el mapa en el usuario,
 * navegar a un POI seleccionado y trazar la ruta.
 *
 * @module Components/LocationModal
 */
import React, { useRef } from 'react';
import { StyleSheet, Modal, View, ActivityIndicator } from 'react-native';
import { Card, Button } from '@ui-kitten/components';
import type { WebView as WebViewType } from 'react-native-webview';
import { WebView } from 'react-native-webview';
import Text from '@/components/ui/Text';
import { POIList } from './PoiList';
import { POI, usePOIs } from '../../hooks/usePOIS';

interface LocationModalProps {
  /** Controla la visibilidad del modal */
  visible: boolean;
  /** Coordenadas actuales del usuario */
  location: { latitude: number; longitude: number };
  /** Callback para cerrar el modal */
  onClose: () => void;
}
/**
 * `LocationModal` presenta:
 * - Un mapa centrado en la ubicación del usuario usando Leaflet.
 * - Marcadores de POIs obtenidos con `usePOIs`.
 * - Un botón para cerrar el modal.
 *
 * @param visible - Si es `true`, muestra el modal.
 * @param location - Latitud y longitud del usuario.
 * @param onClose - Función para cerrar el modal.
 */
export const LocationModal: React.FC<LocationModalProps> = ({
  visible,
  location,
  onClose,
}) => {
  // Hook para obtener POIs cercanos y estado de carga
  const { pois, loading } = usePOIs(visible, location, 2000);
  // Referencia al WebView para enviarle mensajes (ruta POI)
  const webviewRef = useRef<WebViewType>(null);

  /**
   * Envía un mensaje al WebView para centrar y trazar ruta al POI seleccionado.
   *
   * @param poi - Punto de interés seleccionado.
   */
  const handlePressPOI = (poi: POI) => {
    const payload = JSON.stringify({ id: poi.id, lat: poi.lat, lon: poi.lon });
    webviewRef.current?.postMessage(payload);
  };

  // URL del icono de usuario en el mapa
  const userIconUrl = 'https://cdn-icons-png.flaticon.com/512/684/684908.png';

  // HTML con Leaflet y Leaflet Routing Machine, inyectado en el WebView
  const leafletHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
        <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css"/>
        <link rel="stylesheet" href="https://unpkg.com/leaflet-routing-machine/dist/leaflet-routing-machine.css" />
        <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
        <script src="https://unpkg.com/leaflet-routing-machine/dist/leaflet-routing-machine.min.js"></script>
        <style>
          html, body, #map { margin:0; padding:0; height:100%; width:100% }
          #center-button {
            position: absolute; top: 10px; right: 10px; z-index:1000;
            background-color:white; border:2px solid #47B6FF; border-radius:50%;
            width:40px; height:40px; display:flex; align-items:center; justify-content:center;
            font-size:20px; cursor:pointer;
          }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <div id="center-button">📍</div>
        <script>
          const userLat = ${location.latitude}, userLon = ${location.longitude};
          const map = L.map('map').setView([userLat, userLon], 14);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
          }).addTo(map);

          const userIcon = L.icon({ iconUrl: '${userIconUrl}', iconSize:[36,36], iconAnchor:[18,36], popupAnchor:[0,-30] });
          const you = L.marker([userLat, userLon], { icon: userIcon }).addTo(map).bindPopup('Tú estás aquí').openPopup();

          const markers = {}, pois = ${JSON.stringify(pois)};
          pois.forEach(p => {
            const m = L.marker([p.lat, p.lon]).addTo(map).bindPopup(p.tags.name || 'Sin nombre');
            markers[p.id] = m;
          });

          let routeControl = null;
          document.addEventListener('message', e => {
            try {
              const data = JSON.parse(e.data);
              if (markers[data.id]) {
                map.setView([data.lat, data.lon], 16);
                markers[data.id].openPopup();
                if (routeControl) map.removeControl(routeControl);
                routeControl = L.Routing.control({
                  waypoints: [L.latLng(userLat, userLon), L.latLng(data.lat, data.lon)],
                  lineOptions:{ styles:[{ color:'#47B6FF', weight:4 }] },
                  createMarker:()=>null, addWaypoints:false, draggableWaypoints:false,
                  fitSelectedRoutes:true, show:false, collapsible:false, routeWhileDragging:false
                }).addTo(map);
                document.querySelector('.leaflet-routing-container')?.setAttribute('style', 'display:none');
              }
            } catch(err) {
              console.error('Mensaje inválido:', e.data);
            }
          });

          document.getElementById('center-button').addEventListener('click', () => {
            map.setView([userLat, userLon], 16);
            you.openPopup();
          });
        </script>
      </body>
    </html>
  `;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <Card disabled style={styles.card}>
          {/* Título del modal */}
          <Text category="h6" style={styles.title}>Tu ubicación actual</Text>

          {/* Contenedor del mapa */}
          <View style={styles.mapContainer}>
            <WebView
              ref={webviewRef}
              originWhitelist={['*']}
              source={{ html: leafletHTML }}
              style={styles.webview}
            />
            {loading && (
              <ActivityIndicator style={StyleSheet.absoluteFill} size="large" color="#47B6FF" />
            )}
          </View>
          {/* Lista de POIs */}
          <Text style={styles.subtitle}>Lugares cercanos</Text>
          <POIList pois={pois} onPressPOI={handlePressPOI} />
          {/* Botón de cierre */}
          <Button style={styles.button} status="basic" appearance="filled" onPress={onClose}>
            {() => <Text style={{ color: 'black', fontWeight: 'bold' }}>Cerrar</Text>}
          </Button>
        </Card>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
  },
  card: {
    width: '90%',
    alignSelf: 'center',
    padding: 10,
    maxHeight: '90%',
  },
  title: {
    marginBottom: 10,
    textAlign: 'center',
  },
  mapContainer: {
    width: '100%',
    height: 300,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  subtitle: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  button: {
    backgroundColor: '#47B6FF',
    borderWidth: 2,
    borderColor: '#000',
  },
});
