import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { ProjectService } from '../../services/project.service';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { Project } from '../../models/project.model';
import { User } from '../../models/user.model';
import { TimeAgoPipe } from '../../shared/pipes/time-ago.pipe';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, TimeAgoPipe],
  template: `
    <div class="min-h-screen bg-dark-bg">
      <app-navbar />

      <div *ngIf="project()" class="container-custom py-8">
        <!-- Back Button -->
        <button 
          (click)="goBack()"
          class="flex items-center gap-2 text-gray-text hover:text-white transition-colors mb-6"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          Volver
        </button>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Main Content -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Project Image -->
            <div class="card p-0 overflow-hidden">
              <img 
                [src]="project()!.imageUrl" 
                [alt]="project()!.title"
                class="w-full aspect-video object-cover"
              />
            </div>

            <!-- Project Info -->
            <div class="card">
              <h1 class="text-3xl font-bold text-white mb-3">{{ project()!.title }}</h1>
              
              <div class="flex items-center gap-4 mb-6 pb-6 border-b border-dark-border">
                <!-- Author -->
                <a 
                  [routerLink]="['/profile', author()?.username]"
                  class="flex items-center gap-3 hover:opacity-80 transition-opacity"
                >
                  <img 
                    [src]="author()?.avatar" 
                    class="w-10 h-10 rounded-full ring-2 ring-primary/50"
                  />
                  <div>
                    <p class="font-semibold text-white">{{ author()?.fullName }}</p>
                    <p class="text-sm text-gray-text">@{{ author()?.username }}</p>
                  </div>
                </a>

                <span class="text-gray-text">•</span>
                <span class="text-gray-text text-sm">{{ project()!.createdAt | timeAgo }}</span>
              </div>

              <!-- Description -->
              <div class="mb-6">
                <h2 class="text-lg font-bold mb-3">Descripción</h2>
                <p class="text-gray-light leading-relaxed">{{ project()!.description }}</p>
              </div>

              <!-- Technologies -->
              <div class="mb-6">
                <h2 class="text-lg font-bold mb-3">Tecnologías</h2>
                <div class="flex flex-wrap gap-2">
                  <span 
                    *ngFor="let tech of project()!.technologies"
                    class="badge-primary"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>

              <!-- Links -->
              <div class="flex flex-wrap gap-3">
                <a 
                  *ngIf="project()!.demoUrl"
                  [href]="project()!.demoUrl" 
                  target="_blank"
                  class="btn-primary flex-1 sm:flex-initial"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                  </svg>
                  Ver Demo
                </a>

                <a 
                  *ngIf="project()!.githubUrl"
                  [href]="project()!.githubUrl" 
                  target="_blank"
                  class="btn-secondary flex-1 sm:flex-initial"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.1-.4-.6-1.6.1-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/>
                  </svg>
                  Ver Código
                </a>

                <button
                  *ngIf="isOwner()"
                  (click)="deleteProject()"
                  class="btn-ghost text-red-400 hover:bg-red-500/10"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                  Eliminar
                </button>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="lg:col-span-1">
            <div class="sticky top-20 space-y-6">
              <!-- Actions Card -->
              <div class="card">
                <h3 class="text-lg font-bold mb-4">Interacciones</h3>
                
                <div class="space-y-4">
                  <!-- Like Button -->
                  <button
                    (click)="toggleLike()"
                    [class]="hasLiked() ? 'bg-primary/20 border-primary' : 'bg-white/5 border-dark-border'"
                    class="w-full flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all hover:scale-105"
                  >
                    <svg 
                      class="w-6 h-6"
                      [class.text-primary]="hasLiked()"
                      [class.text-gray-text]="!hasLiked()"
                      [attr.fill]="hasLiked() ? 'currentColor' : 'none'"
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                    <div class="text-left">
                      <p class="font-bold text-white">{{ project()!.likes.length }}</p>
                      <p class="text-xs text-gray-text">Me gusta</p>
                    </div>
                  </button>

                  <!-- Views -->
                  <div class="flex items-center justify-center gap-3 p-4 bg-white/5 rounded-xl">
                    <svg class="w-6 h-6 text-gray-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                    <div class="text-left">
                      <p class="font-bold text-white">{{ project()!.views }}</p>
                      <p class="text-xs text-gray-text">Vistas</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Author Card -->
              <div class="card">
                <h3 class="text-lg font-bold mb-4">Autor</h3>
                
                <a 
                  [routerLink]="['/profile', author()?.username]"
                  class="block"
                >
                  <div class="flex items-center gap-3 mb-4">
                    <img 
                      [src]="author()?.avatar" 
                      class="w-12 h-12 rounded-full ring-2 ring-primary/50"
                    />
                    <div>
                      <p class="font-bold text-white hover:text-primary transition-colors">
                        {{ author()?.fullName }}
                      </p>
                      <p class="text-sm text-gray-text">@{{ author()?.username }}</p>
                    </div>
                  </div>
                </a>

                <p *ngIf="author()?.bio" class="text-sm text-gray-light mb-4">
                  {{ author()?.bio }}
                </p>

                <div class="flex items-center gap-4 text-sm text-gray-text mb-4">
                  <div>
                    <span class="font-bold text-white">{{ authorStats().projects }}</span> proyectos
                  </div>
                  <div>
                    <span class="font-bold text-white">{{ author()?.followers?.length || 0 }}</span>
 seguidores
                  </div>
                </div>

                <button
                  *ngIf="!isOwner()"
                  (click)="toggleFollow()"
                  [class]="isFollowing() ? 'btn-secondary' : 'btn-primary'"
                  class="w-full"
                >
                  {{ isFollowing() ? 'Siguiendo' : 'Seguir' }}
                </button>

                <a
                  *ngIf="isOwner()"
                  [routerLink]="['/profile', author()?.username]"
                  class="btn-secondary w-full"
                >
                  Ver mi perfil
                </a>
              </div>

              <!-- More from Author -->
              <div class="card" *ngIf="moreProjects().length > 0">
                <h3 class="text-lg font-bold mb-4">Más de {{ author()?.fullName }}</h3>
                
                <div class="space-y-3">
                  <a 
                    *ngFor="let proj of moreProjects().slice(0, 3)"
                    [routerLink]="['/project', proj.id]"
                    class="block group"
                  >
                    <div class="flex gap-3">
                      <img 
                        [src]="proj.imageUrl" 
                        class="w-20 h-20 rounded-lg object-cover"
                      />
                      <div class="flex-1 min-w-0">
                        <p class="font-semibold text-white group-hover:text-primary transition-colors truncate">
                          {{ proj.title }}
                        </p>
                        <p class="text-xs text-gray-text mt-1">
                          {{ proj.likes.length }} likes • {{ proj.views }} vistas
                        </p>
                      </div>
                    </div>
                  </a>
                </div>

                <a 
                  [routerLink]="['/profile', author()?.username]"
                  class="link text-sm block text-center mt-4"
                >
                  Ver todos →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Project Not Found -->
      <div *ngIf="!project()" class="container-custom py-20">
        <div class="card text-center">
          <svg class="w-20 h-20 mx-auto text-gray-text mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <h2 class="text-2xl font-bold text-white mb-2">Proyecto no encontrado</h2>
          <p class="text-gray-text mb-6">El proyecto que buscas no existe</p>
          <a routerLink="/home" class="btn-primary inline-flex">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
            Volver al Inicio
          </a>
        </div>
      </div>
    </div>
  `
})
export class ProjectDetailComponent {
  project = signal<Project | undefined>(undefined);
  author = signal<User | undefined>(undefined);
  hasLiked = signal(false);
  isFollowing = signal(false);

