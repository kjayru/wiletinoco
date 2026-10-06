import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, shareReplay } from 'rxjs/operators';
import { environment } from '../../environments/environment';

/** `GET /api/profile` del API (`Models/Profile.cs`). */
export interface Profile {
  name: string;
  title: string;
  bio: string;
  photoUrl: string;
  email: string;
  phone: string;
  location: string;
  linkedInUrl: string;
  gitHubUrl: string;
}

/**
 * El perfil que administra el panel.
 *
 * Se pide **solo en el navegador**, a propósito. El sitio se prerenderiza al
 * compilar: si la petición se hiciera también durante el prerender, el HTML
 * quedaría con el dato del día del despliegue y cambiar la foto desde el panel
 * no se vería hasta la siguiente compilación. Pidiéndolo al hidratar, el HTML
 * estático trae el contenido de siempre —que sirve de respaldo inmediato y
 * para los buscadores— y el navegador lo actualiza con lo que haya ahora.
 *
 * Si el API no contesta, el sitio se queda con su contenido estático: nunca se
 * queda en blanco por un fallo de red.
 */
@Injectable({ providedIn: 'root' })
export class ProfileService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  private profile$?: Observable<Profile | null>;

  get(): Observable<Profile | null> {
    if (!isPlatformBrowser(this.platformId)) {
      return of(null);
    }

    // Una sola petición compartida: la piden varios componentes.
    this.profile$ ??= this.http
      .get<Profile>(`${environment.apiUrl}/api/profile`)
      .pipe(
        catchError(() => of(null)),
        shareReplay({ bufferSize: 1, refCount: false })
      );

    return this.profile$;
  }
}
