import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="fixed top-0 w-full z-50 bg-dark-bg/95 backdrop-blur-lg border-b border-dark-border">
      <div class="container-custom">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <a routerLink="/home" class="flex items-center gap-2 group">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
              </svg>
            </div>
            <span class="text-xl font-bold gradient-text hidden sm:block">DevHub</span>
          </a>

          <!-- Search Bar -->
          <div class="flex-1 max-w-xl mx-8 hidden md:block">
            <div class="relative">
              <input 
                type="text" 
                placeholder="Buscar proyectos, usuarios..."
                class="w-full pl-12 pr-4 py-2 bg-dark-card border border-dark-border rounded-xl text-white placeholder-gray-text focus:outline-none focus:border-primary transition-colors"
              />
              <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>
          </div>

          <!-- Nav Links -->
          <div class="flex items-center gap-1">
            <a 
              routerLink="/home" 
              routerLinkActive="text-primary bg-primary/10"
              class="p-3 rounded-xl hover:bg-white/5 transition-colors group relative"
              title="Inicio"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
              </svg>
            </a>

            <a 
              routerLink="/explore" 
              routerLinkActive="text-primary bg-primary/10"
              class="p-3 rounded-xl hover:bg-white/5 transition-colors"
              title="Explorar"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </a>

            <a 
              routerLink="/upload" 
              routerLinkActive="text-primary bg-primary/10"
              class="p-3 rounded-xl hover:bg-white/5 transition-colors"
              title="Subir proyecto"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
              </svg>
            </a>

            <!-- User Menu -->
            <div class="relative ml-2">
              <button 
                (click)="toggleMenu()"
                class="flex items-center gap-2 p-1.5 rounded-xl hover:bg-white/5 transition-colors"
              >
                <img 
                  [src]="authService.currentUser()?.avatar" 
                  [alt]="authService.currentUser()?.username"
                  class="w-8 h-8 rounded-full ring-2 ring-primary/50"
                />
              </button>

              <!-- Dropdown Menu -->
              <div 
                *ngIf="showMenu()"
                class="absolute right-0 mt-2 w-56 bg-dark-card border border-dark-border rounded-xl shadow-xl overflow-hidden animate-fade-in"
              >
                <div class="p-4 border-b border-dark-border">
                  <p class="font-semibold text-white">{{ authService.currentUser()?.fullName }}</p>
                  <p class="text-sm text-gray-text">@{{ authService.currentUser()?.username }}</p>
                </div>

                <div class="py-2">
                  <a 
                    [routerLink]="['/profile', authService.currentUser()?.username]"
                    (click)="closeMenu()"
                    class="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors"
                  >
                    <svg class="w-5 h-5 text-gray-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    <span>Mi Perfil</span>
                  </a>

                  <a 
                    routerLink="/settings"
                    (click)="closeMenu()"
                    class="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors"
                  >
                    <svg class="w-5 h-5 text-gray-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                    <span>Configuración</span>
                  </a>

                  <button 
                    (click)="logout()"
                    class="flex items-center gap-3 px-4 py-3 hover:bg-red-500/10 text-red-400 transition-colors w-full text-left"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                    </svg>
                    <span>Cerrar Sesión</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Spacer -->
    <div class="h-16"></div>
  `
})
export class NavbarComponent {
  showMenu = signal(false);

  constructor(public authService: AuthService) {}

  toggleMenu() {
    this.showMenu.update(value => !value);
  }

  closeMenu() {
    this.showMenu.set(false);
  }

  logout() {
    this.authService.logout();
    this.closeMenu();
  }
}