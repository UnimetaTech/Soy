/**
 * @file constants.ts
 * @description Constantes globales reutilizables en toda la aplicación.
 */

/**
 * URL corta que se utiliza para compartir la aplicación.
 * Puede integrarse en botones de compartir, mensajes o enlaces.
 *
 * @constant
 * @type {string}
 * @example
 * // Uso en botón
 * Share.share({ message: `¡Mira esta app! ${LINK_TO_SHARE}` });
 */
export const LINK_TO_SHARE = 'rebrand.ly/g6i4uio';

/**
 * Color principal usado en botones de acción y elementos destacados.
 * Este tono azul se utiliza para mantener consistencia visual en el branding.
 *
 * @constant
 * @type {string}
 * @example
 * <Button style={{ backgroundColor: BUTTON_COLOR }}>Enviar</Button>
 */
export const BUTTON_COLOR = '#47B6FF';
