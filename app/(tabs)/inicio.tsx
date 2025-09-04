/**
 * @file Inicio.tsx
 * @description Pantalla de bienvenida/interfaz inicial del sistema.
 * Esta pantalla muestra un carrusel interactivo, botones de navegación rápida, 
 * un botón de menú lateral (modal), y selector de imagen para personalización.
 *
 * Es una de las primeras interfaces que ve el usuario tras iniciar la app,
 * y combina branding, navegación y personalización.
 *
 * @module Screens/Inicio
 */

import * as eva from '@eva-design/eva';
import { ApplicationProvider } from '@ui-kitten/components';
import React, { useState } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
} from "react-native";
import { Image } from 'expo-image';
import { BottomButtons, Carousel, ImageSelector, ModalList } from "@/components/Initialize";
import { FontAwesome6 } from "@expo/vector-icons";

/**
 * Componente principal de la pantalla de inicio.
 * Utiliza imagen de fondo, carrusel de contenidos, botones de navegación inferiores
 * y un botón de menú que abre un modal de navegación extendido.
 */
export default function Inicio() {
  const bgImage = require("@/assets/images/Banner.webp");
  const [bgImageLoaded, setBgImageLoaded] = useState(false);

  // Estado del índice seleccionado del carrusel
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Controla si un componente del carrusel debe cargarse (optimización)
  const shouldLoadComponent = (index: number): boolean => index === selectedIndex;

  // Control de visibilidad del modal de navegación
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ApplicationProvider {...eva} theme={eva.light}>
      {/* Configura la barra de estado en Android */}
      {Platform.OS === 'android' && (
        <StatusBar
          translucent
          backgroundColor="transparent"
          barStyle="dark-content"
        />
      )}

      <View style={styles.container}>
        {/* Modal de navegación que aparece al presionar el botón de menú */}
        <ModalList isVisible={modalVisible} onClose={() => setModalVisible(false)} />

        <SafeAreaView style={styles.safeArea}>
          {/* Sección superior con imagen de fondo y carrusel */}
          <View style={styles.topSection}>
            <Image
              source={bgImage}
              style={styles.backgroundImage}
              contentFit="contain"
              transition={400}
              onLoad={() => setBgImageLoaded(true)}
              placeholder={!bgImageLoaded ? bgImage : null}
              cachePolicy="memory-disk"
              priority="high"
            />

            <View style={styles.topButtonsContainer}>
              {/* Botón de menú que abre el modal lateral */}
              <TouchableOpacity style={styles.topButton} onPress={() => setModalVisible(true)}>
                <FontAwesome6 name="bars" size={28} color="#000000" />
              </TouchableOpacity>

              {/* Componente para seleccionar una imagen personalizada (perfil o preferencia) */}
              <ImageSelector />
            </View>

            {/* Carrusel de contenidos interactivos (educación, alertas, info, etc.) */}
            <Carousel
              selectedIndex={selectedIndex}
              setSelectedIndex={setSelectedIndex}
              shouldLoadComponent={shouldLoadComponent}
            />
          </View>

          {/* Sección inferior con botones de navegación rápida */}
          <View style={styles.bottomSection}>
            <BottomButtons />
          </View>
        </SafeAreaView>
      </View>
    </ApplicationProvider>
  );
}

/**
 * Estilos de la pantalla de inicio.
 * Define la disposición general de las secciones, bordes, fondo e interacción visual.
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#47B6FF", // Color institucional de fondo
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#47B6FF",
  },
  topSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 25,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  topButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  topButton: {
    width: 30,
    height: 30,
  },
  buttonImage: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  bottomSection: {
    flex: 2,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    marginTop: -2,
  },
});
