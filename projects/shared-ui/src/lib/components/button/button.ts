import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

type ButtonVariant = 'primary' | 'secondary';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-(--bg-primary-boton) text-white',
  secondary: 'bg-(--bg-secundary-boton, #00ff00) text-white',
}

@Component({
  selector: 'lib-button',
  imports: [
    CommonModule
  ],
  template: `
<button class="hover:bg-blue-600" [ngClass]="styleByVariant()">
  @if (label(); as label){
    {{ label }}
  }
</button>
  `
})
export class Button {
  label = input<string | null>(null);
  variant = input<ButtonVariant>('primary');

  styleByVariant = computed(() => VARIANT_CLASSES[this.variant()]);
}
