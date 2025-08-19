/**
 * @file ImageSelector.tsx
 * @description Componente que permite al usuario seleccionar un ícono de estado de ánimo de una lista de imágenes animada.
 * Muestra la imagen actualmente seleccionada y despliega/oculta la lista con animaciones de escala y rotación.
 *
 * @module Components/ImageSelector
 */

import React, { useState, useRef, useEffect } from "react";
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";

import { selectorImages } from "../Constants/selectorImages";

interface ImageSelectorProps {
  /** Callback opcional que se invoca con la imagen seleccionada */
  onSelect?: (selected: any) => void;
}

/**
 * `ImageSelector` muestra un botón con la imagen actual y un indicador de flecha.
 * Al pulsar, despliega una lista horizontal de imágenes con animaciones de escala y opacidad.
 * El usuario puede tocar una imagen para seleccionarla, lo que cierra la lista y dispara `onSelect`.
 *
 * @param onSelect - Función llamada con la imagen elegida.
 */
export const ImageSelector: React.FC<ImageSelectorProps> = ({ onSelect }) => {
  const [selectedImage, setSelectedImage] = useState(selectorImages[0]);
  const [isOpen, setIsOpen] = useState(false);
  const listAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  // Animar apertura/cierre de la lista y rotación de la flecha
  useEffect(() => {
    Animated.parallel([
      Animated.timing(listAnim, {
        toValue: isOpen ? 1 : 0,
        duration: 300,
        easing: Easing.out(Easing.circle),
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: isOpen ? 1 : 0,
        duration: 300,
        easing: Easing.out(Easing.circle),
        useNativeDriver: true,
      }),
    ]).start();
  }, [isOpen]);

  /**
   * Maneja la selección de una imagen:
   * - Actualiza el estado `selectedImage`.
   * - Cierra la lista.
   * - Dispara `onSelect` si está definido.
   *
   * @param image - Imagen seleccionada.
   */
  const handleSelect = (image: any) => {
    setSelectedImage(image);
    setIsOpen(false);
    onSelect?.(image);
  };

  // Interpolaciones para escala/opacidad y rotación de flecha
  const listScale = listAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] });
  const listOpacity = listAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });
  const arrowRotate = rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "90deg"] });

  return (
    <View style={styles.container}>
      {/* Selector principal con imagen y flecha */}
      <TouchableOpacity
        onPress={() => setIsOpen(v => !v)}
        activeOpacity={0.7}
        style={styles.selectedWrapper}
      >
        <Image source={selectedImage} style={styles.selectedImage} />
        <Animated.View style={[styles.arrow, { transform: [{ rotate: arrowRotate }] }]} />
      </TouchableOpacity>

      {/* Lista de imágenes animada */}
      <Animated.View
        style={[
          styles.listContainer,
          { opacity: listOpacity, transform: [{ scale: listScale }] },
        ]}
        pointerEvents={isOpen ? "auto" : "none"}
      >
        {selectorImages.map((img, idx) => {
          const scaleAnim = new Animated.Value(1);
          const onPressIn = () =>
            Animated.spring(scaleAnim, { toValue: 0.8, useNativeDriver: true }).start();
          const onPressOut = () =>
            Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();

          return (
            <Animated.View key={idx} style={{ transform: [{ scale: scaleAnim }] }}>
              <TouchableOpacity
                onPress={() => handleSelect(img)}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                activeOpacity={0.8}
              >
                <Image source={img} style={styles.listImage} />
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 15,
  },
  selectedWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2F9FE9",
    borderWidth: 2,
    padding: 8,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedImage: {
    width: 30,
    height: 30,
    borderRadius: 20,
  },
  arrow: {
    marginLeft: 2,
    width: 0,
    height: 0,
    borderTopWidth: 6,
    borderTopColor: "transparent",
    borderBottomWidth: 6,
    borderBottomColor: "transparent",
    borderLeftWidth: 8,
    borderLeftColor: "#000",
  },
  listContainer: {
    flexDirection: "row",
    marginLeft: 10,
    borderWidth: 2,
    backgroundColor: "#2F9FE9",
    borderRadius: 30,
    padding: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  listImage: {
    width: 34,
    height: 34,
    borderRadius: 18,
    marginHorizontal: 2,
  },
});
