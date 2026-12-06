<div align="center">

<img src="https://raw.githubusercontent.com/gioelevalori/liberaui/master/docs/assets/logo.svg" alt="LiberaUI logo" width="64" height="64">

# LiberaUI

Thoughtful Angular components. A shared visual language. A playground to make them yours.

[Demo](https://liberaui.js.org/) · [Components](https://liberaui.js.org/#/components) · [Playground](https://liberaui.js.org/#/playground) · [GitHub](https://github.com/gioelevalori/liberaui)

</div>

![LiberaUI component catalog](https://raw.githubusercontent.com/gioelevalori/liberaui/master/docs/assets/components.png)

## Install

```sh
npm install libera-ui@^0.8.0
```

The library includes accessible Tabs, Accordion and Alert, a themed date picker, coordinated select menus, SVG icons and Angular forms support across the input components.

Version 0.8.0 adds support for Angular 22. The package declares support for Angular 17-22, and templates use the built-in control flow available since Angular 17.

Version 0.7.0 adds Multi-select, Slider, Drawer, Popover, Breadcrumb, Badge, Tag, Avatar, Skeleton, Progress bar and Spinner. The data table gains a cross-column filter, expandable row details and a lazy mode for server-side data. Use `provideLiberaUiText` to translate the text components render or announce on their own.

Version 0.6.0 adds a data table with keyboard multi-column sorting, pagination and selection, plus Dialog, Toast, Tooltip, Menu, Radio group and Combobox. Form controls, animations and copy feedback now update in zoneless applications, and the theme switcher renders on the server. Place `<lib-toast-outlet />` once near your application root to use `ToastService`.

Version 0.5.1 extends the Angular peer range to 17-21, replaces legacy animation triggers with CSS transitions, and isolates shared field styles from the consuming application. No Angular animation provider is required.

The library is compiled with Angular 22 and declares support for Angular 17-22. Builds are verified in new applications on Angular 17.3, 18.2, 19.2, 20.3, 21.2 and 22.3.

## Shared theme

Import once in your application's global stylesheet:

```css
@import 'libera-ui/theme.css';
```

The theme bundles Inter fonts and the shared visual tokens. Add the `dark-theme` class to the body to enable dark mode.

Add `ButtonComponent` to your standalone component's imports:

```ts
import { ButtonComponent } from 'libera-ui';
```

```html
<lib-button variant="outline" [radius]="12" size="comfortable">
  Create something
</lib-button>
```

See the [changelog](https://github.com/gioelevalori/liberaui/blob/master/projects/libera-ui/CHANGELOG.md) for release details.

## Components and Angular forms

Tabs, Accordion and Alert provide keyboard-friendly navigation and feedback. Text, password, number, date, textarea, select and checkbox components support reactive forms and template-driven forms.

```ts
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { InputTextComponent, TabComponent, AccordionComponent, AlertComponent } from 'libera-ui';
```

Add the required components and ReactiveFormsModule to your standalone imports. Use `[formControl]` or `formControlName` as you would with native inputs.

## Glass surfaces

The shared theme includes the opt-in Glass material:

```html
<div class="lib-glass lib-glass-backdrop">
  <section class="lib-glass-panel">Your content</section>
</div>
```

Glass supports light and dark themes, reduced transparency, forced colors and opaque fallback surfaces. In [Theme Studio](https://liberaui.js.org/#/playground), choose **Surface → Glass** to export a matching Angular component.

## Theme helpers

```ts
import { createThemeCss, DEFAULT_THEME } from 'libera-ui';
const css = createThemeCss({ ...DEFAULT_THEME, accent: '#2454ce', radius: 16 });
```

The [Theme Studio](https://liberaui.js.org/#/playground) exports theme CSS and a standalone Angular component. Share links preserve appearance, selected sections and preview settings.

## Explore and contribute

Browse the [component catalog](https://liberaui.js.org/#/components), try the [live playground](https://liberaui.js.org/#/playground), or read the [contribution guide](https://github.com/gioelevalori/liberaui/blob/master/CONTRIBUTING.md).

Bug reports, examples, documentation improvements and pull requests are welcome.

## License

Created by [Gioele Valori](https://github.com/gioelevalori). [MIT](https://github.com/gioelevalori/liberaui/blob/master/LICENSE), copyright (c) 2025 Libera-UI. Preserve the copyright and license notice when reusing the code.

## Themed date and select pickers

`InputDateComponent` provides a calendar that follows the shared light/dark tokens, supports keyboard navigation and optional `min`/`max` ISO dates. Enter dates directly or open the calendar button.

Select menus inherit the shared palette and spacing in browsers supporting `appearance: base-select`. Other browsers retain their native menu and keyboard behavior.

![LiberaUI Glass Theme Studio](https://raw.githubusercontent.com/gioelevalori/liberaui/master/docs/assets/theme-studio.png)

![Themed date picker on mobile](https://raw.githubusercontent.com/gioelevalori/liberaui/master/docs/assets/date-picker.png)
