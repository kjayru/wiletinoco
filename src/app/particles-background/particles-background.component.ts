import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import * as THREE from 'three';

@Component({
  selector: 'app-particles-background',
  standalone: true,
  imports: [],
  templateUrl: './particles-background.component.html',
  styleUrl: './particles-background.component.scss'
})
export class ParticlesBackgroundComponent implements AfterViewInit, OnDestroy {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  private renderer!: THREE.WebGLRenderer;
  private resizeHandler!: () => void;

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initParticles();
    }
  }

  ngOnDestroy(): void {
    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler);
    }
    if (this.renderer) {
      this.renderer.dispose();
    }
  }

  initParticles(): void {
    const canvas = document.getElementById('webgpu-canvas') as HTMLCanvasElement;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    const count = 80000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 250;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.06,
      transparent: true,
      opacity: 0.25,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    camera.position.z = 100;

    this.resizeHandler = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', this.resizeHandler, { passive: true });

    const animate = () => {
      requestAnimationFrame(animate);
      particles.rotation.y += 0.0003;
      particles.rotation.x += 0.0001;
      this.renderer.render(scene, camera);
    };

    animate();
  }
}
