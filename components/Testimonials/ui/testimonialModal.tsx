/**
 * @file TestimonioModal.tsx
 * @description Modal deslizante para mostrar un testimonio completo con imagen, nombre y texto.
 * Se muestra u oculta con una animación horizontal y un fondo semitransparente.
 *
 * @module Components/TestimonioModal
 */

import React, { useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  Pressable,
  StatusBar,
} from "react-native";
import Text from "@/components/ui/Text";

interface Props {
  /** Controla la visibilidad del modal */
  visible: boolean;
  /** Función que se ejecuta al cerrar el modal */
  onClose: () => void;
  /** Objeto con datos del testimonio a mostrar */
  testimonio: {
    image: any;
    name: string;
    description: string;
  } | null;
}

/**
 * `TestimonioModal` renderiza un modal animado desde la derecha
 * para mostrar un testimonio completo. Incluye:
 * - Fondo semitransparente que cierra el modal al tocar.
 * - Animación de entrada/salida horizontal.
 * - Scroll para visualizar contenido largo.
 * - Botón de cierre.
 *
 * @param {Props} props - Props del componente.
 * @returns {JSX.Element | null} Modal con contenido de testimonio o `null` si no está visible.
 */
const TestimonioModal = ({ visible, onClose, testimonio }: Props): JSX.Element | null => {
  const slideAnim = useRef(new Animated.Value(Dimensions.get("window").width)).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: visible ? 0 : Dimensions.get("window").width,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [visible, slideAnim]);

  if (!visible || !testimonio) return null;

  return (
    <>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <View style={styles.absoluteWrapper} pointerEvents="box-none">
        {/* Fondo oscuro que cierra el modal al presionar */}
        <Pressable style={styles.backdrop} onPress={onClose} />

        {/* Contenido del modal */}
        <Animated.View style={[styles.modalContent, { transform: [{ translateX: slideAnim }] }]}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <Image source={testimonio.image} style={styles.avatar} />
            <Text style={styles.name}>{testimonio.name}</Text>
            <Text style={styles.fullText}>{testimonio.description}</Text>
          </ScrollView>

          {/* Botón para cerrar el modal */}
          <TouchableOpacity onPress={onClose} style={styles.closeButton} activeOpacity={0.8}>
            <Text style={styles.closeText}>Cerrar</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </>
  );
};

export default TestimonioModal;

const styles = StyleSheet.create({
  absoluteWrapper: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
    height: Dimensions.get("window").height,
    zIndex: 0,
  },
  modalContent: {
    position: "absolute",
    top: "10%",
    left: "7%",
    width: "85%",
    height: "80%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 28,
    borderWidth: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    zIndex: 2,
    justifyContent: "space-between",
  },
  scrollContent: {
    alignItems: "center",
    paddingBottom: 20,
  },
  avatar: {
    width: "100%",
    height: 260,
    borderRadius: 16,
    marginBottom: 18,
    resizeMode: "cover",
  },
  name: {
    fontWeight: "700",
    fontSize: 22,
    color: "#222",
    marginBottom: 14,
    textAlign: "center",
  },
  fullText: {
    fontSize: 17,
    color: "#444",
    textAlign: "justify",
    lineHeight: 24,
  },
  closeButton: {
    backgroundColor: "#47B6FF",
    borderWidth: 2,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#47B6FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  closeText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 17,
    letterSpacing: 0.7,
  },
});
