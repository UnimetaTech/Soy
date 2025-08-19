/**
 * @file Carousel.tsx
 * @description Componente de carrusel que muestra frases motivacionales de forma aleatoria. 
 * Permite navegar entre ítems con animaciones de transición y botones de flecha.
 *
 * @module Components/Carousel
 */

import React, { useEffect, useState, useRef } from "react";
import { View, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import Text from "@/components/ui/Text";
import { Layout, ViewPager } from "@ui-kitten/components";
import { CarouselItems } from "../Constants/carousel";

interface CarouselProps {
  /** Índice del ítem actualmente visible */
  selectedIndex: number;
  /** Setter para cambiar el índice seleccionado */
  setSelectedIndex: (index: number) => void;
  /** Función para determinar si cargar el contenido de un índice (optimización) */
  shouldLoadComponent: (index: number) => boolean;
}

/**
 * Mezcla aleatoriamente los elementos de un arreglo usando algoritmo Fisher–Yates.
 *
 * @param array - Arreglo de elementos a mezclar.
 * @returns Nuevo arreglo mezclado.
 */
const shuffleArray = <T,>(array: T[]): T[] => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

/**
 * `Carousel` renderiza un ViewPager con ítems mezclados al azar y botones de navegación.
 * Controla el estado de animación para evitar transiciones superpuestas.
 *
 * @param selectedIndex - Índice del ítem actualmente visible.
 * @param setSelectedIndex - Función para actualizar el índice seleccionado.
 * @param shouldLoadComponent - Callback para decidir si renderizar el contenido de un índice.
 */
export const Carousel: React.FC<CarouselProps> = ({
  selectedIndex,
  setSelectedIndex,
  shouldLoadComponent,
}) => {
  const [shuffled, setShuffled] = useState<{ text: string }[]>([]);
  const [animating, setAnimating] = useState(false);
  const animationDuration = 200;
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Mezclar elementos al montar
  useEffect(() => {
    setShuffled(shuffleArray(CarouselItems));
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  /**
   * Navega al ítem anterior, con bloqueo durante la animación.
   */
  const goPrevious = () => {
    if (animating) return;
    setAnimating(true);
    const prev = (selectedIndex - 1 + shuffled.length) % shuffled.length;
    setSelectedIndex(prev);
    timeoutRef.current = setTimeout(() => setAnimating(false), animationDuration + 50);
  };

  /**
   * Navega al siguiente ítem, con bloqueo durante la animación.
   */
  const goNext = () => {
    if (animating) return;
    setAnimating(true);
    const next = (selectedIndex + 1) % shuffled.length;
    setSelectedIndex(next);
    timeoutRef.current = setTimeout(() => setAnimating(false), animationDuration + 50);
  };

  return (
    <View style={styles.carouselWrapper}>
      {/* Contenedor principal del ViewPager */}
      <ViewPager
        selectedIndex={selectedIndex}
        onSelect={setSelectedIndex}
        shouldLoadComponent={shouldLoadComponent}
        animationDuration={animationDuration}
        style={styles.viewPager}
      >
        {shuffled.map((item, index) => (
          <Layout key={index} style={styles.slide} level="2">
            <ScrollView
              contentContainerStyle={styles.scrollContainer}
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.slidetitle}>¡SONRÍE HOY!</Text>
              <Text style={styles.carouselText}>{item.text}</Text>
            </ScrollView>
          </Layout>
        ))}
      </ViewPager>

      {/* Botones de flecha para navegación manual */}
      <View style={styles.arrowContainer}>
        <TouchableOpacity
          onPress={goPrevious}
          disabled={animating}
          style={styles.arrowButton}
        >
          <Text style={styles.arrowText}>◀</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={goNext}
          disabled={animating}
          style={styles.arrowButton}
        >
          <Text style={styles.arrowText}>▶</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  carouselWrapper: {
    width: "100%",
    height: "75%",
    paddingHorizontal: 2,
    justifyContent: "center",
  },
  viewPager: {
    flex: 1,
  },
  slide: {
    flex: 1,
    backgroundColor: "#2F9FE9",
    borderRadius: 16,
    borderWidth: 2,
    padding: 12,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  slidetitle: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.4)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  carouselText: {
    fontSize: 14,
    color: "#000",
    textAlign: "justify",
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderRadius: 10,
  },
  arrowContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
    gap: 20,
  },
  arrowButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderColor: "#000",
    borderWidth: 2,
    borderRadius: 100,
    marginBottom: 10,
    backgroundColor: "#fb80c9",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  arrowText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
  },
});
