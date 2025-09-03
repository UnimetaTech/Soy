import React, { useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';

export default function Header() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const headerImage = require('@/assets/images/Headersoy.webp');

  return (
    <View style={styles.container}>
      <Image
        source={headerImage}
        style={styles.headerImage}
        contentFit="contain"
        transition={300}
        onLoad={() => setImageLoaded(true)}
        placeholder={!imageLoaded ? require('@/assets/images/Headersoy.webp') : null}
        cachePolicy="memory-disk"
        priority="high"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '8%',
    borderWidth: 2,
    backgroundColor: '#47B6FF',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  headerImage: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
});
