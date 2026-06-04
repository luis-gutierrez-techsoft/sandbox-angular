import { InjectionToken, Provider } from '@angular/core';

/**
 * Conjunto de iconos: nombre -> ruta a un archivo .svg (se descarga e inyecta inline)
 * o markup SVG inline.
 * Los SVG deberian usar `currentColor` en fill/stroke para ser recoloreables
 * mediante las clases de color del tema (p. ej. text-(--lib-color-primary)).
 */
export type IconSet = Record<string, string>;

/**
 * Token DI multi para que el caller aporte/sobreescriba iconos.
 * Cada `provideSharedUiIcons(...)` agrega un IconSet; el IconRegistry los
 * fusiona sobre los DEFAULT_ICONS, de modo que el caller siempre gana por nombre.
 */
export const SHARED_UI_ICONS = new InjectionToken<IconSet>('SHARED_UI_ICONS');

/**
 * Registra (o sobreescribe) iconos de la libreria desde el caller.
 *
 * @example
 * // app.config.ts
 * providers: [
 *   provideSharedUiIcons({ check: 'icons/check.svg', star: 'icons/star.svg' })
 * ]
 */
export function provideSharedUiIcons(icons: IconSet): Provider {
  return { provide: SHARED_UI_ICONS, useValue: icons, multi: true };
}
