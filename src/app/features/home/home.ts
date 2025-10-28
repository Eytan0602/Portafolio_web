import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card';
import { UserCardComponent } from '../../shared/components/user-card/user-card';
import { ProjectService } from '../../services/project.service';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../core/services/auth.service';
import { Project } from '../../models/project.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink,
    NavbarComponent, 
    ProjectCardComponent,
    UserCardComponent
  ],
  template: `
    <div class="min-h-screen bg-dark-bg">
      <app-navbar />

      <div class="container-custom py-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <!-- Main Feed -->
          <div class="lg:col-span-8">
            <!-- Filters -->
            <div class="card mb-6">
              <div class="flex items-center gap-4 overflow-x-auto pb-2">
                <button
                  *ngFor="let filter of filters"
                  (click)="activeFilter.set(filter.value)"
                  [class.gradient-bg]="activeFilter() === filter.value"
                  [class.text-white]="activeFilter() === filter.value"
                  [class.text-gray-text]="activeFilter() !== filter.value"
                  class="px-4 py-2 rounded-xl whitespace-nowrap transition-all hover:bg-primary/10 flex items-center gap-2"
                >
                  <span [innerHTML]="filter.icon"></span>
                  {{ filter.label }}
                </button>
              </div>
            </div>

            <!-- Projects Grid -->
            <div class="space-y-6">
              <div *ngIf="filteredProjects().length === 0" class="card text-center py-12">
                <svg class="w-16 h-16 mx-auto text-gray-text mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
                </svg>
                <h3 class="text-xl font-bold text-white mb-2">No hay proyectos</h3>
                <p class="text-gray-text mb-4">Sé el primero en compartir un proyecto</p>
                <a routerLink="/upload" class="btn-primary inline-flex">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                  </svg>
                  Subir Proyecto
                </a>
              </div>

              <app-project-card
                *ngFor="let project of filteredProjects()"
                [project]="project"
              />
            </div>
          </div>

          <!-- Sidebar -->
          <div class="lg:col-span-4">
            <div class="sticky top-20 space-y-6">
              <!-- User Stats -->
              <div class="card">
                <h3 class="text-lg font-bold mb-4 flex items-center gap-2">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                  Tu Perfil
                </h3>
                
                <div class="space-y-4">
                  <div class="flex items-center gap-4">
                    <img 
                      [src]="currentUser()?.avatar" 
                      class="w-16 h-16 rounded-full ring-2 ring-primary/50"
                    />
                    <div>
                      <p class="font-bold text-white">{{ currentUser()?.fullName }}</p>
                      <p class="text-sm text-gray-text">@{{ currentUser()?.username }}</p>
                    </div>
                  </div>

                  <div class="grid grid-cols-3 gap-4 pt-4 border-t border-dark-border">
                    <div class="text-center">
                      <p class="text-2xl font-bold text-primary">{{ userProjects().length }}</p>
                      <p class="text-xs text-gray-text">Proyectos</p>
                    </div>
                    <div class="text-center">
<p class="font-bold text-primary">{{ followerCount }}</p>
                      <p class="text-xs text-gray-text">Seguidores</p>
                    </div>
                    <div class="text-center">
<p class="font-bold text-primary">{{ followingCount }}</p>
                      <p class="text-xs text-gray-text">Siguiendo</p>
                    </div>
                  </div>

                  <a 
                    [routerLink]="['/profile', currentUser()?.username]"
                    class="btn-secondary w-full"
                  >
                    Ver Perfil Completo
                  </a>
                </div>
              </div>

              <!-- Suggested Users -->
              <div class="card">
                <h3 class="text-lg font-bold mb-4 flex items-center gap-2">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
                  </svg>
                  Sugerencias
                </h3>
                
                <div class="space-y-4">
                  <div 
                    *ngFor="let user of suggestedUsers()"
                    class="flex items-center justify-between"
                  >
                    <a [routerLink]="['/profile', user.username]" class="flex items-center gap-3 flex-1 min-w-0">
                      <img 
                        [src]="user.avatar" 
                        class="w-10 h-10 rounded-full ring-2 ring-primary/30"
                      />
                      <div class="flex-1 min-w-0">
                        <p class="font-semibold text-white truncate">{{ user.fullName }}</p>
                        <p class="text-xs text-gray-text truncate">@{{ user.username }}</p>
                      </div>
                    </a>
                    <button
                      (click)="toggleFollow(user.id)"
                      class="px-3 py-1 text-xs btn-primary rounded-lg"
                    >
                      Seguir
                    </button>
                  </div>

                  <a routerLink="/explore" class="link text-sm block text-center">
                    Ver más usuarios →
                  </a>
                </div>
              </div>

              <!-- Quick Links -->
              <div class="card">
                <h3 class="text-lg font-bold mb-4">Enlaces Rápidos</h3>
                <div class="space-y-2">
                  <a routerLink="/explore" class="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">
                    <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                    <span>Explorar Proyectos</span>
                  </a>
                  <a routerLink="/following" class="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">
                    <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    <span>Siguiendo</span>
                  </a>
                  <a routerLink="/upload" class="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">
                    <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                    </svg>
                    <span>Subir Proyecto</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class HomeComponent {
  activeFilter = signal('all');
  
  filters = [
    { value: 'all', label: 'Todos', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>' },
    { value: 'newest', label: 'Recientes', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' },
    { value: 'popular', label: 'Populares', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>' },
    { value: 'following', label: 'Siguiendo', icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>' }
  ];

  projects = signal<Project[]>([]);
  suggestedUsers = signal<User[]>([]);
  
  currentUser = computed(() => this.authService.currentUser());
  userProjects = computed(() => 
    this.projectService.getProjectsByUserId(this.currentUser()?.id || '')
  );

  filteredProjects = computed(() => {
    const filter = this.activeFilter();
    const projects = this.projects();
    const user = this.currentUser();

    switch(filter) {
      case 'newest':
        return this.projectService.sortByNewest();
      case 'popular':
        return this.projectService.sortByMostLiked();
      case 'following':
        if (!user) return [];
        return projects.filter(p => user.following.includes(p.userId));
      default:
        return projects;
    }
  });

  constructor(
    private projectService: ProjectService,
    private userService: UserService,
    public authService: AuthService
  ) {}

  ngOnInit() {
    this.projects.set(this.projectService.getAllProjects());
    this.suggestedUsers.set(this.userService.getSuggestedUsers(5));
  }

  toggleFollow(userId: string) {
    this.userService.toggleFollow(userId);
    // Actualizar lista de sugerencias
    this.suggestedUsers.set(this.userService.getSuggestedUsers(5));
  }
  get followerCount(): number {
  return this.currentUser()?.followers?.length || 0;
}
get followingCount(): number {
  return this.currentUser()?.following?.length || 0;
}

}