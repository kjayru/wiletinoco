import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface NavItem { id: string; label: string; icon: string; }

@Component({
  selector: 'app-nav-right',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav-right.component.html',
  styleUrl: './nav-right.component.scss'
})
export class NavRightComponent implements OnInit, OnDestroy {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  activeSection = 'hero';

  navItems: NavItem[] = [
    { id: 'hero',       label: 'Inicio',      icon: 'house-fill' },
    { id: 'experience', label: 'Experiencia', icon: 'briefcase-fill' },
    { id: 'projects',   label: 'Proyectos',   icon: 'grid-fill' },
    { id: 'services',   label: 'Servicios',   icon: 'tools' },
    { id: 'about',      label: 'Sobre mí',    icon: 'person-fill' },
    { id: 'contact',    label: 'Contacto',    icon: 'envelope-fill' },
  ];

  private scrollHandler: (() => void) | null = null;

  ngOnInit() {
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
