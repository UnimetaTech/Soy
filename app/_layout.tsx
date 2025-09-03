/**
 * @file RootLayout.tsx
 * @description Configuración principal de la aplicación. Define el layout raíz con soporte para temas,
 * navegación, actualización OTA, fuentes personalizadas y pantalla de bienvenida personalizada (splash screen).
 *
 * @module App/RootLayout
 */

import { useEffect, useState } from "react";
import { Platform, Alert } from "react-native";
import { ApplicationProvider } from "@ui-kitten/components/theme/application/applicationProvider.component";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import * as eva from "@eva-design/eva";
import * as SystemUI from "expo-system-ui";
import * as NavigationBar from "expo-navigation-bar";
import * as Updates from "expo-updates";

import CustomSplashScreen from "@/components/ui/SplashScreen";
import { useColorScheme } from "@/hooks/Colors/useColorScheme";

import "react-native-reanimated";

/**
 * `RootLayout` es el componente principal que inicializa la estructura base de la app.
 * Controla el sistema de navegación, fuentes, tema visual, barra de estado y actualizaciones OTA.
 */
export default function RootLayout() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });
  const colorScheme = useColorScheme();

  /**
   * Configura la interfaz de usuario del sistema para Android.
   * Oculta y transparenta la barra de navegación inferior.
   */
  useEffect(() => {
    if (Platform.OS === "android") {
      SystemUI.setBackgroundColorAsync("transparent");
      NavigationBar.setBackgroundColorAsync("transparent");
      NavigationBar.setVisibilityAsync("hidden");
      NavigationBar.setBehaviorAsync("overlay-swipe");
    }
  }, []);

  /**
   * Verifica si hay actualizaciones OTA disponibles.
   * Si las hay, las descarga y recarga la app con los nuevos cambios.
   */
  const checkAndApplyUpdates = async () => {
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        Alert.alert(
          "Actualización disponible",
          "La app se actualizará ahora para aplicar los últimos cambios.",
          [{ text: "OK", onPress: () => Updates.reloadAsync() }],
          { cancelable: false }
        );
      }
    } catch (e) {
      console.log("Error buscando actualizaciones OTA:", e);
    }
  };

  /**
   * Maneja el fin de la animación del splash personalizado.
   * Activa la app solo si no se canceló y luego verifica actualizaciones.
   *
   * @param isCancelled - Indica si se canceló la animación del splash.
   */
  const handleSplashFinish = (isCancelled: boolean) => {
    if (!isCancelled) {
      setIsAppReady(true);
      checkAndApplyUpdates();
    }
  };

  // Muestra la pantalla de splash hasta que las fuentes estén cargadas y la app esté lista
  if (!loaded || !isAppReady) {
    return <CustomSplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <ApplicationProvider {...eva} theme={eva.light}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="screens/violentometro" options={{ headerShown: false }} />
          <Stack.Screen name="screens/acerca" options={{ headerShown: false }} />
          <Stack.Screen name="screens/fechas" options={{ headerShown: false }} />
          <Stack.Screen name="screens/testimonios" options={{ headerShown: false }} />
          <Stack.Screen name="screens/hacer" options={{ headerShown: false }} />
          <Stack.Screen name="screens/consejos" options={{ headerShown: false }} />
          <Stack.Screen name="screens/perfil" options={{ headerShown: false }} />
          <Stack.Screen name="screens/compartir" options={{ headerShown: false }} />
          <Stack.Screen name="screens/cuentanos" options={{ headerShown: false }} />
        </Stack>
        <StatusBar hidden translucent />
      </ThemeProvider>
    </ApplicationProvider>
  );
}
