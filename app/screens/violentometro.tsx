/**
 * @file ViolentometroScreen.tsx
 * @description Pantalla principal que muestra el Violentómetro, una herramienta visual para identificar niveles de violencia.
 * Incluye un encabezado general y una sección desplazable donde se presenta el componente Violentómetro.
 *
 * @module Screens/Violentometro
 */

import React from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import { Layout } from '@ui-kitten/components';

import Header from "@/components/ui/Headersection";
import { ScreenContainer } from "@/components/ui/ScreenBack";
import { Violentometer } from "@/components/Violentometer/ui/Violentometer";

/**
 * Componente principal de la pantalla del Violentómetro.
 * Contiene un encabezado y un scroll con el contenido visual del Violentómetro,
 * envueltos en un layout estilizado y dentro de un contenedor con navegación integrada.
 */
export default function ViolentometroScreen() {
  return (
    <Layout style={styles.container}>
      <ScreenContainer>
        {/* Encabezado de la sección */}
        <Header />

        {/* Contenido desplazable que incluye el Violentómetro */}
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.content}>
            <Violentometer />
          </View>
        </ScrollView>
      </ScreenContainer>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    width: "100%",
    marginTop: 40,
  },
});
