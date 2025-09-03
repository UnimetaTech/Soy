/**
 * @file ConsejosContent.tsx
 * @description Componente que muestra una sección de consejos profesionales:
 *   - Imagen principal y texto introductorio.
 *   - Carrusel horizontal de tarjetas de consejo con animación de escala.
 *   - Paginación con indicadores dinámicos que resaltan el consejo activo.
 *
 * @module Components/ConsejosContent
 */

import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Image,
  Dimensions,
  Animated,
} from "react-native";
import Text from "@/components/ui/Text";
import { tipsData } from "../Constants/Tips";
import { ConsejosItem } from "./TipsItems";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

/** Ancho de cada tarjeta en el carrusel (75% de la pantalla) */
const ITEM_WIDTH = SCREEN_WIDTH * 0.75;

/** Espacio entre tarjetas en el carrusel */
const SPACING = 16;

/** Número máximo de indicadores ("dots") visibles en la paginación */
const MAX_VISIBLE_DOTS = 8;

/**
 * Componente `ConsejosContent`
 *
 * Muestra un carrusel de consejos profesionales con:
 * - Imagen decorativa.
 * - Título y descripción general.
 * - FlatList animada que escala tarjetas según el desplazamiento.
 * - Indicadores de paginación que se adaptan al índice actual.
 *
 * @returns {JSX.Element} Vista completa de consejos con animaciones y paginación.
 */
const ConsejosContent = (): JSX.Element => {
  /** Valor animado horizontal del scroll */
  const scrollX = useRef(new Animated.Value(0)).current;

  /** Índice de la tarjeta actualmente visible */
  const [currentPage, setCurrentPage] = useState(0);

  // Escucha cambios en scrollX para actualizar currentPage
  useEffect(() => {
    const listenerId = scrollX.addListener(({ value }) => {
      const page = Math.round(value / (ITEM_WIDTH + SPACING));
      setCurrentPage(page);
    });
    return () => {
      scrollX.removeListener(listenerId);
    };
  }, [scrollX]);

  const totalDots = tipsData.length;
  const startDot = Math.floor(currentPage / MAX_VISIBLE_DOTS) * MAX_VISIBLE_DOTS;
  const endDot = Math.min(startDot + MAX_VISIBLE_DOTS, totalDots);

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/ConsejosImage.webp")}
        style={styles.mainImage}
        resizeMode="cover"
      />

      <Text style={styles.title}>Consejos profesionales</Text>
      <Text style={styles.description}>
        Descubre recomendaciones prácticas elaboradas por expertos para potenciar tu
        desarrollo profesional y alcanzar tus metas con confianza. Cada consejo
        está diseñado para ofrecerte pasos claros y aplicables en tu día a día,
        desde mejorar tu productividad hasta fortalecer tus habilidades de liderazgo.
        ¡Inspírate, aprende y haz crecer tu carrera!
      </Text>

      <Animated.FlatList
        data={tipsData}
        keyExtractor={(item) => item.number.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        snapToInterval={ITEM_WIDTH + SPACING}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: SPACING }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        removeClippedSubviews={true}
        maxToRenderPerBatch={3}
        windowSize={5}
        getItemLayout={(data, index) => ({
          length: ITEM_WIDTH + SPACING,
          offset: (ITEM_WIDTH + SPACING) * index,
          index,
        })}
        initialNumToRender={3}
        onEndReachedThreshold={0.5}
        renderItem={({ item, index }) => {
          // Interpolación de escala para crear efecto de enfoque
          const inputRange = [
            (ITEM_WIDTH + SPACING) * (index - 1),
            (ITEM_WIDTH + SPACING) * index,
            (ITEM_WIDTH + SPACING) * (index + 1),
          ];
          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.9, 1, 0.9],
            extrapolate: "clamp",
          });

          return (
            <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
              <ConsejosItem
                number={item.number}
                title={item.title}
                description={item.description}
              />
            </Animated.View>
          );
        }}
      />

      {/* Indicadores de paginación */}
      <View style={styles.paginationContainer}>
        <View style={styles.pagination}>
          {tipsData.slice(startDot, endDot).map((_, i) => {
            const actualIndex = startDot + i;
            const inputRange = [
              (ITEM_WIDTH + SPACING) * (actualIndex - 1),
              (ITEM_WIDTH + SPACING) * actualIndex,
              (ITEM_WIDTH + SPACING) * (actualIndex + 1),
            ];
            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 16, 8],
              extrapolate: "clamp",
            });
            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.3, 1, 0.3],
              extrapolate: "clamp",
            });

            return (
              <Animated.View
                key={actualIndex}
                style={[styles.dot, { width: dotWidth, opacity }]}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
};

export default ConsejosContent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    width: "100%",
    paddingVertical: 20,
    marginBottom: 42,
    backgroundColor: "#fff",
  },
  mainImage: {
    width: 150,
    height: 200,
    borderRadius: 75,
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
    marginBottom: 8,
    textAlign: "center",
  },
  description: {
    fontSize: 15,
    color: "#444",
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  card: {
    width: ITEM_WIDTH,
    marginHorizontal: SPACING / 2,
    padding: SPACING,
    borderWidth: 2,
    borderRadius: 16,
    backgroundColor: "#bde2ff",
    overflow: "visible",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  paginationContainer: {
    marginTop: 16,
    maxHeight: 20,
  },
  pagination: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  dot: {
    height: 8,
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 4,
    backgroundColor: "#4287f5",
    marginHorizontal: 4,
  },
});
