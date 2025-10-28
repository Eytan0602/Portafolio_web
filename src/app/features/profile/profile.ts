import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card';
import { UserService } from '../../services/user.service';
import { ProjectService } from '../../services/project.service';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../models/user.model';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, ProjectCardComponent],
  template: `
    <div class="min-h-screen bg-dark-bg">
      <app-navbar />

      <div *ngIf="user()" class="container-custom py-8">
        <!-- Profile Header -->
        <div class="card mb-8">
          <!-- Cover (Gradient) -->
          <div class="h-32 gradient-bg rounded-t-2xl -m-6 mb-0"></div>

          <div class="relative px-6 pb-6">
            <!-- Avatar -->
            <div class="flex flex-col sm:flex-row items-start sm:items-end gap-6 -mt-16">
              <img 
                [src]="user()!.avatar" 
                [alt]="user()!.fullName"
                class="w-32 h-32 rounded-full ring-4 ring-dark-card"
              />

              <div class="flex-1">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <h1 class="text-3xl font-bold text-white">{{ user()!.fullName }}</h1>
                    <p class="text-gray-text">@{{ user()!.username }}</p>
                  </div>

                  <!-- Actions -->
                  <div class="flex gap-3">
                    <button
                      *ngIf="!isOwnProfile()"
                      (click)="toggleFollow()"
                      [class]="isFollowing() ? 'btn-secondary' : 'btn-primary'"
                    >
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
                      </svg>
                      {{ isFollowing() ? 'Siguiendo' : 'Seguir' }}
                    </button>

                    <a
                      *ngIf="isOwnProfile()"
                      routerLink="/settings"
                      class="btn-secondary"
                    >
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      </svg>
                      Editar Perfil
                    </a>
                  </div>
                </div>

                <!-- Bio -->
                <p *ngIf="user()!.bio" class="text-gray-light mb-4">{{ user()!.bio }}</p>

                <!-- Stats -->
                <div class="flex flex-wrap gap-6 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
                    </svg>
                    <span><strong class="text-white">{{ userProjects().length }}</strong> proyectos</span>
                  </div>

                  <button class="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                    <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    <span><strong class="text-white">{{ user()!.followers.length }}</strong> seguidores</span>
                  </button>

                  <button class="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                    <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    <span><strong class="text-white">{{ user()!.following.length }}</strong> siguiendo</span>
                  </button>
                </div>

                <!-- Social Links -->
                <div class="flex gap-3">
                  <a 
                    *ngIf="user()!.github"
                    [href]="user()!.github" 
                    target="_blank"
                    class="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.1-.4-.6-1.6.1-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/>
                    </svg>
                  </a>

                  <a 
                    *ngIf="user()!.linkedin"
                    [href]="user()!.linkedin" 
                    target="_blank"
                    class="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                  </a>

                  <a 
                    *ngIf="user()!.website"
                    [href]="user()!.website" 
                    target="_blank"
                    class="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <!-- Skills -->
            <div *ngIf="user()!.skills.length > 0" class="mt-6 pt-6 border-t border-dark-border">
              <h3 class="text-sm font-semibold text-gray-light mb-3">Habilidades</h3>
              <div class="flex flex-wrap gap-2">
                <span 
                  *ngFor="let skill of user()!.skills"
                  class="badge-primary"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Projects -->
        <div>
          <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
            </svg>
            Proyectos
          </h2>

          <div *ngIf="userProjects().length === 0" class="card text-center py-12">
            <svg class="w-16 h-16 mx-auto text-gray-text mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
            </svg>
            <h3 class="text-xl font-bold text-white mb-2">
              {{ isOwnProfile() ? 'Aún no has subido proyectos' : 'Este usuario no tiene proyectos' }}
            </h3>
            <p class="text-gray-text mb-4">
              {{ isOwnProfile() ? 'Comparte tu primer proyecto con la comunidad' : 'Vuelve pronto para ver sus proyectos' }}
            </p>
            <a 
              *ngIf="isOwnProfile()"
              routerLink="/upload" 
              class="btn-primary inline-flex"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
              </svg>
              Subir Proyecto
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <app-project-card
              *ngFor="let project of userProjects()"
              [project]="project"
            />
          </div>
        </div>
      </div>

      <!-- User Not Found -->
      <div *ngIf="!user()" class="container-custom py-20">
        <div class="card text-center">
          <svg class="w-20 h-20 mx-auto text-gray-text mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <h2 class="text-2xl font-bold text-white mb-2">Usuario no encontrado</h2>
          <p class="text-gray-text mb-6">El usuario que buscas no existe</p>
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
export class ProfileComponent {
  user = signal<User | undefined>(undefined);
  isFollowing = signal(false);

  userProjects = computed(() => {
    const userId = this.user()?.id;
    return userId ? this.projectService.getProjectsByUserId(userId) : [];
  });

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private projectService: ProjectService,
    public authService: AuthService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const username = params['username'];
      const foundUser = this.userService.getUserByUsername(username);
      this.user.set(foundUser);

      if (foundUser) {
        this.isFollowing.set(this.userService.isFollowing(foundUser.id));
      }
    });
  }

  isOwnProfile(): boolean {
    const currentUser = this.authService.currentUser();
    return currentUser?.id === this.user()?.id;
  }

  toggleFollow() {
    const userId = this.user()?.id;
    if (!userId) return;

    this.userService.toggleFollow(userId);
    this.isFollowing.update(v => !v);
    
    // Actualizar user data
    const updatedUser = this.userService.getUserById(userId);
    if (updatedUser) {
      this.user.set(updatedUser);
    }
  }
}