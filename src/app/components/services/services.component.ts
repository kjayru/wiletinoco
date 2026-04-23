import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  num: string;
  title: string;
  items: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  openIndex = 0;

  services: Service[] = [
    {
      num: '01',
      title: 'Desarrollo Full Stack',
      items: ['.NET Core & Node.js', 'Angular, React, Vue, Next.js', 'APIs REST & Webhooks en tiempo real', 'Arquitecturas DDD & microservicios']
    },
    {
      num: '02',
      title: 'Integraciones Contables & ERP',
      items: ['Automatización de procesos contables', 'Integración con sistemas ERP', 'Procesamiento de +1,000 transacciones diarias', 'Sincronización en tiempo real con Webhooks']
    },
    {
      num: '03',
      title: 'DevOps & Cloud',
      items: ['Azure & DigitalOcean', 'CI/CD con Azure DevOps y Jenkins', 'Docker & contenedores', 'Linux & Windows Server']
    },
    {
      num: '04',
      title: 'Inteligencia Artificial & AI Agents',
      items: ['Desarrollo de AI Agents personalizados', 'Automatización con IA', 'Integración de LLMs en aplicaciones', 'Optimización de flujos con machine learning']
    }
  ];

  toggle(index: number) {
    this.openIndex = this.openIndex === index ? -1 : index;
  }
}
