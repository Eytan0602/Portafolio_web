// src/app/data/projects.data.ts
import { Project } from '../models/project.model';

export const MOCK_PROJECTS : Project[] = [
  {
    id: '1',
    userId: '1',
    title: 'Gestor de tareas',
    description: 'Aplicación para gestionar tareas personales.',
    imageUrl: 'https://placehold.co/600x400',
    technologies: ['Angular', 'Firebase'],
    githubUrl: 'https://github.com/example/task-manager',
    demoUrl: 'https://task-demo.example.com',
    likes: [],
    likesCount: 0,
    views: 0,
    viewsCount: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    userId: '2',
    title: 'Portafolio personal',
    description: 'Mi portafolio con proyectos y contacto.',
    imageUrl: 'https://placehold.co/600x400',
    technologies: ['Next.js', 'TailwindCSS'],
    githubUrl: 'https://github.com/example/portfolio',
    liveUrl: 'https://portfolio.example.com',
    likes: [],
    likesCount: 0,
    views: 0,
    viewsCount: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];
