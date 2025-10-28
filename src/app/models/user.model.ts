export interface User {
  id: string;
  name: string;       // usado en mock data
  fullName: string;   // usado en project-detail y navbar
  username: string;
  email: string;
  avatar: string;
  bio: string;

  location?: string;
  website?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;

  skills: string[];

  followers: string[];      // IDs de usuarios que lo siguen
  following: string[];      // IDs de usuarios que sigue
  followersCount: number;   // usado en mock data
  followingCount: number;   // usado en mock data
  projectsCount: number;    // usado en mock data

  createdAt: Date;
}
