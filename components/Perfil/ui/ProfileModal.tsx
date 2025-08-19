/**
 * @file ProfileModal.tsx
 * @description Modal de confirmación para guardar cambios en el perfil de usuario.
 * Se muestra cuando el usuario intenta guardar o descartar cambios al editar su información.
 *
 * @module Components/ProfileModal
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Modal, Card, Button } from '@ui-kitten/components';
import { MaterialIcons } from '@expo/vector-icons';

import Text from '@/components/ui/Text';

/**
 * `ProfileModal` muestra un modal de confirmación con dos botones:
 * - Cancelar (descarta cambios)
 * - Confirmar (guarda los cambios)
 *
 * @param visible - Determina si el modal está visible.
 * @param onCancel - Función ejecutada al cancelar (cierra el modal sin guardar).
 * @param onConfirm - Función ejecutada al confirmar (guarda los cambios).
 */
export const ProfileModal = ({
  visible,
  onCancel,
  onConfirm,
}: {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) => (
  <Modal
    visible={visible}
    backdropStyle={styles.backdrop}
    onBackdropPress={onCancel}
  >
    <Card disabled style={styles.card}>
      <Text category="h6" style={styles.title}>
        ¿Deseas guardar los cambios?
      </Text>

      <View style={styles.buttons}>
        <Button
          style={[styles.button, styles.basic]}
          status="basic"
          onPress={onCancel}
        >
          Cancelar
        </Button>

        <Button
          style={[styles.button, styles.confirm]}
          accessoryLeft={() => (
            <MaterialIcons name="check" size={20} color="#FFF" />
          )}
          onPress={onConfirm}
        >
          Confirmar
        </Button>
      </View>
    </Card>
  </Modal>
);

/**
 * Estilos del componente `ProfileModal`.
 */
const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  card: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#FFF',
    width: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
    alignSelf: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 4,
    padding: 2,
  },
  button: {
    width: '48%',
  },
  basic: {
    borderColor: '#000',
    borderWidth: 1,
  },
  confirm: {
    backgroundColor: '#47B6FF',
  },
});
