import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Project } from '../../../models/project.model';
import { User } from '../../../models/user.model';
import { ProjectService } from '../../../services/project.service';
import { UserService } from '../../../services/user.service';
import { TimeAgoPipe } from '../../pipes/time-ago.pipe';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule, RouterLink, TimeAgoPipe, TruncatePipe],
  template: `
    <div class="card-hover group cursor-pointer" [routerLink]="['/project', project.id]">
      <!-- Image -->
      <div class="relative overflow-hidden rounded-xl mb-4 aspect-video bg-gradient-to-br from-primary/20 to-primary-dark/20">
        <img 
          [src]="project.imageUrl" 
          [alt]="project.title"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        <!-- Overlay on hover -->
        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <a 
            *ngIf="project.demoUrl"
            [href]="project.demoUrl" 
            target="_blank"
            (click)="$event.stopPropagation()"
            class="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
          >
            <!-- Eye icon -->
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
            </svg>
          </a>
          
          <a 
            *ngIf="project.githubUrl"
            [href]="project.githubUrl" 
            target="_blank"
            (click)="$event.stopPropagation()"
            class="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
          >
            <!-- GitHub icon -->
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.1-.4-.6-1.6.1-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- Content -->
      <div class="space-y-3">
        <!-- Title -->
        <h3 class="text-xl font-bold text-white group-hover:text-primary transition-colors">
          {{ project.title }}
        </h3>

        <!-- Description -->
        <p class="text-gray-text text-sm leading-relaxed">
          {{ project.description | truncate:120 }}
        </p>

        <!-- Technologies -->
        <div class="flex flex-wrap gap-2">
          <span 
            *ngFor="let tech of project.technologies.slice(0, 4)"
            class="badge-primary text-xs"
          >
            {{ tech }}
          </span>
          <span 
            *ngIf="project.technologies.length > 4"
            class="badge-primary text-xs"
          >
            +{{ project.technologies.length - 4 }}
          </span>
        </div>

        <!-- Footer -->
        <div class="flex items-center justify-between pt-3 border-t border-dark-border">
          <!-- Author -->
          <div class="flex items-center gap-2">
            <img 
              [src]="author?.avatar" 
              [alt]="author?.fullName"
              class="w-8 h-8 rounded-full"
            />
            <span class="text-sm text-gray-light">{{ author?.username }}</span>
          </div>

          <!-- Stats -->
          <div class="flex items-center gap-4 text-sm text-gray-text">
            <!-- Likes -->
            <button 
              (click)="toggleLike($event)"
              class="flex items-center gap-1 hover:text-primary transition-colors"
              [class.text-primary]="hasLiked"
            >
              <svg 
                class="w-5 h-5" 
                [attr.fill]="hasLiked ? 'currentColor' : 'none'"
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
              <span>{{ project.likes.length }}</span>
            </button>

            <!-- Views -->
            <div class="flex items-center gap-1">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
              <span>{{ project.views }}</span>
            </div>
          </div>
        </div>

        <!-- Time -->
        <div class="text-xs text-gray-secondary">
          {{ project.createdAt | timeAgo }}
        </div>
      </div>
    </div>
  `
})
export class ProjectCardComponent {
  @Input() project!: Project;
  author: User | undefined;
  hasLiked: boolean = false;

  constructor(
    private projectService: ProjectService,
    private userService: UserService
  ) {}

  ngOnInit() {
    this.author = this.userService.getUserById(this.project.userId);
    this.hasLiked = this.projectService.hasLiked(this.project.id);
  }

  toggleLike(event: Event) {
    event.stopPropagation();
    event.preventDefault();
    this.projectService.toggleLike(this.project.id);
    this.hasLiked = !this.hasLiked;
  }
}