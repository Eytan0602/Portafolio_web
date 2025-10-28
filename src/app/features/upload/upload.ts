import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { ButtonComponent } from '../../shared/components/ui/button/button';
import { ProjectService } from '../../services/project.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { TECHNOLOGIES } from '../../data/technologies.data';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, ButtonComponent],
  template: `
    <div class="min-h-screen bg-dark-bg">
      <app-navbar />

      <div class="container-custom py-8 max-w-4xl">
        <div class="card">
          <div class="mb-8">
            <h1 class="text-3xl font-bold gradient-text mb-2">Subir Proyecto</h1>
            <p class="text-gray-text">Comparte tu proyecto con la comunidad</p>
          </div>

          <form (ngSubmit)="onSubmit()" class="space-y-6">
            <!-- Title -->
            <div>
              <label for="title" class="block text-sm font-medium text-gray-light mb-2">
                Título del Proyecto *
              </label>
              <input
                id="title"
                type="text"
                [(ngModel)]="formData.title"
                name="title"
                required
                class="input"
                placeholder="Ej: E-Commerce Platform"
              />
            </div>

            <!-- Description -->
            <div>
              <label for="description" class="block text-sm font-medium text-gray-light mb-2">
                Descripción *
              </label>
              <textarea
                id="description"
                [(ngModel)]="formData.description"
                name="description"
                required
                rows="4"
                class="textarea"
                placeholder="Describe tu proyecto, qué problema resuelve, características principales..."
              ></textarea>
              <p class="text-xs text-gray-text mt-1">{{ formData.description.length }} / 500</p>
            </div>

            <!-- Image URL -->
            <div>
              <label for="imageUrl" class="block text-sm font-medium text-gray-light mb-2">
                URL de Imagen *
              </label>
              <input
                id="imageUrl"
                type="url"
                [(ngModel)]="formData.imageUrl"
                name="imageUrl"
                required
                class="input"
                placeholder="https://ejemplo.com/imagen.png"
              />
              <p class="text-xs text-gray-text mt-1">Captura de pantalla o GIF de tu proyecto</p>
              
              <!-- Image Preview -->
              <div *ngIf="formData.imageUrl" class="mt-4">
                <img 
                  [src]="formData.imageUrl" 
                  alt="Preview"
                  class="w-full h-48 object-cover rounded-xl"
                  (error)="imageError.set(true)"
                />
                <p *ngIf="imageError()" class="text-xs text-red-400 mt-1">Error al cargar la imagen</p>
              </div>
            </div>

            <!-- Demo URL -->
            <div>
              <label for="demoUrl" class="block text-sm font-medium text-gray-light mb-2">
                URL de Demo (Opcional)
              </label>
              <input
                id="demoUrl"
                type="url"
                [(ngModel)]="formData.demoUrl"
                name="demoUrl"
                class="input"
                placeholder="https://mi-proyecto-demo.com"
              />
            </div>

            <!-- GitHub URL -->
            <div>
              <label for="githubUrl" class="block text-sm font-medium text-gray-light mb-2">
                URL de GitHub (Opcional)
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg class="w-5 h-5 text-gray-text" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.1-.4-.6-1.6.1-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/>
                  </svg>
                </div>
                <input
                  id="githubUrl"
                  type="url"
                  [(ngModel)]="formData.githubUrl"
                  name="githubUrl"
                  class="input pl-12"
                  placeholder="https://github.com/usuario/repositorio"
                />
              </div>
            </div>

            <!-- Technologies -->
            <div>
              <label class="block text-sm font-medium text-gray-light mb-2">
                Tecnologías Utilizadas *
              </label>
              
              <!-- Selected Technologies -->
              <div class="flex flex-wrap gap-2 mb-3">
                <span 
                  *ngFor="let tech of formData.technologies"
                  class="badge-primary flex items-center gap-2"
                >
                  {{ tech }}
                  <button
                    type="button"
                    (click)="removeTech(tech)"
                    class="hover:text-red-400 transition-colors"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                  </button>
                </span>
                <span *ngIf="formData.technologies.length === 0" class="text-gray-text text-sm">
                  Selecciona al menos una tecnología
                </span>
              </div>

              <!-- Available Technologies -->
              <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-60 overflow-y-auto p-4 bg-dark-card rounded-xl border border-dark-border">
                <button
                  *ngFor="let tech of availableTechnologies"
                  type="button"
                  (click)="toggleTech(tech)"
                  [class.opacity-50]="formData.technologies.includes(tech)"
                  [disabled]="formData.technologies.includes(tech)"
                  class="px-3 py-2 text-sm rounded-lg border border-primary/30 hover:bg-primary/10 transition-colors disabled:cursor-not-allowed"
                >
                  {{ tech }}
                </button>
              </div>
            </div>

            <!-- Submit Buttons -->
            <div class="flex gap-4 pt-6 border-t border-dark-border">
              <app-button 
                type="submit"
                variant="primary"
                [fullWidth]="true"
                [loading]="loading()"
                [disabled]="!isFormValid()"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                </svg>
                Publicar Proyecto
              </app-button>

              <app-button 
                type="button"
                variant="secondary"
                (clicked)="cancel()"
              >
                Cancelar
              </app-button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class UploadComponent {
  formData = {
    title: '',
    description: '',
    imageUrl: '',
    demoUrl: '',
    githubUrl: '',
    technologies: [] as string[]
  };

  loading = signal(false);
  imageError = signal(false);
  availableTechnologies = TECHNOLOGIES;

  constructor(
    private projectService: ProjectService,
    private authService: AuthService,
    private toast: ToastService,
    private router: Router
  ) {}

  toggleTech(tech: string) {
    if (!this.formData.technologies.includes(tech)) {
      this.formData.technologies.push(tech);
    }
  }

  removeTech(tech: string) {
    this.formData.technologies = this.formData.technologies.filter(t => t !== tech);
  }

  isFormValid(): boolean {
    return !!(
      this.formData.title &&
      this.formData.description &&
      this.formData.imageUrl &&
      this.formData.technologies.length > 0
    );
  }

  onSubmit() {
    if (!this.isFormValid()) return;

    const user = this.authService.currentUser();
    if (!user) return;

    this.loading.set(true);

    setTimeout(() => {
      const newProject = this.projectService.createProject({
        title: this.formData.title,
        description: this.formData.description,
        imageUrl: this.formData.imageUrl,
        demoUrl: this.formData.demoUrl,
        githubUrl: this.formData.githubUrl,
        technologies: this.formData.technologies,
        userId: user.id
      });

      this.loading.set(false);
      this.toast.success('¡Proyecto publicado exitosamente!');
      this.router.navigate(['/project', newProject.id]);
    }, 1000);
  }

  cancel() {
    this.router.navigate(['/home']);
  }
}