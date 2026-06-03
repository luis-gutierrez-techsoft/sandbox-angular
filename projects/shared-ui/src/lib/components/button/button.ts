import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

type ButtonVariant = 'primary' | 'secondary';

@Component({
  selector: 'lib-button',
  imports: [
    CommonModule
  ],
  template: `
<button class="background-color: blue-500 text-black font-bold py-2 px-4 rounded">
  @if (label(); as label){
    {{ label }}
  }
</button>
  `,
  styleUrl: './button.css'
})
export class Button {
  label = input<string | null>(null);
  variant = input<ButtonVariant>('primary');
}
