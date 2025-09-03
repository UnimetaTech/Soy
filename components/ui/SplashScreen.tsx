import React, { useEffect, useState } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import { Image } from 'expo-image';

interface CustomSplashScreenProps {
  onFinish?: (isCancelled: boolean) => void;
}

export default function CustomSplashScreen({ onFinish = (isCancelled) => { } }: CustomSplashScreenProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish(false);
    }, 3000); // 3 segundos de splash screen

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("@/assets/images/splash-icon.webp")}
        style={styles.image}
        contentFit="cover"
        transition={500}
        onLoad={() => setImageLoaded(true)}
        placeholder={!imageLoaded ? require("@/assets/images/splash-icon.webp") : null}
        cachePolicy="memory-disk"
        priority="high"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#47B6FF",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});