import React, { useState } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Image, ImageProps } from 'expo-image';

interface OptimizedImageProps extends Omit<ImageProps, 'source'> {
  source: any;
  placeholderSource?: any;
  style?: ViewStyle;
  priority?: 'low' | 'normal' | 'high';
  showPlaceholder?: boolean;
  onLoadComplete?: () => void;
  onError?: (error: any) => void;
}

/**
 * Componente de imagen optimizado que implementa:
 * - Lazy loading con expo-image
 * - Placeholders durante la carga
 * - Cache optimizado
 * - Transiciones suaves
 * - Manejo de errores
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  source,
  placeholderSource,
  style,
  priority = 'normal',
  showPlaceholder = true,
  onLoadComplete,
  onError,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoadComplete?.();
  };

  const handleError = (error: any) => {
    setHasError(error);
    onError?.(error);
  };

  // Si hay error, mostrar placeholder o imagen de fallback
  if (hasError && placeholderSource) {
    return (
      <Image
        source={placeholderSource}
        style={style}
        contentFit="cover"
        cachePolicy="memory-disk"
        priority="low"
      />
    );
  }

  return (
    <View style={[styles.container, style]}>
      {/* Placeholder mientras carga */}
      {showPlaceholder && !isLoaded && placeholderSource && (
        <Image
          source={placeholderSource}
          style={[StyleSheet.absoluteFill, styles.placeholder]}
          contentFit="cover"
          cachePolicy="memory-disk"
          priority="low"
        />
      )}

      {/* Imagen principal */}
      <Image
        source={source}
        style={[styles.mainImage, { opacity: isLoaded ? 1 : 0 }]}
        contentFit="cover"
        transition={300}
        onLoad={handleLoad}
        onError={handleError}
        cachePolicy="memory-disk"
        priority={priority}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  placeholder: {
    opacity: 0.7,
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
});

export default OptimizedImage;
