/**
 * @file Compartir.tsx
 * @description Pantalla de Compartir que permite al usuario distribuir un enlace mediante diferentes plataformas (WhatsApp, Facebook, Telegram, Email, etc.) o copiarlo manualmente.
 *
 * @module Screens/Compartir
 */

import React, { useState } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import Text from '@/components/ui/Text';
import { ScreenContainer } from '@/components/ui/ScreenBack';
import { Entypo, FontAwesome5, MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useShareHandlers } from '@/components/Share/hooks/useShareHandlers';
import { QRCodeBlock } from '@/components/Share/ui/Qrgenerate';
import { LINK_TO_SHARE } from '@/components/Share/constants/constants';
import { ShareButton } from '@/components/Share/ui/ShareButton';

// Imagen de fondo de la sección superior
const bgImage = require('@/assets/images/Banner.webp');

/**
 * Pantalla `Compartir` que incluye un código QR, enlace a compartir y botones para redes sociales/mensajería.
 * Utiliza `useShareHandlers` para manejar cada tipo de interacción.
 */
export default function Compartir() {
  const [bgImageLoaded, setBgImageLoaded] = useState(false);
  const {
    onShareGeneric,
    onShareWhatsApp,
    onShareFacebook,
    onShareTelegram,
    onShareEmail,
    onCopyLink,
  } = useShareHandlers();

  return (
    <ScreenContainer>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
      // maxToRenderPerBatch={10}
      // windowSize={10}
      >

        {/* Encabezado con imagen de fondo y código QR */}
        <View style={styles.headerContainer}>
          <Image
            source={bgImage}
            style={styles.imageBackground}
            contentFit="cover"
            transition={400}
            onLoad={() => setBgImageLoaded(true)}
            placeholder={!bgImageLoaded ? bgImage : undefined}
            cachePolicy="memory-disk"
            priority="high"
          />
          <View>
            <QRCodeBlock value={LINK_TO_SHARE} />
          </View>
        </View>

        {/* Parte inferior con enlace y botones de compartir */}
        <View style={styles.bottomContainer}>
          <Text style={styles.linkText}>{LINK_TO_SHARE}</Text>

          <View style={styles.shareButtonsWrapper}>
            <View style={styles.shareButtonItem}>
              <ShareButton
                label="Compartir"
                icon={<Entypo name="share" size={28} color="#FFF" />}
                onPress={onShareGeneric}
              />
            </View>
            <View style={styles.shareButtonItem}>
              <ShareButton
                label="WhatsApp"
                icon={<FontAwesome5 name="whatsapp" size={28} color="#FFF" />}
                onPress={onShareWhatsApp}
              />
            </View>
            <View style={styles.shareButtonItem}>
              <ShareButton
                label="Facebook"
                icon={<FontAwesome5 name="facebook" size={28} color="#FFF" />}
                onPress={onShareFacebook}
              />
            </View>
            <View style={styles.shareButtonItem}>
              <ShareButton
                label="Telegram"
                icon={<MaterialIcons name="send" size={28} color="#FFF" />}
                onPress={onShareTelegram}
              />
            </View>
            <View style={styles.shareButtonItem}>
              <ShareButton
                label="Email"
                icon={<Ionicons name="mail" size={28} color="#FFF" />}
                onPress={onShareEmail}
              />
            </View>
            <View style={styles.shareButtonItem}>
              <ShareButton
                label="Copiar enlace"
                icon={<MaterialIcons name="content-copy" size={28} color="#FFF" />}
                onPress={onCopyLink}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#47B6FF',
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerContainer: {
    flex: 2,
    paddingTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  imageBackground: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 20,
  },
  bottomContainer: {
    flex: 3,
    backgroundColor: '#FFF',
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: '#000000',
    borderTopLeftRadius: 70,
    borderTopRightRadius: 70,
    paddingTop: 40,
    paddingBottom: 80,
    paddingHorizontal: 20,
  },
  linkText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 25,
    textAlign: 'center',
  },
  shareButtonsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  shareButtonItem: {
    margin: 8,
  },
});
