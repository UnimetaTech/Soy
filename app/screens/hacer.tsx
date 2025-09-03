/**
 * @file Aprende.tsx
 * @description Pantalla sencilla de tipo placeholder que presenta un título centrado dentro de un layout estilizado.
 * Pensada como estructura base para futuras funcionalidades dentro de la sección de aprendizaje o interacción.
 *
 * @module Screens/Aprende
 */

import React from "react";
import { Layout } from '@ui-kitten/components';

import { ScreenContainer } from "@/components/ui/ScreenBack";
import Text from "@/components/ui/Text";

/**
 * Pantalla `Aprende` que sirve como vista inicial o placeholder.
 * Muestra un texto centrado utilizando los estilos de UI Kitten.
 */
export default function Aprende() {
  return (
    <ScreenContainer>
      <Layout style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        {/* Título principal de la pantalla */}
        <Text category="h1">Hacer</Text>
      </Layout>
    </ScreenContainer>
  );
}
