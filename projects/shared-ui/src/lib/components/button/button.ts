import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

type ButtonVariant = 'primary' | 'secondary';

@Component({
  selector: 'lib-button',
  imports: [
    CommonModule
  ],
  template: `
<button [ngClass]="variant">
  @if (label(); as label){
    {{ label }}
  }
</button>
  `,
})
export class Button {
  label = input<string | null>(null);
  variant = input<ButtonVariant>('primary');
}
