import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { from, switchMap } from 'rxjs';
import { ContactService } from '../../services/contact.service';
import { RecaptchaService } from '../../services/recaptcha.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, TranslateModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private contactService = inject(ContactService);
  private recaptcha = inject(RecaptchaService);
  private translate = inject(TranslateService);

  budget = '';
  loading = false;
  successMessage = '';
  errorMessage = '';

  form = this.fb.group({
    name:    ['', Validators.required],
    email:   ['', [Validators.required, Validators.email]],
    phone:   [''],
    message: ['', Validators.required]
  });

  /** El script de reCAPTCHA se descarga cuando el visitante empieza a escribir. */
  onFormFocus(): void {
    this.recaptcha.preload();
  }

  onSubmit(): void {
    if (this.form.invalid || this.loading) return;

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    // El token se pide al enviar: caduca a los dos minutos.
    from(this.recaptcha.execute('contact')).pipe(
      switchMap(token => this.contactService.send({
        name:    this.form.value.name!,
        email:   this.form.value.email!,
        phone:   this.form.value.phone || undefined,
        message: this.form.value.message!,
        budget:  this.budget || undefined,
        recaptchaToken: token ?? undefined
      }))
    ).subscribe({
      next: (res) => {
        this.loading = false;
        this.successMessage = res.message;
        this.form.reset();
        this.budget = '';
      },
      error: (err) => {
        this.loading = false;
        // Sin `err.error` el fallo fue antes del API: el script de reCAPTCHA no cargó.
        this.errorMessage = err?.error?.message
          ?? this.translate.instant(err?.status === undefined ? 'CONTACT.RECAPTCHA_ERROR' : 'CONTACT.ERROR');
      }
    });
  }
}
