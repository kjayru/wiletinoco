import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { readFileSync } from 'fs';
import { join } from 'path';

export class ServerTranslateLoader implements TranslateLoader {
  getTranslation(lang: string): Observable<TranslationObject> {
    try {
      const filePath = join(process.cwd(), 'src', 'assets', 'i18n', `${lang}.json`);
      const content = readFileSync(filePath, 'utf-8');
      return of(JSON.parse(content) as TranslationObject);
    } catch {
      return of({} as TranslationObject);
    }
  }
}
