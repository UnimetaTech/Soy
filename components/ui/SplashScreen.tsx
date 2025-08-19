import React, { useEffect } from "react";
import { SafeAreaView, ImageBackground, StyleSheet } from "react-native";

interface CustomSplashScreenProps {
  onFinish?: (isCancelled: boolean) => void;
}

export default function CustomSplashScreen({ onFinish = (isCancelled) => {} }: CustomSplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish(false);
    },); 

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require("@/assets/images/splash-icon.png")}
        style={styles.image}
        resizeMode="cover"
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