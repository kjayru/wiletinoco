import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

interface Service {
  num: string;
  title: string;
  items: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit, OnDestroy {
  openIndex = 0;
  services: Service[] = [];
  private langSub!: Subscription;

  constructor(private translate: TranslateService) {}

  ngOnInit(): void {
    this.buildServices();
    this.langSub = this.translate.onLangChange.subscribe(() => this.buildServices());
  }

  ngOnDestroy(): void {
    this.langSub?.unsubscribe();
  }

  private buildServices(): void {
    const t = (key: string) => this.translate.instant(key);
    this.services = [
      {
        num: '01',
        title: t('SERVICES.S1_TITLE'),
        items: [t('SERVICES.S1_ITEM1'), t('SERVICES.S1_ITEM2'), t('SERVICES.S1_ITEM3'), t('SERVICES.S1_ITEM4')]
      },
      {
        num: '02',
        title: t('SERVICES.S2_TITLE'),
        items: [t('SERVICES.S2_ITEM1'), t('SERVICES.S2_ITEM2'), t('SERVICES.S2_ITEM3'), t('SERVICES.S2_ITEM4')]
      },
      {
        num: '03',
        title: t('SERVICES.S3_TITLE'),
        items: [t('SERVICES.S3_ITEM1'), t('SERVICES.S3_ITEM2'), t('SERVICES.S3_ITEM3'), t('SERVICES.S3_ITEM4')]
      },
      {
        num: '04',
        title: t('SERVICES.S4_TITLE'),
        items: [t('SERVICES.S4_ITEM1'), t('SERVICES.S4_ITEM2'), t('SERVICES.S4_ITEM3'), t('SERVICES.S4_ITEM4')]
      }
    ];
  }

  toggle(index: number) {
    this.openIndex = this.openIndex === index ? -1 : index;
  }

  scrollToContact(event: Event) {
    event.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
}
