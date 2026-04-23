import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  category: string;
  title: string;
  date: string;
  icon: string;
  image?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  projects: Project[] = [
    { id: 1, category: 'Integración Contable — Khipu',       title: 'Motor de Integración Contable',   date: '2025 – 2026', icon: 'receipt-cutoff', image: '/images/intregador-contable.png' },
    { id: 2, category: 'Eleden - ecommerce',        title: 'Portal de ventas de alimentos',  date: '2021 – 2026', icon: 'globe2', image: '/images/ecommerce-eden.png' },
    { id: 3, category: 'Simsa - CMS',                     title: 'SIMSA',  date: '2022',        icon: 'gear-wide-connected' , image: '/images/simsa.png'},
    { id: 4, category: 'Administrador - CMS',            title: 'Administrador CMS',      date: '2024 – 2025', icon: 'cpu-fill', image: '/images/administrador.png'},
  ];
}
