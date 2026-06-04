import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Observable, catchError, map, of, shareReplay } from 'rxjs';
import { DEFAULT_ICONS } from './default-icons';
import { IconSet, SHARED_UI_ICONS } from './icon-set';

/**
 * Resuelve iconos por nombre. Parte de DEFAULT_ICONS y fusiona encima los
 * IconSet aportados por el caller via provideSharedUiIcons(...), de modo que
 * el caller sobreescribe los defaults por nombre (analogo a la cascada CSS de colores).
 *
 * Cada valor puede ser una ruta/URL a un archivo .svg (se descarga e inyecta inline,
 * con cache) o SVG inline. En ambos casos el SVG queda inline para ser recoloreable.
 */
@Injectable({ providedIn: 'root' })
export class IconRegistry {
  private readonly http = inject(HttpClient);
  private readonly sanitizer = inject(DomSanitizer);

  /** nombre -> ruta .svg | svg inline */
  private readonly sources: IconSet;
  /** cache de descargas por ruta */
  private readonly cache = new Map<string, Observable<SafeHtml>>();

  constructor() {
    const contributions = inject(SHARED_UI_ICONS, { optional: true }) as IconSet[] | null;
    this.sources = { ...DEFAULT_ICONS, ...Object.assign({}, ...(contributions ?? [])) };
  }

  /** SVG inline (sanitizado) del icono, o null si no existe. */
  resolve(name: string): Observable<SafeHtml | null> {
    const source = this.sources[name];
    if (!source) {
      console.warn(`[lib-icon] icono no registrado: "${name}"`);
      return of(null);
    }

    // SVG inline directo.
    if (source.trim().startsWith('<')) {
      return of(this.sanitizer.bypassSecurityTrustHtml(source));
    }

    // Ruta/URL a un archivo .svg -> descarga + inyeccion inline (cacheada).
    let req = this.cache.get(source);
    if (!req) {
      req = this.http.get(source, { responseType: 'text' }).pipe(
        map(svg => this.sanitizer.bypassSecurityTrustHtml(svg)),
        catchError(() => {
          console.warn(`[lib-icon] no se pudo cargar el svg: "${source}"`);
          return of(this.sanitizer.bypassSecurityTrustHtml(''));
        }),
        shareReplay(1),
      );
      this.cache.set(source, req);
    }
    return req;
  }

  /** Registra o sobreescribe iconos en runtime. */
  register(icons: IconSet): void {
    Object.assign(this.sources, icons);
  }
}
