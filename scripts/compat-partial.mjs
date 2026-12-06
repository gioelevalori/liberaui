// Keeps the published library linkable by Angular 17 to 22.
//
// Angular 22 writes `ChangeDetectionStrategy.Eager` into partial declarations.
// The linker of Angular 21 and earlier looks the strategy up by name and
// rejects `Eager`, which it does not know. `Default` has the same value (1)
// in every version, Angular 22 included, so the build output uses that name.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'dist/libera-ui/fesm2022';
const files = readdirSync(dir).filter((name) => name.endsWith('.mjs'));
if (files.length === 0) throw new Error(`No bundles found in ${dir}. Run the library build first.`);

for (const name of files) {
  const file = join(dir, name);
  const source = readFileSync(file, 'utf8');
  const output = source.replaceAll(
    'ChangeDetectionStrategy.Eager',
    'ChangeDetectionStrategy.Default',
  );
  if (output.includes('.Eager')) throw new Error(`${file} still references Eager.`);
  writeFileSync(file, output);
}
console.log(`Partial declarations in ${files.length} bundle(s) are compatible with Angular 17+.`);
