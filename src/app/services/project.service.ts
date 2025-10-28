import { Injectable, signal } from '@angular/core';
import { StorageService } from '../core/services/storage.service';
import { AuthService } from '../core/services/auth.service';
import { Project } from '../models/project.model';
import { MOCK_PROJECTS } from '../data/projects.data';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private readonly PROJECTS_KEY = 'projects';
  projects = signal<Project[]>([]);

  constructor(
    private storage: StorageService,
    private authService: AuthService
  ) {
    this.loadProjects();
  }

  private loadProjects(): void {
    let projects = this.storage.get<Project[]>(this.PROJECTS_KEY);
    if (!projects || projects.length === 0) {
      projects = [...MOCK_PROJECTS];
      this.storage.set(this.PROJECTS_KEY, projects);
    }
    this.projects.set(projects);
  }

  getAllProjects(): Project[] {
    return this.projects();
  }

  getProjectById(id: string): Project | undefined {
    return this.projects().find(p => p.id === id);
  }

  getProjectsByUserId(userId: string): Project[] {
    return this.projects().filter(p => p.userId === userId);
  }

  createProject(
    projectData: Omit<Project, 'id' | 'likes' | 'likesCount' | 'views' | 'viewsCount' | 'createdAt' | 'updatedAt'>
  ): Project {
    const newProject: Project = {
      ...projectData,
      id: crypto.randomUUID(),
      likes: [],
      views: 0,
      likesCount: 0,
      viewsCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updated = [newProject, ...this.projects()];
    this.projects.set(updated);
    this.storage.set(this.PROJECTS_KEY, updated);
    return newProject;
  }

  updateProject(id: string, updates: Partial<Project>): boolean {
    const currentProjects = this.projects();
    const index = currentProjects.findIndex(p => p.id === id);
    if (index === -1) return false;

    const updatedProject = { ...currentProjects[index], ...updates, updatedAt: new Date() };
    currentProjects[index] = updatedProject;
    this.projects.set([...currentProjects]);
    this.storage.set(this.PROJECTS_KEY, currentProjects);
    return true;
  }

  deleteProject(id: string): boolean {
    const currentProjects = this.projects();
    const filtered = currentProjects.filter(p => p.id !== id);
    if (filtered.length === currentProjects.length) return false;
    this.projects.set(filtered);
    this.storage.set(this.PROJECTS_KEY, filtered);
    return true;
  }

  toggleLike(projectId: string): boolean {
    const user = this.authService.currentUser();
    if (!user) return false;

    const project = this.getProjectById(projectId);
    if (!project) return false;

    const userLiked = project.likes.includes(user.id);

    if (userLiked) {
      project.likes = project.likes.filter(id => id !== user.id);
      project.likesCount = Math.max(0, project.likesCount - 1);
    } else {
      project.likes.push(user.id);
      project.likesCount++;
    }

    project.isLikedByCurrentUser = !userLiked;
    this.updateProject(projectId, project);
    return !userLiked;
  }

  hasLiked(projectId: string): boolean {
    const user = this.authService.currentUser();
    const project = this.getProjectById(projectId);
    return project?.likes.includes(user?.id || '') ?? false;
  }

  incrementViews(projectId: string): void {
    const project = this.getProjectById(projectId);
    if (!project) return;
    project.views++;
    project.viewsCount++;
    this.updateProject(projectId, project);
  }

  sortByMostLiked(): Project[] {
    return [...this.projects()].sort((a, b) => b.likesCount - a.likesCount);
  }

  sortByMostViewed(): Project[] {
    return [...this.projects()].sort((a, b) => b.viewsCount - a.viewsCount);
  }

  sortByNewest(): Project[] {
    return [...this.projects()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  searchProjects(query: string): Project[] {
    const q = query.toLowerCase().trim();
    return this.projects().filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.technologies.some(t => t.toLowerCase().includes(q))
    );
  }
}
