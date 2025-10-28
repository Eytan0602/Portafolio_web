export interface Project {
  id: string;
  userId: string;
  title: string;
  description: string;
  imageUrl: string;
  technologies: string[];

  // URLs opcionales
  githubUrl?: string;
  demoUrl?: string; // 👈 algunos componentes usan demoUrl
  liveUrl?: string; // 👈 otros usan liveUrl

  // Métricas y estado
  likes: string[];                // usuarios que dieron like
  likesCount: number;             // contador numérico (mock data)
  views: number;                  // contador de vistas usado en templates
  viewsCount: number;             // compatibilidad con mock data
  isLikedByCurrentUser?: boolean; // si el usuario actual dio like

  createdAt: Date;
  updatedAt: Date;
}
