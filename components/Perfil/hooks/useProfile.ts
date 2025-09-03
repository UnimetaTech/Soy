/**
 * @file useProfile.ts
 * @description Hook personalizado para manejar el estado del perfil del usuario.
 * Permite editar, guardar o cancelar cambios, y manejar la visibilidad del modal de confirmación.
 *
 * @module Hooks/useProfile
 */

import { useState } from 'react';
import { ImageSourcePropType } from 'react-native';

/**
 * Interfaz que define la estructura del perfil de usuario.
 */
export interface User {
  name: string;
  email: string;
  phone: string;
  address: string;
  birthDate: Date | null;
  school: string;
  hobbies: string;
  avatar: ImageSourcePropType;
}

/**
 * Avatar por defecto que se utiliza cuando no hay uno definido.
 */
const defaultAvatar = require('@/assets/images/avatar.webp');

/**
 * Estado inicial para el usuario.
 */
const initialUser: User = {
  name: '',
  email: '',
  phone: '',
  address: '',
  birthDate: null,
  school: '',
  hobbies: '',
  avatar: defaultAvatar,
};

/**
 * Hook `useProfile`
 *
 * Maneja la lógica de edición del perfil del usuario, incluyendo:
 * - Estado actual del usuario (`user`)
 * - Estado temporal para edición (`tempUser`)
 * - Estado de edición (`editing`)
 * - Control del modal de confirmación (`modalVisible`)
 *
 * @returns Un objeto con estados y funciones para controlar la edición del perfil.
 */
export const useProfile = () => {
  const [user, setUser] = useState<User>(initialUser);
  const [editing, setEditing] = useState<boolean>(false);
  const [tempUser, setTempUser] = useState<User>(initialUser);
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  /**
   * Muestra el modal de confirmación antes de guardar cambios.
   */
  const confirmSave = () => setModalVisible(true);

  /**
   * Guarda los cambios realizados en el perfil y cierra el modal.
   */
  const saveChanges = () => {
    setUser(tempUser);
    setEditing(false);
    setModalVisible(false);
  };

  /**
   * Cancela la edición y restablece los valores temporales.
   */
  const cancelEdit = () => {
    setTempUser(user);
    setEditing(false);
  };

  return {
    user,
    tempUser,
    editing,
    modalVisible,
    setTempUser,
    setEditing,
    confirmSave,
    saveChanges,
    cancelEdit,
    setModalVisible,
  };
};
