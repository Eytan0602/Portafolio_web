import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { ButtonComponent } from '../../../shared/components/ui/button/button';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ButtonComponent],
  template: `
    <div class="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <!-- Decorative Elements -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-20 right-20 w-72 h-72 bg-primary-light/10 rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div class="w-full max-w-md relative">
        <!-- Logo -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-dark mb-4 animate-float">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
            </svg>
          </div>
          <h1 class="text-3xl font-bold gradient-text">Únete a DevHub</h1>
          <p class="text-gray-text mt-2">Crea tu cuenta y comparte tus proyectos</p>
        </div>

        <!-- Card -->
        <div class="card max-h-[80vh] overflow-y-auto">
          <form (ngSubmit)="onSubmit()" class="space-y-5">
            <!-- Full Name -->
            <div>
              <label for="fullName" class="block text-sm font-medium text-gray-light mb-2">
                Nombre Completo
              </label>
              <input
                id="fullName"
                type="text"
                [(ngModel)]="formData.fullName"
                name="fullName"
                required
                class="input"
                placeholder="Juan Pérez"
              />
            </div>

            <!-- Username -->
            <div>
              <label for="username" class="block text-sm font-medium text-gray-light mb-2">
                Username
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span class="text-gray-text">@</span>
                </div>
                <input
                  id="username"
                  type="text"
                  [(ngModel)]="formData.username"
                  name="username"
                  required
                  class="input pl-9"
                  placeholder="juanperez"
                />
              </div>
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-light mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                [(ngModel)]="formData.email"
                name="email"
                required
                class="input"
                placeholder="juan@email.com"
              />
            </div>

            <!-- Password -->
            <div>
              <label for="password" class="block text-sm font-medium text-gray-light mb-2">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                [(ngModel)]="formData.password"
                name="password"
                required
                minlength="6"
                class="input"
                placeholder="Mínimo 6 caracteres"
              />
            </div>

            <!-- Bio -->
            <div>
              <label for="bio" class="block text-sm font-medium text-gray-light mb-2">
                Bio (Opcional)
              </label>
              <textarea
                id="bio"
                [(ngModel)]="formData.bio"
                name="bio"
                rows="3"
                class="textarea"
                placeholder="Cuéntanos sobre ti..."
              ></textarea>
            </div>

            <!-- Submit Button -->
            <app-button 
              type="submit"
              variant="primary"
              [fullWidth]="true"
              [loading]="loading()"
              [disabled]="!isFormValid()"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
              </svg>
              Crear Cuenta
            </app-button>
          </form>

          <!-- Login Link -->
          <p class="mt-6 text-center text-sm text-gray-text">
            ¿Ya tienes cuenta?
            <a routerLink="/auth/login" class="link font-semibold ml-1">
              Inicia sesión
            </a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  formData = {
    fullName: '',
    username: '',
    email: '',
    password: '',
    bio: ''
  };
  loading = signal(false);

  constructor(
    private authService: AuthService,
    private router: Router,
    private toast: ToastService
  ) {}

  isFormValid(): boolean {
    return !!(
      this.formData.fullName &&
      this.formData.username &&
      this.formData.email &&
      this.formData.password &&
      this.formData.password.length >= 6
    );
  }

  onSubmit() {
    if (!this.isFormValid()) return;

    this.loading.set(true);

    setTimeout(() => {
      const result = this.authService.register({
        fullName: this.formData.fullName,
        username: this.formData.username,
        email: this.formData.email,
        bio: this.formData.bio,
        skills: []
      });
      
      this.loading.set(false);

      if (result.success) {
        this.toast.success('¡Cuenta creada exitosamente!');
        this.router.navigate(['/home']);
      } else {
        this.toast.error(result.message);
      }
    }, 1000);
  }
}