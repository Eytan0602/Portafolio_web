import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { User } from '../../../models/user.model';
import { UserService } from '../../../services/user.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="card-hover">
      <div class="flex items-start gap-4">
        <!-- Avatar -->
        <a [routerLink]="['/profile', user.username]">
          <img 
            [src]="user.avatar" 
            [alt]="user.fullName"
            class="w-16 h-16 rounded-full ring-2 ring-primary/50 hover:ring-primary transition-all cursor-pointer"
          />
        </a>

        <!-- Info -->
        <div class="flex-1 min-w-0">
          <a [routerLink]="['/profile', user.username]" class="block">
            <h3 class="font-bold text-white hover:text-primary transition-colors truncate">
              {{ user.fullName }}
            </h3>
            <p class="text-sm text-gray-text">@{{ user.username }}</p>
          </a>

          <p *ngIf="user.bio" class="text-sm text-gray-light mt-2 line-clamp-2">
            {{ user.bio }}
          </p>

          <!-- Skills -->
          <div class="flex flex-wrap gap-1 mt-3">
            <span 
              *ngFor="let skill of user.skills.slice(0, 3)"
              class="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
            >
              {{ skill }}
            </span>
            <span 
              *ngIf="user.skills.length > 3"
              class="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
            >
              +{{ user.skills.length - 3 }}
            </span>
          </div>

          <!-- Stats -->
          <div class="flex items-center gap-4 mt-3 text-sm text-gray-text">
            <div class="flex items-center gap-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
<span>{{ user.followersCount || 0 }} seguidores</span>
            </div>
          </div>
        </div>

        <!-- Follow Button -->
        <button
          *ngIf="!isCurrentUser"
          (click)="toggleFollow()"
          [class]="isFollowing ? 'btn-secondary' : 'btn-primary'"
          class="px-4 py-2 text-sm rounded-lg"
        >
          {{ isFollowing ? 'Siguiendo' : 'Seguir' }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `]
})
export class UserCardComponent {
  @Input() user!: User;
  isFollowing: boolean = false;
  isCurrentUser: boolean = false;

  constructor(
    private userService: UserService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    const currentUser = this.authService.currentUser();
    this.isCurrentUser = currentUser?.id === this.user.id;
    this.isFollowing = this.userService.isFollowing(this.user.id);
  }

  toggleFollow() {
    this.userService.toggleFollow(this.user.id);
    this.isFollowing = !this.isFollowing;
  }
}