import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideSharedUiIcons } from 'shared-ui';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // Necesario para que lib-icon pueda descargar los archivos .svg.
    provideHttpClient(),
    // El caller sobreescribe iconos por nombre apuntando a sus archivos .svg (en public/).
    // 'check' pisa el default de la libreria; 'star' es un icono nuevo propio del caller.
    // Quita esto para volver a los defaults de la libreria.
    provideSharedUiIcons({
      check: 'icons/check.svg',
      star: 'icons/star.svg',
    }),
  ]
};
