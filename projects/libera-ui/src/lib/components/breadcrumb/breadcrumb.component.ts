import { Component, inject, Input, ChangeDetectionStrategy } from '@angular/core';
import { LIBERA_UI_TEXT } from '../../text';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/**
 * Landmark-labelled trail. The last item is the current page; separators are drawn in CSS
 * so screen readers do not announce them.
 */
@Component({
  selector: 'lib-breadcrumb',
  standalone: true,
  imports: [],
  template: `<nav [attr.aria-label]="label">
    <ol>
      @for (item of items; track item; let last = $last) {
        <li>
          @if (!last && item.href) {
            <a [href]="item.href">{{ item.label }}</a>
          } @else {
            <span [attr.aria-current]="last ? 'page' : null">{{ item.label }}</span>
          }
        </li>
      }
    </ol>
  </nav>`,
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './breadcrumb.component.css',
})
export class BreadcrumbComponent {
  protected readonly text = inject(LIBERA_UI_TEXT);
  @Input() items: BreadcrumbItem[] = [];
  @Input() label = this.text.breadcrumb;
}
