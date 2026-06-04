import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Button, Icon } from 'shared-ui';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Button, Icon],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sandbox-angular');
}
