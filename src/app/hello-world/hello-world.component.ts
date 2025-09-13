import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'hello-world',
  template: `<p>¡Hola mundo!</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelloWorld {}
