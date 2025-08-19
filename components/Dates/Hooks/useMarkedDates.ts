/**
 * @file useMarkedDates.ts
 * @description Hook personalizado para generar el objeto `markedDates` compatible con `react-native-calendars`.
 * Marca fechas especiales definidas en `specialDates`, la fecha seleccionada y la fecha actual con estilos personalizados.
 *
 * @module Hooks/useMarkedDates
 */

import moment from 'moment';
import { specialDates } from '../Constants/SpecialDates';

type MarkedDateStyle = {
  customStyles: {
    container: {
      backgroundColor: string;
      borderRadius: number;
      borderWidth?: number;
      borderColor?: string;
    };
    text: {
      color: string;
      fontWeight: 'bold';
    };
  };
};

/**
 * Hook `useMarkedDates` que construye un objeto con estilos para fechas en el calendario:
 * - Fechas definidas en `specialDates` se resaltan con borde rosa y fondo blanco.
 * - La fecha actualmente seleccionada se destaca con fondo rosa fuerte y texto blanco.
 * - La fecha de hoy se marca si no coincide con ninguna especial.
 *
 * @param selectedDate - Fecha actualmente seleccionada en formato 'YYYY-MM-DD', o `null`.
 * @returns `Record<string, MarkedDateStyle>` con las fechas y sus estilos personalizados.
 */
export const useMarkedDates = (selectedDate: string | null): Record<string, MarkedDateStyle> => {
  // Fecha de hoy en formato ISO para comparación
  const today = moment().format('YYYY-MM-DD');

  // Inicializar marcado de fechas especiales
  const marked = specialDates.reduce<Record<string, MarkedDateStyle>>((acc, curr) => {
    acc[curr.date] = {
      customStyles: {
        container: {
          backgroundColor: '#ffffff',
          borderRadius: 10,
          borderWidth: 1,
          borderColor: '#ff1493',
        },
        text: {
          color: '#ff1493',
          fontWeight: 'bold',
        },
      },
    };
    return acc;
  }, {});

  // Si hay una fecha seleccionada, aplicarle estilo destacado
  if (selectedDate) {
    marked[selectedDate] = {
      ...(marked[selectedDate] || {}),
      customStyles: {
        container: {
          backgroundColor: '#F91CA1',
          borderRadius: 10,
        },
        text: {
          color: '#fff',
          fontWeight: 'bold',
        },
      },
    };
  }

  // Asegurar que la fecha de hoy esté marcada si no es especial
  if (!marked[today]) {
    marked[today] = {
      customStyles: {
        container: {
          backgroundColor: '#ff1493',
          borderRadius: 10,
        },
        text: {
          color: '#fff',
          fontWeight: 'bold',
        },
      },
    };
  }

  return marked;
};
