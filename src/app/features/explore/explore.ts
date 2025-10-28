import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card';
import { ProjectService } from '../../services/project.service';
import { TECHNOLOGIES } from '../../data/technologies.data';

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, ProjectCardComponent],
  template: `
    <div class="min-h-screen bg-dark-bg">
      <app-navbar />

      <div class="container-custom py-8">
        <h1 class="text-3xl font-bold gradient-text mb-8">Explorar Proyectos</h1>

        <!-- Search & Filters -->
        <div class="card mb-8">
          <div class="space-y-4">
            <!-- Search Bar -->
            <div class="relative">
              <input 
                type="text" 
                [(ngModel)]="searchQuery"
                (ngModelChange)="onSearch()"
                placeholder="Buscar proyectos..."
                class="input pl-12"
              />
              <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>

            <!-- Technology Filters -->
            <div>
              <p class="text-sm font-semibold text-gray-light mb-3">Filtrar por tecnología:</p>
              <div class="flex flex-wrap gap-2">
                <button
                  (click)="selectedTech.set(null)"
                  [class.gradient-bg]="!selectedTech()"
                  [class.text-white]="!selectedTech()"
                  class="px-4 py-2 rounded-xl text-sm transition-all hover:bg-primary/10"
                  [class.text-gray-text]="selectedTech()"
                >
                  Todas
                </button>
                <button
                  *ngFor="let tech of popularTechs"
                  (click)="selectedTech.set(tech)"
                  [class.gradient-bg]="selectedTech() === tech"
                  [class.text-white]="selectedTech() === tech"
                  class="px-4 py-2 rounded-xl text-sm transition-all hover:bg-primary/10"
                  [class.text-gray-text]="selectedTech() !== tech"
                >
                  {{ tech }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Results -->
        <div>
          <p class="text-gray-text mb-6">
            {{ filteredProjects().length }} proyecto(s) encontrado(s)
          </p>

          <div *ngIf="filteredProjects().length === 0" class="card text-center py-12">
            <svg class="w-16 h-16 mx-auto text-gray-text mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <h3 class="text-xl font-bold text-white mb-2">No se encontraron proyectos</h3>
            <p class="text-gray-text">Intenta con otros términos de búsqueda</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <app-project-card
              *ngFor="let project of filteredProjects()"
              [project]="project"
            />
          </div>
        </div>
      </div>
    </div>
  `
})
export class ExploreComponent {
  searchQuery = '';
  selectedTech = signal<string | null>(null);
  popularTechs = ['Angular', 'React', 'Vue.js', 'Node.js', 'Python', 'TypeScript'];

  constructor(private projectService: ProjectService) {}

  filteredProjects = computed(() => {
    let projects = this.projectService.getAllProjects();

    // Filter by search
    if (this.searchQuery) {
      projects = this.projectService.searchProjects(this.searchQuery);
    }

    // Filter by technology
    if (this.selectedTech()) {
      projects = projects.filter(p => 
        p.technologies.includes(this.selectedTech()!)
      );
    }

    return projects;
  });

  onSearch() {
    // Search is reactive via computed
  }
}