import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'lib-navigation-bar',
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [],
  templateUrl: './navigation-bar.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrls: ['./navigation-bar.component.css', '../font.css'],
})
export class NavigationBarComponent {}
