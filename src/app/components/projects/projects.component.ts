import { Component, PLATFORM_ID, inject, ViewChild, ElementRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

interface ClientLogo {
  id: number;
  name: string;
  src: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  private platformId = inject(PLATFORM_ID);

  @ViewChild('track') trackRef!: ElementRef<HTMLElement>;

  logos: ClientLogo[] = [
    { id: 1, name: 'Claro',    src: 'images/logos/logo-claro.svg' },
    { id: 2, name: 'Khipu',    src: 'images/logos/logo-khipu.svg' },
    { id: 3, name: 'Medilab',  src: 'images/logos/logo-medilab.svg' },
    { id: 4, name: 'SIMSA',    src: 'images/logos/logo-simsa.svg' },
    { id: 5, name: 'Eden',     src: 'images/logos/logoeden.png' },
    { id: 6, name: 'OXXO',     src: 'images/logos/oxxo-logo.svg' },
    { id: 7, name: 'Valley',   src: 'images/logos/valley-logo.svg' },
  ];

  currentIndex = 0;
  offsetPx = 0;

  private get visibleCount(): number {
    if (!isPlatformBrowser(this.platformId)) return 3;
    if (window.innerWidth < 600) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  get isAtStart(): boolean {
    return this.currentIndex <= 0;
  }

  get isAtEnd(): boolean {
    return this.currentIndex >= this.logos.length - this.visibleCount;
  }

  prev(): void {
    if (!isPlatformBrowser(this.platformId) || this.isAtStart) return;
    this.currentIndex--;
    this.updateOffset();
  }

  next(): void {
    if (!isPlatformBrowser(this.platformId) || this.isAtEnd) return;
    this.currentIndex++;
    this.updateOffset();
  }

  private updateOffset(): void {
    if (!this.trackRef) return;
    const card = this.trackRef.nativeElement.querySelector<HTMLElement>('.logo-card');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(this.trackRef.nativeElement).gap) || 16;
    this.offsetPx = this.currentIndex * (card.offsetWidth + gap);
  }
}
