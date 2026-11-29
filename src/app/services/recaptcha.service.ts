import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

interface Grecaptcha {
  ready(cb: () => void): void;
  execute(siteKey: string, options: { action: string }): Promise<string>;
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

/**
 * Google reCAPTCHA v3: puntúa al visitante sin mostrarle ningún reto.
 *
 * El script se carga bajo demanda, la primera vez que alguien interactúa con
 * el formulario, para no sumar peso a la carga inicial del sitio. El token se
 * pide en el momento de enviar porque caduca a los dos minutos; el API lo
 * verifica con la clave secreta antes de guardar el mensaje.
 *
 * Sin clave pública configurada devuelve `null` y el formulario se envía sin
 * token: el API decide si lo acepta (lo hace solo si tampoco tiene la secreta).
 */
@Injectable({ providedIn: 'root' })
export class RecaptchaService {
  private platformId = inject(PLATFORM_ID);
  private document = inject(DOCUMENT);
  private readonly siteKey = environment.recaptchaSiteKey;

  private loading?: Promise<Grecaptcha>;

  get enabled(): boolean {
    return isPlatformBrowser(this.platformId) && !!this.siteKey;
  }

  /** Empieza a descargar el script sin esperar el resultado. */
  preload(): void {
    if (this.enabled) {
      this.load().catch(() => { /* se reintenta al enviar */ });
    }
  }

  /** Token para la acción indicada, o `null` si reCAPTCHA no está configurado. */
  async execute(action: string): Promise<string | null> {
    if (!this.enabled) return null;

    const grecaptcha = await this.load();
    return grecaptcha.execute(this.siteKey, { action });
  }

  private load(): Promise<Grecaptcha> {
    this.loading ??= new Promise<Grecaptcha>((resolve, reject) => {
      const script = this.document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(this.siteKey)}`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        const grecaptcha = window.grecaptcha;
        if (!grecaptcha) {
          reject(new Error('reCAPTCHA no disponible'));
          return;
        }
        grecaptcha.ready(() => resolve(grecaptcha));
      };
      script.onerror = () => reject(new Error('No se pudo cargar reCAPTCHA'));
      this.document.head.appendChild(script);
    }).catch(err => {
      // Si falló (red, bloqueador), el siguiente intento vuelve a probar.
      this.loading = undefined;
      throw err;
    });

    return this.loading;
  }
}
