/**
 * @file BottomButtons.tsx
 * @description Conjunto de botones inferiores que navegan a las principales secciones de la app.
 * Cada botón muestra un gradiente, un icono y un texto, y despliega una animación con pulsación.
 *
 * @module Components/BottomButtons
 */

import React, { useState, useCallback, useRef } from "react";
import { StyleSheet, Pressable } from "react-native";
import { Image } from 'expo-image';
import { Layout } from '@ui-kitten/components';
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import Text from "@/components/ui/Text";
import { BottomButtonImages } from "../Constants/bottomButtons";

type Route =
  | "/screens/violentometro"
  | "/screens/fechas"
  | "/screens/consejos"
  | "/screens/acerca"
  | "/screens/testimonios";

/**
 * `BottomButtons` renderiza tres filas de botones con iconos y gradientes.
 * Al presionar, navega a la ruta correspondiente usando `expo-router`.
 */
export const BottomButtons: React.FC = () => {
  const router = useRouter();
  const { termometro, calendario, bombillo, leer, buscar } = BottomButtonImages;
  const [imagesLoaded, setImagesLoaded] = useState<{ [key: string]: boolean }>({});
  const imagesLoadedRef = useRef<{ [key: string]: boolean }>({});

  const handleImageLoad = useCallback((imageKey: string) => {
    console.log('imageKey', imageKey);
    if (!imagesLoadedRef.current[imageKey]) {
      imagesLoadedRef.current[imageKey] = true;
      setImagesLoaded(prev => ({ ...prev, [imageKey]: true }));
    }
  }, []);

  /**
   * Navega a la ruta indicada y mide el tiempo de navegación.
   *
   * @param route - Ruta en la que se quiere navegar.
   */
  const navigateWithTiming = async (route: Route) => {
    const start = Date.now();
    try {
      await router.push(route);
    } catch {
      // Manejar errores de navegación si es necesario
    }
    const duration = Date.now() - start;
    // Opcional: registrar duration
  };

  /**
   * Renderiza un solo botón de navegación.
   *
   * @param icon - Imagen a mostrar.
   * @param label - Texto descriptivo.
   * @param gradientColors - Colores para el gradiente.
   * @param route - Ruta de navegación al pulsar.
   */
  const NavButton = ({
    icon,
    label,
    gradientColors,
    route,
    imageKey,
  }: {
    icon: any;
    label: string;
    gradientColors: [string, string];
    route: Route;
    imageKey: string;
  }) => (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      onPressIn={() => navigateWithTiming(route)}
      android_ripple={{ color: "rgba(0,0,0,0.1)" }}
      pressRetentionOffset={20}
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.squareBackground}
      >
        <Image
          style={styles.image}
          source={icon}
          contentFit="contain"
          transition={100}
          onLoad={() => handleImageLoad(imageKey)}
          cachePolicy="memory-disk"
        />
      </LinearGradient>
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );

  return (
    <>
      <Layout style={styles.row}>
        <NavButton
          icon={termometro}
          label="Violentómetro"
          gradientColors={["rgba(219, 244, 78, 0.5)", "rgba(255, 27, 27, 0.5)"]}
          route="/screens/violentometro"
          imageKey="termometro"
        />
        <NavButton
          icon={calendario}
          label="Fechas especiales"
          gradientColors={["rgba(49, 167, 251, 0.5)", "rgba(252, 90, 149, 0.5)"]}
          route="/screens/fechas"
          imageKey="calendario"
        />
      </Layout>

      <Layout style={styles.row}>
        <NavButton
          icon={bombillo}
          label="Consejos profesionales"
          gradientColors={["rgba(255, 216, 143, 0.5)", "rgba(181, 232, 224, 0.5)"]}
          route="/screens/consejos"
          imageKey="bombillo"
        />
        <NavButton
          icon={buscar}
          label="Sobre la App"
          gradientColors={["rgba(221, 87, 145, 0.5)", "rgba(255, 208, 100, 0.5)"]}
          route="/screens/acerca"
          imageKey="buscar"
        />
      </Layout>

      <Layout style={styles.row}>
        <NavButton
          icon={leer}
          label="Testimonios e historias"
          gradientColors={["rgba(242, 231, 149, 0.5)", "rgba(131, 84, 218, 0.5)"]}
          route="/screens/testimonios"
          imageKey="leer"
        />
      </Layout>
    </>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  button: {
    width: "48%",
    height: 130,
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 10,
    paddingBottom: 20,
    overflow: "hidden",
    backgroundColor: "#FFF",
  },
  buttonPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.8,
  },
  squareBackground: {
    width: "90%",
    height: "65%",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#000",
  },
  image: {
    width: "90%",
    height: "60%",
    resizeMode: "contain",
  },
  text: {
    fontSize: 13,
    color: "#000",
    textAlign: "center",
    maxWidth: "90%",
    marginTop: 8,
  },
});
