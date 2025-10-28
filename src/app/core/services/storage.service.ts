import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  // Guardar en LocalStorage
  set(key: string, value: any): void {
    try {
      const jsonValue = JSON.stringify(value);
      localStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error('Error guardando en localStorage:', error);
    }
  }

  // Obtener de LocalStorage
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error obteniendo de localStorage:', error);
      return null;
    }
  }

  // Eliminar de LocalStorage
  remove(key: string): void {
    localStorage.removeItem(key);
  }

  // Limpiar todo
  clear(): void {
    localStorage.clear();
  }

  // Verificar si existe
  has(key: string): boolean {
    return localStorage.getItem(key) !== null;
  }
}