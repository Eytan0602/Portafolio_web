import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IconComponent } from '../../shared/components/icons/icon';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-following',
  standalone: true,
  imports: [CommonModule, IconComponent],
  templateUrl: './following.html'
})
export class FollowingComponent implements OnInit {
  followingUsers: User[] = [];
  currentUser: User | null = null;
  isLoading = true;

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private toastService: ToastService,
    public router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.currentUser();
    this.loadFollowing();
  }

  loadFollowing() {
    this.isLoading = true;
    setTimeout(() => {
      if (this.currentUser) {
this.followingUsers = this.userService.getFollowing(this.currentUser.id);
      }
      this.isLoading = false;
    }, 500);
  }

  unfollowUser(userId: string, event: Event) {
    event.stopPropagation();
    const user = this.followingUsers.find(u => u.id === userId);
    if (user) {
this.userService.toggleFollow(userId);
      this.followingUsers = this.followingUsers.filter(u => u.id !== userId);
      this.toastService.show(`Dejaste de seguir a ${user.name}`, 'info');
    }
  }

  goToProfile(username: string) {
    this.router.navigate(['/profile', username]);
  }
}
