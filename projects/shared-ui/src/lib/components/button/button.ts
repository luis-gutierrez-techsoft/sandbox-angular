import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

type ButtonVariant = 'primary' | 'secondary';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-(--lib-btn-primary-bg) text-(--lib-btn-primary-text)',
  secondary: 'bg-(--lib-btn-secondary-bg) text-(--lib-btn-secondary-text)',
}

@Component({
  selector: 'lib-button',
  imports: [
    CommonModule
  ],
  template: `
<button class="hover:bg-(--lib-btn-primary-bg-hover)" [ngClass]="styleByVariant()">
  @if (svgLeft()){
    <img [src]="svgLeft()" alt="icon" class="w-4 h-4 mr-2">
  }
  {{ label() }}
</button>
  `
})
export class Button {
  label = input.required<string>();
  variant = input<ButtonVariant>('primary');
  svgLeft = input<string | null>(null);

  styleByVariant = computed(() => VARIANT_CLASSES[this.variant()]);
}
