/**
 * @file HomeScreen.tsx
 * @description Pantalla de inicio principal del sistema de prevención.
 * Esta pantalla da la bienvenida al usuario, muestra el branding institucional
 * y proporciona acceso al menú principal de funcionalidades.
 *
 * @module Screens/HomeScreen
 */

import React, { useState } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  SafeAreaView,
  ImageBackground,
} from "react-native";
import { Image } from 'expo-image';
import { ApplicationProvider } from '@ui-kitten/components';
import Text from '@/components/ui/Text';
import * as eva from '@eva-design/eva';
import { ListButton } from "@/components/Menu";

/**
 * Componente de pantalla de inicio del sistema.
 * Se encarga de mostrar el logotipo, una imagen de fondo decorativa,
 * mensajes de bienvenida y una lista de accesos (menú).
 */
export default function HomeScreen() {
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [bgLoaded, setBgLoaded] = useState(false);

  // Recursos gráficos: logo institucional y fondo decorativo del encabezado
  const logosoy = require("@/assets/images/Logo_Soy.webp");
  const topBg = require("@/assets/images/Menu_Soy.webp");

  return (
    <SafeAreaView style={styles.container}>
      {/* Sección superior con imagen de fondo y texto de bienvenida */}
      <ImageBackground source={topBg} style={styles.topSection} resizeMode="cover">
        <Image
          source={logosoy}
          style={styles.logo}
          contentFit="contain"
          transition={200}
          onLoad={() => setLogoLoaded(true)}
          placeholder={!logoLoaded ? require("@/assets/images/Logo_Soy.webp") : null}
          cachePolicy="memory-disk"
        />
        <Text style={styles.boldText}>Sistema de prevención</Text>
        <Text style={styles.normalText}>
          ¡Entra y disfruta de nuestra amplia gama de funciones!
        </Text>
      </ImageBackground>

      {/* Sección inferior con el menú de opciones */}
      <View style={styles.bottomSection}>
        <Text style={styles.subtitle}>MENÚ</Text>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
        // maxToRenderPerBatch={10}
        // windowSize={10}
        >
          {/* Componente que renderiza botones de navegación a funcionalidades */}
          <ListButton />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

/**
 * Estilos de la pantalla de inicio.
 * Define layout responsivo y visual coherente con el branding de la aplicación.
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#47B6FF', // Color institucional de fondo
  },
  topSection: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: "60%",
    height: "50%",
    resizeMode: 'contain',
  },
  boldText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
  normalText: {
    fontSize: 16,
    width: '60%',
    color: '#000000',
    textAlign: 'center',
  },
  bottomSection: {
    flex: 2,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderTopLeftRadius: 150,
    borderTopRightRadius: 150,
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 16,
  },
  scrollContent: {
    paddingBottom: 30,
  },
});
