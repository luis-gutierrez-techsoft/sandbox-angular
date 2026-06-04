import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Icon } from '../../icons/icon';

type ButtonVariant = 'primary' | 'secondary' | 'error';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-(--lib-btn-primary-bg) text-(--lib-btn-primary-text) hover:bg-[color-mix(in_srgb,var(--lib-btn-primary-bg)_90%,black)]',
  secondary: 'bg-(--lib-btn-secondary-bg) text-(--lib-btn-secondary-text) hover:bg-[color-mix(in_srgb,var(--lib-btn-secondary-bg)_90%,black)]',
  error: 'bg-(--lib-btn-error-bg) text-(--lib-btn-error-text) hover:bg-[color-mix(in_srgb,var(--lib-btn-error-bg)_90%,black)]',
}

@Component({
  selector: 'lib-button',
  imports: [
    CommonModule,
    Icon
  ],
  template: `
<button [ngClass]="styleByVariant()">
  @if (iconLeft()){
    <lib-icon [name]="iconLeft()!" class="w-4 h-4 mr-2"></lib-icon>
  } @else if (svgLeft()){
    <img [src]="svgLeft()" alt="icon" class="w-4 h-4 mr-2">
  }
  {{ label() }}
</button>
  `
})
export class Button {
  label = input.required<string>();
  variant = input<ButtonVariant>('primary');
  /** Nombre de icono registrado en el IconRegistry (recoloreable, hereda el color del texto). */
  iconLeft = input<string | null>(null);
  /** @deprecated Usa `iconLeft` con un icono registrado. Path a un SVG mostrado como <img> (no recoloreable). */
  svgLeft = input<string | null>(null);

  styleByVariant = computed(() => VARIANT_CLASSES[this.variant()]);
}
