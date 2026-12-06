import { Component, ChangeDetectionStrategy } from '@angular/core';
import {
  SelectComponent,
  SelectOption,
} from '../../../../projects/libera-ui/src/lib/components/select/select.component';
import { CodeComponent } from '../../../../projects/libera-ui/src/lib/components/code/code.component';
import { AnimationsComponent } from '../../../../projects/libera-ui/src/lib/components/animations/animations.component';

@Component({
  selector: 'lib-select-site',
  standalone: true,
  imports: [SelectComponent, CodeComponent, AnimationsComponent],
  templateUrl: './select-site.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './select-site.component.css',
})
export class SelectSiteComponent {
  public cities: SelectOption[] = [
    { label: 'New York', value: 'NY' },
    { label: 'Rome', value: 'RM' },
    { label: 'London', value: 'LDN' },
    { label: 'Istanbul', value: 'IST' },
    { label: 'Paris', value: 'PRS' },
  ];

  public codeImport = `import { SelectComponent } from 'libera-ui'`;
  public codeSelect = `<lib-select [options]="cities"></lib-select>`;
  public codeDisabled = `<lib-select [options]="cities" [disabled]="true"></lib-select>`;
}
