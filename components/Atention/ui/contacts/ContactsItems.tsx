/**
 * @file EmergencyItem.tsx
 * @description Componente que renderiza una tarjeta con información de un número de emergencia.
 * Al pulsar la tarjeta abre un modal de confirmación antes de iniciar la llamada.
 *
 * @module Components/EmergencyItem
 */

import React, { useState } from 'react';
import { Card, Layout } from '@ui-kitten/components';
import { StyleSheet, Linking } from 'react-native';

import Text from '@/components/ui/Text';
import { ConfirmCallModal } from './ConfirmCallModal';

interface EmergencyItemProps {
  /** Número de teléfono de emergencia */
  number: string;
  /** Título descriptivo del servicio de emergencia */
  title: string;
  /** Descripción adicional del servicio */
  description: string;
}

/**
 * `EmergencyItem` muestra una tarjeta con número, título y descripción.
 * Al tocarla, abre un modal (`ConfirmCallModal`) para confirmar la llamada.
 *
 * @param number - Número de teléfono a marcar.
 * @param title - Nombre del servicio de emergencia.
 * @param description - Descripción breve del servicio.
 */
export const EmergencyItem: React.FC<EmergencyItemProps> = ({
  number,
  title,
  description,
}) => {
  const [visible, setVisible] = useState(false);

  /** Abre el modal de confirmación */
  const handlePress = () => setVisible(true);

  /** Cierra el modal y lanza la llamada telefónica */
  const confirmCall = () => {
    setVisible(false);
    Linking.openURL(`tel:${number}`).catch(err =>
      console.error('Cannot open dialer', err)
    );
  };

  return (
    <>
      {/* Tarjeta clicable con número y detalles */}
      <Card style={styles.card} onPress={handlePress}>
        <Layout style={styles.itemContainer}>
          {/* Contenedor circular del número */}
          <Layout style={styles.numberContainer}>
            <Text style={styles.number}>{number}</Text>
          </Layout>

          {/* Título y descripción del servicio */}
          <Layout style={styles.textContainer}>
            <Text category="h6" style={styles.title}>
              {title}
            </Text>
            {description.length > 0 && (
              <Text appearance="hint" style={styles.description}>
                {description}
              </Text>
            )}
          </Layout>
        </Layout>
      </Card>

      {/* Modal de confirmación de llamada */}
      <ConfirmCallModal
        visible={visible}
        number={number}
        onCancel={() => setVisible(false)}
        onConfirm={confirmCall}
      />
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '90%',
    alignSelf: 'center',
    marginBottom: 16,
    borderRadius: 12,
    borderColor: '#000',
    borderWidth: 2,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  numberContainer: {
    backgroundColor: '#47B6FF',
    borderWidth: 2,
    borderColor: '#000',
    borderRadius: 50,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  number: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
  },
});