  moreProjects = computed(() => {
    const authorId = this.author()?.id;
    const currentProjectId = this.project()?.id;
    if (!authorId) return [];

    return this.projectService
      .getProjectsByUserId(authorId)
      .filter(p => p.id !== currentProjectId);
  });

  authorStats = computed(() => {
    const authorId = this.author()?.id;
    return {
      projects: authorId ? this.projectService.getProjectsByUserId(authorId).length : 0
    };
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projectService: ProjectService,
    private userService: UserService,
    private authService: AuthService,
    private toast: ToastService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const projectId = params['id'];
      const foundProject = this.projectService.getProjectById(projectId);
      
      if (foundProject) {
        this.project.set(foundProject);
        this.projectService.incrementViews(projectId);
        
        const foundAuthor = this.userService.getUserById(foundProject.userId);
        this.author.set(foundAuthor);
        
        this.hasLiked.set(this.projectService.hasLiked(projectId));
        
        if (foundAuthor) {
          this.isFollowing.set(this.userService.isFollowing(foundAuthor.id));
        }
      }
    });
  }

  isOwner(): boolean {
    const currentUser = this.authService.currentUser();
    return currentUser?.id === this.project()?.userId;
  }

  toggleLike() {
    const projectId = this.project()?.id;
    if (!projectId) return;

    this.projectService.toggleLike(projectId);
    this.hasLiked.update(v => !v);
    
    // Actualizar proyecto
    const updatedProject = this.projectService.getProjectById(projectId);
    if (updatedProject) {
      this.project.set(updatedProject);
    }
  }

  toggleFollow() {
    const authorId = this.author()?.id;
    if (!authorId) return;

    this.userService.toggleFollow(authorId);
    this.isFollowing.update(v => !v);
  }

  deleteProject() {
    if (!confirm('¿Estás seguro de que quieres eliminar este proyecto?')) return;

    const projectId = this.project()?.id;
    if (!projectId) return;

    const success = this.projectService.deleteProject(projectId);
    
    if (success) {
      this.toast.success('Proyecto eliminado exitosamente');
      this.router.navigate(['/home']);
    } else {
      this.toast.error('Error al eliminar el proyecto');
    }
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}