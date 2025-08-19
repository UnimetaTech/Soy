/**
 * @file Testimonios.tsx
 * @description Pantalla principal para visualizar testimonios de usuarios o estudiantes.
 * Incorpora un encabezado general y una lista de testimonios personalizados.
 *
 * @module Screens/Testimonios
 */

import React from "react";
import { StyleSheet } from "react-native";
import { Layout } from "@ui-kitten/components";

import { ScreenContainer } from "@/components/ui/ScreenBack";
import Header from "@/components/ui/Headersection";
import TestimonioList from "@/components/Testimonials/ui/testimonialsList";

/**
 * Componente principal de la pantalla de testimonios.
 * Estructura visual que contiene un encabezado y la lista de testimonios,
 * envueltos en un layout estilizado y dentro de un contenedor con navegación integrada.
 */
export default function Testimonios() {
  return (
    <Layout style={styles.container}>
      <ScreenContainer>
        {/* Encabezado de la sección */}
        <Header />
        
        {/* Lista de testimonios renderizados dinámicamente */}
        <TestimonioList />
      </ScreenContainer>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC", // Color de fondo claro para mantener consistencia visual
  },
});
