/**
 * @file SpecialDatesList.tsx
 * @description Componente que renderiza una lista animada de fechas especiales. Permite al usuario:
 * - Ver todas las fechas definidas en `specialDates`.
 * - Navegar rápidamente a la fecha actual pulsando el botón "Hoy".
 * - Seleccionar cualquier fecha de la lista, disparando el callback `onSelectDate`.
 *
 * @module Components/SpecialDatesList
 */

import React from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import Text from '@/components/ui/Text';
import { specialDates } from '../../Constants/SpecialDates';

interface SpecialDatesListProps {
  /** Callback que recibe la fecha seleccionada y su etiqueta (label). */
  onSelectDate: (date: string, label?: string) => void;
}

/**
 * `SpecialDatesList` muestra un contenedor con:
 * - Cabecera con título y botón "Hoy" para volver a la fecha actual.
 * - FlatList animada de todas las fechas especiales, ordenadas cronológicamente.
 * Al pulsar un ítem, invoca `onSelectDate(date, label)`.
 *
 * @param onSelectDate - Función llamada cuando el usuario selecciona una fecha.
 */
export const SpecialDatesList: React.FC<SpecialDatesListProps> = ({ onSelectDate }) => {
  // Ordenar fechas especiales por fecha ascendente
  const sortedDates = React.useMemo(
    () =>
      [...specialDates].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      ),
    []
  );

  /**
   * Regresa a la fecha de hoy, buscando su label si existe en `specialDates`.
   */
  const handleResetToToday = () => {
    const today = new Date().toISOString().split('T')[0];
    const found = specialDates.find(d => d.date === today);
    onSelectDate(today, found?.label);
  };

  return (
    <View style={styles.container}>
      {/* Cabecera con título y botón para volver a hoy */}
      <View style={styles.header}>
        <Text style={styles.title}>🎉 Fechas especiales</Text>
        <TouchableOpacity
          onPress={handleResetToToday}
          style={styles.resetButton}
          activeOpacity={0.8}
        >
          <Text style={styles.resetText}>Hoy</Text>
        </TouchableOpacity>
      </View>

      {/* Lista animada de fechas especiales */}
      <FlatList
        data={sortedDates}
        keyExtractor={(item) => item.date}
        style={{ flex: 1 }}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        getItemLayout={(data, index) => ({
          length: 60, // altura aproximada de cada item + separador
          offset: 70 * index, // (altura + separador) * index
          index,
        })}
        initialNumToRender={8}
        onEndReachedThreshold={0.5}
        renderItem={({ item, index }) => (
          <Animatable.View
            animation="fadeInUp"
            delay={Math.min(index, 10) * 100}
            duration={500}
            useNativeDriver
          >
            <TouchableOpacity
              style={styles.item}
              activeOpacity={0.85}
              onPress={() => onSelectDate(item.date, item.label)}
            >
              <View style={styles.itemContent}>
                <Text style={styles.label}>{item.label}</Text>
                <Text style={styles.date}>{formatDate(item.date)}</Text>
              </View>
            </TouchableOpacity>
          </Animatable.View>
        )}
      />
    </View>
  );
};

/**
 * Formatea una cadena ISO 'YYYY-MM-DD' a 'D mes' en español.
 *
 * @param isoDate - Fecha en formato ISO.
 * @returns Cadena formateada, por ejemplo "15 marzo".
 */
const formatDate = (isoDate: string): string => {
  const months = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];
  const [year, month, day] = isoDate.split('-');
  return `${parseInt(day)} ${months[parseInt(month) - 1]}`;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '90%',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderRadius: 16,
    padding: 16,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F91CA1',
  },
  resetButton: {
    backgroundColor: '#F91CA1',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    elevation: 2,
  },
  resetText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 20,
  },
  item: {
    backgroundColor: '#ffe0f0',
    borderWidth: 1,
    borderColor: '#F91CA1',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 18,
    shadowColor: '#F91CA1',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  label: {
    color: '#c2185b',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginRight: 10,
  },
  date: {
    color: '#c2185b',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
