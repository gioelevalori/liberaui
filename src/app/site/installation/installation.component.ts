import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AnimationsComponent } from '../../../../projects/libera-ui/src/lib/components/animations/animations.component';
import { CodeComponent } from '../../../../projects/libera-ui/src/lib/components/code/code.component';

@Component({
  selector: 'lib-installation',
  standalone: true,
  imports: [AnimationsComponent, CodeComponent, RouterModule],
  templateUrl: './installation.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './installation.component.css',
})
export class InstallationComponent {
  readonly themeCode = "/* Your application's global stylesheet */\n@import 'libera-ui/theme.css';";
  readonly starterCode =
    'import { ButtonComponent } from \'libera-ui\';\n// Add ButtonComponent to your standalone component imports.\n\n<lib-button color="#176b3a">Create something</lib-button>';
  readonly textCode = `// app.config.ts
import { provideLiberaUiText } from 'libera-ui';

export const appConfig: ApplicationConfig = {
  providers: [
    provideLiberaUiText({
      noResults: 'Nessun risultato',
      previousPage: 'Precedente',
      nextPage: 'Successiva',
      pageStatus: (page, count) => \`Pagina \${page} di \${count}\`,
    }),
  ],
};`;
  public codeImport = `# Using npm
npm install libera-ui`;
}
