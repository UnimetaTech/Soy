/**
 * @file violentometroConstants.ts
 * @description Constantes utilizadas para configurar el termómetro de violencia:
 *  - Colores y etiquetas de cada sección.
 *  - Listas de comportamientos por nivel.
 *  - Dimensiones y cálculos para el renderizado del termómetro.
 *
 * @module Constants/violentometro
 */

import { Dimensions } from "react-native";

/**
 * Colores de fondo para cada sección del termómetro, de menor a mayor gravedad.
 * @constant {string[]}
 */
export const SECTION_COLORS = [
  "yellow",
  "orange",
  "red",
];

/**
 * Color y etiqueta para el nivel “Sin violencia”.
 * @constant {string}
 */
export const NO_VIOLENCE_COLOR = "#FFFFFF";
export const NO_VIOLENCE_LABEL = "Sin violencia";

/**
 * Mensajes de cabecera para cada sección, en el mismo orden que `SECTION_COLORS`.
 * @constant {string[]}
 */
export const SECTION_LABELS = [
  "¡Ten cuidado! El termómetro de violencia",
  "¡Reacciona! Es momento de intervención",
  "¡Urgente! Busca ayuda",
];

/**
 * Listado de comportamientos correspondientes a la sección amarilla (riesgo bajo).
 * @constant {string[]}
 */
export const YELLOW_ITEMS = [
  "Intimidar, amenaza",
  "Humillar en público",
  "Ridiculizar, ofender",
  "Descalificar",
  "Culpabilizar",
  "Celar",
  "Ignorar, ley del hielo",
  "Mentir, engaña",
  "Chantajear",
  "Bromas hirientes",
];

/**
 * Listado de comportamientos correspondientes a la sección naranja (riesgo medio).
 * @constant {string[]}
 */
export const ORANGE_ITEMS = [
  "Cachetear",
  "Atacar",
  "Empujar",
  "Jalonar",
  "Pellizcar",
  "Arañar",
  "Golpear jugando",
  "Destruir artículos personales",
  "Controlar",
  "Prohibir",
];

/**
 * Listado de comportamientos correspondientes a la sección roja (riesgo alto).
 * @constant {string[]}
 */
export const RED_ITEMS = [
  "Feminicidio",
  "Mutilar",
  "Violar",
  "Abuso sexual",
  "Forzar a una relación sexual",
  "Amenazar de muerte",
  "Amenazar con objetos o armas",
  "Patear",
];

/**
 * Dimensiones de pantalla para cálculo de tamaño del termómetro.
 * @private
 */
const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

/**
 * Ancho máximo del termómetro (80% de pantalla o 160px, lo que sea menor).
 * @constant {number}
 */
export const THERM_WIDTH = Math.min(160, screenWidth * 0.8);

/**
 * Altura máxima del termómetro (120% de pantalla o 500px, lo que sea menor).
 * @constant {number}
 */
export const THERM_HEIGHT = Math.min(500, screenHeight * 1.2);

/**
 * Número de secciones en el termómetro (igual al largo de `SECTION_COLORS`).
 * @constant {number}
 */
export const NUM_SECTIONS = SECTION_COLORS.length;

/**
 * Altura de cada sección en el termómetro, dividida equitativamente.
 * @constant {number}
 */
export const SECTION_HEIGHT = THERM_HEIGHT / NUM_SECTIONS;

/**
 * Altura del cuadro indicador que marca el nivel actual.
 * @constant {number}
 */
export const MARKER_BOX_HEIGHT = 56;

/**
 * Margen interior para el contenedor del marcador.
 * @constant {number}
 */
export const MARKER_CONTAINER_MARGIN = 10;
