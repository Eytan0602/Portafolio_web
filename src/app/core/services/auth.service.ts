import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from './storage.service';
import { User } from '../../models/user.model';
import { MOCK_USERS } from '../../data/users.data';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'current_user';
  
  currentUser = signal<User | null>(null);
  isAuthenticated = signal<boolean>(false);

  constructor(
    private storage: StorageService,
    private router: Router
  ) {
    this.loadCurrentUser();
  }

  // Cargar usuario actual del storage
  private loadCurrentUser(): void {
    const user = this.storage.get<User>(this.USER_KEY);
    const token = this.storage.get<string>(this.TOKEN_KEY);
    
    if (user && token) {
      this.currentUser.set(user);
      this.isAuthenticated.set(true);
    }
  }

  // Login
  login(email: string, password: string): { success: boolean; message: string } {
    // Buscar usuario en mock data
    const user = MOCK_USERS.find(u => u.email === email);
    
    if (!user) {
      return { success: false, message: 'Usuario no encontrado' };
    }

    // Verificar password (en mock todos usan "password123")
    if (password !== 'password123') {
      return { success: false, message: 'Contraseña incorrecta' };
    }

    // Guardar token y usuario
    const token = this.generateToken();
    this.storage.set(this.TOKEN_KEY, token);
    this.storage.set(this.USER_KEY, user);
    
    this.currentUser.set(user);
    this.isAuthenticated.set(true);

    return { success: true, message: 'Login exitoso' };
  }

  // Registro
  register(userData: Partial<User>): { success: boolean; message: string } {
  // Verificar si el email ya existe
  const existingUser = MOCK_USERS.find(u => u.email === userData.email);
  if (existingUser) {
    return { success: false, message: 'El email ya está registrado' };
  }

  // Verificar si el username ya existe
  const existingUsername = MOCK_USERS.find(u => u.username === userData.username);
  if (existingUsername) {
    return { success: false, message: 'El username ya está en uso' };
  }

  // Crear nuevo usuario
  const newUser: User = {
    id: crypto.randomUUID(),
    name: userData.fullName?.split(' ')[0] || userData.username || 'Usuario',
    fullName: userData.fullName || userData.username || '',
    username: userData.username || '',
    email: userData.email || '',
    avatar: userData.avatar || 'https://i.pravatar.cc/150',
    bio: userData.bio || '',
    skills: userData.skills || [],
    followers: [],
    following: [],
    followersCount: 0,
    followingCount: 0,
    projectsCount: 0,
    createdAt: new Date(),
  };

  // Agregar a mock users
  MOCK_USERS.push(newUser);

  // Guardar en storage
  const users = this.storage.get<User[]>('users') || [];
  users.push(newUser);
  this.storage.set('users', users);

  // Auto login después del registro
  const token = this.generateToken();
  this.storage.set(this.TOKEN_KEY, token);
  this.storage.set(this.USER_KEY, newUser);
  
  this.currentUser.set(newUser);
  this.isAuthenticated.set(true);

  return { success: true, message: 'Registro exitoso' };
}

  // Logout
  logout(): void {
    this.storage.remove(this.TOKEN_KEY);
    this.storage.remove(this.USER_KEY);
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    this.router.navigate(['/auth/login']);
  }

  // Generar token mock
  private generateToken(): string {
    return `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Obtener token
  getToken(): string | null {
    return this.storage.get<string>(this.TOKEN_KEY);
  }

  // Actualizar usuario actual
  updateCurrentUser(user: User): void {
    this.storage.set(this.USER_KEY, user);
    this.currentUser.set(user);
  }
}