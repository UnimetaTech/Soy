/**
 * @file Consejos.tsx
 * @description Pantalla de Consejos que muestra una serie de recomendaciones o tips informativos para el usuario. Se estructura con un encabezado, un contenedor desplazable y contenido reutilizable.
 *
 * @module Screens/Consejos
 */

import React from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import { Layout } from '@ui-kitten/components';

import ConsejosContent from "@/components/Tips/ui/Tips";
import { ScreenContainer } from "@/components/ui/ScreenBack";
import Header from "@/components/ui/Headersection";

/**
 * Pantalla `Consejos` que presenta información útil a los usuarios, como tips o sugerencias.
 * Se compone de un encabezado estático, seguido por contenido desplazable.
 */
export default function Consejos() {
  return (
    <Layout style={styles.container}>
      <ScreenContainer>
        <Header />
        <ScrollView>
          <View style={styles.content}>
            <ConsejosContent />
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
  content: {
    alignItems: "center",
    justifyContent: "flex-start",
    width: "100%",
    marginTop: 20,
    marginBottom: 20,
  },
});
