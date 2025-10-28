// src/app/data/users.data.ts
import { User } from '../models/user.model';

export const MOCK_USERS : User[] = [
  {
    id: '1',
    name: 'Carlos',
    fullName: 'Carlos Mendoza',
    username: 'carlitos',
    email: 'carlos@example.com',
    avatar: 'https://i.pravatar.cc/150?img=1',
    bio: 'Desarrollador fullstack',
    skills: ['Angular', 'Node.js', 'MongoDB'],
    followers: [],
    following: [],
    followersCount: 0,
    followingCount: 0,
    projectsCount: 3,
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Lucía',
    fullName: 'Lucía Fernández',
    username: 'luciaf',
    email: 'lucia@example.com',
    avatar: 'https://i.pravatar.cc/150?img=2',
    bio: 'Diseñadora UI/UX',
    skills: ['Figma', 'Adobe XD', 'CSS'],
    followers: [],
    following: [],
    followersCount: 0,
    followingCount: 0,
    projectsCount: 2,
    createdAt: new Date(),
  },
];
