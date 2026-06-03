import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

type ButtonVariant = 'primary' | 'secondary';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-(--color-primary) text-white',
  secondary: 'bg-var(--button-secondary-bg) text-white',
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
