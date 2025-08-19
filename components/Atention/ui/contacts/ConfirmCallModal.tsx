/**
 * @file ConfirmCallModal.tsx
 * @description Componente modal para confirmar una llamada telefónica de emergencia.
 * Muestra un diálogo con el número a marcar, recordatorio de uso responsable y botones
 * para cancelar o confirmar la llamada.
 *
 * @module Components/ConfirmCallModal
 */

import React from 'react';
import { Modal, View, StyleSheet, StatusBar, Platform } from 'react-native';
import { Button } from '@ui-kitten/components';
import Text from '@/components/ui/Text';

interface ConfirmCallModalProps {
  /** Controla la visibilidad del modal */
  visible: boolean;
  /** Número de teléfono que se mostrará y marcará al confirmar */
  number: string;
  /** Callback al cancelar la acción de llamada */
  onCancel: () => void;
  /** Callback al confirmar la acción de llamada */
  onConfirm: () => void;
}

/**
 * `ConfirmCallModal` presenta un modal transparente con un título, mensaje informativo
 * y dos botones: uno para cancelar y otro para iniciar la llamada.
 *
 * @param visible - Si es `true`, el modal se muestra.
 * @param number - Número de teléfono a llamar.
 * @param onCancel - Función llamada al presionar "Cancelar".
 * @param onConfirm - Función llamada al presionar "Llamar".
 */
export const ConfirmCallModal: React.FC<ConfirmCallModalProps> = ({
  visible,
  number,
  onCancel,
  onConfirm,
}) => (
  <>
    {/* Ajuste de la StatusBar para Android */}
    {Platform.OS === 'android' && (
      <StatusBar translucent backgroundColor="transparent" />
    )}

    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <View style={styles.container}>
          {/* Título del modal */}
          <Text category="h6" style={styles.title}>
            Confirmar llamada
          </Text>

          {/* Mensaje con número y recordatorio */}
          <Text style={styles.message}>
            ¿Desea llamar a {number}?{"\n\n"}
            Recuerde que su uso es únicamente en una emergencia.
          </Text>

          {/* Botones de acción */}
          <View style={styles.buttons}>
            <Button
              status="basic"
              style={[styles.button, styles.cancelButton]}
              onPress={onCancel}
            >
              <Text style={styles.buttonText}>Cancelar</Text>
            </Button>
            <Button
              status="basic"
              style={[styles.button, styles.callButton]}
              onPress={onConfirm}
            >
              <Text style={styles.buttonText}>Llamar</Text>
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  </>
);

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    width: '85%',
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#000',
  },
  title: {
    marginBottom: 12,
    fontWeight: 'bold',
  },
  message: {
    textAlign: 'center',
    marginBottom: 20,
  },
  buttons: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    borderWidth: 2,
  },
  cancelButton: {
    marginRight: 8,
    backgroundColor: '#47B6FF',
    borderColor: '#000',
  },
  callButton: {
    marginLeft: 8,
    backgroundColor: '#F6009480',
    borderColor: '#000',
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
  },
});
