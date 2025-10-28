import { Injectable, signal } from '@angular/core';
import { StorageService } from '../core/services/storage.service';
import { AuthService } from '../core/services/auth.service';
import { User } from '../models/user.model';
import { MOCK_USERS } from '../data/users.data';
@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly USERS_KEY = 'users';
  users = signal<User[]>([]);

  constructor(
    private storage: StorageService,
    private authService: AuthService
  ) {
    this.loadUsers();
  }

  // Cargar usuarios
  private loadUsers(): void {
    let users = this.storage.get<User[]>(this.USERS_KEY);
    
    if (!users || users.length === 0) {
      users = [...MOCK_USERS];
      this.storage.set(this.USERS_KEY, users);
    }
    
    this.users.set(users);
  }

  // Obtener todos los usuarios
  getAllUsers(): User[] {
    return this.users();
  }

  // Obtener usuario por ID
  getUserById(id: string): User | undefined {
    return this.users().find(u => u.id === id);
  }

  // Obtener usuario por username
  getUserByUsername(username: string): User | undefined {
    return this.users().find(u => u.username === username);
  }

  // Actualizar usuario
  updateUser(id: string, updates: Partial<User>): boolean {
    const currentUsers = this.users();
    const index = currentUsers.findIndex(u => u.id === id);
    
    if (index === -1) return false;

    const updatedUser = {
      ...currentUsers[index],
      ...updates
    };

    currentUsers[index] = updatedUser;
    this.users.set([...currentUsers]);
    this.storage.set(this.USERS_KEY, currentUsers);

    // Si es el usuario actual, actualizar en auth service
    const currentUser = this.authService.currentUser();
    if (currentUser && currentUser.id === id) {
      this.authService.updateCurrentUser(updatedUser);
    }

    return true;
  }

  // Toggle follow
  toggleFollow(targetUserId: string): boolean {
    const currentUser = this.authService.currentUser();
    if (!currentUser || currentUser.id === targetUserId) {
      return false; // No puede seguirse a sí mismo
    }

    const currentUsers = this.users();
    const user = currentUsers.find(u => u.id === currentUser.id);
    const targetUser = currentUsers.find(u => u.id === targetUserId);
    
    if (!user || !targetUser) return false;

    const followingIndex = user.following.indexOf(targetUserId);
    
    if (followingIndex === -1) {
      // Seguir
      user.following.push(targetUserId);
      targetUser.followers.push(currentUser.id);
    } else {
      // Dejar de seguir
      user.following.splice(followingIndex, 1);
      const followerIndex = targetUser.followers.indexOf(currentUser.id);
      if (followerIndex !== -1) {
        targetUser.followers.splice(followerIndex, 1);
      }
    }

    this.users.set([...currentUsers]);
    this.storage.set(this.USERS_KEY, currentUsers);
    
    // Actualizar usuario actual
    this.authService.updateCurrentUser(user);

    return followingIndex === -1; // true si siguió, false si dejó de seguir
  }

  // Verificar si sigue a un usuario
  isFollowing(targetUserId: string): boolean {
    const currentUser = this.authService.currentUser();
    if (!currentUser) return false;

    return currentUser.following.includes(targetUserId);
  }

  // Obtener seguidores de un usuario
  getFollowers(userId: string): User[] {
    const user = this.getUserById(userId);
    if (!user) return [];

    return this.users().filter(u => user.followers.includes(u.id));
  }

  // Obtener a quién sigue un usuario
  getFollowing(userId: string): User[] {
    const user = this.getUserById(userId);
    if (!user) return [];

    return this.users().filter(u => user.following.includes(u.id));
  }

  // Buscar usuarios
  searchUsers(query: string): User[] {
    const lowerQuery = query.toLowerCase();
    return this.users().filter(u =>
      u.username.toLowerCase().includes(lowerQuery) ||
      u.fullName.toLowerCase().includes(lowerQuery) ||
      u.bio.toLowerCase().includes(lowerQuery)
    );
  }

  // Sugerencias de usuarios para seguir
  getSuggestedUsers(limit: number = 5): User[] {
    const currentUser = this.authService.currentUser();
    if (!currentUser) return [];

    return this.users()
      .filter(u => 
        u.id !== currentUser.id && 
        !currentUser.following.includes(u.id)
      )
      .slice(0, limit);
  }

  // Obtener estadísticas del usuario
  getUserStats(userId: string) {
    const user = this.getUserById(userId);
    if (!user) return null;

    return {
      followers: user.followers.length,
      following: user.following.length,
      projects: 0 // Se calculará desde project service
    };
  }
}