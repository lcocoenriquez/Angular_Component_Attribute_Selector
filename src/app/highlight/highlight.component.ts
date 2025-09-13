import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: '[highlight]',
  template: `<span style="background: yellow">Texto resaltado</span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HighlightText {}
