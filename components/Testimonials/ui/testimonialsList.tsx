/**
 * @file TestimonioList.tsx
 * @description Componente que renderiza una lista de tarjetas de testimonio.
 * Al pulsar sobre una tarjeta, muestra un modal con el testimonio completo.
 *
 * @module Components/TestimonioList
 */

import React, { useState } from "react";
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  Dimensions,
} from "react-native";
import { testimoniosData } from "../constants/testimonialData";
import TestimonioCard from "./testimonialCard";
import TestimonioModal from "./testimonialModal";

type Testimonio = {
  /** Identificador único del testimonio */
  id: number;
  /** Nombre de la persona que da el testimonio */
  name: string;
  /** Imagen/avatar asociado al testimonio */
  image: any;
  /** Texto completo del testimonio */
  description: string;
};

const { width } = Dimensions.get("window");

/**
 * `TestimonioList` muestra una lista scrollable de `TestimonioCard`.
 * Mantiene el testimonio seleccionado en estado y abre `TestimonioModal`
 * para mostrar los detalles al pulsar sobre una tarjeta.
 *
 * @returns {JSX.Element} Lista de testimonios con modal de detalle
 */
const TestimonioList = (): JSX.Element => {
  /** Testimonio actualmente seleccionado o `null` si ninguno */
  const [selected, setSelected] = useState<Testimonio | null>(null);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {testimoniosData.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => setSelected(item)}
            style={({ pressed }) => [
              styles.itemWrapper,
              pressed && styles.itemPressed,
            ]}
          >
            <TestimonioCard
              image={item.image}
              name={item.name}
              description={item.description}
            />
          </Pressable>
        ))}
      </ScrollView>

      {/* Modal que muestra el testimonio completo */}
      <TestimonioModal
        visible={selected !== null}
        onClose={() => setSelected(null)}
        testimonio={selected}
      />
    </View>
  );
};

export default TestimonioList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 28,
    backgroundColor: "#F5F7FA",
  },
  scrollContent: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  itemWrapper: {
    borderWidth: 2,
    width: width - 32,
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  itemPressed: {
    opacity: 0.8,
  },
});
