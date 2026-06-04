import { Component } from '@angular/core';

@Component({
  selector: 'lib-shared-ui',
  imports: [],
  template: ` <p>shared-ui works!</p> `,
  styles: ``,
})
export class SharedUI {}
export * from './components/button/button';
export * from './icons/icon-set';
export * from './icons/default-icons';
export * from './icons/icon-registry';
export * from './icons/icon';
