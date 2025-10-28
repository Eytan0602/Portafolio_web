import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { GuestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  // Redirect root
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  // Auth routes (solo para NO logueados)
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent),
    canActivate: [GuestGuard]
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register').then(m => m.RegisterComponent),
    canActivate: [GuestGuard]
  },

  // Protected routes (requieren login)
  {
    path: 'home',
    loadComponent: () => import('./features/home/home').then(m => m.HomeComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'explore',
    loadComponent: () => import('./features/explore/explore').then(m => m.ExploreComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'upload',
    loadComponent: () => import('./features/upload/upload').then(m => m.UploadComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'profile/:username',
    loadComponent: () => import('./features/profile/profile').then(m => m.ProfileComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'project/:id',
    loadComponent: () => import('./features/project-detail/project-detail').then(m => m.ProjectDetailComponent),
    canActivate: [AuthGuard]
  },

  // 404 - Redirect to home
  {
    path: '**',
    redirectTo: 'home'
  }
];