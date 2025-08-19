/**
 * @file ProfileField.tsx
 * @description Componente reutilizable para mostrar o editar un campo del perfil de usuario.
 * Soporta texto plano, inputs y selección de fecha, dependiendo del campo y del estado de edición.
 *
 * @module Components/ProfileField
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Input, Datepicker, NativeDateService, useTheme } from '@ui-kitten/components';
import { MaterialIcons } from '@expo/vector-icons';

import Text from '@/components/ui/Text';
import { User } from '../hooks/useProfile';

const dateService = new NativeDateService('es', { format: 'DD/MM/YYYY' });

/**
 * Formatea una fecha a string legible.
 *
 * @param date - Fecha a formatear.
 * @returns Fecha formateada como cadena.
 */
const formatDate = (date: Date | null): string =>
  date instanceof Date ? date.toLocaleDateString('es-CO') : '';

/**
 * Devuelve el nombre del ícono de MaterialIcons correspondiente a una etiqueta.
 *
 * @param label - Nombre del campo.
 * @returns Nombre del ícono.
 */
const iconForField = (label: string) => {
  switch (label.toLowerCase()) {
    case 'email': return 'email';
    case 'teléfono':
    case 'telefono': return 'phone';
    case 'dirección':
    case 'direccion': return 'place';
    case 'fecha de nacimiento': return 'calendar-today';
    case 'escuela': return 'school';
    case 'hobbies': return 'brush';
    default: return 'person';
  }
};

/**
 * `ProfileField` muestra un campo del perfil de usuario, y permite editarlo si `editing` es `true`.
 * Soporta campos de texto y fecha.
 *
 * @param label - Nombre visible del campo.
 * @param valueKey - Clave del campo en el objeto `User`.
 * @param editing - Si el campo está en modo de edición.
 * @param user - Datos actuales del usuario.
 * @param tempUser - Datos temporales en edición.
 * @param setTempUser - Función para actualizar `tempUser`.
 * @param multiline - Indica si el input debe ser multilínea (opcional).
 */
export const ProfileField = ({
  label,
  valueKey,
  editing,
  user,
  tempUser,
  setTempUser,
  multiline = false,
}: {
  label: string;
  valueKey: keyof User;
  editing: boolean;
  user: User;
  tempUser: User;
  setTempUser: (u: User) => void;
  multiline?: boolean;
}) => {
  const theme = useTheme();
  const accent = '#47B6FF';

  return (
    <Card style={[styles.card, { backgroundColor: theme['background-basic-color-1'] }]}>
      <View style={styles.header}>
        <MaterialIcons
          name={iconForField(label)}
          size={24}
          color={accent}
          style={styles.headerIcon}
        />
        <Text category="s2" style={[styles.label, { color: accent }]}>
          {label}
        </Text>
      </View>

      {/* Campo editable con Datepicker */}
      {editing && label.toLowerCase() === 'fecha de nacimiento' ? (
        <Datepicker
          date={tempUser[valueKey] as Date | null}
          onSelect={(date) => setTempUser({ ...tempUser, [valueKey]: date })}
          placeholder="Selecciona la fecha"
          min={new Date(1900, 0, 1)}
          max={new Date()}
          dateService={dateService}
          placement="bottom start"
          style={[styles.input, { borderColor: accent }]}
        />
      ) : editing ? (
        // Campo editable con Input
        <Input
          value={String(tempUser[valueKey] ?? '')}
          placeholder={`Ingresa ${label.toLowerCase()}`}
          multiline={multiline}
          textStyle={multiline ? { minHeight: 60 } : {}}
          onChangeText={(text) => setTempUser({ ...tempUser, [valueKey]: text })}
          style={[styles.input, { borderColor: accent }]}
        />
      ) : (
        // Vista de solo lectura
        <View style={styles.view}>
          <Text category="p1" style={styles.text}>
            {label.toLowerCase() === 'fecha de nacimiento'
              ? formatDate(user[valueKey] as Date | null)
              : String(user[valueKey] ?? '')}
          </Text>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '90%',
    marginVertical: 8,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerIcon: {
    marginRight: 8,
  },
  label: {
    fontWeight: '600',
    fontSize: 16,
  },
  view: {
    paddingVertical: 8,
  },
  text: {
    fontSize: 16,
    color: '#222',
  },
  input: {
    backgroundColor: '#F5F9FF',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
