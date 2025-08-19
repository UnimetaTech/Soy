/**
 * @file tipsData.ts
 * @description Datos estáticos de consejos de desarrollo personal para mostrar en componentes de la aplicación.
 *
 * @module Constants/tipsData
 */

/**
 * Tip representa un consejo numerado con título y descripción detallada.
 *
 * @typedef {Object} Tip
 * @property {number} number      - Número secuencial del consejo.
 * @property {string} title       - Título breve del consejo.
 * @property {string} description - Descripción extensa del consejo.
 */
export interface Tip {
  number: number;
  title: string;
  description: string;
}

/**
 * Array de objetos `Tip` que contiene una serie de recomendaciones prácticas
 * para mejorar la productividad, la motivación y el bienestar personal.
 *
 * @constant {Tip[]}
 * @example
 * import { tipsData } from './tipsData';
 *
 * tipsData.forEach(tip => {
 *   console.log(`${tip.number}. ${tip.title}: ${tip.description}`);
 * });
 */
export const tipsData: Tip[] = [
  {
    number: 1,
    title: "Conéctate con tu pasión",
    description:
      "Identificar aquello que te apasiona es el primer paso para una vida con propósito. Pregúntate qué actividades te hacen perder la noción del tiempo, cuáles despiertan tu creatividad o te llenan de energía. Cuando alineas tus metas con tus pasiones, el trabajo se convierte en una fuente de entusiasmo, y no en una carga diaria. Escucha a tu intuición y da espacio a lo que realmente disfrutas.",
  },
  {
    number: 2,
    title: "Fija objetivos SMART",
    description:
      "Establecer metas claras y bien definidas aumenta significativamente tus probabilidades de éxito. Las metas SMART (Específicas, Medibles, Alcanzables, Relevantes y con un Tiempo definido) te dan dirección y estructura. En lugar de decir 'quiero mejorar', di 'quiero leer un libro de liderazgo al mes durante seis meses'. Así sabrás exactamente qué hacer, cómo hacerlo y cuándo alcanzarlo.",
  },
  {
    number: 3,
    title: "Celebra cada logro",
    description:
      "A menudo esperamos grandes éxitos para sentirnos satisfechos, pero celebrar los pequeños logros diarios es clave para mantenernos motivados. Reconocer el esfuerzo y los avances incrementales fortalece la autoestima y nos mantiene en el camino. Tómate un momento para felicitarte, recompensarte o simplemente agradecerte por seguir adelante.",
  },
  {
    number: 4,
    title: "Abraza el aprendizaje",
    description:
      "Nunca es tarde para aprender algo nuevo. En un mundo en constante cambio, quienes siguen creciendo intelectualmente se adaptan mejor a los desafíos. Ya sea a través de libros, cursos, podcasts o conversaciones profundas, cada experiencia de aprendizaje te convierte en una mejor versión de ti mismo. Aprende con humildad y entusiasmo.",
  },
  {
    number: 5,
    title: "Rodéate de inspiración",
    description:
      "Las personas con las que te rodeas tienen un impacto directo en tu mentalidad y tus hábitos. Busca ambientes y compañías que te eleven, que te desafíen a crecer y te inspiren a alcanzar nuevas metas. Una comunidad positiva no solo te acompaña, sino que te impulsa a ser tu mejor versión.",
  },
  {
    number: 6,
    title: "Encuentra un mentor",
    description:
      "Un mentor puede ayudarte a evitar errores comunes, identificar oportunidades invisibles y crecer más rápido. No necesitas que sea una figura perfecta, sino alguien dispuesto a compartir su experiencia contigo. Escucha con mente abierta, haz preguntas y agradece cada consejo: el aprendizaje de otros es un recurso invaluable.",
  },
  {
    number: 7,
    title: "Desarrolla tu disciplina",
    description:
      "La motivación es útil para comenzar, pero la disciplina es lo que te mantiene en movimiento. Crea rutinas diarias que apoyen tus metas, incluso en los días en que no tienes ganas. La verdadera diferencia entre quienes logran resultados y quienes no, es la capacidad de actuar consistentemente a pesar de las circunstancias.",
  },
  {
    number: 8,
    title: "Practica la gratitud",
    description:
      "Agradecer diariamente por lo que tienes —grande o pequeño— transforma tu percepción del mundo. La gratitud reduce el estrés, fortalece tus relaciones y mejora tu bienestar emocional. Puedes escribir tres cosas positivas al final del día o simplemente detenerte a reconocer lo bueno en tu vida.",
  },
  {
    number: 9,
    title: "Gestiona tu tiempo",
    description:
      "Tener el control de tu agenda es tener el control de tu vida. Aprende a decir 'no' a lo que no suma, y a priorizar tareas que impactan tus objetivos. Usa herramientas como listas, temporizadores o bloques de tiempo. No se trata de hacer más, sino de hacer lo que realmente importa.",
  },
  {
    number: 10,
    title: "Acepta los errores",
    description:
      "Errar no solo es humano, es necesario. Cada fallo es una lección disfrazada. En vez de castigarte por equivocarte, reflexiona sobre lo aprendido y cómo mejorar. Aquellos que se atreven a fallar son los que más evolucionan. Cambia tu perspectiva: el error es parte del proceso.",
  },
  {
    number: 11,
    title: "Cuida tu energía",
    description:
      "Tu cuerpo y tu mente son tus herramientas principales para alcanzar cualquier objetivo. Dormir bien, alimentarte correctamente y moverte con regularidad no son lujos, son necesidades. Escucha tu cuerpo, reconoce cuándo necesitas un descanso y protégelo como tu recurso más valioso.",
  },
  {
    number: 12,
    title: "Haz networking consciente",
    description:
      "Construir relaciones auténticas y recíprocas puede abrirte puertas inimaginables. No se trata de cuántos contactos tienes, sino de cuántas conexiones significativas cultivas. Escucha más de lo que hablas, ofrece valor primero y mantén la relación viva más allá de lo profesional.",
  },
  {
    number: 13,
    title: "Visualiza tu éxito",
    description:
      "Antes de lograr cualquier meta, debes poder verla con claridad en tu mente. Cierra los ojos e imagínate alcanzando eso que tanto deseas: ¿cómo te sientes?, ¿quién te rodea?, ¿qué has logrado superar? La visualización fortalece la autoconfianza, enfoca tu energía y te prepara mentalmente para el éxito.",
  },
  {
    number: 14,
    title: "Sal de tu zona de confort",
    description:
      "La comodidad es un buen lugar para descansar, pero nunca para crecer. Atrévete a hacer cosas nuevas, incomodarte, equivocarte y aprender. Cada paso fuera de lo conocido es una oportunidad para descubrir nuevas habilidades y expandir tus límites. La magia ocurre fuera de la zona segura.",
  },
  {
    number: 15,
    title: "Sé constante, no perfecto",
    description:
      "Esperar el momento perfecto o resultados impecables puede frenarte por completo. En lugar de eso, concéntrate en avanzar un poco cada día. La constancia vence al talento cuando el talento no es constante. El progreso real es acumulativo, silencioso y sostenido en el tiempo.",
  },
];
