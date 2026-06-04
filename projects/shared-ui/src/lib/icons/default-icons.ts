import { IconSet } from './icon-set';

/**
 * Iconos por defecto de la libreria. Monocromaticos y recoloreables:
 * usan `currentColor` y no fijan width/height (lo controla el componente lib-icon).
 * El caller puede sobreescribir cualquiera por nombre con provideSharedUiIcons(...).
 */
export const DEFAULT_ICONS: IconSet = {
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,

  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,

  'chevron-right': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`,
};
