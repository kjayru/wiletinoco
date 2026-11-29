import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

interface NavItem { id: string; labelKey: string; icon: string; }

@Component({
  selector: 'app-nav-right',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './nav-right.component.html',
  styleUrl: './nav-right.component.scss'
})
export class NavRightComponent implements OnInit, OnDestroy {
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private translate: TranslateService
  ) {}

  activeSection = 'hero';

  navItems: NavItem[] = [
    { id: 'hero',       labelKey: 'NAV.HOME',       icon: 'house-fill' },
    { id: 'experience', labelKey: 'NAV.EXPERIENCE',  icon: 'briefcase-fill' },
    { id: 'projects',   labelKey: 'NAV.PROJECTS',    icon: 'grid-fill' },
    { id: 'services',   labelKey: 'NAV.SERVICES',    icon: 'tools' },
    { id: 'about',      labelKey: 'NAV.ABOUT',       icon: 'person-fill' },
    { id: 'contact',    labelKey: 'NAV.CONTACT',     icon: 'envelope-fill' },
  ];

  private scrollHandler: (() => void) | null = null;
  private langSub!: Subscription;

  ngOnInit() {
    this.langSub = this.translate.onLangChange.subscribe(() => {});

    if (!isPlatformBrowser(this.platformId)) return;

    const getSection = (id: string) => document.getElementById(id);

    this.scrollHandler = () => {
      const mid = window.scrollY + window.innerHeight * 0.45;
      for (let i = this.navItems.length - 1; i >= 0; i--) {
        const el = getSection(this.navItems[i].id);
        if (el && el.offsetTop <= mid) {
          this.activeSection = this.navItems[i].id;
          break;
        }
      }
    };

    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    this.scrollHandler();
  }

  ngOnDestroy() {
    this.langSub?.unsubscribe();
    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
  }

  scrollTo(id: string, event: Event) {
    event.preventDefault();
    if (!isPlatformBrowser(this.platformId)) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
