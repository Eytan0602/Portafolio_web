// shared/components/sidebar/sidebar.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { IconComponent } from '../icons/icon';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, IconComponent],
  templateUrl: './sidebar.html'
})
export class SidebarComponent implements OnInit {
  currentUser: User | null = null;

  menuItems = [
    { icon: 'home', label: 'Inicio', route: '/home' },
    { icon: 'explore', label: 'Explorar', route: '/explore' },
    { icon: 'users', label: 'Siguiendo', route: '/following' },
    { icon: 'upload', label: 'Subir Proyecto', route: '/upload', highlight: true }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
  this.currentUser = this.authService.currentUser();
}


  isActive(route: string): boolean {
    return this.router.url === route;
  }
}