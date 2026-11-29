import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

const LANG_KEY = 'wt_lang';
const DEFAULT_LANG = 'es';
const SUPPORTED_LANGS = ['es', 'en'];

@Injectable({ providedIn: 'root' })
export class LanguageService {
  constructor(
    private translate: TranslateService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  init(): Promise<void> {
    this.translate.addLangs(SUPPORTED_LANGS);
    this.translate.setDefaultLang(DEFAULT_LANG);
    const saved = this.getSaved();
    return firstValueFrom(this.translate.use(saved)).then(() => {});
  }

  setLang(lang: string): void {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    this.translate.use(lang);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(LANG_KEY, lang);
    }
  }

  getLang(): string {
    return this.translate.currentLang ?? DEFAULT_LANG;
  }

  private getSaved(): string {
    if (isPlatformBrowser(this.platformId)) {
      const stored = localStorage.getItem(LANG_KEY);
      if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
    }
    return DEFAULT_LANG;
  }
}
