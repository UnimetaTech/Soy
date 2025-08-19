/**
 * @file useShareHandlers.ts
 * @description Hook personalizado que proporciona funciones para compartir un enlace a través de diferentes plataformas.
 */

import { Share, Linking } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { LINK_TO_SHARE } from '../constants/constants';

/**
 * Hook que contiene diferentes manejadores para compartir un enlace
 * mediante apps como WhatsApp, Telegram, Facebook, Email, o copiar al portapapeles.
 *
 * @returns {Object} Funciones para compartir en distintas plataformas.
 * @property {Function} onShareGeneric - Abre el menú genérico de compartir del sistema.
 * @property {Function} onShareWhatsApp - Intenta abrir WhatsApp con el mensaje.
 * @property {Function} onShareFacebook - Abre Facebook Share Dialog con el enlace.
 * @property {Function} onShareTelegram - Intenta abrir Telegram con el mensaje.
 * @property {Function} onShareEmail - Abre el cliente de correo con asunto y cuerpo.
 * @property {Function} onCopyLink - Copia el enlace al portapapeles.
 */
export const useShareHandlers = () => {
  /**
   * Comparte usando el menú nativo del sistema.
   */
  const onShareGeneric = async () => {
    try {
      await Share.share({
        message: `¡Mira esto! ${LINK_TO_SHARE}`,
        url: LINK_TO_SHARE,
        title: 'Compartir enlace',
      });
    } catch (error) {
      console.log('Error al compartir:', error);
    }
  };

  /**
   * Comparte el enlace por WhatsApp.
   * Si falla, intenta usar el menú genérico de compartir.
   */
  const onShareWhatsApp = () => {
    const url = `whatsapp://send?text=Mira esto: ${LINK_TO_SHARE}`;
    Linking.openURL(url).catch(onShareGeneric);
  };

  /**
   * Comparte el enlace usando el diálogo de compartir de Facebook.
   */
  const onShareFacebook = () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(LINK_TO_SHARE)}`;
    Linking.openURL(fbUrl).catch(console.log);
  };

  /**
   * Comparte el enlace por Telegram.
   * Si falla, intenta usar el menú genérico.
   */
  const onShareTelegram = () => {
    const tgUrl = `tg://msg?text=Mira esto: ${LINK_TO_SHARE}`;
    Linking.openURL(tgUrl).catch(onShareGeneric);
  };

  /**
   * Abre el cliente de correo predeterminado con el enlace en el cuerpo.
   */
  const onShareEmail = () => {
    const subject = encodeURIComponent('Te comparto este enlace');
    const body = encodeURIComponent(`¡Hola! Quería compartir esto contigo: ${LINK_TO_SHARE}`);
    const mailto = `mailto:?subject=${subject}&body=${body}`;
    Linking.openURL(mailto).catch(console.log);
  };

  /**
   * Copia el enlace al portapapeles.
   */
  const onCopyLink = async () => {
    await Clipboard.setStringAsync(LINK_TO_SHARE);
    console.log('Enlace copiado al portapapeles');
  };

  return {
    onShareGeneric,
    onShareWhatsApp,
    onShareFacebook,
    onShareTelegram,
    onShareEmail,
    onCopyLink,
  };
};
