/**
 * @file Constants/emergencyNumbers.ts
 * @description Listado de números de emergencia disponibles en la aplicación.
 * Cada entrada contiene un identificador único, el número de teléfono, un título descriptivo
 * y una breve descripción de su servicio.
 *
 * @module Constants/emergencyNumbers
 */

/**
 * Array de objetos que representa los distintos canales de atención de emergencias.
 * Utilizado por el componente `Atencion` para renderizar las opciones de contacto.
 */
export const emergencyNumbers = [
  {
    id: 1,
    number: '123',
    title: 'Policía Nacional',
    description: 'Línea única de emergencias Nacional',
  },
  {
    id: 2,
    number: '137',
    title: 'Hospital Departamental',
    description: 'Emergencias Hospital Departamental',
  },
  {
    id: 3,
    number: '119',
    title: 'Bomberos',
    description: 'Emergencias al cuerpo Oficial de Bomberos',
  },
  {
    id: 4,
    number: '144',
    title: 'Defensa Civil',
    description: 'Emergencias Defensa Civil',
  },
  {
    id: 5,
    number: '132',
    title: 'Cruz Roja',
    description: 'Emergencias Cruz Roja',
  },
];
