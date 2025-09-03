/**
 * @file ProfileHeader.tsx
 * @description Componente de encabezado para el perfil del usuario.
 * Muestra un banner con la foto, nombre y botón para activar el modo de edición.
 * Permite editar el nombre si `editing` es verdadero.
 *
 * @module Components/ProfileHeader
 */

import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { Image } from 'expo-image';
import { Button, Input, Text } from '@ui-kitten/components';
import { MaterialIcons } from '@expo/vector-icons';

import { User } from '../hooks/useProfile';

/**
 * `ProfileHeader` es un componente de encabezado para el perfil de usuario.
 * Incluye avatar, nombre, un botón para editar, y una entrada para modificar el nombre si está en modo edición.
 * También puede mostrar una imagen de fondo (`banner`).
 *
 * @param user - Datos del usuario actual.
 * @param tempUser - Objeto editable temporal para los cambios.
 * @param editing - Estado que indica si se está editando el perfil.
 * @param setTempUser - Función para actualizar los datos temporales del usuario.
 * @param setEditing - Función para cambiar el estado de edición.
 */
export const ProfileHeader = ({
  user,
  tempUser,
  editing,
  setTempUser,
  setEditing,
}: {
  user: User;
  tempUser: User;
  editing: boolean;
  setTempUser: (u: User) => void;
  setEditing: (e: boolean) => void;
}) => {
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  return (
    <View style={styles.headerWrapper}>
      <ImageBackground
        source={require('@/assets/images/Banner.webp')}
        style={styles.banner}
        imageStyle={styles.bannerImage}
      >
        {/* Avatar con ícono de cámara */}
        <TouchableOpacity activeOpacity={0.7} style={styles.avatarContainer}>
          <Image 
            source={user.avatar} 
            style={styles.avatar}
            contentFit="cover"
            transition={300}
            onLoad={() => setAvatarLoaded(true)}
            placeholder={!avatarLoaded ? user.avatar : null}
            cachePolicy="memory-disk"
          />
          <View style={styles.overlay}>
            <MaterialIcons name="camera-alt" size={16} color="#FFF" />
          </View>
        </TouchableOpacity>

        {/* Campo editable o nombre en modo lectura */}
        {editing ? (
          <Input
            value={tempUser.name}
            placeholder="Nombre completo"
            placeholderTextColor="#EEE"
            style={styles.nameInput}
            status="control"
            textStyle={{
              textAlign: 'center',
              fontSize: 20,
              fontWeight: 'bold',
              color: '#FFF',
            }}
            onChangeText={(text) =>
              setTempUser({ ...tempUser, name: text })
            }
            accessoryLeft={() => (
              <MaterialIcons
                name="person"
                size={20}
                color="#FFF"
                style={styles.iconLeft}
              />
            )}
          />
        ) : (
          <Text category="h5" style={styles.name}>
            {user.name}
          </Text>
        )}

        {/* Botón para activar edición */}
        {!editing && (
          <Button
            style={styles.editButton}
            size="small"
            accessoryLeft={() => (
              <MaterialIcons name="edit" size={16} color="#47B6FF" />
            )}
            onPress={() => setEditing(true)}
            status="control"
          >
            Editar Perfil
          </Button>
        )}
      </ImageBackground>
    </View>
  );
};

/**
 * Estilos del componente `ProfileHeader`.
 */
const styles = StyleSheet.create({
  headerWrapper: {
    width: '100%',
    overflow: 'hidden',
    borderWidth: 2,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    backgroundColor: '#47B6FF',
  },
  banner: {
    width: '100%',
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 20,
  },
  bannerImage: {
    resizeMode: 'cover',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#FFF',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 12,
    padding: 4,
  },
  name: {
    marginTop: 12,
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 20,
  },
  nameInput: {
    marginTop: 12,
    width: '80%',
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 8,
  },
  iconLeft: {
    marginLeft: 4,
  },
  editButton: {
    marginTop: 12,
    borderColor: '#FFF',
  },
});
