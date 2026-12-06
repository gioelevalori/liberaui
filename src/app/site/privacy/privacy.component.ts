import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AnimationsComponent } from '../../../../projects/libera-ui/src/lib/components/animations/animations.component';

@Component({
  selector: 'lib-privacy',
  standalone: true,
  imports: [AnimationsComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './privacy.component.html',
})
export class PrivacyComponent {}
