import { TestBed } from '@angular/core/testing';
import { InputCheckboxComponent } from '../projects/libera-ui/src/lib/components/input-checkbox/input-checkbox.component';

describe('Checkbox interaction', () => {
  it('keeps native state, accessible name, and change output synchronized', () => {
    const fixture = TestBed.createComponent(InputCheckboxComponent);
    fixture.componentInstance.label = 'Enable notifications';
    const changed = vi
      .spyOn(fixture.componentInstance.checkedChange, 'emit')
      .mockReturnValue(undefined);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input.getAttribute('aria-label')).toBe('Enable notifications');
    expect(input.checked).toBe(true);
    input.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.checked).toBe(false);
    expect(changed).toHaveBeenCalledWith(false);
    fixture.componentInstance.disabled = true;
    fixture.detectChanges();
    expect(input.disabled).toBe(true);
  });
});
