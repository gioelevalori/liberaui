import { Component, inject, Input, ChangeDetectionStrategy } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { Toast, ToastService } from './toast.service';
import { LIBERA_UI_TEXT } from '../../text';

/** Place once near the application root; it renders every toast from ToastService. */
@Component({
  selector: 'lib-toast-outlet',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './toast.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './toast.component.css',
})
export class ToastOutletComponent {
  protected readonly text = inject(LIBERA_UI_TEXT);
  @Input() label = this.text.notifications;
  @Input() dismissLabel = this.text.dismissNotification;
  readonly service = inject(ToastService);
  trackById(_: number, toast: Toast) {
    return toast.id;
  }
}
