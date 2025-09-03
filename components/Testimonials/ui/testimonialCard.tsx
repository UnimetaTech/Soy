/**
 * @file TestimonioCard.tsx
 * @description Componente que renderiza una tarjeta de testimonio con avatar, nombre y descripción.
 * Si la descripción excede cierta longitud, muestra un enlace "Ver más".
 *
 * @module Components/TestimonioCard
 */

import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Image } from 'expo-image';
import Text from "@/components/ui/Text";

interface Props {
  /** Nombre de la persona que da el testimonio */
  name: string;
  /** Texto completo del testimonio */
  description: string;
  /** Fuente de la imagen de avatar */
  image: any;
}

/** Longitud máxima de caracteres antes de recortar el texto */
const MAX_LENGTH = 100;

/**
 * `TestimonioCard` muestra un avatar, nombre y fragmento de la descripción.
 * Si el texto supera `MAX_LENGTH`, aparece un enlace "Ver más".
 *
 * @param {Props} props - Props del componente
 * @param {string} props.name - Nombre de la persona
 * @param {string} props.description - Descripción completa del testimonio
 * @param {any} props.image - Fuente de la imagen de avatar
 * @returns {JSX.Element} Tarjeta de testimonio estilizada
 */
const TestimonioCard = ({ image, name, description }: Props): JSX.Element => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const isLong = description.length > MAX_LENGTH;
  const shortText = description.substring(0, MAX_LENGTH).trim();

  return (
    <View style={styles.card}>
      <Image 
        source={image} 
        style={styles.avatar}
        contentFit="cover"
        transition={300}
        onLoad={() => setImageLoaded(true)}
        placeholder={!imageLoaded ? image : null}
        cachePolicy="memory-disk"
      />
      <View style={styles.textContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text
          style={styles.description}
          numberOfLines={3}
          ellipsizeMode="tail"
        >
          {isLong ? shortText + "..." : description}
        </Text>
        {isLong && <Text style={styles.verMas}>Ver más</Text>}
      </View>
    </View>
  );
};

export default TestimonioCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    padding: 16,
    alignItems: "flex-start",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontWeight: "700",
    fontSize: 18,
    color: "#222",
    marginBottom: 6,
  },
  description: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22,
  },
  verMas: {
    marginTop: 8,
    fontSize: 14,
    color: "#F60094",
    fontWeight: "600",
  },
});
