import { Component, Inject, OnInit, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';
import { ProfileService } from '../../services/profile.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  currentLang = 'es';

  /**
   * La foto que administra el panel. Arranca con la del build para que el HTML
   * prerenderizado no quede sin imagen, y se sustituye al hidratar si el panel
   * tiene otra. Si la nueva no carga, `onPhotoError` vuelve a esta.
   */
  readonly fallbackPhoto = '/images/fotoWile-animada.jpg';
  photoUrl = this.fallbackPhoto;

  private langSub!: Subscription;
  private profileSub?: Subscription;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private langService: LanguageService,
    private translate: TranslateService,
    private profileService: ProfileService
  ) {}

  ngOnInit(): void {
    this.currentLang = this.langService.getLang();
    this.langSub = this.translate.onLangChange.subscribe(e => {
      this.currentLang = e.lang;
    });

    this.profileSub = this.profileService.get().subscribe(profile => {
      const url = profile?.photoUrl?.trim() ?? '';
      // Solo una URL absoluta: lo que sube el panel lo es. Una ruta relativa
      // viene de los datos iniciales y apunta a un archivo que no existe, así
      // que se ignora y se deja la foto del build.
      if (/^https?:\/\//i.test(url)) {
        this.photoUrl = url;
      }
    });
  }

  /** La foto del panel no cargó: se vuelve a la del build en vez de dejar el hueco. */
  onPhotoError(): void {
    this.photoUrl = this.fallbackPhoto;
  }

  ngOnDestroy(): void {
    this.langSub?.unsubscribe();
    this.profileSub?.unsubscribe();
  }

  scrollToSection(sectionId: string) {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  toggleLang(): void {
    const next = this.currentLang === 'es' ? 'en' : 'es';
    this.langService.setLang(next);
  }
}
