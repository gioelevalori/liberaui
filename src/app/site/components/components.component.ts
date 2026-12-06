import { TabComponent } from '../../../../projects/libera-ui/src/lib/components/tab/tab.component';
import { AccordionComponent } from '../../../../projects/libera-ui/src/lib/components/accordion/accordion.component';
import { AlertComponent } from '../../../../projects/libera-ui/src/lib/components/alert/alert.component';
import { InputDateComponent } from '../../../../projects/libera-ui/src/lib/components/input-date/input-date.component';
import { InputTextComponent } from '../../../../projects/libera-ui/src/lib/components/input-text/input-text.component';
import { InputNumberComponent } from '../../../../projects/libera-ui/src/lib/components/input-number/input-number.component';
import { InputPasswordComponent } from '../../../../projects/libera-ui/src/lib/components/input-password/input-password.component';
import { InputTextareaComponent } from '../../../../projects/libera-ui/src/lib/components/input-textarea/input-textarea.component';
import { InputFileComponent } from '../../../../projects/libera-ui/src/lib/components/input-file/input-file.component';
import { InputCheckboxComponent } from '../../../../projects/libera-ui/src/lib/components/input-checkbox/input-checkbox.component';
import { SelectComponent } from '../../../../projects/libera-ui/src/lib/components/select/select.component';
import { CardComponent } from '../../../../projects/libera-ui/src/lib/components/card/card.component';
import { TableComponent } from '../../../../projects/libera-ui/src/lib/components/table/table.component';
import { SwitchThemeComponent } from '../../../../projects/libera-ui/src/lib/components/switch-theme/switch-theme.component';
import { Component, DestroyRef, inject, ChangeDetectionStrategy } from '@angular/core';
import { DataTableComponent } from '../../../../projects/libera-ui/src/lib/components/data-table/data-table.component';
import { BadgeComponent } from '../../../../projects/libera-ui/src/lib/components/badge/badge.component';
import { TagComponent } from '../../../../projects/libera-ui/src/lib/components/tag/tag.component';
import { SkeletonComponent } from '../../../../projects/libera-ui/src/lib/components/skeleton/skeleton.component';
import { ProgressBarComponent } from '../../../../projects/libera-ui/src/lib/components/progress/progress.component';
import { AvatarComponent } from '../../../../projects/libera-ui/src/lib/components/avatar/avatar.component';
import { SliderComponent } from '../../../../projects/libera-ui/src/lib/components/slider/slider.component';
import { BreadcrumbComponent } from '../../../../projects/libera-ui/src/lib/components/breadcrumb/breadcrumb.component';
import { DrawerComponent } from '../../../../projects/libera-ui/src/lib/components/drawer/drawer.component';
import { PopoverComponent } from '../../../../projects/libera-ui/src/lib/components/popover/popover.component';
import { MultiSelectComponent } from '../../../../projects/libera-ui/src/lib/components/multi-select/multi-select.component';
import { DialogComponent } from '../../../../projects/libera-ui/src/lib/components/dialog/dialog.component';
import { ToastService } from '../../../../projects/libera-ui/src/lib/components/toast/toast.service';
import { TooltipComponent } from '../../../../projects/libera-ui/src/lib/components/tooltip/tooltip.component';
import { MenuComponent } from '../../../../projects/libera-ui/src/lib/components/menu/menu.component';
import { RadioGroupComponent } from '../../../../projects/libera-ui/src/lib/components/radio-group/radio-group.component';
import { ComboboxComponent } from '../../../../projects/libera-ui/src/lib/components/combobox/combobox.component';

import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { componentRegistry } from '../../component-registry';
import { ButtonComponent } from '../../../../projects/libera-ui/src/lib/components/button/button.component';
import { SwitchComponent } from '../../../../projects/libera-ui/src/lib/components/switch/switch.component';

@Component({
  selector: 'lib-components',
  standalone: true,
  imports: [
    FormsModule,
    RouterModule,
    ButtonComponent,
    SwitchComponent,
    InputTextComponent,
    InputNumberComponent,
    InputPasswordComponent,
    InputTextareaComponent,
    InputFileComponent,
    InputCheckboxComponent,
    SelectComponent,
    CardComponent,
    TableComponent,
    SwitchThemeComponent,
    TabComponent,
    AccordionComponent,
    AlertComponent,
    InputDateComponent,
    DialogComponent,
    TooltipComponent,
    MenuComponent,
    RadioGroupComponent,
    ComboboxComponent,
    DataTableComponent,
    BadgeComponent,
    TagComponent,
    SkeletonComponent,
    ProgressBarComponent,
    AvatarComponent,
    SliderComponent,
    BreadcrumbComponent,
    DrawerComponent,
    PopoverComponent,
    MultiSelectComponent,
  ],
  templateUrl: './components.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './components.component.css',
})
export class ComponentsComponent {
  query = '';
  category = 'All';
  readonly categories = [
    'All',
    'Actions',
    'Forms',
    'Data',
    'Layout',
    'Appearance',
    'Motion',
    'Feedback',
    'Overlays',
  ];
  readonly components = componentRegistry;
  readonly previewTabs = [
    { id: 'design', label: 'Design', content: 'A place for every detail.' },
    { id: 'code', label: 'Code', content: 'Ready for Angular.' },
  ];
  readonly previewQuestions = [
    {
      id: 'customize',
      title: 'Can I customize it?',
      content: 'Choose your colors, typography and spacing.',
    },
  ];
  previewChecked = true;
  previewDialog = false;
  previewDrawer = false;
  previewVolume: number | null = 60;
  previewPicks: (string | number)[] | null = ['Apple'];
  readonly previewColumns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'score', label: 'Score', sortable: true, align: 'end' as const },
  ];
  readonly previewRows = [
    { name: 'Ada', score: 92 },
    { name: 'Linus', score: 78 },
    { name: 'Grace', score: 85 },
  ];
  previewSize: string | number | null = 'm';
  readonly previewSizes = ['S', 'M', 'L'].map((label) => ({ value: label.toLowerCase(), label }));
  readonly previewMenu = [
    { id: 'edit', label: 'Edit' },
    { id: 'archive', label: 'Archive' },
  ];
  readonly previewFruit = ['Apple', 'Apricot', 'Banana', 'Cherry', 'Mango'].map((label) => ({
    value: label,
    label,
  }));
  private readonly toasts = inject(ToastService);
  showPreviewToast() {
    this.toasts.show({ title: 'Saved', message: 'This is a toast preview.', tone: 'success' });
  }
  previewCount = 0;
  constructor(route: ActivatedRoute) {
    route.queryParamMap
      .pipe(takeUntilDestroyed(inject(DestroyRef)))
      .subscribe((params) => (this.query = params.get('q') || ''));
  }
  get filtered() {
    const query = this.query.trim().toLowerCase();
    return this.components.filter(
      (item) =>
        (this.category === 'All' || item.category === this.category) &&
        `${item.label} ${item.description} ${item.category}`.toLowerCase().includes(query),
    );
  }
}
