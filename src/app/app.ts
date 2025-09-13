import { Component, signal } from '@angular/core';
import { HelloWorld } from './hello-world/hello-world.component';

@Component({
  selector: 'app-root',
  imports: [HelloWorld],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myapp');
}
