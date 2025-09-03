/**
 * @file CalendarView.tsx
 * @description Componente de calendario interactivo con fechas especiales destacadas y mensajes emergentes (popups) para etiquetas.
 * Permite navegar programáticamente a una fecha (`goToDate`) y muestra animaciones de fundido y popup al seleccionar fechas.
 *
 * @module Components/CalendarView
 */

import React, {
  forwardRef,
  useImperativeHandle,
  useState,
  useEffect,
  useRef,
} from 'react';
import { StyleSheet, Animated } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import moment from 'moment';

import { specialDates } from '../../Constants/SpecialDates';
import { usePopup } from '../../Hooks/usePopup';
import { useMarkedDates } from '../../Hooks/useMarkedDates';
import { PopupMessage } from './PopupMessage';

/**
 * Interfaz que expone métodos al componente padre vía ref.
 */
export interface CalendarViewRef {
  /**
   * Navega el calendario a la fecha especificada y muestra un popup con la etiqueta opcional.
   *
   * @param date - Fecha en formato 'YYYY-MM-DD'.
   * @param label - Etiqueta a mostrar en popup (opcional).
   */
  goToDate: (date: string, label?: string) => void;
}

/**
 * `CalendarView` es un componente forwardRef que:
 * - Renderiza un calendario con fechas especiales (desde `specialDates`).
 * - Destaca la fecha seleccionada y la fecha actual.
 * - Muestra un mensaje emergente (popup) al seleccionar fechas especiales o navegar programáticamente.
 * - Emite animación de fundido al cambiar de mes o fecha actual.
 */
const CalendarView = forwardRef<CalendarViewRef>((_props, ref) => {
  // Estado de la fecha seleccionada y la fecha actualmente visible
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState<string>(
    moment().format('YYYY-MM-DD')
  );

  // Animación de fundido para la vista de calendario
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Hook para manejar los popups
  const { popupLabel, popupAnim, showPopup } = usePopup();

  // Hook para obtener estilos de fechas marcadas
  const markedDates = useMarkedDates(selectedDate);

  // Exponer método goToDate al padre
  useImperativeHandle(ref, () => ({
    goToDate(date: string, label?: string) {
      setSelectedDate(date);
      setCurrentDate(date);
      if (label) showPopup(label);
    },
  }));

  // Animar opacidad cuando cambia la fecha actual
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [currentDate]);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Calendar
        key={currentDate}
        current={currentDate}
        markedDates={markedDates}
        markingType="custom"
        onDayPress={(day: DateData) => {
          setSelectedDate(day.dateString);
          setCurrentDate(day.dateString);
          const found = specialDates.find(d => d.date === day.dateString);
          if (found?.label) showPopup(found.label);
        }}
        theme={{
          backgroundColor: '#fff',
          calendarBackground: '#fff',
          textDayFontWeight: '500',
          todayTextColor: '#ff1493',
          dayTextColor: '#222222',
          monthTextColor: '#ff1493',
          arrowColor: '#F91CA1',
          textMonthFontWeight: 'bold',
          textMonthFontSize: 18,
          textDayFontSize: 16,
          selectedDayBackgroundColor: '#F91CA1',
          selectedDayTextColor: '#ffffff',
        }}
      />

      {popupLabel && <PopupMessage label={popupLabel} anim={popupAnim} />}
    </Animated.View>
  );
});

export default CalendarView;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    marginVertical: 20,
    borderRadius: 12,
    borderWidth: 2,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    position: 'relative',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});
