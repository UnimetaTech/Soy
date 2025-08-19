/**
 * @file QRCodeBlock.tsx
 * @description Componente visual para mostrar un código QR a partir de un valor de entrada.
 */

import React from 'react';
import QRCode from 'react-native-qrcode-svg';
import { Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';

interface Props {
  /** Valor que se codificará en el QR (texto, URL, etc.) */
  value: string;
}

/**
 * Componente que muestra un código QR dentro de una tarjeta decorada.
 * 
 * @param {Props} props - Props del componente.
 * @returns {JSX.Element} Código QR estilizado.
 */
export const QRCodeBlock = ({ value }: Props): JSX.Element => (
  <Layout style={styles.container} level="2">
    <QRCode value={value} size={160} />
  </Layout>
);

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 3,
    backgroundColor: '#FFF',
    marginBottom: 20,
    shadowColor: '#47B6FF',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
});
