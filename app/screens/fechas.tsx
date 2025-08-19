/**
 * @file Fechas.tsx
 * @description Pantalla que muestra un calendario interactivo junto a una lista de fechas especiales.
 * Permite seleccionar fechas específicas desde una lista para navegar en el calendario.
 *
 * @module Screens/Fechas
 */

import React, { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { Layout } from "@ui-kitten/components";

import CalendarView, { CalendarViewRef } from "@/components/Dates/ui/Calendar/CalendarView";
import { SpecialDatesList } from "@/components/Dates/ui/SpecialDayList/SpecialDatesList";
import Header from "@/components/ui/Headersection";
import { ScreenContainer } from "@/components/ui/ScreenBack";

/**
 * Pantalla `Fechas` que integra un calendario navegable y una lista de fechas especiales.
 * Permite a los usuarios seleccionar una fecha desde la lista, la cual se refleja automáticamente en el calendario.
 */
export default function Fechas() {
  const calendarRef = useRef<CalendarViewRef>(null);

  // Efecto para depuración: muestra mensajes en montaje y desmontaje del componente
  useEffect(() => {
    console.log("📦 FechasScreen: mounted", Date.now());
    return () => {
      console.log("📪 FechasScreen: unmounted", Date.now());
    };
  }, []);

  /**
   * Maneja la selección de una fecha desde la lista de fechas especiales.
   * Navega a la fecha correspondiente en el calendario.
   *
   * @param date - Fecha seleccionada en formato string.
   * @param label - Etiqueta opcional para la fecha.
   */
  const handleSelectDate = (date: string, label?: string) => {
    if (calendarRef.current) {
      calendarRef.current.goToDate(date, label);
    }
  };

  return (
    <Layout style={styles.container}>
      <Header />

      <ScreenContainer>
        <View style={styles.content}>
          {/* Calendario interactivo */}
          <CalendarView ref={calendarRef} />

          {/* Lista de fechas especiales */}
          <SpecialDatesList onSelectDate={handleSelectDate} />
        </View>
      </ScreenContainer>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  content: {
    flex: 1,
    paddingBottom: 30,
    alignItems: "center",
    justifyContent: "flex-start",
    width: "100%",
  },
});
