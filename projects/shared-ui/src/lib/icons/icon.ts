import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { SafeHtml } from '@angular/platform-browser';
import { switchMap } from 'rxjs';
import { IconRegistry } from './icon-registry';

/**
 * Renderiza un icono SVG inline por nombre desde el IconRegistry.
 * El nombre se resuelve a un archivo .svg (descargado e inyectado) o a SVG inline.
 * El SVG hereda el color via `currentColor`, asi que el color se controla con
 * clases de texto del tema (p. ej. text-(--lib-color-primary)) y el tamano con clases w/h.
 *
 * @example
 * <lib-icon name="check" class="w-6 h-6 text-(--lib-color-primary)" />
 */
@Component({
  selector: 'lib-icon',
  template: `<span class="inline-flex w-full h-full" [innerHTML]="svg()"></span>`,
  styles: `
    :host {
      display: inline-flex;
    }
    /* Tamano por defecto con especificidad 0 para que las clases de tamano del caller siempre ganen. */
    :where(:host) {
      width: 1em;
      height: 1em;
    }
    :host ::ng-deep svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class Icon {
  name = input.required<string>();

  private readonly registry = inject(IconRegistry);

  protected svg = toSignal<SafeHtml | null>(
    toObservable(this.name).pipe(switchMap(name => this.registry.resolve(name))),
    { initialValue: null },
  );
}
