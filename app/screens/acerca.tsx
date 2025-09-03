/**
 * @file SobreAppScreen.tsx
 * @description Pantalla informativa "Sobre la App" con detalles sobre el origen, propósito y motivación del proyecto.
 * Incluye animaciones, disposición de imágenes en cuadrícula y contenido textual animado.
 *
 * @module Screens/SobreAppScreen
 */

import React, { useState, useCallback, useMemo } from 'react';
import { StyleSheet, ScrollView, FlatList, View, Dimensions } from 'react-native';
import { Layout, Card, Divider, useTheme } from '@ui-kitten/components';
import { Image } from 'expo-image';
import Text from '@/components/ui/Text';
import * as Animatable from 'react-native-animatable';
import { ScreenContainer } from '@/components/ui/ScreenBack';

// Texto explicativo sobre la aplicación
const contentParagraphs = [
  'Es una aplicación creada por Laura Gabriela Quevedo Castaño que nace como un espacio seguro e igualitario de aprendizaje, inspiración, diversión y tejido social.',
  'Con esta herramienta se busca proveer de un escenario de promoción y prevención sobre todo tipo de violencias, un sitio para educar, sanar, motivar, jugar, soñar y una plataforma para posicionar en un lugar privilegiado de la sociedad a los niños y adolescentes.',
  'La construcción de esta app se origina por las experiencias vividas, los sueños en marcha, la resiliencia activa, la empatía viviente y un mecanismo de acción que impulsa a una joven llanera.',
];

/**
 * Pantalla que presenta el propósito y la motivación de la aplicación "SOY".
 * Incluye una sección de encabezado con imagen, una cuadrícula de imágenes y texto descriptivo animado.
 */
export default function SobreAppScreen() {
  const theme = useTheme();
  const [topImageLoaded, setTopImageLoaded] = useState(false);
  const [gridImagesLoaded, setGridImagesLoaded] = useState<boolean[]>(new Array(4).fill(false));

  const gridImages = useMemo(() => [
    require('@/assets/images/aboutImage3.webp'),
    require('@/assets/images/aboutImage4.webp'),
    require('@/assets/images/aboutImage5.webp'),
    require('@/assets/images/aboutImage6.webp'),
  ], []);

  const handleGridImageLoad = useCallback((index: number) => {
    setGridImagesLoaded(prev => {
      const newState = [...prev];
      newState[index] = true;
      return newState;
    });
  }, []);

  const renderGridItem = useCallback(({ item, index }: { item: any, index: number }) => (
    <Animatable.View
      animation="zoomIn"
      delay={index * 150}
      style={styles.gridItem}
    >
      <Card style={styles.gridCard} status="control">
        <Image 
          source={item} 
          style={styles.gridImage} 
          contentFit="cover"
          transition={300}
          onLoad={() => handleGridImageLoad(index)}
          placeholder={!gridImagesLoaded[index] ? require('@/assets/images/aboutImage3.webp') : null}
          cachePolicy="memory-disk"
        />
      </Card>
    </Animatable.View>
  ), [gridImagesLoaded, handleGridImageLoad]);

  const getItemLayout = useCallback((data: any, index: number) => ({
    length: 150,
    offset: 150 * index,
    index,
  }), []);

  const keyExtractor = useCallback((item: any, index: number) => index.toString(), []);

  return (
    <ScreenContainer>
      <ScrollView 
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={5}
        windowSize={10}
      >
        {/* Encabezado animado con título e imagen */}
        <Animatable.View animation="fadeInDown" duration={600} style={styles.header}>
          <Image
            source={require('@/assets/images/aboutImage2.webp')}
            style={styles.topImage}
            contentFit="contain"
            transition={400}
            onLoad={() => setTopImageLoaded(true)}
            placeholder={!topImageLoaded ? require('@/assets/images/aboutImage2.webp') : null}
            cachePolicy="memory-disk"
            priority="high"
          />
          <Text
            category="h1"
            appearance="primary"
            style={[styles.title, { fontSize: 32, color: '#000000' }]}
          >
            Sobre la App
          </Text>
          <Divider style={styles.divider} />
        </Animatable.View>

        {/* Cuadrícula de imágenes optimizada con FlatList */}
        <Layout style={styles.gridContainer} level="1">
          <FlatList
            data={gridImages}
            renderItem={renderGridItem}
            keyExtractor={keyExtractor}
            numColumns={2}
            horizontal={false}
            showsVerticalScrollIndicator={false}
            removeClippedSubviews={true}
            maxToRenderPerBatch={4}
            windowSize={5}
            getItemLayout={getItemLayout}
            initialNumToRender={4}
            onEndReachedThreshold={0.5}
            scrollEnabled={false}
            contentContainerStyle={styles.gridListContainer}
          />
        </Layout>

        {/* Contenido textual con animaciones secuenciales */}
        <Layout style={styles.textContainer} level="1">
          {contentParagraphs.map((text, idx) => (
            <Animatable.Text
              key={idx}
              animation="fadeInUp"
              delay={400 + idx * 100}
              style={styles.paragraph}
            >
              {text}
            </Animatable.Text>
          ))}

          {/* Llamado a la acción animado */}
          <Animatable.Text
            animation="pulse"
            iterationCount="infinite"
            style={styles.cta}
          >
            <Text
              category="h1"
              style={{
                color: theme['color-primary-500'],
                fontSize: 20,
                fontWeight: 'bold',
              }}
            >
              Porque tod@s podemos ser SOY!!
            </Text>
          </Animatable.Text>
        </Layout>
      </ScrollView>
    </ScreenContainer>
  );
}
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 72,
    marginBottom: 56,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  header: {
    width: '100%',
    alignItems: 'center',
  },
  topImage: {
    width: '100%',
    height: 200,
    borderRadius: 20,
    marginBottom: 15,
  },
  title: {
    textAlign: 'center',
    fontWeight: '700',
  },
  divider: {
    width: 60,
    marginVertical: 18,
    backgroundColor: '#000',
  },
  gridContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  gridItem: {
    width: '50%',
    paddingInline: 5,
  },
  gridCard: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10,
  },
  gridImage: {
    width: '100%',
    height: 120,
  },
  textContainer: {
    width: '100%',
  },
  paragraph: {
    marginBottom: 2,
    textAlign: 'justify',
    fontSize: 16,
    lineHeight: 24,
  },
  cta: {
    textAlign: 'center',
    color: "#F6009480",
    fontSize: 18,
    fontWeight: 'bold',
  },
  gridListContainer: {
    paddingBottom: 20, // Add some padding at the bottom for the last item
  },
});
