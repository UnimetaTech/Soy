/**
 * @file ModalList.tsx
 * @description Modal inferior que despliega una lista de rutas principales dentro de la aplicación.
 * Permite la navegación hacia diferentes pantallas como Perfil, Compartir y Cuentanos tu experiencia.
 * Usa `react-native-modal` para una presentación fluida y adaptable.
 *
 * @module Components/ModalList
 */

import React from "react";
import { View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import Text from "@/components/ui/Text";
import Modal from "react-native-modal";
import { useRouter } from "expo-router";

/**
 * Tipado de las propiedades que recibe el componente `ModalList`.
 *
 * @property isVisible - Determina si el modal está visible.
 * @property onClose - Función para cerrar el modal.
 */
interface ModalListProps {
  isVisible: boolean;
  onClose: () => void;
}

/**
 * Componente `ModalList` que muestra un modal inferior con botones
 * que permiten navegar hacia diferentes pantallas de la app.
 * Cada botón cierra el modal antes de navegar.
 */
export const ModalList = ({ isVisible, onClose }: ModalListProps) => {
  const router = useRouter();

  /**
   * Lista de rutas disponibles para navegación desde el modal.
   * Cada ruta contiene un `name` (ruta del sistema) y un `title` (texto mostrado).
   */
  const routes = [
    { name: "/screens/perfil", title: "Perfil" },
    { name: "/screens/compartir", title: "Compartir" },
    { name: "/screens/cuentanos", title: "Cuentanos Tu Experiencia" },
  ] as const;

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5}
      backdropColor="black"
      statusBarTranslucent
      deviceHeight={Dimensions.get("screen").height}
      style={styles.modal}
    >
      <View style={styles.container}>
        {routes.map((route) => (
          <TouchableOpacity
            key={route.name}
            style={styles.button}
            onPress={() => {
              onClose();
              router.push(route.name);
            }}
          >
            <Text style={styles.buttonText}>{route.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </Modal>
  );
};

/**
 * Estilos utilizados para el modal y sus elementos internos.
 */
const styles = StyleSheet.create({
  modal: {
    flex: 1,
    justifyContent: "flex-end",
    margin: 0,
  },
  container: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center",
  },
  button: {
    width: "100%",
    padding: 15,
    backgroundColor: "#F6009480",
    borderRadius: 60,
    alignItems: "center",
    marginVertical: 5,
    borderWidth: 1.5,
  },
  buttonText: {
    color: "#000",
    fontSize: 14,
    fontWeight: "bold",
  },
});
