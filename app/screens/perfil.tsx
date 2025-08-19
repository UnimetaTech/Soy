/**
 * @file ProfileScreen.tsx
 * @description Pantalla de perfil que permite visualizar y editar los datos del usuario.
 * Integra un formulario editable con campos personales y controles para guardar o cancelar los cambios.
 *
 * @module Screens/Profile
 */

import React from 'react';
import { ScrollView, LayoutAnimation, StyleSheet, View } from 'react-native';
import { Layout, Button } from '@ui-kitten/components';
import { MaterialIcons } from '@expo/vector-icons';

import Text from '@/components/ui/Text';
import { ScreenContainer } from '@/components/ui/ScreenBack';
import { useProfile } from '@/components/Perfil/hooks/useProfile';
import { ProfileHeader } from '@/components/Perfil/ui/ProfileHeader';
import { ProfileField } from '@/components/Perfil/ui/ProfileField';
import { ProfileModal } from '@/components/Perfil/ui/ProfileModal';

/**
 * Pantalla `ProfileScreen` que muestra los datos personales del usuario.
 * Permite editar campos como email, teléfono, dirección y otros, con confirmación mediante un modal.
 */
export default function ProfileScreen() {
  const {
    user,            // Datos reales del usuario
    tempUser,        // Datos temporales durante la edición
    editing,         // Estado de edición activa
    modalVisible,    // Visibilidad del modal de confirmación
    setTempUser,     // Setter para usuario temporal
    setEditing,      // Activar/desactivar modo edición
    confirmSave,     // Abre modal para confirmar guardado
    saveChanges,     // Guarda los cambios confirmados
    cancelEdit,      // Cancela la edición
    setModalVisible, // Setter para visibilidad del modal
  } = useProfile();

  // Animación al cambiar a modo edición
  React.useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [editing]);

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.container}>

        {/* Encabezado del perfil con avatar, nombre, etc. */}
        <ProfileHeader
          user={user}
          tempUser={tempUser}
          editing={editing}
          setTempUser={setTempUser}
          setEditing={setEditing}
        />

        {/* Campos del perfil editables */}
        <Layout style={styles.fieldsContainer} level="2">
          {[
            { label: 'Email', key: 'email' },
            { label: 'Teléfono', key: 'phone' },
            { label: 'Dirección', key: 'address' },
            { label: 'Fecha de nacimiento', key: 'birthDate' },
            { label: 'Escuela', key: 'school' },
            { label: 'Hobbies', key: 'hobbies', multiline: true },
          ].map(({ label, key, multiline }) => (
            <ProfileField
              key={key}
              label={label}
              valueKey={key as any}
              editing={editing}
              user={user}
              tempUser={tempUser}
              setTempUser={setTempUser}
              multiline={multiline}
            />
          ))}
        </Layout>

        {/* Botones de guardar y cancelar cambios */}
        {editing && (
          <View style={styles.buttonsContainer}>
            <Button
              accessoryLeft={() => <MaterialIcons name="check" size={20} color="#000" />}
              style={[styles.button, styles.saveButton]}
              onPress={confirmSave}
            >
              {() => <Text style={styles.buttonText}>Guardar</Text>}
            </Button>

            <Button
              accessoryLeft={() => <MaterialIcons name="close" size={20} color="#000" />}
              style={[styles.button, styles.cancelButton]}
              onPress={cancelEdit}
            >
              {() => <Text style={styles.buttonText}>Cancelar</Text>}
            </Button>
          </View>
        )}

        {/* Modal de confirmación antes de guardar cambios */}
        <ProfileModal
          visible={modalVisible}
          onCancel={() => setModalVisible(false)}
          onConfirm={saveChanges}
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    alignItems: 'center',
    paddingBottom: 62,
  },
  fieldsContainer: {
    width: '100%',
    marginTop: 20,
    alignItems: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginVertical: 24,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  saveButton: {
    backgroundColor: '#47B6FF',
  },
  cancelButton: {
    backgroundColor: '#F6009480',
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 6,
  },
});
