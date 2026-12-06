import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'lib-fixed-side-bar',
  standalone: true,
  imports: [],
  templateUrl: './fixed-side-bar.component.html',
  styleUrls: ['./fixed-side-bar.component.css', '../font.css'],
  changeDetection: ChangeDetectionStrategy.Default,
  encapsulation: ViewEncapsulation.None,
})
export class FixedSideBarComponent {}
