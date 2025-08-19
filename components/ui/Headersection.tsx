import React from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';

export default function Header() {
  const headerImage = require('@/assets/images/Headersoy.png'); 

  return (
    <View style={styles.container}>
      <Image source={headerImage} style={styles.headerImage} resizeMode="contain" />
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
